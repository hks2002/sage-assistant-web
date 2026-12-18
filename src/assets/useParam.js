/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 16:48:00                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-09-29 10:52:19                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { ref } from 'vue'

export const useParam = form => {
  const uniqueParams = ref([])
  const paramsValues = ref({})
  const paramsValuesStr = ref('')

  const extractParams = () => {
    const regex = /\$\{([^}]+)\}|#\{([^}]+)\}/g
    const allParams = [...(form.value.data_definition?.matchAll(regex) || [])].map(m => m[1] || m[2])
    return [...new Set(allParams)]
  }

  const saveParams = () => {
    const paramsWithValues = uniqueParams.value.map(
      // oxlint-disable-next-line typescript/restrict-template-expressions
      param => `${param}=${paramsValues.value[param] || ''}`
    )
    form.value.data_params = paramsWithValues.join(',')
  }

  const manageParams = (restoreValues = false) => {
    const newParams = extractParams()
    paramsValuesStr.value = ''

    if (restoreValues && typeof form.value.data_params === 'string') {
      form.value.data_params.split(',').forEach(paramWithValue => {
        const [name, value] = paramWithValue.split('=')
        if (name && newParams.includes(name)) {
          paramsValues.value[name] = value || ''
          paramsValuesStr.value += value + ' '
        }
      })
    }

    Object.keys(paramsValues.value).forEach(key => {
      if (!newParams.includes(key)) delete paramsValues.value[key]
    })

    // @ts-ignore
    uniqueParams.value = newParams
    saveParams()
  }

  return {
    uniqueParams,
    paramsValues,
    paramsValuesStr,
    updateParams: () => manageParams(),
    updateParamValues: saveParams,
    initParams: () => manageParams(true)
  }
}
