<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 02:25:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-17 14:11:19
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="getPageStyle">
    <div class="row q-gutter-sm q-pa-sm">
      <QBtnGroupDateRange />
      <QInputDateFromTo />
      <div class="q-gutter-sm"> </div>
    </div>
    <div class="row q-col-gutter-sm q-pa-sm" :style="getDomStyle(56)">
      <div class="col-12"> </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { useLayoutStore } from '@/stores/LayoutStore'

import QBtnGroupDateRange from '@/components/QBtnGroup/QBtnGroupDateRange.vue'
import QInputDateFromTo from '@/components/QInput/QInputDateFromTo.vue'

const layoutStore = useLayoutStore()
const { getPageStyle, getDomStyle } = layoutStore
</script>
