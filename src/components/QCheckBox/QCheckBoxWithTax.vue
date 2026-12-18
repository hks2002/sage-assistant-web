<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-08-06 16:18:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:55:05
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-checkbox v-model="withTax" dense :label="$t('S.WITH_TAX')" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const { withTax } = storeToRefs(useLocaleStore())
</script>
