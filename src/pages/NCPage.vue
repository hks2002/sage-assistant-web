<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 02:25:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-18 01:49:46
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-pa-sm">
      <QBtnGroupDateRange />
      <QInputDateFromTo />
      <q-separator vertical />
      <QSelectSite />
      <q-separator vertical />
      <QSelectRENCCat />
      <q-separator vertical />
      <QSelectNCCategory />
      <QSelectNCType />
      <q-separator vertical />
      <QSelectProjectHelper />
      <q-separator vertical />
      <QSelectCustomer />
      <QSelectSupplier />
      <q-separator vertical />
      <QSelectQC />
      <QCheckBoxMyNC />
      <q-separator vertical />
      <q-checkbox v-model="showMore" dense :label="$t('S.SHOW_MORE_DETAILS')" />
      <template v-if="showMore">
        <q-checkbox v-model="showCustomer" dense :label="$t('S.CUSTOMER')" />
        <q-checkbox v-model="showSupplier" dense :label="$t('S.SUPPLIER')" />
        <q-checkbox v-model="showNCCategory" dense :label="$t('S.NC_CATEGORY')" />
        <q-checkbox v-model="showNCType" dense :label="$t('S.NC_TYPE')" />
        <q-checkbox v-model="showQC" dense :label="$t('S.QC')" />
      </template>
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <div class="row q-col-gutter-sm q-pa-sm" :style="layoutStore.getDomStyle(98)">
      <NCLinesSumByTarget SerialsBy="Site" />
      <NCLinesSumByTarget SerialsBy="NCCatCode" />
      <NCLinesSumByTarget SerialsBy="NCTypeCode" />
      <template v-if="showMore">
        <NCLinesTopN v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
        <NCLinesPieRing v-if="showCustomer" TargetCode="CustomerCode" TargetName="CustomerName" />
        <NCLinesTopN v-if="showSupplier" TargetCode="SupplierCode" TargetName="SupplierName" />
        <NCLinesPieRing v-if="showSupplier" TargetCode="SupplierCode" TargetName="SupplierName" />
        <NCLinesTopN v-if="showNCCategory" TargetCode="NCCatCode" TargetName="NCCatName" />
        <NCLinesPieRing v-if="showNCCategory" TargetCode="NCCatCode" TargetName="NCCatName" />
        <NCLinesTopN v-if="showNCType" TargetCode="NCTypeCode" TargetName="NCTypeName" />
        <NCLinesPieRing v-if="showNCType" TargetCode="NCTypeCode" TargetName="NCTypeName" />
        <NCLinesTopN v-if="showQC" TargetCode="QCCode" TargetName="QCName" />
        <NCLinesPieRing v-if="showQC" TargetCode="QCCode" TargetName="QCName" />
      </template>
      <div class="col-12">
        <QTableNCLines />
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { ref } from 'vue'

import { useLayoutStore } from '@/stores/LayoutStore'

import QBtnGroupDateRange from '@/components/QBtnGroup/QBtnGroupDateRange.vue'
import QCheckBoxMyNC from '@/components/QCheckBox/QCheckBoxMyNC.vue'
import QInputDateFromTo from '@/components/QInput/QInputDateFromTo.vue'
import QSelectCustomer from '@/components/QSelect/QSelectCustomer.vue'
import QSelectNCCategory from '@/components/QSelect/QSelectNCCategory.vue'
import QSelectNCType from '@/components/QSelect/QSelectNCType.vue'
import QSelectProjectHelper from '@/components/QSelect/QSelectProjectHelper.vue'
import QSelectQC from '@/components/QSelect/QSelectQC.vue'
import QSelectRENCCat from '@/components/QSelect/QSelectRENCCat.vue'
import QSelectSite from '@/components/QSelect/QSelectSite.vue'
import QSelectSupplier from '@/components/QSelect/QSelectSupplier.vue'
import QTableNCLines from '@/components/QTable/QTableNCLines.vue'
import NCLinesPieRing from '@/echarts/NCLinesPieRing.vue'
import NCLinesSumByTarget from '@/echarts/NCLinesSumByTarget.vue'
import NCLinesTopN from '@/echarts/NCLinesTopN.vue'

const layoutStore = useLayoutStore()

const showMore = ref(false)
const showCustomer = ref(false)
const showSupplier = ref(false)
const showNCCategory = ref(false)
const showNCType = ref(false)
const showQC = ref(false)
</script>
