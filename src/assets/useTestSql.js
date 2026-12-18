/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:14:16                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:48:59                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { ref } from 'vue'

import { axiosPost } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'

/**
 *
 * @param {Record<string, any>} form
 * @param {Record<string, any>} paramsValues
 * @returns
 */
export const useTestSql = (form, paramsValues) => {
  const testResults = ref([])
  const testSuccess = ref(false)
  const testMessage = ref('')
  const loading = ref(false)

  const testSql = () => {
    loading.value = true
    axiosPost(`/sa-api/data-query/t`, {
      db: form.value.data_source,
      sql: form.value.data_definition,
      params: paramsValues.value
    })
      .then(val => {
        testSuccess.value = val['data']
        testMessage.value = val['data'] ? t('S.SUCCESS') : val['msg'] || ''

        if (val['data'] && val['data'].length > 0) {
          testResults.value = val['data']
          form.value.data_columns = Object.keys(val['data'][0]).join(',')
        } else {
          testResults.value = []
        }
        return null
      })
      .catch(resp => {
        console.error(resp)
        testSuccess.value = false
        if (resp.data?.msg) {
          testMessage.value = resp.data.msg
        }
      })
      .finally(() => {
        loading.value = false
      })
  }

  const resetStatus = () => {
    testSuccess.value = false
    testMessage.value = ''
    testResults.value = []
  }

  return {
    testResults,
    testSuccess,
    testMessage,
    loading,
    testSql,
    resetStatus
  }
}
