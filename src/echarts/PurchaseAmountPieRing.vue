<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:21:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 00:00:00
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <template v-if="purchaseOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :AdditionalParams="{ PurchaseOrderType: purchaseOrderType }"
        :Label="`${t('S.PURCHASE_ORDER_AMOUNT')} [${purchaseOrderType}]`"
      />
    </div>
  </template>
  <template v-if="purchaseOrderType === 'ALL'">
    <div class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :AdditionalParams="{ PurchaseOrderType: 'ALL' }"
        :Label="`${t('S.PURCHASE_ORDER_AMOUNT')} [ALL]`"
      />
    </div>
    <div class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :AdditionalParams="{ PurchaseOrderType: 'NORMAL' }"
        :Label="`${t('S.PURCHASE_ORDER_AMOUNT')} [NORMAL]`"
      />
    </div>
    <div class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :AdditionalParams="{ PurchaseOrderType: 'TRP' }"
        :Label="`${t('S.PURCHASE_ORDER_AMOUNT')} [TRP]`"
      />
    </div>
    <div v-if="isChinaSite" class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :AdditionalParams="{ PurchaseOrderType: 'E_PORT' }"
        :Label="`${t('S.PURCHASE_ORDER_AMOUNT')} [E_PORT]`"
      />
    </div>
    <div v-else class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :AdditionalParams="{ PurchaseOrderType: 'GENERAL' }"
        :Label="`${t('S.PURCHASE_ORDER_AMOUNT')} [GENERAL]`"
      />
    </div>
  </template>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { usePurchaseOrderSearch } from '@/assets/usePurchaseOrderSearch'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

import EchartAmountPieAndRing from '@/echarts/raw/EchartAmountPieAndRing.vue'

const localeStore = useLocaleStore()
const { purchaseOrderType, isChinaSite } = storeToRefs(localeStore)

const props = defineProps({
  TargetCode: {
    type: String,
    required: true
  },
  TargetName: {
    type: String,
    required: true
  },
  ShowWith: {
    type: String,
    default: 'Name'
  }
})

const commonProps = computed(() => ({
  style: 'height: 400px',
  TargetCode: props.TargetCode,
  TargetName: props.TargetName,
  SumGroupByFields: ['PurchaseSite', props.TargetCode, props.TargetName],
  SumTargetFields: ['PurchaseAmountWithTax', 'PurchaseAmount'],
  CurrencyDate: 'PurchaseDate',
  PieBy: 'PurchaseSite',
  RingBy: props.TargetName,
  RequestUrl: 'purchase-order-line-amount-sum',
  FunctionSearch: usePurchaseOrderSearch
}))
</script>
