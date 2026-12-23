<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-08-06 16:18:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-23 14:53:14
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-checkbox v-model="myAccountEntry" dense :label="$t('S.MY_ACCOUNT_ENTRY')" @update:model-value="changeModel" />
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import { useLocaleStore } from '@/stores/LocaleStore'
import { useUserInfoStore } from '@/stores/UserInfoStore'

const { accountant } = storeToRefs(useLocaleStore())
const { userInfo } = storeToRefs(useUserInfoStore())

const myAccountEntry = ref(false)

const changeModel = val => {
  if (val) {
    accountant.value = userInfo.value?.['sage_code'] || ''
  } else {
    accountant.value = ''
  }
}
</script>
