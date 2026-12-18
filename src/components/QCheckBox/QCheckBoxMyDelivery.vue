<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-08-06 16:18:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 13:51:25
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-checkbox v-model="myDelivery" dense :label="$t('S.MY_DELIVERY')" @update:model-value="changeDelivery" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import { useLocaleStore } from '@/stores/LocaleStore'
import { useUserInfoStore } from '@/stores/UserInfoStore'

const { logisticsOperatorCode } = storeToRefs(useLocaleStore())
const { userInfo } = storeToRefs(useUserInfoStore())

const myDelivery = ref(false)

const changeDelivery = val => {
  if (val) {
    logisticsOperatorCode.value = userInfo.value?.['sage_code'] || ''
  } else {
    logisticsOperatorCode.value = ''
  }
}
</script>
