<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-07-28 17:29:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:54:53
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-checkbox v-model="withCSPN" dense true-value="Y" false-value="N" :label="$t('S.WITH_CSPN')" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const { withCSPN } = storeToRefs(useLocaleStore())
</script>
