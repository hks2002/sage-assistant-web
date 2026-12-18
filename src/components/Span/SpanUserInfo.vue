<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-04-05 14:55:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-29 15:10:09
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <span class="q-mx-none">
    <q-icon size="32px" name="person" />{{ userInfo['full_name'] + ' <' + userInfo['email'] + '>' }}
  </span>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import { useUserInfoStore } from '@/stores/UserInfoStore'

const userInfoStore = useUserInfoStore()
const { userInfo } = storeToRefs(userInfoStore)
const $router = useRouter()

onMounted(() => {
  if (!userInfo.value['login_name']) {
    $router.push({ name: 'LoginPage' })
  }
})
</script>
