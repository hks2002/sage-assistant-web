<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2024-12-30 14:37:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-20 00:23:00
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
      <q-separator vertical />
      <QSelectCurrency />
      <QCheckBoxWithTax />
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
      <q-checkbox v-model="salesOrderSearchMore" dense :label="$t('S.SHOW_SEARCH_MORE')" />
      <template v-if="salesOrderSearchMore">
        <QSelectCustomerCategory />
        <QSelectCustomerType />
        <QSelectCustomerGeoRegion />
        <q-separator vertical />
        <QSelectPNProgram />
        <QSelectPNFamily />
      </template>
      <q-checkbox v-model="showDetails" dense :label="$t('S.SHOW_DETAILS')" />
      <template v-if="showDetails">
        <q-checkbox v-model="showRepresentative" dense :label="$t('S.REPRESENTATIVE')" />
        <q-checkbox v-model="showCustomer" dense :label="$t('S.CUSTOMER')" />
        <q-checkbox v-model="showCustomerCategory" dense :label="$t('S.CUSTOMER_CATEGORY')" />
        <q-checkbox v-model="showCustomerType" dense :label="$t('S.CUSTOMER_TYPE')" />
        <q-checkbox v-model="showCustomerGeoRegion" dense :label="$t('S.CUSTOMER_GEO_REGION')" />
        <q-checkbox v-model="showPnProgram" dense :label="$t('S.PN_PROGRAMS')" />
        <q-checkbox v-model="showPnFamily" dense :label="$t('S.PN_FAMILY')" />
        <q-checkbox v-model="showPN" dense :label="$t('S.PN')" />
      </template>
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <div :style="layoutStore.getDomStyle(98)">
      <div class="row q-col-gutter-sm q-pa-sm">
        <SalesAmountPercent />
        <SalesAmountSumByTarget />
        <SalesLinesSumByTarget />
        <SalesLinesOTDByOrderType />
        <SalesLinesDODByOrderType />
        <template v-if="showDetails">
          <SalesAmountTopN v-if="showRepresentative" TargetCode="RepresentativeCode" TargetName="RepresentativeName" />
          <SalesAmountPieRing
            v-if="showRepresentative"
            TargetCode="RepresentativeCode"
            TargetName="RepresentativeName"
          />
          <SalesLinesTopN v-if="showRepresentative" TargetCode="RepresentativeCode" TargetName="RepresentativeName" />
          <SalesLinesPieRing
            v-if="showRepresentative"
            TargetCode="RepresentativeCode"
            TargetName="RepresentativeName"
          />

          <SalesAmountTopN v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
          <SalesAmountPieRing v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
          <SalesLinesTopN v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
          <SalesLinesPieRing v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />

          <SalesAmountTopN
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />
          <SalesAmountPieRing
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />
          <SalesLinesTopN
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />
          <SalesLinesPieRing
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />

          <SalesAmountTopN v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />
          <SalesAmountPieRing v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />
          <SalesLinesTopN v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />
          <SalesLinesPieRing v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />

          <SalesAmountTopN
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />
          <SalesAmountPieRing
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />
          <SalesLinesTopN
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />
          <SalesLinesPieRing
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />

          <SalesAmountTopN v-if="showPnProgram" ShowWith="Code" TargetCode="PnProgramCode" TargetName="PnProgramName" />
          <SalesAmountPieRing
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />
          <SalesLinesTopN v-if="showPnProgram" ShowWith="Code" TargetCode="PnProgramCode" TargetName="PnProgramName" />
          <SalesLinesPieRing
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />

          <SalesAmountTopN v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <SalesAmountPieRing v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <SalesLinesTopN v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <SalesLinesPieRing v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />

          <SalesAmountTopN v-if="showPN" TargetCode="PN" TargetName="PN" />
          <SalesAmountPieRing v-if="showPN" TargetCode="PN" TargetName="PN" />
          <SalesLinesTopN v-if="showPN" TargetCode="PN" TargetName="PN" />
          <SalesLinesPieRing v-if="showPN" TargetCode="PN" TargetName="PN" />
        </template>
        <div class="col-12">
          <QTableSalesOrderLines style="height: 800px" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import { useLayoutStore } from '@/stores/LayoutStore'
import { useLocaleStore } from '@/stores/LocaleStore'

import QBtnGroupDateRange from '@/components/QBtnGroup/QBtnGroupDateRange.vue'
import QCheckBoxBetweenSite from '@/components/QCheckBox/QCheckBoxBetweenSite.vue'
import QCheckBoxExcludeHK from '@/components/QCheckBox/QCheckBoxExcludeHK.vue'
import QCheckBoxMySales from '@/components/QCheckBox/QCheckBoxMySales.vue'
import QCheckBoxSOLineCloseFlag from '@/components/QCheckBox/QCheckBoxSOLineCloseFlag.vue'
import QCheckBoxSOLineOpenFlag from '@/components/QCheckBox/QCheckBoxSOLineOpenFlag.vue'
import QCheckBoxWithTax from '@/components/QCheckBox/QCheckBoxWithTax.vue'
import QInputDateFromTo from '@/components/QInput/QInputDateFromTo.vue'
import QSelectCurrency from '@/components/QSelect/QSelectCurrency.vue'
import QSelectCustomer from '@/components/QSelect/QSelectCustomer.vue'
import QSelectCustomerCategory from '@/components/QSelect/QSelectCustomerCategory.vue'
import QSelectCustomerGeoRegion from '@/components/QSelect/QSelectCustomerGeoRegion.vue'
import QSelectCustomerType from '@/components/QSelect/QSelectCustomerType.vue'
import QSelectPNFamily from '@/components/QSelect/QSelectPNFamily.vue'
import QSelectPNProgram from '@/components/QSelect/QSelectPNProgram.vue'
import QSelectRep from '@/components/QSelect/QSelectRep.vue'
import QSelectSalesDateType from '@/components/QSelect/QSelectSalesDateType.vue'
import QSelectSalesOrderType from '@/components/QSelect/QSelectSalesOrderType.vue'
import QSelectSite from '@/components/QSelect/QSelectSite.vue'
import QTableSalesOrderLines from '@/components/QTable/QTableSalesOrderLines.vue'
import SalesAmountPercent from '@/echarts/SalesAmountPercent.vue'
import SalesAmountPieRing from '@/echarts/SalesAmountPieRing.vue'
import SalesAmountSumByTarget from '@/echarts/SalesAmountSumByTarget.vue'
import SalesAmountTopN from '@/echarts/SalesAmountTopN.vue'
import SalesLinesDODByOrderType from '@/echarts/SalesLinesDODByOrderType.vue'
import SalesLinesOTDByOrderType from '@/echarts/SalesLinesOTDByOrderType.vue'
import SalesLinesPieRing from '@/echarts/SalesLinesPieRing.vue'
import SalesLinesSumByTarget from '@/echarts/SalesLinesSumByTarget.vue'
import SalesLinesTopN from '@/echarts/SalesLinesTopN.vue'

const layoutStore = useLayoutStore()
const localeStore = useLocaleStore()
const { salesOrderSearchMore } = storeToRefs(localeStore)

const showDetails = ref(false)
const showPN = ref(false)
const showCustomer = ref(false)
const showCustomerCategory = ref(false)
const showCustomerType = ref(false)
const showCustomerGeoRegion = ref(false)
const showRepresentative = ref(false)
const showPnProgram = ref(false)
const showPnFamily = ref(false)
</script>
