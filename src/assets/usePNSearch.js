/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-02 17:01:52                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'
import { usePaginationStore } from '@/stores/PaginationStore'

export const usePNSearch = () => {
  const refs = storeToRefs(useLocaleStore())
  const paginationRefs = storeToRefs(usePaginationStore())

  const watchList = [
    refs.language,
    refs.betweenSite,
    refs.excludeHK,
    refs.withPN,
    refs.withCSPN,
    refs.currencyTo,
    paginationRefs.requestLimitN
  ]

  /**
   * Additional Parameters:
   * PN
   * UsingUSD
   * USDTarget
   * USDDate
   */
  const requestParams = () => {
    const params = {
      Site: 'ALL',
      WithPN: refs.withPN.value,
      WithCSPN: refs.withCSPN.value,
      WithOptionPN: 'Y',
      WithPNOG: 'Y',
      BetweenSite: refs.betweenSite.value,
      ExcludeHK: refs.excludeHK.value,
      CurrencyTo: refs.currencyTo.value,
      limit: paginationRefs.requestLimitN.value
    }
    return params
  }

  return {
    watchList,
    requestParams
  }
}
