<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-07 15:20:21
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-header elevated :style="'height:' + pageHeaderHeight + 'px'">
    <q-toolbar :style="'height:' + pageHeaderHeight + 'px'">
      <QBtnToggleLeftDrawer />
      <QBtnNaviHome />
      <q-toolbar-title> {{ $t('S.APP_NAME') }}{{ $route.path }} </q-toolbar-title>
      <div class="q-gutter-xs q-ml-sm row items-center no-wrap">
        <QSelectLanguage />
        <SpanUserInfo />
        <QBtnLogOut />
      </div>
    </q-toolbar>
  </q-header>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLayoutStore } from '@/stores/LayoutStore'

import QBtnLogOut from '@/components/QBtn/QBtnLogOut.vue'
import QBtnNaviHome from '@/components/QBtn/QBtnNaviHome.vue'
import QBtnToggleLeftDrawer from '@/components/QBtn/QBtnToggleLeftDrawer.vue'
import QSelectLanguage from '@/components/QSelect/QSelectLanguage.vue'
import SpanUserInfo from '@/components/Span/SpanUserInfo.vue'

const layoutStore = useLayoutStore()
const { pageHeaderHeight } = storeToRefs(layoutStore)
</script>

<style lang="scss" scoped>
.q-field__native > span {
  color: white;
}
.q-field__append {
  color: white;
}
</style>
