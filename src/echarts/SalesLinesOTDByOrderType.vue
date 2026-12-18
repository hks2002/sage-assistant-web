<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-28 11:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-16 17:17:50
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <template v-if="salesOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartLinesOTD
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: salesOrderType }"
        :Label="`${t('S.SALES_ORDER_OTD')} [${salesOrderType}]`"
      />
    </div>
  </template>
  <template v-if="salesOrderType === 'ALL'">
    <div class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_OTD')} [ALL]`"
        :AdditionalParams="{ SalesOrderType: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_OTD')} [NORMAL]`"
        :AdditionalParams="{ SalesOrderType: 'NORMAL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_OTD')} [SERVICES]`"
        :AdditionalParams="{ SalesOrderType: 'SERVICES' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_OTD')} [RENT]`"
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

import EchartLinesOTD from '@/echarts/raw/EchartLinesOTD.vue'

const localeStore = useLocaleStore()
const { salesOrderType } = storeToRefs(localeStore)

const commonProps = computed(() => ({
  DateType: 'PLAN',
  style: 'height: 400px',
  SerialsBy: 'OrderSite',
  RequestUrl: 'sales-order-line-otd',
  FunctionSearch: useSalesOrderSearch
}))
</script>
