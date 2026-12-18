<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 02:58:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-02 13:45:34
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QSelectSite />
      <QInputDateFromTo />
      <q-input
        v-model="stockSearchPN"
        dense
        outlined
        clearable
        hide-hint
        hide-bottom-space
        class="col"
        debounce="1000"
        hint="MS 856A NUT SCREW"
        :label="$t('S.FILTER_PN_OR_NAME')"
      />
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <div :style="layoutStore.getDomStyle(98)">
      <div class="row q-col-gutter-sm q-pa-sm">
        <div class="col-12">
          <QTableStockHistory style="height: 1200px" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLayoutStore } from '@/stores/LayoutStore'
import { useLocaleStore } from '@/stores/LocaleStore'

import QInputDateFromTo from '@/components/QInput/QInputDateFromTo.vue'
import QSelectSite from '@/components/QSelect/QSelectSite.vue'
import QTableStockHistory from '@/components/QTable/QTableStockHistory.vue'

const layoutStore = useLayoutStore()
const localeStore = useLocaleStore()

const { stockSearchPN } = storeToRefs(localeStore)
</script>
<style lang="scss" scoped></style>
