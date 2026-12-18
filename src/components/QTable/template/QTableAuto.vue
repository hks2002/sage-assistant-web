<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-29 09:58:03
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-table
    flat
    dense
    bordered
    virtual-scroll
    row-key="_uid"
    class="table-sticky"
    style="max-height: 600px"
    virtual-scroll-slice-size="50"
    virtual-scroll-slice-ratio-after="1"
    virtual-scroll-slice-ratio-before="1"
    :rows="rows"
    :columns="columns"
    :loading="props.loading"
    :rows-per-page-options="rowsPerPageOptions"
  >
    <template #loading>
      <q-inner-loading showing>
        <q-spinner-ios size="50px" color="primary" />
      </q-inner-loading>
    </template>
    <template #top>
      <q-btn outline icon="download" @click="doDownload">
        <q-tooltip>{{ $t('S.DOWNLOAD') }}</q-tooltip>
      </q-btn>
    </template>
  </q-table>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { uid } from 'quasar'
import { computed } from 'vue'

import { jsonToExcel } from '@/assets/dataUtils'
import { usePaginationStore } from '@/stores/PaginationStore'

const props = defineProps({
  data: {
    type: Array,
    default: () => [{}]
  },
  fileName: {
    type: String,
    default: 'AutoTable'
  },
  sheetName: {
    type: String,
    default: 'AutoTable'
  },
  loading: {
    type: Boolean,
    default: false
  }
})
const { rowsPerPageOptions } = storeToRefs(usePaginationStore())

const getColumns = v => {
  if (v.length > 0) {
    return Object.keys(v[0]).map(
      key =>
        /** @type {const} */ ({
          name: key,
          label: key,
          field: key,
          align: 'left'
        })
    )
  }
  return []
}

const columns = computed(() => {
  return getColumns(props.data)
})

const rows = computed(() => {
  return props.data.map(row => {
    return {
      .../** @type {Object} */ (row),
      _uid: uid()
    }
  })
})

const doDownload = () => {
  jsonToExcel(props.fileName, props.sheetName, props.data, null)
}
</script>
