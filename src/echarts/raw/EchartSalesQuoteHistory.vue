<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-17 23:24:52
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, sumBy, get, forEach, shuffle } from 'lodash-es'
import { onMounted, computed, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { color, dataZoom, getYAxis, legend, lineSeries, title, toolbox, tooltip, xAxisTime } from '@/assets/echartsCfg'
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
const titleTxt = computed(() => t('S.QUOTES HISTORY'))
let eChartOption = {}

// actions
function doUpdate() {
  if (!props.PN) return
  showLoading.value = true

  const params = {
    ...requestParams(),
    PN: props.PN
  }

  axiosGetData('/sa-api/data-query/s/sales-quote', params, titleTxt)
    .then(data => {
      let dataset = []
      let series = []

      let seriesNames = uniq(map(data, 'SalesSite'))
      let dataBySeries = groupBy(data, 'SalesSite')

      forEach(seriesNames, (item, index) => {
        dataset[index] = { source: dataBySeries[item] }
        series[index] = {
          ...lineSeries(item, index, 'QuoteDate', 'NetPrice'),
          label: {
            show: true,
            formatter: '{@LineNetPrice}\n{@LineCurrency}'
          },
          symbolSize: val => {
            if (val['OrderFlag'] == 2) {
              return 15
            } else {
              return 4
            }
          }
        }
      })

      let dataCountedByItems = []
      forEach(dataBySeries, value => {
        let o = {}
        o['SalesSite'] = get(value[0], 'SalesSite')
        o['Qty'] = sumBy(value, 'Qty')
        dataCountedByItems.push(o)
      })

      dataset.push({ source: dataCountedByItems })
      series.push({
        type: 'pie',
        datasetIndex: dataset.length - 1,
        radius: ['25%', '60%'],
        center: ['88%', '50%'],
        roseType: 'radius',
        startAngle: Math.random() * 360,
        padAngle: 1,
        label: {
          formatter: '{@SalesSite} {@Qty}\n{d}%'
        },
        tooltip: {
          trigger: 'item',
          formatter: p => get(p.data, 'SalesSite') + '<br/>' + 'Qty' + ':' + get(p.data, 'Qty') + '<br/>'
        },
        labelLine: {},
        encode: {
          value: 'Qty'
        }
      })

      const headers = [
        'SalesSite',
        'PN',
        'QuoteNO',
        'QuoteLine',
        'QuoteDate',
        'CustomerCode',
        'CustomerName',
        'OrderFlag',
        'OrderNO',
        'OrderDate',
        'ProjectNO',
        'OriProjectNO',
        'QTY',
        'Unit',
        'LineNetPrice',
        'LineCurrency',
        'NetPrice',
        'Currency',
        'Rate'
      ]

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolbox(titleTxt.value, data, headers),
        grid: [{ left: '60px', right: '25%' }],
        dataZoom: dataZoom('x'),
        xAxis: xAxisTime,
        yAxis: getYAxis(params.CurrencyTo),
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
