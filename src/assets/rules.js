/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-21 19:14:01                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-21 10:16:33                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

const maxLength = (val, maxLen) => {
  if (val === null || val === undefined || val === '') return true
  return String(val).length <= maxLen || t('S.MAX_LENGTH_VAL', { maxLen })
}

const minLength = (val, minLen) => {
  if (val === null || val === undefined || val === '') return true
  return String(val).length >= minLen || t('S.MIN_LENGTH_VAL', { minLen })
}

const required = val => {
  return (val !== null && val !== undefined && val !== '') || t('S.FIELD_REQUIRED')
}

const isEmail = val => {
  return /^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/.test(val) || t('S.INVALID_EMAIL')
}

const isNumber = val => {
  return /^-?\d+$/.test(val) || t('S.INVALID_NUMBER')
}

const isFloat = val => {
  return /^-?\d+(\.\d+)?$/.test(val) || t('S.INVALID_NUMBER')
}

const isUrl = val => {
  if (val === null || val === undefined || val === '') return true
  return /^(https?:\/\/)?([\da-z.-]+)\.([a-z]{2,6})([/\w.-]*)*\/?$/.test(String(val)) || t('S.INVALID_URL')
}

const isDate = val => {
  if (val === null || val === undefined || val === '') return true
  const str = String(val)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return t('S.INVALID_DATE')
  const [year, month, day] = str.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) || t('S.INVALID_DATE')
}

const isPositiveNumber = val => {
  if (val === null || val === undefined || val === '') return true
  return (/^\d+$/.test(String(val)) && Number(val) > 0) || t('S.INVALID_POSITIVE_NUMBER')
}

const isNonNegativeNumber = val => {
  if (val === null || val === undefined || val === '') return true
  return (/^\d+$/.test(String(val)) && Number(val) >= 0) || t('S.INVALID_NON_NEGATIVE_NUMBER')
}

const isInRange = (val, min, max) => {
  if (val === null || val === undefined || val === '') return true
  const num = Number(val)
  return (!isNaN(num) && num >= min && num <= max) || t('S.INVALID_RANGE', { min, max })
}

const matchesPattern = (val, pattern, errorMsg) => {
  if (val === null || val === undefined || val === '') return true
  return pattern.test(String(val)) || errorMsg || t('S.INVALID_FORMAT')
}

function isEmpty(val) {
  return val == null || (typeof val === 'string' && val.trim() === '')
}

const normalizeCode = val =>
  String(val ?? '')
    .trim()
    .toUpperCase()

const isValidCOC = val => {
  const code = normalizeCode(val)
  const reg1 = /^[A-Z]CC[\d]{6}-[\d]{1,3}$/
  const reg2 = /^[A-Z]DSR[P|C][\d]{6}$/
  const reg3 = /^[A-Z]REP[\d]{7}-[\d]{1,3}$/
  const reg4 = /^[A-Z]RCL[\d]{7}-[\d]{1,3}$/
  return reg1.test(code) || reg2.test(code) || reg3.test(code) || reg4.test(code) || t('S.WRONG_INPUT')
}

const isValidSOA = val => {
  const code = normalizeCode(val)
  const reg1 = /^[A-Z]{3}$/
  const reg2 = /^[A-Z]{3}[\d]{5}$/
  return reg1.test(code) || reg2.test(code) || t('S.WRONG_INPUT')
}

const isValidRA = val => {
  const code = normalizeCode(val)
  const reg = /^[A-Z]RA[\d]{7}$/
  return reg.test(code) || t('S.WRONG_INPUT')
}

const isValidRALines = val => {
  const code = normalizeCode(val)
  const reg = /^[A-Z]RA[\d]{7}$/
  const reg2 = /^[A-Z]RA[\d]{7}-[\d]{4,}$/
  const reg3 = /^[A-Z]RA[\d]{7}-[\d]{4,}-[\d]{4,}$/
  return reg.test(code) || reg2.test(code) || reg3.test(code) || t('S.WRONG_INPUT')
}

const isValidPOSiteDuration = val => {
  const code = normalizeCode(val)
  const reg = /^[A-Z]{3}[\d]{5}-[\d]{8}-[\d]{8}$/
  return reg.test(code) || t('S.WRONG_INPUT')
}

export {
  maxLength,
  minLength,
  required,
  isEmail,
  isNumber,
  isFloat,
  isUrl,
  isDate,
  isPositiveNumber,
  isNonNegativeNumber,
  isInRange,
  matchesPattern,
  isEmpty,
  isValidCOC,
  isValidSOA,
  isValidRA,
  isValidRALines,
  isValidPOSiteDuration
}
