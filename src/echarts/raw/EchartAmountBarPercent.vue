<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-22 21:35:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 11:10:58
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, sumBy, forEach, shuffle } from 'lodash-es'
import { onMounted, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { formatNum } from '@/assets/dataUtils'
import { title, tooltip, color, legend, toolbox } from '@/assets/echartsCfg'
import { useLocaleStore } from '@/stores/LocaleStore'

import BaseEchart from '@/echarts/raw/BaseEchart.vue'

const props = defineProps({
  Label: {
    type: String,
    required: true
    //default: ''
  },
  FunctionSearch: {
    type: Function,
    required: true
    // default: () => null
  },
  RequestUrl: {
    type: String,
    required: true
    //default: 'purchase-order-line-amount-sum'
  },
  AdditionalParams: {
    type: Array,
    required: true
    // default: 'ALL'
  },
  CurrencyDate: {
    type: String,
    required: true
    //default: 'PurchaseDate'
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
const eChartOption = ref({})

// actions
function doUpdate() {
  showLoading.value = true

  const dataPromise = props.AdditionalParams.map(item => {
    const params = {
      ...requestParams(),
      // @ts-ignore
      ...item,
      CurrencyTo: localeStore.currencyTo, // 转换货币
      CurrencyDate: props.CurrencyDate, // 转换日期
      SumGroupByFields: props.SumGroupByFields.join(','), // 分组字段
      SumTargetFields: props.SumTargetFields.join(',') // 目标字段
    }
    //console.debug(params)

    return axiosGetData(`/sa-api/data-query/s/${props.RequestUrl}`, params, props.Label)
  })

  Promise.all(dataPromise)
    .then(results => {
      const data = []

      results.forEach((rows, index) => {
        // const kv
        const list = rows || []
        list.forEach(row => {
          // @ts-ignore
          data.push({ ...row, OrderType: Object.values(props.AdditionalParams[index])[0] })
        })
      })

      const sumTarget = localeStore.withTax ? String(props.SumTargetFields[0]) : String(props.SumTargetFields[1])

      let seriesNames = uniq(map(data, 'OrderType'))
      let dataBySeries = groupBy(data, 'OrderType')
      let series = []

      // @ts-ignore
      const maxLabelValue = sumBy(data, item => item[sumTarget]).toFixed(0)

      forEach(seriesNames, (item, index) => {
        if (!dataBySeries[item] || dataBySeries[item].length === 0) return

        series[index] = {
          name: item,
          type: 'bar',
          barWidth: 40,
          stack: 'total',
          label: {
            show: true,
            position: 'inside',
            formatter: params => {
              return (
                `${params.seriesName} ${((params.value * 100) / Number(maxLabelValue)).toFixed(0)}%` +
                `\n${formatNum(params.value, 0)}`
              )
            }
          },
          tooltip: {
            trigger: 'item'
          },
          // @ts-ignore
          data: [sumBy(dataBySeries[item], o => o[sumTarget]).toFixed(0)]
        }
      })

      eChartOption.value = {
        title: title(props.Label),
        legend: legend,
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolbox(props.Label, data),
        grid: [{ left: 10, right: 40, top: 30, bottom: 20 }],
        yAxis: { show: false, type: 'category', data: [''] },
        xAxis: {
          type: 'value',
          max: maxLabelValue,
          axisLabel: {
            align: 'right',
            interval: 'auto',
            formatter: value => {
              return value === 0 ? '0' : `${value} ${localeStore.currencyTo}`
            }
          }
        },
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
