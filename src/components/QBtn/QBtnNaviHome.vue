<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-04-05 22:41:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:53:51
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-btn round size="sm" class="q-mr-xs" @click="pagesStore.goHome">
    <q-avatar dense>
      <q-img src="imgs/logo.svg" style="background-color: white"></q-img>
    </q-avatar>
  </q-btn>
</template>
<script setup vapor>
import { usePagesStore } from '@/stores/PagesStore'
const pagesStore = usePagesStore()
</script>
