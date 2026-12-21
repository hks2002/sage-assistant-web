<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-07-30 10:54:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-21 13:10:30
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-input
    v-model="dateFrom"
    hide-bottom-space
    type="date"
    debounce="1000"
    style="max-width: 130px"
    :readonly="readonly"
  >
  </q-input>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref, inject } from 'vue'

import { useLocaleStore } from '@/stores/LocaleStore'

const readonly = inject('readonly', ref(false))
const localeStore = useLocaleStore()
const { dateFrom } = storeToRefs(localeStore)
</script>
