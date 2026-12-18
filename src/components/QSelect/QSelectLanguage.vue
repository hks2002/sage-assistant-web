<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-04-04 23:32:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:06:14
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-select
    v-model="locale"
    dense
    borderless
    emit-value
    map-options
    options-dense
    color="primary"
    option-label="label"
    option-value="value"
    :options="langOptions"
  >
    <template #selected-item="{ opt }">
      <q-item dense class="q-pa-none q-pl-md">
        <q-item-section avatar>
          <q-img no-spinner :src="'imgs/' + opt.value + '.png'" />
        </q-item-section>
        <q-item-section class="q-pa-none">
          <q-item-label class="text-white">{{ opt.label }}</q-item-label>
        </q-item-section>
      </q-item>
    </template>

    <template #option="scope">
      <q-item v-bind="scope.itemProps" dense class="q-pa-none q-pl-md">
        <q-item-section avatar>
          <q-img no-spinner :src="'imgs/' + scope.opt.value + '.png'" />
        </q-item-section>
        <q-item-section class="q-pa-none">
          <q-item-label>{{ scope.opt.label }}</q-item-label>
        </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { watch } from 'vue'

import { langOptions, loadLanguage } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { locale } = storeToRefs(localeStore)

watch(locale, langIso => {
  loadLanguage(langIso)
})
</script>
