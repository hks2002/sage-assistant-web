<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-07-17 18:39:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:07:27
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-select
    v-model="requestLimitN"
    dense
    borderless
    emit-value
    options-dense
    color="primary"
    :options="requestLimitNOptions"
    :label="$t('S.REQUEST_LIMIT_N')"
  >
  </q-select>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { usePaginationStore } from '@/stores/PaginationStore'
const paginationStore = usePaginationStore()
const { requestLimitN, requestLimitNOptions } = storeToRefs(paginationStore)
</script>
