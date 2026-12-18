/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-17 16:55:16                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { storeToRefs } from 'pinia'

import { useLocaleStore } from '@/stores/LocaleStore'

export const usePurchaseOrderSearch = () => {
  const refs = storeToRefs(useLocaleStore())

  const watchList = [
    refs.language,
    refs.site,
    refs.dateFrom,
    refs.dateTo,
    refs.salesOrderType,
    refs.purchaseOrderType,
    refs.purchaseOrderDateType,
    refs.purchaseOrderLineStatus,
    refs.betweenSite,
    refs.excludeHK,
    refs.currencyTo,
    refs.withTax,
    refs.supplierCode,
    refs.buyerCode,
    refs.bpSupplierCategoryCode,
    refs.bpSupplierTypeCode,
    refs.bpSupplierSubTypeCode,
    refs.bpSupplierGeoRegionCode,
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
      PurchaseOrderType: refs.purchaseOrderType.value,
      SalesOrderType: refs.salesOrderType.value,
      OrderLineStatus: refs.purchaseOrderLineStatus.value,
      DateFrom: refs.dateFrom.value,
      DateTo: refs.dateTo.value,
      DateType: refs.purchaseOrderDateType.value,
      Interval: refs.timeInterval.value,
      BetweenSite: refs.betweenSite.value,
      ExcludeHK: refs.excludeHK.value,
      Representative: refs.representativeCode.value,
      Customer: refs.customerCode.value,
      SupplierCategory: refs.bpSupplierCategoryCode.value,
      SupplierType: refs.bpSupplierTypeCode.value,
      SupplierSubType: refs.bpSupplierSubTypeCode.value,
      SupplierGeoRegion: refs.bpSupplierGeoRegionCode.value,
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
