/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-09-04 22:38:11                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-02 17:13:49                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { BarChart, LineChart, PieChart, SankeyChart, ScatterChart } from 'echarts/charts'
import {
  DatasetComponent,
  DataZoomComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent
} from 'echarts/components'
import * as echarts from 'echarts/core'
import { SVGRenderer } from 'echarts/renderers'
import { Dialog, date, Screen } from 'quasar'

import { jsonToExcel, jsonToMultiLine, jsonToTable } from '@/assets/dataUtils'

echarts.use([
  SVGRenderer,
  GridComponent,
  ToolboxComponent,
  DatasetComponent,
  DataZoomComponent,
  GraphicComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  BarChart,
  LineChart,
  PieChart,
  ScatterChart,
  SankeyChart
])

const color = [
  '#40a9ff',
  '#ff7875',
  '#95de64',
  '#b37feb',
  '#ffc069',
  '#3ba272',
  '#ff4d4f',
  '#73c0de',
  '#fac840',
  '#9254de',
  '#fc8452',
  '#36cfc9',
  '#fff566',
  '#ea7ccc',
  '#ff7a45',
  '#5470c6',
  '#73d13d',
  '#f759ab',
  '#d8a12b',
  '#85a5ff',
  '#67c73a',
  '#ffc53d',
  '#597ef7',
  '#a3c930',
  '#ee6666',
  '#43ada6',
  '#ccba17',
  '#ff9c6e',
  '#9a60b4',
  '#69c0ff',
  '#ffa940',
  '#8ea734',
  '#ff85c0'
]

const title = (titleTxt, subtitle) => {
  return {
    text: titleTxt,
    textStyle: {
      fontSize: 14
    },
    subtext: subtitle,
    subtextStyle: {
      fontSize: 10
    },
    left: 'center',
    top: 'top'
  }
}

const legend = {
  left: 10,
  top: 20,
  itemGap: 5,
  itemWidth: 14,
  itemHeight: 14
}

const tooltip = {
  backgroundColor: 'rgba(255,255,255,0.8)',
  borderWidth: '1',
  extraCssText: 'box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);',
  textStyle: {
    fontStyle: 'normal',
    fontFamily: 'Arial',
    fontSize: 10,
    lineHeight: 10
  },
  confine: true
}

const multiLineFormatter = params => jsonToMultiLine(params.data)

const xAxisTime = {
  type: 'time',
  splitLine: {
    show: true
  },
  axisLabel: {
    show: true,
    showMaxLabel: true,
    showMinLabel: true,
    formatter: '{MM}-{dd}\n{yyyy}'
  }
}

const yAxisPercent = {
  type: 'value',
  min: 0,
  max: 100,
  nameLocation: 'start',
  axisLabel: {
    formatter: '{value} %'
  }
}

const yAxisDays = {
  type: 'value',
  min: 0,
  max: function (value) {
    if (isNaN(value.max)) {
      return 90
    } else {
      return null
    }
  },
  minInterval: 1,
  axisLabel: {
    formatter: '{value}'
  }
}

const yAxis = minInterval => {
  return {
    min: 0,
    max: value => {
      if (isNaN(value.max)) {
        return minInterval * 10
      } else {
        return null
      }
    },
    minInterval: minInterval
  }
}

const yAxisLabel = (axisLabel, minInterval) => {
  return {
    ...yAxis(minInterval),
    name: axisLabel,
    nameLocation: 'center'
  }
}

const gridYAxis = (gridIndex, axisLabel, minInterval) => {
  return {
    gridIndex,
    ...yAxis(minInterval)
  }
}

const gridYAxisLabel = (gridIndex, axisLabel, minInterval) => {
  return {
    gridIndex,
    ...yAxisLabel(axisLabel, minInterval)
  }
}

const dataZoom = (axises, xStartValue, yStartValue) => {
  const dataZooms = []
  if (axises.toLowerCase().indexOf('x') > -1) {
    if (typeof xStartValue === 'string' || typeof xStartValue === 'number') {
      dataZooms.push({
        type: 'slider',
        height: 15,
        bottom: 5,
        startValue: xStartValue,
        end: 100,
        xAxisIndex: [0],
        yAxisIndex: [0]
      })
    } else {
      dataZooms.push({
        type: 'slider',
        height: 15,
        bottom: 5,
        start: 0,
        end: 100,
        xAxisIndex: [0],
        yAxisIndex: [0]
      })
    }

    dataZooms.push({
      type: 'inside',
      xAxisIndex: [0]
    })
  }
  if (axises.toLowerCase().indexOf('y') > -1) {
    if (typeof yStartValue === 'string' || typeof yStartValue === 'number') {
      dataZooms.push({
        type: 'slider',
        width: 10,
        startValue: yStartValue,
        end: 100,
        xAxisIndex: [0],
        yAxisIndex: [0]
      })
    } else {
      dataZooms.push({
        type: 'slider',
        width: 10,
        startValue: 0,
        end: 100,
        xAxisIndex: [0],
        yAxisIndex: [0]
      })
    }

    dataZooms.push({
      type: 'inside',
      yAxisIndex: [0]
    })
  }

  return dataZooms
}

const toolbox = (titleTxt, data, headers) => {
  return {
    itemGap: 4,
    orient: 'vertical',
    feature: {
      myDataView: {
        show: true,
        title: 'Data',
        icon: 'path://M17.5,17.3H33 M17.5,17.3H33 M45.4,29.5h-28 M11.5,2v56H51V14.8L38.4,2H11.5z M38.4,2.2v12.7H51 M45.4,41.7h-28',
        onclick: () => {
          Dialog.create({
            message: jsonToTable(titleTxt, data, headers),
            html: true,
            fullWidth: true,
            fullHeight: true,
            ok: {
              icon: 'fas fa-sign-out-alt',
              color: 'primary'
            }
          })
            .onOk(() => {})
            .onCancel(() => {})
            .onDismiss(() => {})
        }
      },
      saveAsImage: {
        show: true
      },
      myDownload: {
        show: true,
        title: 'Download',
        icon: 'path://M4.7,22.9L29.3,45.5L54.7,23.4M4.6,43.6L4.6,58L53.8,58L53.8,43.6M29.2,45.1L29.2,0M4.7,35.9L29.3,45.5L54.7,35.4',
        onclick: () => {
          const timeStamp = Date.now()
          const formattedString = date.formatDate(timeStamp, 'YYYY-MM-DD')
          jsonToExcel(titleTxt, formattedString, data, headers)
        }
      }
    }
  }
}

const toolboxWithZoom = (titleTxt, data, headers) => {
  return {
    itemGap: 4,
    orient: 'vertical',
    feature: {
      myMaximize: {
        show: true,
        title: 'Maximize',
        icon: 'M 0 0 L 10 0 L 10 10 L 0 10 L 0 0',
        onclick: e => {
          const eChartId = e.option?.id
          if (!eChartId) return

          const parentElement = document.getElementById(eChartId)?.parentElement
          const parentParentElement = parentElement?.parentElement
          if (!parentElement) return

          if (Screen.gt.lg) {
            parentElement.style.height = '1440px'
          } else if (Screen.gt.md) {
            parentElement.style.height = '1200px'
          } else if (Screen.gt.sm) {
            parentElement.style.height = '1080px'
          } else if (Screen.gt.xs) {
            parentElement.style.height = '800px'
          } else {
            parentElement.style.height = '600px'
          }

          parentParentElement?.classList.add('col-12')
        }
      },
      myMinimize: {
        show: true,
        title: 'Minimize',
        icon: 'M 2 2 L 2 8 L 8 8 L 8 2 L 2 2 M 10 10 L 10 7 M 10 10 L 7 10',
        onclick: e => {
          const eChartId = e.option?.id
          if (!eChartId) return

          const parentElement = document.getElementById(eChartId)?.parentElement
          const parentParentElement = parentElement?.parentElement
          if (!parentElement) return

          parentElement.style.height = '400px'
          parentParentElement?.classList.remove('col-12')
        }
      },
      ...toolbox(titleTxt, data, headers).feature
    }
  }
}

const lineSeries = (name, index, encodeX, encodeY) => {
  return {
    name: name,
    type: 'line',
    smooth: true,
    datasetIndex: index,
    label: {
      show: true,
      position: 'bottom',
      formatter: '{@' + encodeY + '}'
    },
    tooltip: {
      trigger: 'item',
      formatter: multiLineFormatter
    },
    encode: {
      x: encodeX,
      y: encodeY
    }
  }
}

const barSeries = (name, index, encodeX, encodeY) => {
  return {
    name: name,
    type: 'bar',
    datasetIndex: index,
    label: {
      show: true,
      verticalAlign: 'middle',
      position: '',
      formatter: '{@' + encodeY + '}'
    },
    stack: 'total',

    tooltip: {
      trigger: 'item',
      formatter: multiLineFormatter
    },
    encode: {
      x: encodeX,
      y: encodeY
    }
  }
}

const getYAxis = yAxisName => {
  switch (yAxisName) {
    case 'Duration':
      return yAxisDays
    default:
      return yAxisLabel(yAxisName)
  }
}

export {
  echarts,
  color,
  dataZoom,
  legend,
  title,
  toolbox,
  toolboxWithZoom,
  tooltip,
  xAxisTime,
  yAxis,
  yAxisLabel,
  gridYAxis,
  gridYAxisLabel,
  yAxisPercent,
  yAxisDays,
  multiLineFormatter,
  lineSeries,
  barSeries,
  getYAxis
}
