<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 15:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:07:33
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="salesOrderType"
    debounce="300"
    style="min-width: 180px; width: 180px"
    :options="['ALL', 'NORMAL', 'SERVICES', 'RENT']"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.SALES_ORDER_TYPE') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { salesOrderType } = storeToRefs(localeStore)
</script>
