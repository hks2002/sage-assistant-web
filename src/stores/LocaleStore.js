/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : NaN-NaN-NaN NaN:NaN:NaN                            *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-17 16:38:05                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { acceptHMRUpdate, defineStore } from 'pinia'

import { getDateRange } from '@/assets/dateUtils'

const dateRange = getDateRange('lastNYear', 0)

export const useLocaleStore = defineStore('LocaleStore', {
  persist: import.meta.env.PROD,

  state: () => ({
    locale: 'en-US',
    language: 'ENG',
    dateInputMask: '####-##-##',
    dateMask: 'YYYY-MM-DD',
    dateFrom: dateRange.dateFrom,
    dateTo: dateRange.dateTo,

    site: 'ZHU',
    withPN: 'Y',
    withOptionPN: 'Y',
    withPNOG: 'Y',
    withCSPN: 'Y',
    betweenSite: 'ALL',
    excludeHK: 'Y',

    usingUSD: 'Y',
    currencyTo: 'USD',

    timeInterval: 'MONTH',
    withTax: false,

    salesOrderNO: '',
    projectNO: '',
    profitDetails: 'N',

    stockSearchPN: '',

    salesOrderType: 'ALL',
    salesOrderDateType: 'ORDER',
    salesOrderLineOpenFlag: true,
    salesOrderLineCloseFlag: true,
    deliveryDateType: 'SHIP',

    customerCode: '',
    supplierCode: '',
    representativeCode: '',
    buyerCode: '',
    logisticsOperatorCode: '',

    bpCountryCode: '',
    bpUsStateCode: '',
    bpCity: '',
    bpCustomerCategoryCode: '',
    bpCustomerTypeCode: '',
    bpCustomerGeoRegionCode: '',
    bpSupplierCategoryCode: '',
    bpSupplierTypeCode: '',
    bpSupplierSubTypeCode: '',
    bpSupplierGeoRegionCode: '',

    purchaseOrderType: 'ALL',
    purchaseOrderDateType: 'ORDER',
    purchaseOrderLineOpenFlag: true,
    purchaseOrderLineCloseFlag: true,

    salesOrderSearchMore: false,
    purchaseOrderSearchMore: false,
    deliverySearchMore: false,
    projectProfitSearchMore: false,

    pnProgramName: '',
    pnFamilyName: '',
    pnGroup1Code: '',
    pnGroup2Code: '',
    pnGroup3Code: '',

    reNcCategory: 'ALL',
    ncCatCode: '',
    ncTypeCode: '',
    qcCode: ''
  }),

  getters: {
    salesOrderLineStatus(state) {
      if (state.salesOrderLineCloseFlag && !state.salesOrderLineOpenFlag) {
        return 'CLOSED'
      } else if (!state.salesOrderLineCloseFlag && state.salesOrderLineOpenFlag) {
        return 'OPEN'
      } else if (state.salesOrderLineCloseFlag && state.salesOrderLineOpenFlag) {
        return 'ALL'
      } else {
        return 'NONE'
      }
    },
    purchaseOrderLineStatus(state) {
      if (state.purchaseOrderLineCloseFlag && !state.purchaseOrderLineOpenFlag) {
        return 'CLOSED'
      } else if (!state.purchaseOrderLineCloseFlag && state.purchaseOrderLineOpenFlag) {
        return 'OPEN'
      } else if (state.purchaseOrderLineCloseFlag && state.purchaseOrderLineOpenFlag) {
        return 'ALL'
      } else {
        return 'NONE'
      }
    },
    isChinaSite(state) {
      return (
        state.site === 'ZHU' ||
        state.site === 'HKG' ||
        state.site === 'YSH' ||
        state.site === 'GZH' ||
        state.site === 'CHINA'
      )
    }
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useLocaleStore, import.meta.hot))
}
