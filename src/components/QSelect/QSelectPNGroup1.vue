<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 18:26:45
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="pnGroup1Code"
    emit-value
    search-param="PNGroup1"
    style="max-width: 150px"
    option-label="PnGroup1Code"
    option-value="PnGroup1Name"
    popup-content-class="text-secondary"
    data-url="/sa-api/data-query/s/pn-group1"
    popup-content-style="font-weight:bold;font-size:25px"
    input-style="font-weight:bolder;font-size:25px;text-transform:uppercase"
    :init-options="true"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.PN_GROUP1') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { pnGroup1Code } = storeToRefs(localeStore)
</script>
