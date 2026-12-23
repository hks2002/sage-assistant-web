<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-17 23:04:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-24 00:13:52
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QInputDateFromTo />
      <q-separator vertical />
      <QSelectSite />
      <q-separator vertical />
      <QInputAccountEntryType />
      <QInputAccountEntryNO />
      <QInputAccountNO />
      <q-separator vertical />
      <QInputFiscalYear />
      <QInputEntryPeriod />
      <q-separator vertical />
      <QSelectAccountant />
      <QCheckBoxMyAccountEntry />
      <q-separator vertical />
      <QBtnDownloadFile fileName="Batch_Account_Entry.xlsx" :tooltip="'Batch Account Entry Tool'" />
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <div :style="layoutStore.getDomStyle(98)">
      <div class="row q-col-gutter-sm q-pa-sm">
        <div class="col-12">
          <QTableAccountEntry />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { useLayoutStore } from '@/stores/LayoutStore'

import QBtnDownloadFile from '@/components/QBtn/QBtnDownloadFile.vue'
import QCheckBoxMyAccountEntry from '@/components/QCheckBox/QCheckBoxMyAccountEntry.vue'
import QInputAccountEntryNO from '@/components/QInput/QInputAccountEntryNO.vue'
import QInputAccountEntryType from '@/components/QInput/QInputAccountEntryType.vue'
import QInputAccountNO from '@/components/QInput/QInputAccountNO.vue'
import QInputDateFromTo from '@/components/QInput/QInputDateFromTo.vue'
import QInputEntryPeriod from '@/components/QInput/QInputEntryPeriod.vue'
import QInputFiscalYear from '@/components/QInput/QInputFiscalYear.vue'
import QSelectAccountant from '@/components/QSelect/QSelectAccountant.vue'
import QSelectSite from '@/components/QSelect/QSelectSite.vue'
import QTableAccountEntry from '@/components/QTable/QTableAccountEntry.vue'

const layoutStore = useLayoutStore()
</script>
