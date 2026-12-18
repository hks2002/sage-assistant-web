import { Screen } from 'quasar'
/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-21 19:01:48                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:47:57                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { utils, writeFileXLSX } from 'xlsx'

const jsonToMultiLine = jsonObj => {
  let s = '<table>'
  for (const key in jsonObj) {
    s += '<tr><td>' + key + ':</td><td>' + jsonObj[key] + '</tr>'
  }
  s += '</table>'
  return s
}

const jsonToTable = (title, jsonData, headers) => {
  if (jsonData.length === 0) return ''
  if (!headers) headers = Object.keys(jsonData[0])

  let tableHeight = '400px'
  if (Screen.gt.lg) {
    tableHeight = '900px'
  } else if (Screen.gt.md) {
    tableHeight = '700px'
  } else if (Screen.gt.sm) {
    tableHeight = '600px'
  } else if (Screen.gt.xs) {
    tableHeight = '500px'
  }

  let table = `<div style="height: ${tableHeight}; overflow: auto;" class="q-markup-table q-table__container q-table__card q-table--horizontal-separator q-table--dense q-table--no-wrap q-pa-none"><table class="q-table">`
  table += `<thead style="position: sticky; top: 0px; z-index: 1;">`
  table += `<tr><th colspan="${headers.length}" style="padding: 0px;" class="bg-white text-primary">`
  table += `<div class="q-toolbar row no-wrap items-center text-primary shadow-2"><div class="q-toolbar__title ellipsis">${title}</div></div>`
  table += `</th></tr>`
  table += `<tr class="bg-primary text-white text-left">`
  for (let i = 0, l = headers.length; i < l; i++) {
    table += `<th>${headers[i]}</th>`
  }
  table += `</tr></thead><tbody>`

  const groupColors = ['', 'bg-grey-4']
  let currentVal
  let colorIndex = -1
  let hasPrev = false
  for (let i2 = 0, l2 = jsonData.length; i2 < l2; i2++) {
    const firstVal = jsonData[i2][headers[0]]
    if (!hasPrev || firstVal !== currentVal) {
      colorIndex = (colorIndex + 1) % groupColors.length
      currentVal = firstVal
      hasPrev = true
    }
    table += `<tr class="${groupColors[colorIndex]}">`

    for (let i3 = 0, l3 = headers.length; i3 < l3; i3++) {
      table += `<td style="white-space: nowrap">${jsonData[i2][headers[i3]]}</td>`
    }
    table += `</tr>`
  }
  table += `</tbody></table><div>`
  return table
}

const jsonToExcel = (fileName, sheetName, jsonData, sortedHeaders) => {
  if (jsonData.length === 0) return

  const sortedJsonData = []
  for (let i = 0, l2 = jsonData.length; i < l2; i++) {
    const headers = sortedHeaders ? sortedHeaders : Object.keys(jsonData[i])
    const obj = {}
    for (let j = 0, l3 = headers.length; j < l3; j++) {
      obj[headers[j]] = jsonData[i][headers[j]]
    }
    sortedJsonData.push(obj)
  }

  const workBook = utils.book_new()
  const workSheet = utils.json_to_sheet(sortedJsonData)

  utils.book_append_sheet(workBook, workSheet, sheetName.slice(0, 30))
  writeFileXLSX(workBook, fileName.replace(/[\\/?*]:/g, '_') + '.xlsx')
}

const tableToExcel = (tableId, fileName, sheetName) => {
  const workBook = utils.table_to_book(document.getElementById(tableId), {
    sheet: sheetName.slice(0, 30)
  })
  writeFileXLSX(workBook, fileName.replace(/[\\/?*]:/g, '_') + '.xlsx')
}

const expandTableToExcel = (tableId, fileName, sheetName) => {
  const dom = document.getElementById(tableId)
  if (!dom) return

  const trs = dom.querySelectorAll('tr')
  let expandHeaderSet = false
  let oriHeaderLength = 0

  for (let i = 0, l = trs.length; i < l; i++) {
    if (trs[i].childNodes.length === 3) {
      const td3 = trs[i].childNodes[2]
      // @ts-ignore
      const subTrs = td3.querySelectorAll('tr')

      if (!expandHeaderSet) {
        oriHeaderLength = trs[0].childNodes.length
        const ths = subTrs[0].querySelectorAll('th')
        for (let i2 = 0, l2 = ths.length; i2 < l2; i2++) {
          trs[0].appendChild(ths[i2])
        }
        expandHeaderSet = true
      }

      for (let i2 = 1, l2 = subTrs.length; i2 < l2; i2++) {
        const newTr = document.createElement('tr')
        for (let i3 = 0, l3 = oriHeaderLength; i3 < l3; i3++) {
          const newTd = document.createElement('td')
          newTr.appendChild(newTd)
        }

        const tds = subTrs[i2].querySelectorAll('td')
        for (let i3 = 0, l3 = tds.length; i3 < l3; i3++) {
          newTr.appendChild(tds[i3])
        }

        trs[i].parentElement?.insertBefore(newTr, trs[i])
      }

      td3.parentElement?.remove()
    }
  }

  const workBook = utils.table_to_book(dom, { sheet: sheetName })
  writeFileXLSX(workBook, fileName.replace(/[\\/?*]:/g, '_') + '.xlsx')
}

const formatNumber = num => {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B'
  } else if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  } else {
    return num.toFixed(1).toString()
  }
}

const formatNum = (v, len = 2) => {
  if (v == null) return ''
  return new Intl.NumberFormat('zh-CN', {
    minimumFractionDigits: len,
    maximumFractionDigits: len
  }).format(v)
}

export { expandTableToExcel, jsonToExcel, jsonToMultiLine, jsonToTable, tableToExcel, formatNumber, formatNum }
