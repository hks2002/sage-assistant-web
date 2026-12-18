<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 18:26:52
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="pnGroup3Code"
    emit-value
    search-param="PNGroup3"
    style="max-width: 150px"
    option-label="PnGroup3Code"
    option-value="PnGroup3Name"
    popup-content-class="text-secondary"
    data-url="/sa-api/data-query/s/pn-group3"
    popup-content-style="font-weight:bold;font-size:25px"
    input-style="font-weight:bolder;font-size:25px;text-transform:uppercase"
    :init-options="true"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.PN_GROUP3') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { pnGroup3Code } = storeToRefs(localeStore)
</script>
