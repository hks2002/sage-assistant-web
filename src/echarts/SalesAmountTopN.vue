<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:21:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 14:36:45
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <template v-if="salesOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartAmountTopN
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: salesOrderType }"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [${salesOrderType}]`"
      />
    </div>
  </template>
  <template v-if="salesOrderType === 'ALL'">
    <div class="col-3">
      <EchartAmountTopN
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: 'ALL' }"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [ALL]`"
      />
    </div>
    <div class="col-3">
      <EchartAmountTopN
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: 'NORMAL' }"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [NORMAL]`"
      />
    </div>
    <div class="col-3">
      <EchartAmountTopN
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: 'SERVICES' }"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [SERVICES]`"
      />
    </div>
    <div class="col-3">
      <EchartAmountTopN
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: 'RENT' }"
        :Label="`${t('S.SALES_ORDER_AMOUNT')} [RENT]`"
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
  SumTargetFields: ['SalesAmountWithTax', 'SalesAmount'],
  CurrencyDate: 'OrderDate',
  ShowWith: props.ShowWith,
  BarBy: 'OrderSite',
  RequestUrl: 'sales-order-line-amount-top-n',
  FunctionSearch: useSalesOrderSearch
}))
</script>
