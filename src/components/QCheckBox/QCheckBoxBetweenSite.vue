<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-07-27 17:27:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:54:27
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-checkbox
    v-model="betweenSite"
    dense
    toggle-indeterminate
    size="lg"
    true-value="Y"
    false-value="N"
    indeterminate-value="ALL"
    indeterminate-icon="pending"
    :label="$t('S.BETWEEN_SITE')"
  />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

const { betweenSite } = storeToRefs(useLocaleStore())
</script>
