<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:11:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 14:28:57
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <template v-if="salesOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartAmountSumBarByTarget
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: salesOrderType }"
        :Label="`${t('S.DELIVERY_AMOUNT')} [${salesOrderType}]`"
      />
    </div>
  </template>
  <template v-if="salesOrderType === 'ALL'">
    <div class="col-3">
      <EchartAmountSumBarByTarget
        v-bind="commonProps"
        :Label="`${t('S.DELIVERY_AMOUNT')} [ALL]`"
        :AdditionalParams="{ SalesOrderType: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountSumBarByTarget
        v-bind="commonProps"
        :Label="`${t('S.DELIVERY_AMOUNT')} [NORMAL]`"
        :AdditionalParams="{ SalesOrderType: 'NORMAL' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountSumBarByTarget
        v-bind="commonProps"
        :Label="`${t('S.DELIVERY_AMOUNT')}[SERVICES]`"
        :AdditionalParams="{ SalesOrderType: 'SERVICES' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountSumBarByTarget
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

import EchartAmountSumBarByTarget from '@/echarts/raw/EchartAmountSumBarByTarget.vue'

const localeStore = useLocaleStore()
const { salesOrderType } = storeToRefs(localeStore)

const commonProps = computed(() => ({
  style: 'height: 400px',
  SerialsBy: 'OrderSite',
  CurrencyDate: 'OrderDate',
  SumGroupByFields: ['OrderSite', 'Target'],
  SumTargetFields: ['DeliveryAmountWithTax', 'DeliveryAmount'],
  RequestUrl: 'delivery-line-amount-sum',
  FunctionSearch: useDeliverySearch
}))
</script>
