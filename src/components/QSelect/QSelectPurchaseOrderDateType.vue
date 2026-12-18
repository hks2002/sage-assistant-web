<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 15:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-05 19:32:20
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="purchaseOrderDateType"
    debounce="300"
    style="min-width: 150px"
    :options="['ORDER', 'ACK', 'EXP']"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.PURCHASE_ORDER_DATE_TYPE') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { purchaseOrderDateType } = storeToRefs(localeStore)
</script>
