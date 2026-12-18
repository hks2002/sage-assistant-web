<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:21:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-18 01:09:30
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <template v-if="salesOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartLinesTopN
        v-bind="linesCommonProps"
        :AdditionalParams="{ SalesOrderType: salesOrderType }"
        :Label="`${t('S.DELIVERY_PACK_LINES')} [${salesOrderType}]`"
      />
    </div>
  </template>
  <template v-if="salesOrderType === 'ALL'">
    <div class="col-3">
      <EchartLinesTopN
        v-bind="linesCommonProps"
        :AdditionalParams="{ SalesOrderType: 'ALL' }"
        :Label="`${t('S.DELIVERY_PACK_LINES')} [ALL]`"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="linesCommonProps"
        :AdditionalParams="{ SalesOrderType: 'NORMAL' }"
        :Label="`${t('S.DELIVERY_PACK_LINES')} [NORMAL]`"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="linesCommonProps"
        :AdditionalParams="{ SalesOrderType: 'SERVICES' }"
        :Label="`${t('S.DELIVERY_PACK_LINES')} [SERVICES]`"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="linesCommonProps"
        :AdditionalParams="{ SalesOrderType: 'RENT' }"
        :Label="`${t('S.DELIVERY_PACK_LINES')} [RENT]`"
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

const linesCommonProps = computed(() => ({
  style: 'height: 400px',
  TargetCode: props.TargetCode,
  TargetName: props.TargetName,
  SumGroupByFields: ['OrderSite', props.TargetCode, props.TargetName],
  SumTargetFields: ['LineCount'],
  ShowWith: props.ShowWith,
  BarBy: 'OrderSite',
  RequestUrl: 'delivery-pack-line-count-top-n',
  FunctionSearch: useDeliverySearch
}))
</script>
