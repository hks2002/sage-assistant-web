<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:20:03
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <QTableList target="log" :show-only="true" :style="layoutStore.getDomStyle(0)" />
  </q-page>
</template>

<script setup vapor>
import { useLayoutStore } from '@/stores/LayoutStore'

import QTableList from '@/components/QTable/template/QTableList.vue'

// page/dom height
const layoutStore = useLayoutStore()
</script>
<style lang="scss" scoped>
.table-sticky {
  --stick-width-col-0: 44px;
  --stick-width-col-1: 60px;
  --stick-width-col-2: 130px;
  --stick-width-col-3: 150px;
  --stick-width-col-4: 80px;
  --stick-width-col-5: 80px;

  --sticky-left-col-0: 0px;
  --sticky-left-col-1: calc(var(--sticky-left-col-0) + var(--stick-width-col-0));
  --sticky-left-col-2: calc(var(--sticky-left-col-1) + var(--stick-width-col-1));
  --sticky-left-col-3: calc(var(--sticky-left-col-2) + var(--stick-width-col-2));
  --sticky-left-col-4: calc(var(--sticky-left-col-3) + var(--stick-width-col-3));
  --sticky-left-col-5: calc(var(--sticky-left-col-4) + var(--stick-width-col-4));
  --sticky-left-col-6: calc(var(--sticky-left-col-5) + var(--stick-width-col-5));
}
</style>
