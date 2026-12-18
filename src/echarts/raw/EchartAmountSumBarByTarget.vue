<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-22 21:35:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 11:03:16
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, sumBy, find, forEach, shuffle } from 'lodash-es'
import { computed, onMounted, ref, watch } from 'vue'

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
    // default: ''
  },
  FunctionSearch: {
    type: Function,
    required: true
    //default: () => null
  },
  RequestUrl: {
    type: String,
    required: true
    // default: 'purchase-order-line-amount-sum'
  },
  AdditionalParams: {
    type: Object,
    required: true
    //default: 'ALL'
  },
  CurrencyDate: {
    type: String,
    required: true
    //default: 'PurchaseDate'
  },
  SerialsBy: {
    type: String,
    required: true
    //default: 'PurchaseSite'
  },
  SumGroupByFields: {
    type: Array,
    required: true
    //default: 'PurchaseSite,Target'
  },
  SumTargetFields: {
    type: Array,
    required: true
    //default: 'PurchaseAmountWithTax,PurchaseAmount'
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
    CurrencyTo: localeStore.currencyTo, // 转换货币
    CurrencyDate: props.CurrencyDate, // 转换日期
    SumGroupByFields: props.SumGroupByFields.join(','), // 分组字段
    SumTargetFields: props.SumTargetFields.join(',') // 目标字段
  }

  showLoading.value = true

  axiosGetData(`/sa-api/data-query/s/${props.RequestUrl}`, params, titleTxt)
    .then(data => {
      let dataset = []
      let series = []
      let seriesNames = uniq(map(data, props.SerialsBy))
      let dataBySeries = groupBy(data, props.SerialsBy)

      const sumTarget = localeStore.withTax ? String(props.SumTargetFields[0]) : String(props.SumTargetFields[1])

      forEach(seriesNames, (seriesName, index) => {
        dataset[index] = { source: dataBySeries[seriesName] }
        series[index] = {
          ...barSeries(
            seriesName,
            index,
            'Target',
            localeStore.withTax ? props.SumTargetFields[0] : props.SumTargetFields[1]
          ),
          label: {
            verticalAlign: 'middle',
            formatter: params => params.data[sumTarget].toFixed(2) + '\n' + localeStore.currencyTo
          }
        }
      })

      let dataX =
        localeStore.timeInterval === 'MONTH'
          ? genMonthSerial(localeStore.dateFrom, localeStore.dateTo)
          : genYearSerial(localeStore.dateFrom, localeStore.dateTo)

      forEach(seriesNames, item => {
        let lineData = []
        let stackVal = 0

        dataX.forEach(xVal => {
          if (isFuture(xVal)) {
            lineData.push(null)
            return
          }

          const obj = find(dataBySeries[item], o => {
            return o['Target'] === xVal
          })

          stackVal = obj ? obj[sumTarget] + stackVal : stackVal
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
          stackVal = groupData ? sumBy(groupData, sumTarget) + stackVal : stackVal
          lineData.push(stackVal.toFixed(2))
        })

        series.push({
          name: localeStore.site,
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
        yAxis: [gridYAxisLabel(0, localeStore.currencyTo), gridYAxisLabel(1, localeStore.currencyTo)],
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
