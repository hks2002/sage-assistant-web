<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 15:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-14 10:12:38
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="purchaseOrderType"
    debounce="300"
    style="min-width: 200px; width: 200px"
    :options="['ALL', 'NORMAL', 'TRP', 'E_PORT', 'GENERAL']"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.PURCHASE_ORDER_TYPE') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { purchaseOrderType } = storeToRefs(localeStore)
</script>
