<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2024-12-30 14:37:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-18 01:36:02
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QBtnGroupDateRange />
      <QInputDateFromTo />
      <QSelectDeliveryDateType />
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
      <QSelectCustomer />
      <q-separator vertical />
      <QSelectRep />
      <QCheckBoxMySales />
      <q-separator vertical />
      <QSelectLogisticsOperator />
      <QCheckBoxMyDelivery />
      <q-separator vertical />
      <q-checkbox v-model="deliverySearchMore" dense :label="$t('S.SHOW_SEARCH_MORE')" />
      <template v-if="deliverySearchMore">
        <QSelectCustomerCategory />
        <QSelectCustomerType />
        <QSelectCustomerGeoRegion />
        <q-separator vertical />
        <QSelectPNProgram />
        <QSelectPNFamily />
      </template>
      <q-separator vertical />
      <q-checkbox v-model="showDetails" dense :label="$t('S.SHOW_DETAILS')" />
      <template v-if="showDetails">
        <q-checkbox v-model="showRepresentative" dense :label="$t('S.REPRESENTATIVE')" />
        <q-checkbox v-model="showCustomer" dense :label="$t('S.CUSTOMER')" />
        <q-checkbox v-model="showLogisticsOperator" dense :label="$t('S.LOGISTICS_OPERATOR')" />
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
        <DeliveryAmountPercent />
        <DeliveryAmountSumByTarget />
        <DeliveryLinesSumByTarget />
        <DeliveryPackLinesSumByTarget />
        <template v-if="showDetails">
          <DeliveryAmountTopN
            v-if="showRepresentative"
            TargetCode="RepresentativeCode"
            TargetName="RepresentativeName"
          />
          <DeliveryAmountPieRing
            v-if="showRepresentative"
            TargetCode="RepresentativeCode"
            TargetName="RepresentativeName"
          />
          <DeliveryLinesTopN
            v-if="showRepresentative"
            TargetCode="RepresentativeCode"
            TargetName="RepresentativeName"
          />
          <DeliveryLinesPieRing
            v-if="showRepresentative"
            TargetCode="RepresentativeCode"
            TargetName="RepresentativeName"
          />
          <DeliveryPackLinesTopN
            v-if="showRepresentative"
            TargetCode="RepresentativeCode"
            TargetName="RepresentativeName"
          />
          <DeliveryPackLinesPieRing
            v-if="showRepresentative"
            TargetCode="RepresentativeCode"
            TargetName="RepresentativeName"
          />

          <DeliveryAmountTopN v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
          <DeliveryAmountPieRing v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
          <DeliveryLinesTopN v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
          <DeliveryLinesPieRing v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
          <DeliveryPackLinesTopN v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
          <DeliveryPackLinesPieRing v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />

          <DeliveryAmountTopN
            v-if="showLogisticsOperator"
            TargetCode="LogisticsOperatorCode"
            TargetName="LogisticsOperatorName"
          />
          <DeliveryAmountPieRing
            v-if="showLogisticsOperator"
            TargetCode="LogisticsOperatorCode"
            TargetName="LogisticsOperatorName"
          />
          <DeliveryLinesTopN
            v-if="showLogisticsOperator"
            TargetCode="LogisticsOperatorCode"
            TargetName="LogisticsOperatorName"
          />
          <DeliveryLinesPieRing
            v-if="showLogisticsOperator"
            TargetCode="LogisticsOperatorCode"
            TargetName="LogisticsOperatorName"
          />
          <DeliveryPackLinesTopN
            v-if="showLogisticsOperator"
            TargetCode="LogisticsOperatorCode"
            TargetName="LogisticsOperatorName"
          />
          <DeliveryPackLinesPieRing
            v-if="showLogisticsOperator"
            TargetCode="LogisticsOperatorCode"
            TargetName="LogisticsOperatorName"
          />

          <DeliveryAmountTopN
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />
          <DeliveryAmountPieRing
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />
          <DeliveryLinesTopN
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />
          <DeliveryLinesPieRing
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />
          <DeliveryPackLinesTopN
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />
          <DeliveryPackLinesPieRing
            v-if="showCustomerCategory"
            TargetCode="CustomerCategoryCode"
            TargetName="CustomerCategoryName"
          />

          <DeliveryAmountTopN v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />
          <DeliveryAmountPieRing v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />
          <DeliveryLinesTopN v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />
          <DeliveryLinesPieRing v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />
          <DeliveryPackLinesTopN v-if="showCustomerType" TargetCode="CustomerTypeCode" TargetName="CustomerTypeName" />
          <DeliveryPackLinesPieRing
            v-if="showCustomerType"
            TargetCode="CustomerTypeCode"
            TargetName="CustomerTypeName"
          />

          <DeliveryAmountTopN
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />
          <DeliveryAmountPieRing
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />
          <DeliveryLinesTopN
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />
          <DeliveryLinesPieRing
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />
          <DeliveryPackLinesTopN
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />
          <DeliveryPackLinesPieRing
            v-if="showCustomerGeoRegion"
            TargetCode="CustomerGeoRegionCode"
            TargetName="CustomerGeoRegionName"
          />

          <DeliveryAmountTopN
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />
          <DeliveryAmountPieRing
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />
          <DeliveryLinesTopN
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />
          <DeliveryLinesPieRing
            v-if="showPnProgram"
            ShowWith="Code"
            TargetCode="PnProgramCode"
            TargetName="PnProgramName"
          />
          <DeliveryPackLinesTopN v-if="showPnProgram" TargetCode="PnProgramCode" TargetName="PnProgramName" />
          <DeliveryPackLinesPieRing v-if="showPnProgram" TargetCode="PnProgramCode" TargetName="PnProgramName" />

          <DeliveryAmountTopN v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <DeliveryAmountPieRing v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <DeliveryLinesTopN v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <DeliveryLinesPieRing v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <DeliveryPackLinesTopN v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />
          <DeliveryPackLinesPieRing v-if="showPnFamily" TargetCode="PnFamilyCode" TargetName="PnFamilyName" />

          <DeliveryAmountTopN v-if="showPN" TargetCode="PN" TargetName="PN" />
          <DeliveryAmountPieRing v-if="showPN" TargetCode="PN" TargetName="PN" />
          <DeliveryLinesTopN v-if="showPN" TargetCode="PN" TargetName="PN" />
          <DeliveryLinesPieRing v-if="showPN" TargetCode="PN" TargetName="PN" />
          <DeliveryPackLinesTopN v-if="showPN" TargetCode="PN" TargetName="PN" />
          <DeliveryPackLinesPieRing v-if="showPN" TargetCode="PN" TargetName="PN" />
        </template>
        <div class="col-12">
          <QTableDeliveryLines style="height: 800px" />
          <QTableDeliveryPackLines style="height: 800px" />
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
import QCheckBoxMyDelivery from '@/components/QCheckBox/QCheckBoxMyDelivery.vue'
import QCheckBoxMySales from '@/components/QCheckBox/QCheckBoxMySales.vue'
import QCheckBoxWithTax from '@/components/QCheckBox/QCheckBoxWithTax.vue'
import QInputDateFromTo from '@/components/QInput/QInputDateFromTo.vue'
import QSelectCurrency from '@/components/QSelect/QSelectCurrency.vue'
import QSelectCustomer from '@/components/QSelect/QSelectCustomer.vue'
import QSelectCustomerCategory from '@/components/QSelect/QSelectCustomerCategory.vue'
import QSelectCustomerGeoRegion from '@/components/QSelect/QSelectCustomerGeoRegion.vue'
import QSelectCustomerType from '@/components/QSelect/QSelectCustomerType.vue'
import QSelectDeliveryDateType from '@/components/QSelect/QSelectDeliveryDateType.vue'
import QSelectLogisticsOperator from '@/components/QSelect/QSelectLogisticsOperator.vue'
import QSelectPNFamily from '@/components/QSelect/QSelectPNFamily.vue'
import QSelectPNProgram from '@/components/QSelect/QSelectPNProgram.vue'
import QSelectRep from '@/components/QSelect/QSelectRep.vue'
import QSelectSalesOrderType from '@/components/QSelect/QSelectSalesOrderType.vue'
import QSelectSite from '@/components/QSelect/QSelectSite.vue'
import QTableDeliveryLines from '@/components/QTable/QTableDeliveryLines.vue'
import QTableDeliveryPackLines from '@/components/QTable/QTableDeliveryPackLines.vue'
import DeliveryAmountPercent from '@/echarts/DeliveryAmountPercent.vue'
import DeliveryAmountPieRing from '@/echarts/DeliveryAmountPieRing.vue'
import DeliveryAmountSumByTarget from '@/echarts/DeliveryAmountSumByTarget.vue'
import DeliveryAmountTopN from '@/echarts/DeliveryAmountTopN.vue'
import DeliveryLinesPieRing from '@/echarts/DeliveryLinesPieRing.vue'
import DeliveryLinesSumByTarget from '@/echarts/DeliveryLinesSumByTarget.vue'
import DeliveryLinesTopN from '@/echarts/DeliveryLinesTopN.vue'
import DeliveryPackLinesPieRing from '@/echarts/DeliveryPackLinesPieRing.vue'
import DeliveryPackLinesSumByTarget from '@/echarts/DeliveryPackLinesSumByTarget.vue'
import DeliveryPackLinesTopN from '@/echarts/DeliveryPackLinesTopN.vue'

const layoutStore = useLayoutStore()
const localeStore = useLocaleStore()
const { deliverySearchMore } = storeToRefs(localeStore)

const showDetails = ref(false)
const showPN = ref(false)
const showCustomer = ref(false)
const showLogisticsOperator = ref(false)
const showCustomerCategory = ref(false)
const showCustomerType = ref(false)
const showCustomerGeoRegion = ref(false)
const showRepresentative = ref(false)
const showPnProgram = ref(false)
const showPnFamily = ref(false)
</script>
