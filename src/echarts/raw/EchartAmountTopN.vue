<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-22 21:35:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-06 11:08:16
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <base-echart :show-loading="showLoading" :e-chart-option="eChartOption" />
</template>

<script setup vapor>
import { uniq, map, groupBy, sumBy, orderBy, forEach, shuffle } from 'lodash-es'
import { computed, onMounted, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { formatNumber } from '@/assets/dataUtils'
import { color, legend, multiLineFormatter, title, toolboxWithZoom, tooltip } from '@/assets/echartsCfg'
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
  TargetCode: {
    type: String,
    required: true
  },
  TargetName: {
    type: String,
    required: true
  },
  TopN: {
    type: Number,
    default: 10
  },
  Asc: {
    type: Boolean,
    default: false
  },
  ShowWith: {
    type: String,
    default: 'Name'
  },
  SumGroupByFields: {
    type: Array,
    required: true
  },
  SumTargetFields: {
    type: Array,
    required: true
  },
  CurrencyDate: {
    type: String,
    required: true
  },
  BarBy: {
    type: String,
    required: true
  }
})

// common vars
const localeStore = useLocaleStore()
const { watchList, requestParams } = props.FunctionSearch(props.TargetName)
const showLoading = ref(false)

// echart vars
const titleTxt = computed(() => `${props.Label} [${props.TargetName}] Top${props.TopN}`)
let eChartOption = {}

// actions
function doUpdate() {
  const params = {
    ...requestParams(),
    ...props.AdditionalParams,
    CurrencyTo: localeStore.currencyTo, // 转换货币
    CurrencyDate: props.CurrencyDate, // 转换日期
    SumGroupByFields: props.SumGroupByFields.join(','), // 分组字段
    SumTargetFields: props.SumTargetFields.join(','), // 目标字段
    SortByField: localeStore.withTax ? props.SumTargetFields[1] : props.SumTargetFields[0], // 排序字段
    TopN: props.TopN,
    Ascending: props.Asc ? 'Y' : 'N'
  }

  showLoading.value = true

  axiosGetData(`/sa-api/data-query/s/${props.RequestUrl}`, params, titleTxt)
    .then(data => {
      let barSumBy = localeStore.withTax ? String(props.SumTargetFields[1]) : String(props.SumTargetFields[0])
      let categoryBy = props.ShowWith === 'Name' ? props.TargetName : props.TargetCode

      if (!props.Asc) {
        data = orderBy(data, barSumBy, 'asc')
      } else {
        data = orderBy(data, barSumBy, 'desc')
      }

      let items = uniq(map(data, props.BarBy))
      let dataByItems = groupBy(data, props.BarBy)
      const itemLength = items.length

      let dataset = []
      let series = []

      forEach(items, (item, index) => {
        dataset[index] = { source: dataByItems[item] }
        series[index] = {
          name: item,
          type: 'bar',
          datasetIndex: index,
          stack: 'total',
          showBackground: true,
          backgroundStyle: { color: 'rgba(180, 180, 180, 0.2)' },
          colorBy: items.length === 1 ? 'data' : 'series',
          label: {
            show: true,
            verticalAlign: 'middle',
            position: 'right',
            fontSize: '10',
            formatter: params => formatNumber(params.data[barSumBy]) + ' ' + localeStore.currencyTo
          },
          barMaxWidth: 40,
          tooltip: { trigger: 'item', formatter: multiLineFormatter },
          encode: { x: barSumBy, y: categoryBy }
        }
      })

      let categories = uniq(map(data, categoryBy))
      let totalData = []

      if (itemLength > 1) {
        let dataByCategories = groupBy(data, categoryBy)
        forEach(categories, category => {
          const totalCategory = {}
          totalCategory[categoryBy] = category
          totalCategory[barSumBy] = sumBy(dataByCategories[category], barSumBy)
          totalData.push(totalCategory)
        })

        dataset[itemLength] = { source: totalData }
        series[itemLength] = {
          name: localeStore.site,
          type: 'bar',
          datasetIndex: itemLength,
          barMinWidth: 10,
          barMaxWidth: 40,
          showBackground: true,
          backgroundStyle: { color: 'rgba(180, 180, 180, 0.2)' },
          colorBy: items.length === 1 ? 'data' : 'series',
          label: {
            show: true,
            verticalAlign: 'middle',
            position: 'right',
            fontSize: '10',
            formatter: params => formatNumber(params.data[barSumBy]) + ' ' + localeStore.currencyTo
          },
          tooltip: { trigger: 'item', formatter: multiLineFormatter },
          encode: { x: barSumBy, y: categoryBy }
        }

        if (!props.Asc) {
          totalData = orderBy(totalData, barSumBy, 'asc')
        } else {
          totalData = orderBy(totalData, barSumBy, 'desc')
        }
        categories = uniq(map(totalData, categoryBy))
      }

      eChartOption = {
        title: title(titleTxt.value),
        legend: legend,
        tooltip: tooltip,
        color: shuffle(color),
        toolbox: toolboxWithZoom(titleTxt.value, data),
        grid: [{ left: '80', right: '100' }],
        xAxis: {
          type: 'value',
          axisLabel: { formatter: '{value}\n' + localeStore.currencyTo }
        },
        yAxis: {
          type: 'category',
          axisLabel: { fontSize: 10, width: 130, overflow: 'truncate' },
          data: categories
        },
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
