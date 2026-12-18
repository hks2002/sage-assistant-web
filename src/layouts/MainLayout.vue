<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-07 17:24:21
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-layout view="hHh Lpr lFf">
    <PageHeader />

    <!-- mini-to-overlay let the main body size frozen-->
    <q-drawer
      v-model="leftDrawerOpen"
      bordered
      show-if-above
      mini-to-overlay
      :mini="miniState"
      :width="drawerWidth"
      :mini-width="miniDrawerWidth"
      @mouseout="layoutStore.setMiniStatus(true)"
      @mouseover="layoutStore.setMiniStatus(false)"
    >
      <MainMenu />
    </q-drawer>

    <q-page-container>
      <TabPages />
    </q-page-container>

    <PageFooter />
  </q-layout>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLayoutStore } from '@/stores/LayoutStore'

import MainMenu from '@/layouts/MainMenu.vue'
import PageFooter from '@/layouts/PageFooter.vue'
import PageHeader from '@/layouts/PageHeader.vue'
import TabPages from '@/layouts/TabPages.vue'

const layoutStore = useLayoutStore()
const { leftDrawerOpen, miniState, drawerWidth, miniDrawerWidth } = storeToRefs(layoutStore)
</script>
