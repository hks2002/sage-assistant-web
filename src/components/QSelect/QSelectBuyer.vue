<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-04 18:15:26
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QSelectQueryInput
    v-model="buyerCode"
    search-param="Buyer"
    style="max-width: 150px"
    option-label="BuyerName"
    option-value="BuyerCode"
    popup-content-class="text-secondary"
    data-url="/sa-api/data-query/s/buyer-by-like"
    input-style="font-weight:bolder;font-size:25px;"
    popup-content-style="font-weight:bold;font-size:25px"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.BUYER') })"
  />
</template>
<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

import QSelectQueryInput from '@/components/QSelect/QSelectQueryInput.vue'

const localeStore = useLocaleStore()
const { buyerCode } = storeToRefs(localeStore)
</script>
