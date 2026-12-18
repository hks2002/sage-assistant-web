<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-11 11:30:21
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
  PN: String
})

// common vars
const { watchList, requestParams } = usePNSearch()
const showLoading = ref(false)

// echart vars
const titleTxt = computed(() => t('S.PURCHASE_COST_HISTORY'))
let eChartOption = {}

// actions
function doUpdate() {
  if (!props.PN) return
  showLoading.value = true

  const params1 = {
    ...requestParams(),
    PN: props.PN
  }

  const params2 = {
    ...requestParams(),
    PN: props.PN,
    Details: 'Y',
    CostType: 'PN'
  }

  let p1 = axiosGetData('/sa-api/data-query/s/sales-order-cost', params1, titleTxt)
  let p2 = axiosGetData('/sa-api/data-query/s/sales-order-cost', params2, titleTxt)

  Promise.all([p1, p2])
    .then(([data1, data2]) => {
      let dataset = []
      let series = []

      let seriesNames = uniq(map(data1, 'OrderSite'))
      let dataBySeries = groupBy(data1, 'OrderSite')

      forEach(seriesNames, (item, index) => {
        dataset[index] = { source: dataBySeries[item] }
        series[index] = {
          ...lineSeries(item, index, 'OrderDate', 'CostWithTax'),
          label: {
            show: true,
            formatter: '{@Cost}\n{@Currency}'
          },
          symbolSize: val => {
            if (val['OrderStatus'] == 'Closed') {
              return 15
            } else {
              return 4
            }
          }
        }
      })

      const headers = [
        'ProjectNO',
        'OrderSite',
        'OrderNO',
        'OrderLine',
        'OrderStatus',
        'OriProjectNO',
        'ProjectQty',
        'CostCurrency',
        'Cost',
        'CostWithTax',
        'ProvideProjectNO',
        'PurchaseSite',
        'PurchaseProjectNO',
        'PurchaseNO',
        'PurchaseLine',
        'PurchasePN',
        'Description',
        'PurchaseDate',
        'SupplierCode',
        'SupplierName',
        'PurchaseQty',
        'ProvideTotalQty',
        'ProvideQty',
        'Unit',
        'LineCurrency',
        'LineNetPrice',
        'LineAmount',
        'LineAmountWithTax',
        'Currency',
        'PurchaseAmount',
        'PurchaseAmountWithTax',
        'Rate'
      ]

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolbox(titleTxt.value, data2, headers),
        grid: [{ left: 60, right: 60 }],
        dataZoom: dataZoom('x'),
        xAxis: xAxisTime,
        yAxis: getYAxis(params1.CurrencyTo),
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
