<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-08-25 09:31:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-30 14:20:17
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-card class="q-pa-none">
    <div :id="props.eChartId" style="width: 100%; height: 100%"></div>
    <q-resize-observer @resize="onResize" />
    <q-inner-loading :showing="props.showLoading">
      <q-spinner-ios size="50px" color="primary" />
    </q-inner-loading>
  </q-card>
</template>

<script setup vapor>
import { cloneDeep } from 'lodash-es'
import { uid } from 'quasar'
import { onBeforeUnmount, onMounted, watch } from 'vue'

import { echarts } from '@/assets/echartsCfg'

const props = defineProps({
  eChartOption: { type: Object, require: true },
  showLoading: { type: Boolean, require: false, default: false },
  eChartId: { type: String, require: false, default: () => uid() }
})

// echart vars
let eChartInstance = null

const doUpdate = () => {
  if (!eChartInstance) return

  const isMaxStatus = document
    .getElementById(props.eChartId)
    ?.parentElement?.parentElement?.classList.contains('col-12')
  const keepFontSizeStatus = document
    .getElementById(props.eChartId)
    ?.parentElement?.parentElement?.classList.contains('col-12-font-size-keep')

  const option = cloneDeep(props.eChartOption) || {}
  option?.series?.forEach(item => {
    if (isMaxStatus) {
      item.label = item.label || {}
      item.label.show = true
      if (!keepFontSizeStatus) {
        item.label.fontSize = 16
      }
    }
  })
  if (Object.prototype.toString.call(option?.xAxis) === '[object Array]') {
    option?.xAxis?.forEach(item => {
      if (isMaxStatus) {
        item.axisLabel = item.axisLabel || {}
        if (!keepFontSizeStatus) {
          item.axisLabel.fontSize = 16
        }
      }
    })
  }
  if (Object.prototype.toString.call(option?.xAxis) === '[object Object]') {
    if (isMaxStatus) {
      option.xAxis.axisLabel = option?.xAxis.axisLabel || {}
      if (!keepFontSizeStatus) {
        option.xAxis.axisLabel.fontSize = 16
      }
    }
  }

  if (Object.prototype.toString.call(option?.yAxis) === '[object Array]') {
    option?.yAxis?.forEach(item => {
      if (isMaxStatus) {
        item.axisLabel = item.axisLabel || {}
        if (!keepFontSizeStatus) {
          item.axisLabel.fontSize = 16
        }
      }
    })
  }
  if (Object.prototype.toString.call(option?.yAxis) === '[object Object]') {
    if (isMaxStatus) {
      option.yAxis.axisLabel = option?.yAxis.axisLabel || {}
      if (!keepFontSizeStatus) {
        option.yAxis.axisLabel.fontSize = 16
      }
    }
  }

  // requestIdleCallback(() => {
  eChartInstance.setOption({ ...option, id: props.eChartId }, true)
  //})
}

const onResize = () => {
  if (!eChartInstance) return
  eChartInstance.resize()
  doUpdate()
}

onMounted(() => {
  eChartInstance = echarts.init(document.getElementById(props.eChartId), null, {
    // height: 'auto',
    // width: 'auto',
    renderer: 'svg'
  })
  doUpdate()
})

onBeforeUnmount(() => {
  if (!eChartInstance) return
  // call dispose to avoid display blank when DOM removed
  eChartInstance.dispose()
})

// watch props.eChartOption only
watch(
  () => props.eChartOption,
  () => {
    // console.info(props.eChartOption)
    doUpdate()
  }
)
</script>
