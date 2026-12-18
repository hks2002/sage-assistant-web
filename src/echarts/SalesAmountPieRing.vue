<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:21:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-20 00:33:21
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <template v-if="salesOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :OrderType="salesOrderType"
        :AdditionalParams="{ SalesOrderType: salesOrderType }"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [${salesOrderType}]`"
      />
    </div>
  </template>
  <template v-if="salesOrderType === 'ALL'">
    <div class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [ALL]`"
        :AdditionalParams="{ SalesOrderType: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [NORMAL]`"
        :AdditionalParams="{ SalesOrderType: 'NORMAL' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [SERVICES]`"
        :AdditionalParams="{ SalesOrderType: 'SERVICES' }"
      />
    </div>
    <div class="col-3">
      <EchartAmountPieAndRing
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [RENT]`"
        :AdditionalParams="{ SalesOrderType: 'RENT' }"
      />
    </div>
  </template>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { useSalesOrderSearch } from '@/assets/useSalesOrderSearch'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

import EchartAmountPieAndRing from '@/echarts/raw/EchartAmountPieAndRing.vue'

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
  SumTargetFields: ['SalesAmountWithTax', 'SalesAmount'],
  CurrencyDate: 'OrderDate',
  PieBy: 'OrderSite',
  RingBy: props.ShowWith === 'Name' ? props.TargetName : props.TargetCode,
  RequestUrl: 'sales-order-line-amount-sum',
  FunctionSearch: useSalesOrderSearch
}))
</script>
