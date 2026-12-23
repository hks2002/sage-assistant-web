/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-23 21:01:57                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

export const useAccountEntrySearch = () => {
  const refs = storeToRefs(useLocaleStore())

  const watchList = [
    refs.language,
    refs.site,
    refs.dateFrom,
    refs.dateTo,
    refs.accountEntryType,
    refs.accountEntryNO,
    refs.accountNO,
    refs.entryFiscalYear,
    refs.entryPeriod,
    refs.accountant
  ]

  const requestParams = () => {
    const params = {
      Site: refs.site.value,
      DateFrom: refs.dateFrom.value,
      DateTo: refs.dateTo.value,
      EntryType: refs.accountEntryType.value,
      AccountEntryNO: refs.accountEntryNO.value,
      AccountNO: refs.accountNO.value,
      EntryFiscalYear: refs.entryFiscalYear.value,
      EntryPeriod: refs.entryPeriod.value,
      Accountant: refs.accountant.value
    }

    return params
  }

  return {
    watchList,
    requestParams
  }
}
