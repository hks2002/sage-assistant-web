<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-07-30 10:54:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-20 12:33:03
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-input
    v-model="dateFrom"
    hide-bottom-space
    debounce="2000"
    style="max-width: 130px"
    :readonly="readonly"
    :mask="dateInputMask"
  >
    <template #prepend>
      <q-icon name="event" class="cursor-pointer">
        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
          <q-date v-model="dateFrom" :mask="dateMask">
            <q-btn v-close-popup flat label="Close" color="primary" />
          </q-date>
        </q-popup-proxy>
      </q-icon>
    </template>
  </q-input>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref, inject } from 'vue'

import { useLocaleStore } from '@/stores/LocaleStore'
const readonly = inject('readonly', ref(false))
const localeStore = useLocaleStore()
const { dateFrom, dateInputMask, dateMask } = storeToRefs(localeStore)
</script>
