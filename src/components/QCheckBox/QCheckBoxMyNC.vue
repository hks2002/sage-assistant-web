<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-08-06 16:18:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-23 14:51:46
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-checkbox v-model="myNC" dense :label="$t('S.MY_NC')" @update:model-value="changeModel" />
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import { useLocaleStore } from '@/stores/LocaleStore'
import { useUserInfoStore } from '@/stores/UserInfoStore'

const { qcCode } = storeToRefs(useLocaleStore())
const { userInfo } = storeToRefs(useUserInfoStore())

const myNC = ref(false)

const changeModel = val => {
  if (val) {
    qcCode.value = userInfo.value?.['sage_code'] || ''
  } else {
    qcCode.value = ''
  }
}
</script>
