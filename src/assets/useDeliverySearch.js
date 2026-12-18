/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-17 16:54:55                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

export const useDeliverySearch = () => {
  const refs = storeToRefs(useLocaleStore())

  const watchList = [
    refs.language,
    refs.site,
    refs.dateFrom,
    refs.dateTo,
    refs.deliveryDateType,
    refs.salesOrderType,
    refs.betweenSite,
    refs.excludeHK,
    refs.currencyTo,
    refs.withTax,
    refs.bpCustomerCategoryCode,
    refs.bpCustomerTypeCode,
    refs.bpCustomerGeoRegionCode,
    refs.customerCode,
    refs.representativeCode,
    refs.logisticsOperatorCode,
    refs.pnProgramName,
    refs.pnFamilyName,
    refs.deliverySearchMore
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
      OrderType: refs.salesOrderType.value,
      DateFrom: refs.dateFrom.value,
      DateTo: refs.dateTo.value,
      DateType: refs.deliveryDateType.value,
      Interval: refs.timeInterval.value,
      BetweenSite: refs.betweenSite.value,
      ExcludeHK: refs.excludeHK.value,
      Representative: refs.representativeCode.value,
      Customer: refs.customerCode.value,
      LogisticsOperator: refs.logisticsOperatorCode.value,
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
