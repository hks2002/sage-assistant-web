/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-18 17:29:50                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:53:06                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import axios from 'axios'
import { Notify, SessionStorage } from 'quasar'

import { t } from '@/i18n/i18n'
import { Router } from '@/router'

axios.defaults.withCredentials = true
axios.defaults.timeout = 90000

axios.interceptors.request.use(config => {
  // ??= : when null /undefined
  config.headers['Content-Type'] ??= 'application/json;charset=utf-8'
  config.headers['Accept'] ??= 'application/json, text/html, */*'

  const Authorization = SessionStorage.getItem('Authorization')
  if (typeof Authorization === 'string' && Authorization) {
    config.headers.setAuthorization(Authorization)
  }

  return config
})

axios.interceptors.response.use(
  response => {
    if (response.status === 200) {
      if (response.data.success) {
        return response.data
      } else {
        Notify.create({
          type: 'fail',
          message: response.data.msg || t('S.CONTACT_ADMIN')
        })
        return Promise.reject(response)
      }
    }
    return Promise.reject(response)
  },
  error => {
    console.error('\u001B[31m' + '[Axios] ', error)

    // timeout has no response, must be checked before the status switch
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT' || error.message?.includes('timeout')) {
      Notify.create({
        type: 'error',
        message: t('S.REQUEST_TIMEOUT')
      })
      // mark as notified, avoid duplicated message in axiosGetData
      error.notified = true
      return Promise.reject(error)
    }

    switch (error.response?.status) {
      case 401:
        void Router.push({ path: '/Login' })
        break
      case 403:
        Notify.create({
          type: 'warn',
          message: error.response.data.msg || t('S.NOT_AUTHORIZED')
        })
        break
      case 404:
        Notify.create({
          type: 'error',
          message: t('S.NOT_FOUND')
        })
        break
      case 500:
        Notify.create({
          type: 'error',
          message: t('S.SERVER_ERROR')
        })
        break
      default:
        Notify.create({
          type: 'error',
          message: t('S.CONTACT_ADMIN')
        })
    }

    return Promise.reject(error.response)
  }
)
