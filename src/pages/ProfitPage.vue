<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2024-12-30 14:37:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-18 01:54:58
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QBtnGroupDateRange />
      <QInputDateFromTo />
      <QSelectSalesDateType />
      <q-separator vertical />
      <QSelectSite />
      <q-separator vertical />
      <QSelectSalesOrderType />
      <QSelectSOHelper style="width: 300px" />
      <QSelectProjectHelper style="width: 350px" />
      <q-separator vertical />
      <QSelectCurrency />
      <q-separator vertical />
      <div>{{ $t('S.CUSTOMER') }}:</div>
      <QCheckBoxBetweenSite />
      <QCheckBoxExcludeHK />
      <q-separator vertical />
      <QCheckBoxSOLineOpenFlag />
      <QCheckBoxSOLineCloseFlag />
      <q-separator vertical />
      <QSelectCustomer />
      <q-separator vertical />
      <QSelectRep />
      <QCheckBoxMySales />
      <q-separator vertical />
      <QCheckBoxProfitDetails />
      <q-checkbox v-model="projectProfitSearchMore" dense :label="$t('S.SHOW_SEARCH_MORE')" />
      <template v-if="projectProfitSearchMore">
        <QSelectCustomerCategory />
        <QSelectCustomerType />
        <QSelectCustomerGeoRegion />
        <q-separator vertical />
        <QSelectPNProgram />
        <QSelectPNFamily />
      </template>
      <q-separator vertical />
      <QBtnDownloadFile fileName="Batch_Order_Profit.xlsx" :tooltip="'Order Profit Tool'" />
      <QBtnDownloadFile fileName="Batch_Order_Profit_Details.xlsx" :tooltip="'Order Profit Tool(Details)'" />
      <QBtnDownloadFile fileName="Batch_Project_Profit.xlsx" :tooltip="'Project Profit Tool'" />
      <QBtnDownloadFile fileName="Batch_Project_Profit_Details.xlsx" :tooltip="'Project Profit Tool(Details)'" />
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <div :style="layoutStore.getDomStyle(98)">
      <div class="row q-col-gutter-sm q-pa-sm">
        <div class="col-12">
          <QTableProjectProfit style="height: 1200px" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLayoutStore } from '@/stores/LayoutStore'
import { useLocaleStore } from '@/stores/LocaleStore'

import QBtnDownloadFile from '@/components/QBtn/QBtnDownloadFile.vue'
import QBtnGroupDateRange from '@/components/QBtnGroup/QBtnGroupDateRange.vue'
import QCheckBoxBetweenSite from '@/components/QCheckBox/QCheckBoxBetweenSite.vue'
import QCheckBoxExcludeHK from '@/components/QCheckBox/QCheckBoxExcludeHK.vue'
import QCheckBoxMySales from '@/components/QCheckBox/QCheckBoxMySales.vue'
import QCheckBoxProfitDetails from '@/components/QCheckBox/QCheckBoxProjectProfitDetails.vue'
import QCheckBoxSOLineCloseFlag from '@/components/QCheckBox/QCheckBoxSOLineCloseFlag.vue'
import QCheckBoxSOLineOpenFlag from '@/components/QCheckBox/QCheckBoxSOLineOpenFlag.vue'
import QInputDateFromTo from '@/components/QInput/QInputDateFromTo.vue'
import QSelectCurrency from '@/components/QSelect/QSelectCurrency.vue'
import QSelectCustomer from '@/components/QSelect/QSelectCustomer.vue'
import QSelectCustomerCategory from '@/components/QSelect/QSelectCustomerCategory.vue'
import QSelectCustomerGeoRegion from '@/components/QSelect/QSelectCustomerGeoRegion.vue'
import QSelectCustomerType from '@/components/QSelect/QSelectCustomerType.vue'
import QSelectPNFamily from '@/components/QSelect/QSelectPNFamily.vue'
import QSelectPNProgram from '@/components/QSelect/QSelectPNProgram.vue'
import QSelectProjectHelper from '@/components/QSelect/QSelectProjectHelper.vue'
import QSelectRep from '@/components/QSelect/QSelectRep.vue'
import QSelectSalesDateType from '@/components/QSelect/QSelectSalesDateType.vue'
import QSelectSalesOrderType from '@/components/QSelect/QSelectSalesOrderType.vue'
import QSelectSite from '@/components/QSelect/QSelectSite.vue'
import QSelectSOHelper from '@/components/QSelect/QSelectSOHelper.vue'
import QTableProjectProfit from '@/components/QTable/QTableProjectProfit.vue'

const layoutStore = useLayoutStore()
const localeStore = useLocaleStore()
const { projectProfitSearchMore } = storeToRefs(localeStore)
</script>
