<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-04-21 00:58:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-10 22:29:45
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-btn size="sm" icon="logout" @click="doLogout">
    <q-tooltip>{{ $t('S.EXIT') }}</q-tooltip>
  </q-btn>
</template>
<script setup vapor>
import { useRouter } from 'vue-router'

import { axiosPost } from '@/assets/axiosActions'
import { useUserInfoStore } from '@/stores/UserInfoStore'

const $router = useRouter()
const userInfoStore = useUserInfoStore()

const doLogout = () => {
  userInfoStore.$reset()

  axiosPost('/sa-api/user/logout')
    .catch(error => {
      console.error('Logout error:', error)
    })
    .finally(() => {
      $router.push({ name: 'LoginPage' })
    })
}
</script>
