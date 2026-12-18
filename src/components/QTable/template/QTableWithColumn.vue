<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-16 18:35:19
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-table
    v-model:pagination="pagination"
    v-bind="attrs"
    flat
    dense
    bordered
    virtual-scroll
    row-key="_uid"
    class="table-sticky"
    virtual-scroll-item-size="32"
    virtual-scroll-slice-size="10"
    virtual-scroll-slice-ratio-after="2"
    virtual-scroll-slice-ratio-before="2"
    :rows="rows"
    :columns="columns"
    :loading="showLoading"
    :rows-per-page-options="rowsPerPageOptions"
    @request="doUpdate"
  >
    <template #top="scope">
      <slot name="top" v-bind="scope">
        <div class="col-12 text-h6 text-center">
          {{ title }}
          <q-btn flat dense icon="get_app" color="primary" @click="download()" />
        </div>
      </slot>
    </template>
    <template #pagination="scope">
      <slot name="pagination" v-bind="scope">
        <q-pagination
          v-model="scope.pagination.page"
          boundary-links
          direction-links
          boundary-numbers
          size="sm"
          :max-pages="10"
          :max="scope.pagesNumber"
          @update:model-value="updatePage"
        >
        </q-pagination>
        {{ $q.lang.table.allRows }} {{ scope.pagination.rowsNumber }}
      </slot>
    </template>
    <template #loading>
      <slot name="loading">
        <q-inner-loading showing>
          <q-spinner-ios size="50px" color="primary" />
        </q-inner-loading>
      </slot>
    </template>
    <template v-for="name in appendSlots()" :key="name" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </q-table>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { uid } from 'quasar'
import { computed, onMounted, ref, useAttrs, useSlots, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { jsonToExcel } from '@/assets/dataUtils'
import { usePagination } from '@/assets/usePagination'
import { createColumns } from '@/components/QTable/columns/index'
import { usePaginationStore } from '@/stores/PaginationStore'

const props = defineProps({
  title: { type: String, required: true },
  columnName: { type: String, required: true },
  url: { type: String, required: true },
  searchFun: { type: Function, required: true }
})

const attrs = useAttrs()
const slots = useSlots()
const appendSlots = () => Object.keys(slots)

// component vars
const rows = ref([])
const columns = computed(() => createColumns(props.columnName))

// common vars
const showLoading = ref(false)
const { watchList, requestParams } = props.searchFun()
const { pagination, pageRequestParam } = usePagination()
const { rowsPerPageOptions } = storeToRefs(usePaginationStore())

// actions
const doUpdate = requestProp => {
  showLoading.value = true
  const params = {
    ...requestParams(),
    // if doesn't passing pagination, use preset pagination
    ...pageRequestParam(requestProp?.pagination || pagination.value)
  }

  Promise.all([axiosGetData(props.url + '-cnt', params, props.title), axiosGetData(props.url, params, props.title)])
    .then(val => {
      // don't forget to update local pagination object
      pagination.value.rowsNumber = parseInt(val[0]?.[0]?.['Total'] || '0')
      // dataArray[1] is the data array, add _uid to each row
      rows.value =
        val[1].map(item => ({
          ...item,
          _uid: uid()
        })) || []
    })
    .finally(() => {
      showLoading.value = false
    })
}

const download = () => {
  showLoading.value = true
  const params = {
    ...requestParams(),
    offset: 0,
    limit: 99999
  }

  axiosGetData(props.url, params, props.title)
    .then(data => {
      jsonToExcel(props.title, props.title, data)
    })
    .finally(() => {
      showLoading.value = false
    })
}

const updatePage = page => {
  pagination.value.page = page
  doUpdate()
}

// events
onMounted(() => {
  doUpdate()
})
watch(watchList, () => {
  doUpdate()
})
</script>
