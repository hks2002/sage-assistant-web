<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-08-06 16:18:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:54:39
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-checkbox v-model="purchaseOrderLineOpenFlag" dense :label="$t('S.OPEN_STATUS')" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const { purchaseOrderLineOpenFlag } = storeToRefs(useLocaleStore())
</script>
