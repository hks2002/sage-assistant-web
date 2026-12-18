<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-28 10:38:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 11:08:13
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, sumBy, forEach, shuffle } from 'lodash-es'
import { onMounted, computed, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { genMonthSerial, genYearSerial } from '@/assets/dateUtils'
import {
  barSeries,
  color,
  yAxisPercent,
  legend,
  lineSeries,
  multiLineFormatter,
  title,
  toolboxWithZoom,
  tooltip
} from '@/assets/echartsCfg'
import { useLocaleStore } from '@/stores/LocaleStore'

import BaseEchart from '@/echarts/raw/BaseEchart.vue'

const props = defineProps({
  DateType: {
    type: String,
    required: true
    //default: 'ACK'
  },
  Label: {
    type: String,
    required: true
    //default: 'PurchaseSite'
  },
  FunctionSearch: {
    type: Function,
    required: true
    //default: 'PurchaseOrderLineOTD'
  },
  AdditionalParams: {
    type: Object,
    required: true
    //default: 'ALL'
  },
  RequestUrl: {
    type: String,
    required: true
    //default: '/purchase-order-line-otd'
  },
  SerialsBy: {
    type: String,
    required: true
    //default: 'bar'
  }
})

// common vars
const localeStore = useLocaleStore()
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
  const dataX =
    localeStore.timeInterval === 'MONTH'
      ? genMonthSerial(localeStore.dateFrom, localeStore.dateTo)
      : genYearSerial(localeStore.dateFrom, localeStore.dateTo)

  axiosGetData(`/sa-api/data-query/s/${props.RequestUrl}`, params, titleTxt)
    .then(data => {
      let dataset = []
      let series = []
      let seriesNames = uniq(map(data, props.SerialsBy))
      let dataBySeries = groupBy(data, props.SerialsBy)

      forEach(seriesNames, (item, index) => {
        dataset[index] = { source: dataBySeries[item] }
        series[index] = {
          ...barSeries(item, index, 'Target', 'AllCnt'),
          gridIndex: 1,
          xAxisIndex: 1,
          yAxisIndex: 1,
          label: { show: false }
        }
      })

      let len = series.length
      forEach(seriesNames, (item, index) => {
        series[len + index] = { ...lineSeries(item, index, 'Target', 'OTD'), label: { show: false } }
      })

      if (seriesNames.length > 1) {
        let lineData = []
        let dataBySumTargets = groupBy(data, 'Target')

        dataX.forEach(target => {
          const dataBySumTarget = dataBySumTargets[target]
          let sumPercent = sumBy(dataBySumTarget, 'OTCnt')
          let sumTotal = sumBy(dataBySumTarget, 'AllCnt')

          let finalPercent = dataBySumTarget ? Math.round((sumPercent * 100) / sumTotal) : null
          lineData.push({
            totalTarget: target,
            sumPercent: sumPercent,
            sumTotal: sumTotal,
            finalPercent: finalPercent
          })
        })
        dataset.push({ source: lineData })

        series.push({
          name: localeStore.site,
          type: 'line',
          smooth: true,
          datasetIndex: dataset.length - 1,
          label: {
            show: false,
            fontSize: '10',
            formatter: '{@finalPercent}'
          },
          tooltip: {
            trigger: 'item',
            formatter: multiLineFormatter
          },
          encode: {
            x: 'totalTarget',
            y: 'finalPercent'
          }
        })
      }

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: { ...tooltip, trigger: 'axis' },
        color: shuffle(color),
        toolbox: toolboxWithZoom(titleTxt.value, data),
        grid: [
          { left: '60', right: '40', top: '60', bottom: '50%' },
          { left: '60', right: '40', top: '60%', bottom: '40' }
        ],
        xAxis: [
          { gridIndex: 0, type: 'category', data: dataX },
          { gridIndex: 1, type: 'category', data: dataX }
        ],
        yAxis: [yAxisPercent, { type: 'value', gridIndex: 1 }],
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
