<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-10-16 10:45:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 14:05:44
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <div class="col-12-fix">
    <EchartAmountBarPercent v-bind="commonProps" style="height: 120px" />
  </div>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { useDeliverySearch } from '@/assets/useDeliverySearch'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

import EchartAmountBarPercent from '@/echarts/raw/EchartAmountBarPercent.vue'
const localeStore = useLocaleStore()
const { salesOrderType } = storeToRefs(localeStore)

const commonProps = computed(() => ({
  AdditionalParams:
    salesOrderType.value === 'ALL'
      ? [{ SalesOrderType: 'NORMAL' }, { SalesOrderType: 'SERVICES' }, { SalesOrderType: 'RENT' }]
      : [{ SalesOrderType: salesOrderType.value }],
  CurrencyDate: 'OrderDate',
  SumGroupByFields: ['OrderSite', 'Target'],
  SumTargetFields: ['DeliveryAmountWithTax', 'DeliveryAmount'],
  Label: t('S.DELIVERY_AMOUNT'),
  RequestUrl: 'delivery-line-amount-sum',
  FunctionSearch: useDeliverySearch
}))
</script>
