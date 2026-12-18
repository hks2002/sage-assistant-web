<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 10:59:50
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, forEach, shuffle } from 'lodash-es'
import { onMounted, computed, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { color, dataZoom, getYAxis, legend, lineSeries, title, toolbox, tooltip, xAxisTime } from '@/assets/echartsCfg'
import { usePNSearch } from '@/assets/usePNSearch'
import { t } from '@/i18n/i18n'

import BaseEchart from '@/echarts/raw/BaseEchart.vue'

const props = defineProps({
  PN: String,
  BY: String
})

// common vars
const showLoading = ref(false)
const { watchList, requestParams } = usePNSearch()

// echart vars
const titleTxt = computed(() => t('S.RECEIVE_DURATION'))
let eChartOption = {}

// actions
const doUpdate = () => {
  if (!props.PN) return
  showLoading.value = true

  const params = { ...requestParams(), PN: props.PN }

  axiosGetData('/sa-api/data-query/s/purchase-receive', params, titleTxt)
    .then(data => {
      let dataset = []
      let series = []

      let seriesNames = uniq(map(data, props.BY))
      let dataBySeries = groupBy(data, props.BY)

      forEach(seriesNames, (item, index) => {
        dataset[index] = { source: dataBySeries[item] }
        series[index] = {
          ...lineSeries(item, index, 'PurchaseDate', 'Duration'),
          label: {
            show: true,
            formatter: '{@Duration}'
          }
        }
      })

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolbox(titleTxt.value, data),
        grid: [{ left: 60, right: 60 }],
        dataZoom: dataZoom('x'),
        xAxis: xAxisTime,
        yAxis: getYAxis('Duration'),
        dataset: dataset,
        series: series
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

watch(props, () => {
  doUpdate()
})
watch(watchList, () => {
  doUpdate()
})
</script>
