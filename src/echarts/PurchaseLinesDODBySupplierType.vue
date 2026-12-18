<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-28 11:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-16 18:52:46
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <div class="col-3">
    <EchartLinesDOD
      v-bind="commonProps"
      :Label="`${t('S.PURCHASE_ORDER_DOD')} [SST]`"
      :AdditionalParams="{ WithSupplier: 'Y', WithSupplierType: 'Y', SupplierType: 'SST' }"
    />
  </div>
  <div class="col-3">
    <EchartLinesDOD
      v-bind="commonProps"
      :Label="`${t('S.PURCHASE_ORDER_DOD')} [PRD]`"
      :AdditionalParams="{ WithSupplier: 'Y', WithSupplierType: 'Y', SupplierType: 'PRD' }"
    />
  </div>
  <div class="col-3">
    <EchartLinesDOD
      v-bind="commonProps"
      :Label="`${t('S.PURCHASE_ORDER_DOD')} [SUB]`"
      :AdditionalParams="{ WithSupplier: 'Y', WithSupplierType: 'Y', SupplierType: 'SUB' }"
    />
  </div>
  <div class="col-3">
    <EchartLinesDOD
      v-bind="commonProps"
      :Label="`${t('S.PURCHASE_ORDER_DOD')} [CPN]`"
      :AdditionalParams="{ WithSupplier: 'Y', WithSupplierType: 'Y', SupplierType: 'CPN' }"
    />
  </div>
</template>

<script setup vapor>
import { computed } from 'vue'

import { usePurchaseOrderSearch } from '@/assets/usePurchaseOrderSearch'
import { t } from '@/i18n/i18n'

import EchartLinesDOD from '@/echarts/raw/EchartLinesDOD.vue'

const commonProps = computed(() => ({
  DateType: 'ACK',
  style: 'height: 400px',
  SerialsBy: 'PurchaseSite',
  RequestUrl: 'purchase-order-line-dod',
  FunctionSearch: usePurchaseOrderSearch
}))
</script>
