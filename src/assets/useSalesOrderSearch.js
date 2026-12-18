/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-17 16:55:38                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

export const useSalesOrderSearch = () => {
  const refs = storeToRefs(useLocaleStore())

  const watchList = [
    refs.language,
    refs.site,
    refs.dateFrom,
    refs.dateTo,
    refs.salesOrderType,
    refs.salesOrderDateType,
    refs.salesOrderLineStatus,
    refs.betweenSite,
    refs.excludeHK,
    refs.currencyTo,
    refs.withTax,
    refs.bpCustomerCategoryCode,
    refs.bpCustomerTypeCode,
    refs.bpCustomerGeoRegionCode,
    refs.customerCode,
    refs.representativeCode,
    refs.pnProgramName,
    refs.pnFamilyName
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
      SalesOrderType: refs.salesOrderType.value,
      OrderLineStatus: refs.salesOrderLineStatus.value,
      DateFrom: refs.dateFrom.value,
      DateTo: refs.dateTo.value,
      DateType: refs.salesOrderDateType.value,
      Interval: refs.timeInterval.value,
      BetweenSite: refs.betweenSite.value,
      ExcludeHK: refs.excludeHK.value,
      Representative: refs.representativeCode.value,
      Customer: refs.customerCode.value,
      CustomerCategory: refs.bpCustomerCategoryCode.value,
      CustomerType: refs.bpCustomerTypeCode.value,
      CustomerGeoRegion: refs.bpCustomerGeoRegionCode.value,
      PnProgram: refs.pnProgramName.value,
      PnFamily: refs.pnFamilyName.value
    }

    return params
  }

  return {
    watchList,
    requestParams
  }
}
