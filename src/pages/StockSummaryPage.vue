<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 02:56:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-02 13:42:24
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QSelectSite />
      <q-input
        v-model="stockSearchPN"
        dense
        outlined
        clearable
        hide-hint
        hide-bottom-space
        debounce="1000"
        class="col-grow"
        :label="$t('S.FILTER_PN')"
        :hint="$t('S.FILTER_PN_HINT')"
      />
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <div :style="layoutStore.getDomStyle(98)">
      <div class="row q-col-gutter-sm q-pa-sm">
        <div class="col-12">
          <QMarkupTableStockSummaryVue />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLayoutStore } from '@/stores/LayoutStore'
import { useLocaleStore } from '@/stores/LocaleStore'

import QMarkupTableStockSummaryVue from '@/components/QMarkupTable/QMarkupTableStockSummary.vue'
import QSelectSite from '@/components/QSelect/QSelectSite.vue'

const layoutStore = useLayoutStore()
const localeStore = useLocaleStore()

const { stockSearchPN } = storeToRefs(localeStore)
</script>
<style lang="sass" scoped></style>
