<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-23 20:47:44
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="accountant"
    style="max-width: 150px"
    search-param="Accountant"
    option-label="AccountantName"
    option-value="AccountantCode"
    popup-content-class="text-secondary"
    input-style="font-weight:bolder;font-size:25px;"
    data-url="/sa-api/data-query/s/accountant-by-like"
    popup-content-style="font-weight:bold;font-size:25px"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.ACCOUNTANT_NAME') })"
  />
</template>
<script setup>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { accountant } = storeToRefs(localeStore)
</script>
