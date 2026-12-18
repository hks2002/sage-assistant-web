/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-20 18:27:18                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

export const useStockSummarySearch = () => {
  const refs = storeToRefs(useLocaleStore())

  const watchList = [refs.site, refs.stockSearchPN]

  const requestParams = () => {
    const params = {
      Site: refs.site.value,
      PN: refs.stockSearchPN.value?.toUpperCase() || ''
    }

    return params
  }

  return {
    watchList,
    requestParams
  }
}
