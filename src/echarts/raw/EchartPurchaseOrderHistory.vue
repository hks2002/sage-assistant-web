<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-02 17:23:10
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
  PN: String,
  BY: String
})

// common vars
const showLoading = ref(false)
const { watchList, requestParams } = usePNSearch()

// echart vars
const titleTxt = computed(() => t('S.PURCHASE_HISTORY'))
let eChartOption = {}

// actions
function doUpdate() {
  if (!props.PN) return
  showLoading.value = true

  const params = {
    ...requestParams(),
    PN: props.PN
  }

  axiosGetData('/sa-api/data-query/s/purchase-order', params, titleTxt)
    .then(data => {
      let dataset = []
      let series = []

      let seriesNames = uniq(map(data, String(props.BY)))
      let dataBySeries = groupBy(data, String(props.BY))

      forEach(seriesNames, (item, index) => {
        dataset[index] = { source: dataBySeries[item] }
        series[index] = {
          ...lineSeries(item, index, 'PurchaseDate', 'NetPrice'),
          label: {
            show: true,
            formatter: '{@NetPrice}\n{@Currency}'
          }
        }
      })

      let dataCountedByItems = []
      forEach(dataBySeries, value => {
        let o = {}
        o[String(props.BY)] = get(value[0], String(props.BY))
        o['Qty'] = sumBy(value, 'QTY')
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
          formatter: '{@' + String(props.BY) + '} {@Qty}\n{d}%'
        },
        tooltip: {
          trigger: 'item',
          formatter: p => get(p.data, String(props.BY)) + '<br/>' + 'Qty' + ':' + get(p.data, 'Qty') + '<br/>'
        },
        labelLine: {},
        encode: {
          value: 'Qty'
        }
      })

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolbox(titleTxt.value, data),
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
