<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-22 21:35:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 11:03:04
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, sumBy, find, forEach, shuffle } from 'lodash-es'
import { onMounted, computed, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { genMonthSerial, genYearSerial } from '@/assets/dateUtils'
import { isFuture } from '@/assets/dateUtils'
import { barSeries, color, gridYAxisLabel, legend, title, toolboxWithZoom, tooltip } from '@/assets/echartsCfg'
import { useLocaleStore } from '@/stores/LocaleStore'

import BaseEchart from '@/echarts/raw/BaseEchart.vue'

const props = defineProps({
  Label: {
    type: String,
    required: true
  },
  FunctionSearch: {
    type: Function,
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
  SumGroupByFields: {
    type: Array,
    required: true
  },
  SumTargetFields: {
    type: String,
    required: true
  },
  SerialsBy: {
    type: String,
    required: true
  }
})

// common vars
const localStore = useLocaleStore()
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
    SumGroupByFields: props.SumGroupByFields.join(','), // 分组字段
    SumTargetFields: props.SumTargetFields // 目标字段
  }
  showLoading.value = true

  axiosGetData(`/sa-api/data-query/s/${props.RequestUrl}`, params, titleTxt)
    .then(data => {
      let dataX =
        localStore.timeInterval === 'MONTH'
          ? genMonthSerial(localStore.dateFrom, localStore.dateTo)
          : genYearSerial(localStore.dateFrom, localStore.dateTo)

      let dataset = []
      let series = []
      let seriesNames = uniq(map(data, props.SerialsBy))
      let dataBySeries = groupBy(data, props.SerialsBy)

      forEach(seriesNames, (seriesName, index) => {
        dataset[index] = { source: dataBySeries[seriesName] }
        series[index] = {
          ...barSeries(seriesName, index, 'Target', props.SumTargetFields),
          label: { verticalAlign: 'middle' }
        }
      })

      forEach(seriesNames, item => {
        let lineData = []
        let stackVal = 0

        dataX.forEach(xVal => {
          if (isFuture(xVal)) {
            lineData.push(null)
            return
          }

          const obj = find(dataBySeries[item], o => {
            return o.Target === xVal
          })
          stackVal = obj ? obj[props.SumTargetFields] + stackVal : stackVal
          lineData.push(stackVal.toFixed(2))
        })

        series.push({
          name: item,
          type: 'line',
          xAxisIndex: 1,
          yAxisIndex: 1,
          data: lineData
        })
      })

      if (seriesNames.length > 1) {
        let lineData = []
        let stackVal = 0
        let dataByEncodeX = groupBy(data, 'Target')

        dataX.forEach(xVal => {
          if (isFuture(xVal)) {
            lineData.push(null)
            return
          }

          const groupData = dataByEncodeX[xVal]
          stackVal = groupData ? sumBy(groupData, props.SumTargetFields) + stackVal : stackVal
          lineData.push(stackVal.toFixed(2))
        })

        series.push({
          name: localStore.site,
          type: 'line',
          xAxisIndex: 1,
          yAxisIndex: 1,
          data: lineData
        })
      }

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: { ...tooltip, trigger: 'axis' },
        color: shuffle(color),
        toolbox: toolboxWithZoom(titleTxt.value, data),
        grid: [
          { left: 80, right: 40, top: 60, bottom: '50%' },
          { left: 80, right: 40, top: '60%', bottom: 10 }
        ],
        xAxis: [
          { gridIndex: 0, type: 'category', data: dataX },
          { gridIndex: 1, type: 'category', data: dataX }
        ],
        yAxis: [gridYAxisLabel(0, 'Lines'), gridYAxisLabel(1, 'Lines')],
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
watch(watchList, () => {
  doUpdate()
})
</script>
