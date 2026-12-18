/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-20 18:30:21                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

export const useStockHistorySearch = () => {
  const refs = storeToRefs(useLocaleStore())

  const watchList = [refs.language, refs.site, refs.dateFrom, refs.dateTo, refs.stockSearchPN]

  const requestParams = () => {
    const params = {
      Site: refs.site.value,
      DateFrom: refs.dateFrom.value,
      DateTo: refs.dateTo.value,
      PnOrName: refs.stockSearchPN.value
    }

    return params
  }

  return {
    watchList,
    requestParams
  }
}
