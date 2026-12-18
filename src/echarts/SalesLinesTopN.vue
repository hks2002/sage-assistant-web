<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:21:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-20 00:18:14
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <template v-if="salesOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartLinesTopN
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: salesOrderType }"
        :Label="`${t('S.SALES_ORDER_LINES')} [${salesOrderType}]`"
      />
    </div>
  </template>
  <template v-if="salesOrderType === 'ALL'">
    <div class="col-3">
      <EchartLinesTopN
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_LINES')} [ALL]`"
        :AdditionalParams="{ SalesOrderType: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_LINES')} [NORMAL]`"
        :AdditionalParams="{ SalesOrderType: 'NORMAL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_LINES')} [SERVICES]`"
        :AdditionalParams="{ SalesOrderType: 'SERVICES' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_LINES')} [RENT]`"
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

import EchartLinesTopN from '@/echarts/raw/EchartLinesTopN.vue'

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
  SumTargetFields: ['LineCount'],
  ShowWith: props.ShowWith,
  BarBy: 'OrderSite',
  Label: t('S.SALES_ORDER_LINES'),
  RequestUrl: 'sales-order-line-count-top-n',
  FunctionSearch: useSalesOrderSearch
}))
</script>
