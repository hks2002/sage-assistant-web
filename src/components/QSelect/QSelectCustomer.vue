<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:05:45
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="customerCode"
    search-param="Customer"
    style="max-width: 150px"
    option-label="CustomerName"
    option-value="CustomerCode"
    popup-content-class="text-secondary"
    input-style="font-weight:bolder;font-size:25px"
    data-url="/sa-api/data-query/s/bp-customer-by-like"
    popup-content-style="font-weight:bold;font-size:25px"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.CUSTOMER') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { customerCode } = storeToRefs(localeStore)
</script>
