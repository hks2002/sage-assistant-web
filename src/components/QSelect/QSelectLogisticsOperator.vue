<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 13:50:52
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="logisticsOperatorCode"
    style="max-width: 150px"
    search-param="LogisticsOperator"
    option-label="LogisticsOperatorName"
    option-value="LogisticsOperatorCode"
    popup-content-class="text-secondary"
    input-style="font-weight:bolder;font-size:25px;"
    popup-content-style="font-weight:bold;font-size:25px"
    data-url="/sa-api/data-query/s/logistics-operator-by-like"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.LOGISTICS_OPERATOR') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { logisticsOperatorCode } = storeToRefs(localeStore)
</script>
