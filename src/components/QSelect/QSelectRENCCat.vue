<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 15:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-18 15:28:50
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="reNcCategory"
    emit-value
    debounce="300"
    input-debounce="500"
    style="min-width: 180px; width: 180px"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.RE_NC_CATEGORY') })"
    :options="[
      { label: 'ALL', value: 'ALL' },
      { label: 'IQC', value: 'REN' },
      { label: 'FQC', value: 'RFN' },
      { label: 'COMPLAINT', value: 'RCL' }
    ]"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { reNcCategory } = storeToRefs(localeStore)
</script>
