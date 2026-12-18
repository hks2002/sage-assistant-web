<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:07:22
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="representativeCode"
    style="max-width: 150px"
    search-param="Representative"
    option-label="RepresentativeName"
    option-value="RepresentativeCode"
    popup-content-class="text-secondary"
    input-style="font-weight:bolder;font-size:25px;"
    popup-content-style="font-weight:bold;font-size:25px"
    data-url="/sa-api/data-query/s/representative-by-like"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.REPRESENTATIVE') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { representativeCode } = storeToRefs(localeStore)
</script>
