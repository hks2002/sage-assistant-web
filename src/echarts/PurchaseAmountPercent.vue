<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-10-13 17:40:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 01:05:14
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

import { usePurchaseOrderSearch } from '@/assets/usePurchaseOrderSearch'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

import EchartAmountBarPercent from '@/echarts/raw/EchartAmountBarPercent.vue'

const localeStore = useLocaleStore()
const { purchaseOrderType } = storeToRefs(localeStore)

const commonProps = computed(() => ({
  AdditionalParams:
    purchaseOrderType.value === 'ALL'
      ? [
          { PurchaseOrderType: 'NORMAL' },
          { PurchaseOrderType: 'TRP' },
          { PurchaseOrderType: 'E_PORT' },
          { PurchaseOrderType: 'GENERAL' }
        ]
      : [{ PurchaseOrderType: purchaseOrderType.value }],
  CurrencyDate: 'PurchaseDate',
  SumGroupByFields: ['PurchaseSite', 'Target'],
  SumTargetFields: ['PurchaseAmount', 'PurchaseAmountWithTax'],
  Label: t('S.PURCHASE_ORDER_AMOUNT'),
  RequestUrl: 'purchase-order-line-amount-sum',
  FunctionSearch: usePurchaseOrderSearch
}))
</script>
