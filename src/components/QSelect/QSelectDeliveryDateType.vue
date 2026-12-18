<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 15:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 14:27:03
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="deliveryDateType"
    debounce="300"
    style="min-width: 220px"
    :options="['SHIP', 'PLAN']"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.DELIVERY_DATE_TYPE') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { deliveryDateType } = storeToRefs(localeStore)
</script>
