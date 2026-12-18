<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-17 16:39:06
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="qcCode"
    search-param="QC"
    option-label="QCName"
    option-value="QCCode"
    style="max-width: 150px"
    popup-content-class="text-secondary"
    data-url="/sa-api/data-query/s/qc-by-like"
    input-style="font-weight:bolder;font-size:25px;"
    popup-content-style="font-weight:bold;font-size:25px"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.QC') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { qcCode } = storeToRefs(localeStore)
</script>
