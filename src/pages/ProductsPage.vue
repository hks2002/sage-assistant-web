<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-02 16:56:00
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QSelectPNHelper
        class="col-3"
        :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.PRODUCTS') })"
        @update:model-value="update"
      />
      <q-separator vertical />
      <QCheckBoxWithPN />
      <QCheckBoxWithCSPN />
      <q-separator vertical />
      <div>{{ $t('S.CUSTOMER') }}:</div>
      <QCheckBoxBetweenSite />
      <QCheckBoxExcludeHK />
      <q-separator vertical />
      <QSelectCurrency />
      <QSelectRequestLimitN />
      <q-separator vertical />
      <QBtnDownloadFile fileName="Batch_PN_Sales_Order.xlsx" :tooltip="'Batch Sales Order Tool'" />
      <QBtnDownloadFile fileName="Batch_PN_Sales_Quote.xlsx" :tooltip="'Batch Sales Quote Tool'" />
      <QBtnDownloadFile fileName="Batch_PN_Sales_Cost.xlsx" :tooltip="'Batch Sales Cost Tool'" />
      <QBtnDownloadFile fileName="Batch_PN_Sales_Cost_Details.xlsx" :tooltip="'Batch Sales Cost Details Tool'" />
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <WaitInputLottieVue v-if="!PN" />
    <div v-else :style="layoutStore.getDomStyle(50)">
      <div class="row q-col-gutter-sm q-pa-sm">
        <div class="col-12">
          <QCardPNIndustrialization :PN="PN" />
        </div>
        <div class="col">
          <q-card style="height: 300px">
            <q-scroll-area style="height: 300px">
              <QListPnList :PN="PN" />
            </q-scroll-area>
          </q-card>
        </div>
        <div class="col-4">
          <EchartSalesDeliveryHistory style="height: 300px" :PN="PN" />
        </div>
        <div class="col-5">
          <EchartInventoryStock style="height: 300px" :PN="PN" />
        </div>

        <div class="col-12 col-12-font-size-keep">
          <EchartSalesOrderHistory style="height: 400px" :PN="PN" />
        </div>
        <div class="col-12 col-12-font-size-keep">
          <EchartSalesQuoteHistory style="height: 400px" :PN="PN" />
        </div>
        <div class="col-12 col-12-font-size-keep">
          <EchartSalesCostHistory style="height: 400px" :PN="PN" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { ref } from 'vue'

import { useLayoutStore } from '@/stores/LayoutStore'

import WaitInputLottieVue from '@/components/Lottie//LottieWaitInput.vue'
import QBtnDownloadFile from '@/components/QBtn/QBtnDownloadFile.vue'
import QCardPNIndustrialization from '@/components/QCard/QCardPNIndustrialization.vue'
import QCheckBoxBetweenSite from '@/components/QCheckBox/QCheckBoxBetweenSite.vue'
import QCheckBoxExcludeHK from '@/components/QCheckBox/QCheckBoxExcludeHK.vue'
import QCheckBoxWithCSPN from '@/components/QCheckBox/QCheckBoxWithCSPN.vue'
import QCheckBoxWithPN from '@/components/QCheckBox/QCheckBoxWithPN.vue'
import QListPnList from '@/components/QList/QListPnList.vue'
import QSelectCurrency from '@/components/QSelect/QSelectCurrency.vue'
import QSelectPNHelper from '@/components/QSelect/QSelectPNHelper.vue'
import QSelectRequestLimitN from '@/components/QSelect/QSelectRequestLimitN.vue'
import EchartInventoryStock from '@/echarts/raw/EchartInventoryStock.vue'
import EchartSalesCostHistory from '@/echarts/raw/EchartSalesCostHistory.vue'
import EchartSalesDeliveryHistory from '@/echarts/raw/EchartSalesDeliveryHistory.vue'
import EchartSalesOrderHistory from '@/echarts/raw/EchartSalesOrderHistory.vue'
import EchartSalesQuoteHistory from '@/echarts/raw/EchartSalesQuoteHistory.vue'

const PN = ref('')
const layoutStore = useLayoutStore()

// actions
const update = newPN => {
  PN.value = newPN
}
</script>
<style lang="scss" scoped></style>
