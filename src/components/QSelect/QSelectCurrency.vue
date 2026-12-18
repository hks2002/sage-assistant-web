<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 15:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:05:53
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="currencyTo"
    debounce="300"
    style="min-width: 100px"
    :label="$t('S.CURRENCY')"
    :options="['USD', 'EUR', 'RMB', 'HKD', 'SGD', 'AED', 'GBP', 'INR', 'MXN', 'MYR', 'QAR', 'SAR']"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'
const localeStore = useLocaleStore()
const { currencyTo } = storeToRefs(localeStore)
</script>
