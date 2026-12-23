<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-17 23:04:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-24 00:24:49
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row q-gutter-sm q-px-sm items-center">
      <QInputTableName />
      <QInputTableTitle />
      <QInputFieldName />
      <QInputFieldTitle />
    </div>
    <q-separator size="2px" class="q-mt-sm" />
    <!-- one row 50px,two rows 98 px -->
    <div :style="layoutStore.getDomStyle(98)">
      <div class="row q-col-gutter-sm q-pa-sm">
        <div class="col-6">
          <QTableSageTables style="height: 600px" />
        </div>
        <div class="col-6">
          <QTableSageTableFields style="height: 600px" />
        </div>
        <div class="col-6">
          <QTableSageTableIndexes style="height: 600px" />
        </div>
        <div class="col-6">
          <QTableSageMenus style="height: 600px" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { useLayoutStore } from '@/stores/LayoutStore'

import QInputFieldName from '@/components/QInput/QInputFieldName.vue'
import QInputFieldTitle from '@/components/QInput/QInputFieldTitle.vue'
import QInputTableName from '@/components/QInput/QInputTableName.vue'
import QInputTableTitle from '@/components/QInput/QInputTableTitle.vue'
import QTableSageMenus from '@/components/QTable/QTableSageMenus.vue'
import QTableSageTableFields from '@/components/QTable/QTableSageTableFields.vue'
import QTableSageTableIndexes from '@/components/QTable/QTableSageTableIndexes.vue'
import QTableSageTables from '@/components/QTable/QTableSageTables.vue'

const layoutStore = useLayoutStore()
</script>
