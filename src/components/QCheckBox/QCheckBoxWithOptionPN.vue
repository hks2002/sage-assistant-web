<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-07-27 17:27:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:54:56
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-checkbox v-model="withOptionPN" dense true-value="Y" false-value="N" :label="$t('S.WITH_OPTION_PN')" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const { withOptionPN } = storeToRefs(useLocaleStore())
</script>
