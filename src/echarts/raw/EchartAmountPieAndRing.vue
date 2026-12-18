<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-22 21:35:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-20 00:32:18
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, sumBy, orderBy, shuffle } from 'lodash-es'
import { computed, onMounted, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { color, legend, multiLineFormatter, title, toolboxWithZoom, tooltip } from '@/assets/echartsCfg'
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
  TargetCode: {
    type: String,
    required: true
  },
  TargetName: {
    type: String,
    required: true
  },
  CurrencyDate: {
    type: String,
    required: true
    //default: 'PurchaseDate'
  },
  PieBy: {
    type: String,
    required: true
    //default: 'PurchaseSite'
  },
  RingBy: {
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
const { watchList, requestParams } = props.FunctionSearch(props.TargetName)
const showLoading = ref(false)

// echart vars
const titleTxt = computed(() => `${props.Label}[${props.TargetName}]`)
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
      let amountSumByField = localeStore.withTax ? String(props.SumTargetFields[0]) : String(props.SumTargetFields[1])

      let dataset = []
      let series = []

      let pieItems = uniq(map(data, props.PieBy))
      let dataByPieItems = groupBy(data, props.PieBy)
      let pieData = []

      pieItems.forEach(item => {
        pieData.push({ name: item, value: sumBy(dataByPieItems[item], amountSumByField) })
      })

      series.push({
        type: 'pie',
        radius: ['0%', '30%'],
        center: ['50%', '60%'],
        roseType: false,
        label: {
          show: true,
          position: 'inside',
          fontSize: 10,
          formatter: '{b}\n{d}%'
        },
        data: pieData
      })

      let ringItems = uniq(map(data, props.RingBy))
      let dataByRingItems = groupBy(data, props.RingBy)
      let ringData = []

      ringItems.forEach(item => {
        let o = {}
        o[props.RingBy] = dataByRingItems[item][0][props.RingBy]
        o[amountSumByField] = sumBy(dataByRingItems[item], amountSumByField)
        ringData.push(o)
      })

      const TOP_RING_ITEMS = 10
      const OTHER_LABEL = '...'
      let sortedRingData = orderBy(ringData, amountSumByField, 'desc')
      let limitedRingData

      if (sortedRingData.length <= TOP_RING_ITEMS) {
        limitedRingData = sortedRingData
      } else {
        let topItems = sortedRingData.slice(0, TOP_RING_ITEMS)
        let restItems = sortedRingData.slice(TOP_RING_ITEMS)
        let otherSum = sumBy(restItems, amountSumByField)
        if (otherSum > 0) {
          let otherItem = {}
          otherItem[props.RingBy] = OTHER_LABEL
          otherItem[amountSumByField] = otherSum
          topItems.push(otherItem)
        }
        limitedRingData = topItems
      }

      dataset[1] = { source: limitedRingData }
      series[1] = {
        type: 'pie',
        radius: ['35%', '60%'],
        center: ['50%', '60%'],
        roseType: 'radius',
        datasetIndex: 1,
        encode: {
          itemName: props.RingBy,
          value: amountSumByField,
          tooltip: amountSumByField
        },
        startAngle: Math.random() * 360,
        padAngle: 1,
        itemStyle: {
          borderRadius: 4
        },
        label: {
          show: true,
          formatter: function (params) {
            return (
              params.name +
              '\n' +
              params.percent +
              '% ' +
              Number(params.value[amountSumByField]).toFixed(0) +
              ' ' +
              localeStore.currencyTo
            )
          }
        },
        tooltip: {
          trigger: 'item',
          formatter: multiLineFormatter
        }
      }

      ringItems = uniq(map(dataset[1].source, props.RingBy))

      eChartOption = {
        title: title(titleTxt.value),
        legend: [
          { ...legend, type: 'scroll', data: pieItems },
          { ...legend, type: 'scroll', top: 40, data: ringItems }
        ],
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolboxWithZoom(titleTxt.value, data),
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
