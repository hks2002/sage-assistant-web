<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-07-28 21:25:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:54:31
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-checkbox v-model="excludeHK" dense true-value="Y" false-value="N" :label="$t('S.EXCLUDE_HK')" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const { excludeHK } = storeToRefs(useLocaleStore())
</script>
