<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:21:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 00:00:00
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <template v-if="salesOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartAmountTopN
        v-bind="commonProps"
        :OrderType="salesOrderType"
        :AdditionalParams="{ SalesOrderType: salesOrderType }"
        :Label="`${t('S.DELIVERY_AMOUNT')} [${salesOrderType}]`"
      />
    </div>
  </template>
  <template v-if="salesOrderType === 'ALL'">
    <div class="col-3">
      <EchartAmountTopN
        v-bind="commonProps"
        :Label="`${t('S.DELIVERY_AMOUNT')} [ALL]`"
        :AdditionalParams="{ SalesOrderType: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountTopN
        v-bind="commonProps"
        :Label="`${t('S.DELIVERY_AMOUNT')} [NORMAL]`"
        :AdditionalParams="{ SalesOrderType: 'NORMAL' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountTopN
        v-bind="commonProps"
        :Label="`${t('S.DELIVERY_AMOUNT')} [SERVICES]`"
        :AdditionalParams="{ SalesOrderType: 'SERVICES' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountTopN
        v-bind="commonProps"
        :Label="`${t('S.DELIVERY_AMOUNT')} [RENT]`"
        :AdditionalParams="{ SalesOrderType: 'RENT' }"
      />
    </div>
  </template>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { useDeliverySearch } from '@/assets/useDeliverySearch'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

import EchartAmountTopN from '@/echarts/raw/EchartAmountTopN.vue'

const localeStore = useLocaleStore()
const { salesOrderType } = storeToRefs(localeStore)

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
  SumGroupByFields: ['OrderSite', props.TargetCode, props.TargetName],
  SumTargetFields: ['DeliveryAmountWithTax', 'DeliveryAmount'],
  CurrencyDate: 'OrderDate',
  ShowWith: props.ShowWith,
  BarBy: 'OrderSite',
  Label: t('S.DELIVERY_AMOUNT'),
  RequestUrl: 'delivery-line-amount-top-n',
  FunctionSearch: useDeliverySearch
}))
</script>
