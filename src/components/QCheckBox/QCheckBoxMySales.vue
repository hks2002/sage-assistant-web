<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-08-06 16:18:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-17 15:58:19
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-checkbox v-model="mySales" dense :label="$t('S.MY_SALES')" @update:model-value="changeModel" />
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import { useLocaleStore } from '@/stores/LocaleStore'
import { useUserInfoStore } from '@/stores/UserInfoStore'

const { representativeCode } = storeToRefs(useLocaleStore())
const { userInfo } = storeToRefs(useUserInfoStore())

const mySales = ref(false)

const changeModel = val => {
  if (val) {
    representativeCode.value = userInfo.value?.['sage_code'] || ''
  } else {
    representativeCode.value = ''
  }
}
</script>
