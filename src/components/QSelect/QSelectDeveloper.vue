<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-23 14:11:39
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="sageDeveloper"
    style="max-width: 150px"
    search-param="Developer"
    option-label="DeveloperName"
    option-value="DeveloperCode"
    popup-content-class="text-secondary"
    input-style="font-weight:bolder;font-size:25px;"
    popup-content-style="font-weight:bold;font-size:25px"
    data-url="/sa-api/data-query/s/sage-developer-by-like"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.DEVELOPER_NAME') })"
  />
</template>
<script setup>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { sageDeveloper } = storeToRefs(localeStore)
</script>
