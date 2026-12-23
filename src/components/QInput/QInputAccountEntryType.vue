<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-07-30 10:54:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-23 16:24:53
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-input
    v-model="accountEntryType"
    hide-bottom-space
    debounce="1000"
    style="max-width: 130px"
    :readonly="readonly"
    :label="$t('F.EntryType')"
  >
  </q-input>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { ref, inject } from 'vue'

import { useLocaleStore } from '@/stores/LocaleStore'

const readonly = inject('readonly', ref(false))
const localeStore = useLocaleStore()
const { accountEntryType } = storeToRefs(localeStore)
</script>
