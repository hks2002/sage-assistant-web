/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-23 14:56:31                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

export const useSageTableSearch = () => {
  const refs = storeToRefs(useLocaleStore())

  const watchList = [refs.sageDeveloper, refs.tableName, refs.tableTitle, refs.fieldName, refs.fieldTitle]

  const requestParams = () => {
    const params = {
      Developer: refs.sageDeveloper.value,
      TableName: refs.tableName.value,
      TableTitle: refs.tableTitle.value,
      FieldName: refs.fieldName.value,
      FieldTitle: refs.fieldTitle.value
    }

    return params
  }

  return {
    watchList,
    requestParams
  }
}
