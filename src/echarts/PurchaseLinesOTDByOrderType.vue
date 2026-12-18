<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-28 11:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-16 17:07:28
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <template v-if="purchaseOrderType !== 'ALL'">
    <div class="col-12-fix">
      <EchartLinesOTD
        v-bind="commonProps"
        :AdditionalParams="{ PurchaseOrderType: purchaseOrderType }"
        :Label="`${t('S.PURCHASE_ORDER_OTD')} [${purchaseOrderType}]`"
      />
    </div>
  </template>
  <template v-if="purchaseOrderType === 'ALL'">
    <div class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.PURCHASE_ORDER_OTD')} [ALL]`"
        :AdditionalParams="{ PurchaseOrderType: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.PURCHASE_ORDER_OTD')} [NORMAL]`"
        :AdditionalParams="{ PurchaseOrderType: 'NORMAL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.PURCHASE_ORDER_OTD')} [TRP]`"
        :AdditionalParams="{ PurchaseOrderType: 'TRP' }"
      />
    </div>
    <div v-if="isChinaSite" class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.PURCHASE_ORDER_OTD')} [E_PORT]`"
        :AdditionalParams="{ PurchaseOrderType: 'E_PORT' }"
      />
    </div>
    <div v-else class="col-3">
      <EchartLinesOTD
        v-bind="commonProps"
        :Label="`${t('S.PURCHASE_ORDER_OTD')} [GENERAL]`"
        :AdditionalParams="{ PurchaseOrderType: 'GENERAL' }"
      />
    </div>
  </template>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { usePurchaseOrderSearch } from '@/assets/usePurchaseOrderSearch'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

import EchartLinesOTD from '@/echarts/raw/EchartLinesOTD.vue'

const localeStore = useLocaleStore()
const { purchaseOrderType, isChinaSite } = storeToRefs(localeStore)

const commonProps = computed(() => ({
  DateType: 'ACK',
  style: 'height: 400px',
  SerialsBy: 'PurchaseSite',
  RequestUrl: 'purchase-order-line-otd',
  FunctionSearch: usePurchaseOrderSearch
}))
</script>
