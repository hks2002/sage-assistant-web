<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 15:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:07:30
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="salesOrderDateType"
    debounce="300"
    style="min-width: 220px"
    :options="['ORDER', 'REQUEST', 'PLAN']"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.SALES_ORDER_DATE_TYPE') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { salesOrderDateType } = storeToRefs(localeStore)
</script>
