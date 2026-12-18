/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-22 12:37:08                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-23 14:50:15                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { map, sortBy } from 'lodash-es'
import { date } from 'quasar'

const { startOfDate, endOfDate, formatDate, addToDate } = date

// 'YYYY-MM-DD' is the server date format
const getLastNYear = n => {
  const nowTimeStamp = Date.now()
  return {
    dateFrom: formatDate(startOfDate(addToDate(nowTimeStamp, { years: -1 * n }), 'year'), 'YYYY-MM-DD'),
    dateTo: formatDate(
      endOfDate(addToDate(nowTimeStamp, { years: n === 0 || n === 1 ? -1 * n : 0 }), 'year'),
      'YYYY-MM-DD'
    )
  }
}

const getLastNMonth = n => {
  const nowTimeStamp = Date.now()
  return {
    dateFrom: formatDate(startOfDate(addToDate(nowTimeStamp, { months: -1 * n }), 'month'), 'YYYY-MM-DD'),
    dateTo: formatDate(endOfDate(addToDate(nowTimeStamp, { months: n === 0 ? 0 : -1 }), 'month'), 'YYYY-MM-DD')
  }
}

const getDateRange = (rangeName, n) => {
  switch (rangeName) {
    case 'lastNMonth':
      return getLastNMonth(n)
    case 'lastNYear':
      return getLastNYear(n)
    default:
      return getLastNYear(n)
  }
}

const getSortedDates = (data, dateField) => {
  return sortBy(map(data, dateField)).toReversed()
}

const getLastNDate = (data, dateField, n) => {
  console.assert(n >= 0, 'n must be greater or equal than 0')

  const sortedDates = getSortedDates(data, dateField)
  const len = sortedDates.length
  let dateVal = date.buildDate({ year: 2000, month: 1, day: 1 })

  if (len === 0) {
    return dateVal
  }

  if (len < n) {
    dateVal = sortedDates[len - 1]
  } else {
    dateVal = sortedDates[n - 1]
  }
  return dateVal
}

const getSiblingDate = (d, n) => {
  return addToDate(d, { days: n })
}

const fmtDate = (dateStr, sourceFmt, targetFmt) => {
  const dateVal = date.extractDate(dateStr, sourceFmt)
  return formatDate(dateVal, targetFmt)
}

const genMonthSerial = (startTxt, endTxt) => {
  const startDate = date.extractDate(startTxt, 'YYYY-MM-DD')
  let endDate = date.extractDate(endTxt, 'YYYY-MM-DD')
  let tmpDate = startDate
  const months = []

  while (tmpDate < endDate) {
    const fmtString = date.formatDate(tmpDate, 'YYYY-MM')
    tmpDate = date.addToDate(tmpDate, { months: 1 })
    months.push(fmtString)
  }
  return months
}

const genYearSerial = (startTxt, endTxt) => {
  const startDate = date.extractDate(startTxt, 'YYYY-MM-DD')
  let endDate = date.extractDate(endTxt, 'YYYY-MM-DD')
  let tmpDate = startDate
  const years = []

  while (tmpDate < endDate) {
    const fmtString = date.formatDate(tmpDate, 'YYYY')
    tmpDate = date.addToDate(tmpDate, { years: 1 })
    years.push(fmtString)
  }
  return years
}

const isFuture = dateTxt => {
  const now = Date.now()

  if (dateTxt.length === 7) {
    return date.extractDate(dateTxt, 'YYYY-MM').getTime() > now
  } else if (dateTxt.length === 4) {
    return date.extractDate(dateTxt, 'YYYY').getTime() > now
  } else {
    return false
  }
}

export { getDateRange, getSortedDates, getLastNDate, getSiblingDate, fmtDate, genMonthSerial, genYearSerial, isFuture }
