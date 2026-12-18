/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-18 12:38:51                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

export const useNCSearch = () => {
  const refs = storeToRefs(useLocaleStore())

  const watchList = [
    refs.language,
    refs.site,
    refs.dateFrom,
    refs.dateTo,
    refs.reNcCategory,
    refs.ncCatCode,
    refs.ncTypeCode,
    refs.projectNO,
    refs.customerCode,
    refs.supplierCode,
    refs.qcCode.value
  ]

  /**
   * Additional Parameters:
   * CurrencyTo
   * CurrencyDate
   * SumGroupByFields
   * SumTargetFields,
   * SortByField
   * TopN
   * Ascending
   * UsingUSD
   * USDDate
   * USDTarget
   */
  const requestParams = () => {
    const params = {
      Site: refs.site.value,
      NCRECat: refs.reNcCategory.value,
      DateFrom: refs.dateFrom.value,
      DateTo: refs.dateTo.value,
      Interval: refs.timeInterval.value,
      ProjectNO: refs.projectNO.value,
      NCCat: refs.ncCatCode.value,
      NCType: refs.ncTypeCode.value,
      Customer: refs.customerCode.value,
      Supplier: refs.supplierCode.value,
      QC: refs.qcCode.value
    }

    return params
  }

  return {
    watchList,
    requestParams
  }
}
