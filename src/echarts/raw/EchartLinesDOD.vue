<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-28 10:38:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 11:02:52
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, forEach, shuffle } from 'lodash-es'
import { onMounted, computed, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { color, legend, multiLineFormatter, title, toolboxWithZoom, tooltip } from '@/assets/echartsCfg'

import BaseEchart from '@/echarts/raw/BaseEchart.vue'

const props = defineProps({
  DateType: {
    type: String,
    required: true
    //default: 'ORDER'
  },
  Label: {
    type: String,
    required: true
  },
  RequestUrl: {
    type: String,
    required: true
  },
  AdditionalParams: {
    type: Object,
    required: true
    //default: 'ALL'
  },
  FunctionSearch: {
    type: Function,
    required: true
  },
  SerialsBy: {
    type: String,
    required: true
  }
})

// common vars
const { watchList, requestParams } = props.FunctionSearch()
const showLoading = ref(false)

// echart vars
const titleTxt = computed(() => `${props.Label}`)
let eChartOption = {}

// actions
function doUpdate() {
  const params = {
    ...requestParams(),
    ...props.AdditionalParams,
    DateType: props.DateType
  }

  showLoading.value = true

  axiosGetData(`/sa-api/data-query/s/${props.RequestUrl}`, params, titleTxt)
    .then(data => {
      let series = []
      let dataset = []
      let seriesNames = uniq(map(data, props.SerialsBy))
      let dataBySeries = groupBy(data, props.SerialsBy)

      forEach(seriesNames, (item, index) => {
        dataset[index] = { source: dataBySeries[item] }
        series[index] = {
          name: item,
          type: 'scatter',
          label: { show: false },
          tooltip: { trigger: 'item', formatter: multiLineFormatter },
          encode: { x: 'DaysDelay', y: 'Cnt' }
        }
      })

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolboxWithZoom(titleTxt.value, data),
        grid: { left: '60', right: '40' },
        xAxis: { type: 'value', min: 'dataMin', max: 'dataMax', name: 'Days' },
        yAxis: { type: 'value', minInterval: 1 },
        series: series,
        dataset: dataset,
        dataZoom: [{ height: 20 }]
      }
    })
    .finally(() => {
      showLoading.value = false
    })
}

// events
onMounted(() => {
  doUpdate()
})
watch(watchList, () => {
  doUpdate()
})
</script>
