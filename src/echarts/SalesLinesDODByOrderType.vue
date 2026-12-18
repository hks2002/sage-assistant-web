<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-28 11:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-16 16:17:45
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <template v-if="salesOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartLinesDOD
        v-bind="commonProps"
        :AdditionalParams="{ SalesOrderType: salesOrderType }"
        :Label="`${t('S.SALES_ORDER_DOD')} [${salesOrderType}]`"
      />
    </div>
  </template>
  <template v-if="salesOrderType === 'ALL'">
    <div class="col-3">
      <EchartLinesDOD
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_DOD')} [ALL]`"
        :AdditionalParams="{ SalesOrderType: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesDOD
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_DOD')} [NORMAL]`"
        :AdditionalParams="{ SalesOrderType: 'NORMAL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesDOD
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_DOD')} [SERVICES]`"
        :AdditionalParams="{ SalesOrderType: 'SERVICES' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesDOD
        v-bind="commonProps"
        :Label="`${t('S.SALES_ORDER_DOD')} [RENT]`"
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

import EchartLinesDOD from '@/echarts/raw/EchartLinesDOD.vue'

const localeStore = useLocaleStore()
const { salesOrderType } = storeToRefs(localeStore)

const commonProps = computed(() => ({
  DateType: 'PLAN',
  SerialsBy: 'OrderSite',
  style: 'height: 400px',
  RequestUrl: 'sales-order-line-dod',
  FunctionSearch: useSalesOrderSearch
}))
</script>
