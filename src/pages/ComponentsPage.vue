<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-02 16:55:54
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QSelectPNHelper
        class="col-3"
        :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.COMPONENTS') })"
        @update:model-value="update"
      />
      <q-separator vertical />
      <QCheckBoxWithPN />
      <QCheckBoxWithCSPN />
      <q-separator vertical />
      <div>{{ $t('S.SUPPLIER') }}:</div>
      <QCheckBoxBetweenSite />
      <q-separator vertical />
      <QSelectCurrency />
      <QSelectRequestLimitN />
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <div :style="layoutStore.getDomStyle(50)">
      <WaitInputLottieVue v-if="!PN" />
      <div v-else class="row q-col-gutter-sm q-pa-sm">
        <div class="col">
          <q-card style="height: 300px">
            <q-scroll-area style="height: 300px">
              <QListPnList :PN="PN" />
            </q-scroll-area>
          </q-card>
        </div>
        <div class="col-3">
          <q-card style="height: 300px">
            <q-scroll-area style="height: 300px">
              <QListOptionPnList :PN="PN" />
            </q-scroll-area>
          </q-card>
        </div>
        <div class="col-6">
          <EchartInventoryStock style="height: 300px" :PN="PN" />
        </div>
        <div class="col-6">
          <EchartPurchaseReceiveHistory BY="SupplierName" style="height: 300px" :PN="PN" />
        </div>
        <div class="col">
          <EchartPurchaseReceiveHistory BY="PurchaseSite" style="height: 300px" :PN="PN" />
        </div>
        <div class="col-12 col-12-font-size-keep">
          <EchartPurchaseOrderHistory BY="SupplierName" style="height: 400px" :PN="PN" />
        </div>
        <div class="col-12 col-12-font-size-keep">
          <EchartPurchaseOrderHistory BY="PurchaseSite" style="height: 400px" :PN="PN" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { ref } from 'vue'

import { useLayoutStore } from '@/stores/LayoutStore'

import WaitInputLottieVue from '@/components/Lottie//LottieWaitInput.vue'
import QCheckBoxBetweenSite from '@/components/QCheckBox/QCheckBoxBetweenSite.vue'
import QCheckBoxWithCSPN from '@/components/QCheckBox/QCheckBoxWithCSPN.vue'
import QCheckBoxWithPN from '@/components/QCheckBox/QCheckBoxWithPN.vue'
import QListOptionPnList from '@/components/QList/QListOptionPnList.vue'
import QListPnList from '@/components/QList/QListPnList.vue'
import QSelectCurrency from '@/components/QSelect/QSelectCurrency.vue'
import QSelectPNHelper from '@/components/QSelect/QSelectPNHelper.vue'
import QSelectRequestLimitN from '@/components/QSelect/QSelectRequestLimitN.vue'
import EchartInventoryStock from '@/echarts/raw/EchartInventoryStock.vue'
import EchartPurchaseOrderHistory from '@/echarts/raw/EchartPurchaseOrderHistory.vue'
import EchartPurchaseReceiveHistory from '@/echarts/raw/EchartPurchaseReceiveHistory.vue'

// common vars
const layoutStore = useLayoutStore()

const PN = ref('')

// actions
const update = newPN => {
  PN.value = newPN
}
</script>
