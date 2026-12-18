<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-07-27 17:31:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:55:01
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-checkbox v-model="withPNOG" dense true-value="Y" false-value="N" :label="$t('S.WITH_PNOG')" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const { withPNOG } = storeToRefs(useLocaleStore())
</script>
