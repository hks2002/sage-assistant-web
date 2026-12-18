<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-24 14:28:30
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="supplierCode"
    search-param="Supplier"
    style="max-width: 150px"
    option-label="SupplierName"
    option-value="SupplierCode"
    popup-content-class="text-secondary"
    data-url="/sa-api/data-query/s/bp-supplier-by-like"
    popup-content-style="font-weight:bold;font-size:25px"
    input-style="font-weight:bolder;font-size:25px;text-transform:uppercase"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.SUPPLIER') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { supplierCode } = storeToRefs(localeStore)
</script>
