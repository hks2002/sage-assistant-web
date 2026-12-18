<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 02:25:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-17 22:19:36
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QBtnGroupDateRange />
      <QInputDateFromTo />
      <QSelectPurchaseOrderDateType />
      <q-separator vertical />
      <QSelectSite />
      <QSelectPurchaseOrderType />
      <QSelectSalesOrderType />
      <q-separator vertical />
      <QSelectCurrency />
      <QCheckBoxWithTax />
      <q-separator vertical />
      <div>{{ $t('S.SUPPLIER') }}:</div>
      <QCheckBoxBetweenSite />
      <QCheckBoxExcludeHK />
      <q-separator vertical />
      <QCheckBoxPOLineOpenFlag />
      <QCheckBoxPOLineCloseFlag />
      <q-separator vertical />
      <QSelectSupplier />
      <q-separator vertical />
      <QSelectBuyer />
      <QCheckBoxMyPurchase />
      <q-separator vertical />
      <q-checkbox v-model="purchaseOrderSearchMore" dense :label="$t('S.SHOW_SEARCH_MORE')" />
      <template v-if="purchaseOrderSearchMore">
        <QSelectSupplierCategory />
        <QSelectSupplierType />
        <QSelectSupplierSubType />
        <QSelectSupplierGeoRegion />
        <q-separator vertical />
        <QSelectPNProgram />
        <QSelectPNFamily />
      </template>
      <q-separator vertical />
      <q-checkbox v-model="showAmountDetails" dense :label="$t('S.SHOW_AMOUNT_DETAILS')" />
      <template v-if="showAmountDetails">
        <q-checkbox v-model="showBuyer" dense :label="$t('S.BUYER')" />
        <q-checkbox v-model="showSupplier" dense :label="$t('S.SUPPLIER')" />
        <q-checkbox v-model="showSupplierCategory" dense :label="$t('S.SUPPLIER_CATEGORY')" />
        <q-checkbox v-model="showSupplierType" dense :label="$t('S.SUPPLIER_TYPE')" />
        <q-checkbox v-model="showSupplierSubType" dense :label="$t('S.SUPPLIER_SUB_TYPE')" />
        <q-checkbox v-model="showSupplierGeoRegion" dense :label="$t('S.SUPPLIER_GEO_REGION')" />
        <q-checkbox v-model="showPnProgram" dense :label="$t('S.PN_PROGRAMS')" />
        <q-checkbox v-model="showPnFamily" dense :label="$t('S.PN_FAMILY')" />
        <q-checkbox v-model="showPN" dense :label="$t('S.PN')" />
      </template>

      <q-separator vertical />
      <q-checkbox v-model="showOTDDetails" dense :label="$t('S.SHOW_OTD_DETAILS')" />
      <q-checkbox v-model="showDODDetails" dense :label="$t('S.SHOW_DOD_DETAILS')" />
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <div :style="layoutStore.getDomStyle(98)">
      <div class="row q-col-gutter-sm q-pa-sm">
        <PurchaseAmountPercent />
        <PurchaseAmountSumByTarget />
        <PurchaseLinesSumByTarget />
        <PurchaseLinesOTDByOrderType />
        <PurchaseLinesDODByOrderType />
        <template v-if="showAmountDetails">
          <PurchaseAmountTopN v-if="showBuyer" TargetCode="BuyerCode" TargetName="BuyerName" />
          <PurchaseAmountPieRing v-if="showBuyer" TargetCode="BuyerCode" TargetName="BuyerName" />
          <PurchaseLinesTopN v-if="showBuyer" TargetCode="BuyerCode" TargetName="BuyerName" />
          <PurchaseLinesPieRing v-if="showBuyer" TargetCode="BuyerCode" TargetName="BuyerName" />

          <PurchaseAmountTopN v-if="showSupplier" TargetCode="SupplierCode" TargetName="SupplierName" />
          <PurchaseAmountPieRing v-if="showSupplier" TargetCode="SupplierCode" TargetName="SupplierName" />
          <PurchaseLinesTopN v-if="showSupplier" TargetCode="SupplierCode" TargetName="SupplierName" />
          <PurchaseLinesPieRing v-if="showSupplier" TargetCode="SupplierCode" TargetName="SupplierName" />

          <PurchaseAmountTopN
            v-if="showSupplierCategory"
            TargetCode="SupplierCategoryCode"
            TargetName="SupplierCategoryName"
          />
          <PurchaseAmountPieRing
            v-if="showSupplierCategory"
            TargetCode="SupplierCategoryCode"
            TargetName="SupplierCategoryName"
          />
          <PurchaseLinesTopN
            v-if="showSupplierCategory"
            TargetCode="SupplierCategoryCode"
            TargetName="SupplierCategoryName"
          />
          <PurchaseLinesPieRing
            v-if="showSupplierCategory"
            TargetCode="SupplierCategoryCode"
            TargetName="SupplierCategoryName"
          />

          <PurchaseAmountTopN v-if="showSupplierType" TargetCode="SupplierTypeCode" TargetName="SupplierTypeName" />
          <PurchaseAmountPieRing v-if="showSupplierType" TargetCode="SupplierTypeCode" TargetName="SupplierTypeName" />
          <PurchaseLinesTopN v-if="showSupplierType" TargetCode="SupplierTypeCode" TargetName="SupplierTypeName" />
          <PurchaseLinesPieRing v-if="showSupplierType" TargetCode="SupplierTypeCode" TargetName="SupplierTypeName" />

          <PurchaseAmountTopN
            v-if="showSupplierSubType"
            TargetCode="SupplierSubTypeCode"
            TargetName="SupplierSubTypeName"
          />
          <PurchaseAmountPieRing
            v-if="showSupplierSubType"
            TargetCode="SupplierSubTypeCode"
            TargetName="SupplierSubTypeName"
          />
          <PurchaseLinesTopN
            v-if="showSupplierSubType"
            TargetCode="SupplierSubTypeCode"
            TargetName="SupplierSubTypeName"
          />
          <PurchaseLinesPieRing
            v-if="showSupplierSubType"
            TargetCode="SupplierSubTypeCode"
            TargetName="SupplierSubTypeName"
          />

          <PurchaseAmountTopN
            v-if="showSupplierGeoRegion"
            TargetCode="SupplierGeoRegionCode"
            TargetName="SupplierGeoRegionName"
          />
          <PurchaseAmountPieRing
            v-if="showSupplierGeoRegion"
            TargetCode="SupplierGeoRegionCode"
            TargetName="SupplierGeoRegionName"
          />
          <PurchaseLinesTopN
            v-if="showSupplierGeoRegion"
            TargetCode="SupplierGeoRegionCode"
            TargetName="SupplierGeoRegionName"
          />
          <PurchaseLinesPieRing
            v-if="showSupplierGeoRegion"
            TargetCode="SupplierGeoRegionCode"
            TargetName="SupplierGeoRegionName"
          />

          <PurchaseAmountTopN
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />
          <PurchaseAmountPieRing
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />
          <PurchaseLinesTopN
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />
          <PurchaseLinesPieRing
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />

          <PurchaseAmountTopN v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <PurchaseAmountPieRing v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <PurchaseLinesTopN v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <PurchaseLinesPieRing v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />

          <PurchaseAmountTopN v-if="showPN" TargetCode="PN" TargetName="PN" />
          <PurchaseAmountPieRing v-if="showPN" TargetCode="PN" TargetName="PN" />
          <PurchaseLinesTopN v-if="showPN" TargetCode="PN" TargetName="PN" />
          <PurchaseLinesPieRing v-if="showPN" TargetCode="PN" TargetName="PN" />
        </template>
        <template v-if="showOTDDetails">
          <PurchaseLinesOTDBySupplierType />
        </template>
        <template v-if="showDODDetails">
          <PurchaseLinesDODBySupplierType />
        </template>
        <div class="col-12">
          <QTablePurchaseOrderLines style="height: 800px" />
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
import QCheckBoxMyPurchase from '@/components/QCheckBox/QCheckBoxMyPurchase.vue'
import QCheckBoxPOLineCloseFlag from '@/components/QCheckBox/QCheckBoxPOLineCloseFlag.vue'
import QCheckBoxPOLineOpenFlag from '@/components/QCheckBox/QCheckBoxPOLineOpenFlag.vue'
import QCheckBoxWithTax from '@/components/QCheckBox/QCheckBoxWithTax.vue'
import QInputDateFromTo from '@/components/QInput/QInputDateFromTo.vue'
import QSelectBuyer from '@/components/QSelect/QSelectBuyer.vue'
import QSelectCurrency from '@/components/QSelect/QSelectCurrency.vue'
import QSelectPNFamily from '@/components/QSelect/QSelectPNFamily.vue'
import QSelectPNProgram from '@/components/QSelect/QSelectPNProgram.vue'
import QSelectPurchaseOrderDateType from '@/components/QSelect/QSelectPurchaseOrderDateType.vue'
import QSelectPurchaseOrderType from '@/components/QSelect/QSelectPurchaseOrderType.vue'
import QSelectSalesOrderType from '@/components/QSelect/QSelectSalesOrderType.vue'
import QSelectSite from '@/components/QSelect/QSelectSite.vue'
import QSelectSupplier from '@/components/QSelect/QSelectSupplier.vue'
import QSelectSupplierCategory from '@/components/QSelect/QSelectSupplierCategory.vue'
import QSelectSupplierGeoRegion from '@/components/QSelect/QSelectSupplierGeoRegion.vue'
import QSelectSupplierSubType from '@/components/QSelect/QSelectSupplierSubType.vue'
import QSelectSupplierType from '@/components/QSelect/QSelectSupplierType.vue'
import QTablePurchaseOrderLines from '@/components/QTable/QTablePurchaseOrderLines.vue'
import PurchaseAmountPercent from '@/echarts/PurchaseAmountPercent.vue'
import PurchaseAmountPieRing from '@/echarts/PurchaseAmountPieRing.vue'
import PurchaseAmountSumByTarget from '@/echarts/PurchaseAmountSumByTarget.vue'
import PurchaseAmountTopN from '@/echarts/PurchaseAmountTopN.vue'
import PurchaseLinesDODByOrderType from '@/echarts/PurchaseLinesDODByOrderType.vue'
import PurchaseLinesDODBySupplierType from '@/echarts/PurchaseLinesDODBySupplierType.vue'
import PurchaseLinesOTDByOrderType from '@/echarts/PurchaseLinesOTDByOrderType.vue'
import PurchaseLinesOTDBySupplierType from '@/echarts/PurchaseLinesOTDBySupplierType.vue'
import PurchaseLinesPieRing from '@/echarts/PurchaseLinesPieRing.vue'
import PurchaseLinesSumByTarget from '@/echarts/PurchaseLinesSumByTarget.vue'
import PurchaseLinesTopN from '@/echarts/PurchaseLinesTopN.vue'

const layoutStore = useLayoutStore()
const localeStore = useLocaleStore()
const { purchaseOrderSearchMore } = storeToRefs(localeStore)

const showAmountDetails = ref(false)
const showOTDDetails = ref(false)
const showDODDetails = ref(false)

const showPN = ref(false)
const showSupplier = ref(false)
const showSupplierCategory = ref(false)
const showSupplierType = ref(false)
const showSupplierGeoRegion = ref(false)
const showSupplierSubType = ref(false)
const showBuyer = ref(false)
const showPnProgram = ref(false)
const showPnFamily = ref(false)
</script>
