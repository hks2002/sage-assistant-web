/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-21 18:58:31                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:47:48                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import axios from 'axios'
import { Notify } from 'quasar'

import { t } from '@/i18n/i18n'

const axiosGet = async (url, params, auth) => {
  const requestCfg = auth === null ? { method: 'get', url, params } : { method: 'get', url, params, auth }
  return axios.request(requestCfg).then(respData => respData)
}

const axiosGetData = async (url, params, entity) => {
  return axiosGet(url, params)
    .then(val => {
      return val?.data || []
    })
    .catch(err => {
      // already notified by axios interceptor, e.g. timeout
      if (err?.notified) return []
      Notify.create({
        type: 'fail',
        message: t('S.GET') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.FAILED')
      })
    })
}

const axiosPost = async (url, data, auth) => {
  const requestCfg = auth === null ? { method: 'post', url, data } : { method: 'post', url, data, auth }
  return axios.request(requestCfg).then(respData => respData)
}

const axiosDelete = async (url, params, entity) => {
  if (Object.keys(params).length === 0) {
    Notify.create({ type: 'warn', message: t('S.AT_LEAST_ONE') })
    return Promise.reject('Params length equal 0')
  } else {
    return axios
      .request({ method: 'delete', url, params })
      .then(val => {
        Notify.create({
          type: 'success',
          message: t('S.DELETE') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.SUCCESS')
        })
        return val
      })
      .catch(e => {
        Notify.create({
          type: 'fail',
          message: t('S.DELETE') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.FAILED')
        })
        return Promise.reject(e)
      })
  }
}

const axiosUnassign = async (url, params, entity) => {
  if (Object.keys(params).length === 0) {
    Notify.create({ type: 'warn', message: t('S.AT_LEAST_ONE') })
    return Promise.reject('Params length equal 0')
  } else {
    return axios
      .request({ method: 'delete', url, params })
      .then(val => {
        Notify.create({
          type: 'success',
          message: t('S.UNASSIGN') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.SUCCESS')
        })
        return val
      })
      .catch(e => {
        Notify.create({
          type: 'fail',
          message: t('S.UNASSIGN') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.FAILED')
        })
        return Promise.reject(e)
      })
  }
}

const axiosCreate = async (url, data, entity) => {
  if (Object.keys(data).length === 0) {
    Notify.create({ type: 'warn', message: t('S.CAN_NOT_BE_EMPTY') })
    return Promise.reject('Data cannot be empty')
  } else {
    return axios
      .request({ method: 'post', url, data })
      .then(val => {
        Notify.create({
          type: 'success',
          message: t('S.CREATE') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.SUCCESS')
        })
        return val
      })
      .catch(e => {
        Notify.create({
          type: 'fail',
          message: t('S.CREATE') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.FAILED')
        })
        return Promise.reject(e)
      })
  }
}

const axiosAssign = async (url, data, entity) => {
  if (Object.keys(data).length === 0) {
    Notify.create({ type: 'warn', message: t('S.CAN_NOT_BE_EMPTY') })
    return Promise.reject('Data cannot be empty')
  } else {
    return axios
      .request({ method: 'post', url, data })
      .then(val => {
        Notify.create({
          type: 'success',
          message: t('S.ASSIGN') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.SUCCESS')
        })
        return val
      })
      .catch(e => {
        Notify.create({
          type: 'fail',
          message: t('S.ASSIGN') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.FAILED')
        })
        return Promise.reject(e)
      })
  }
}

const axiosModify = async (url, data, entity) => {
  if (Object.keys(data).length === 0) {
    Notify.create({ type: 'warn', message: t('S.CAN_NOT_BE_EMPTY') })
    return Promise.reject('Data cannot be empty')
  } else if (Object.keys(data)[0] === '0') {
    Notify.create({ type: 'warn', message: t('S.MUST_ONLY_ONE') })
    return Promise.reject('Must only one record')
  } else {
    return axios
      .request({ method: 'put', url, data })
      .then(val => {
        Notify.create({
          type: 'success',
          message: t('S.MODIFY') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.SUCCESS')
        })
        return val
      })
      .catch(e => {
        Notify.create({
          type: 'fail',
          message: t('S.MODIFY') + t('VAR_HOLD_WITH_SPACE', { VAR_HOLD: entity }) + t('S.FAILED')
        })
        return Promise.reject(e)
      })
  }
}

export { axiosCreate, axiosDelete, axiosGet, axiosGetData, axiosModify, axiosPost, axiosAssign, axiosUnassign }
