<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-07-30 10:54:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-24 00:19:45
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-input
    v-model="tableTitle"
    hide-bottom-space
    debounce="1000"
    style="max-width: 200px"
    :readonly="readonly"
    :label="$t('F.TableTitle')"
  >
  </q-input>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { ref, inject } from 'vue'

import { useLocaleStore } from '@/stores/LocaleStore'

const readonly = inject('readonly', ref(false))
const localeStore = useLocaleStore()
const { tableTitle } = storeToRefs(localeStore)
</script>
