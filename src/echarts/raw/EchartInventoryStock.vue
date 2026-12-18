<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 11:00:57
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, forEach, shuffle } from 'lodash-es'
import { onMounted, computed, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { barSeries, color, legend, title, toolbox, tooltip, yAxis } from '@/assets/echartsCfg'
import { usePNSearch } from '@/assets/usePNSearch'
import { t } from '@/i18n/i18n'

import BaseEchart from '@/echarts/raw/BaseEchart.vue'

const props = defineProps({
  PN: String
})

// common vars
const { watchList, requestParams } = usePNSearch()
const showLoading = ref(false)

// echart vars
const titleTxt = computed(() => t('S.INVENTORY_STOCK'))
let eChartOption = {}

// actions
const doUpdate = () => {
  if (!props.PN) return
  showLoading.value = true

  const params = {
    ...requestParams(),
    PN: props.PN,
    ExcludeHK: 'N'
  }

  axiosGetData('/sa-api/data-query/s/pn-stock-info', params, titleTxt)
    .then(data => {
      let dataset = []
      let series = []
      let seriesNames = uniq(map(data, 'PN'))
      let dataBySeries = groupBy(data, 'PN')

      forEach(seriesNames, (item, index) => {
        dataset[index] = { source: dataBySeries[item] }
        series[index] = barSeries(item, index, 'StockSite', 'Qty')
      })

      let categories = uniq(map(data, 'StockSite'))

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolbox(titleTxt.value, data),
        grid: { bottom: 40, right: 40, left: 40 },
        xAxis: { type: 'category', data: categories },
        yAxis: yAxis(1),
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
