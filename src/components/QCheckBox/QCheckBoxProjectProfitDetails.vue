<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-08-06 16:18:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-13 10:10:58
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-checkbox v-model="profitDetails" dense true-value="Y" false-value="N" :label="$t('S.PROFIT_DETAILS')" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const { profitDetails } = storeToRefs(useLocaleStore())
</script>
