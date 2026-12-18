<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-10 12:45:10
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<!-- must provide id in rows -->
<template>
  <q-table
    v-model:selected="selected"
    v-model:pagination="pagination"
    flat
    dense
    bordered
    virtual-scroll
    row-key="_uid"
    selection="single"
    class="table-sticky"
    virtual-scroll-slice-size="50"
    virtual-scroll-slice-ratio-after="1"
    virtual-scroll-slice-ratio-before="1"
    :rows="rows"
    :columns="columns"
    :loading="showLoading"
    :visible-columns="visibleColumns"
    :rows-per-page-options="rowsPerPageOptions"
    @request="doLoad"
    @row-click="doSelect"
  >
    <template #top>
      <q-btn
        v-if="!props.readonly"
        round
        outline
        icon="add"
        :disable="!userInfoStore.hasPermission(props.target + '-create')"
        @click="doAdd"
      >
        <q-tooltip>{{ $t('S.ADD') }}</q-tooltip>
      </q-btn>
      <q-btn
        v-if="!props.readonly"
        round
        outline
        icon="remove"
        :disable="!userInfoStore.hasPermission(props.target + '-delete') || selected.length === 0"
        @click="doRemove"
      >
        <q-tooltip>{{ $t('S.REMOVE') }}</q-tooltip>
      </q-btn>
      <q-btn
        dense
        round
        outline
        icon="refresh"
        color="primary"
        :disable="!userInfoStore.hasPermission(props.target + '-query')"
        @click="doSearch"
      >
        <q-tooltip>{{ $t('S.REFRESH') }}</q-tooltip>
      </q-btn>
      <q-space />
      <!-- Search -->
      <q-input
        v-model="searchingVal"
        dense
        outlined
        clearable
        hide-bottom-space
        debounce="200"
        :label="$t('S.SEARCH')"
        :rules="[val => minLength(val, 3)]"
        :disable="!userInfoStore.hasPermission(props.target + '-query')"
        @keyup.enter="doSearch"
        @update:model-value="doSearch"
      >
        <template #append>
          <q-btn flat dense icon="search" @click="doSearch" />
        </template>
        <q-tooltip> {{ $t('S.SEARCH_HINT') }} </q-tooltip>
      </q-input>
      <!-- Columns -->
      <q-select
        v-model="visibleColumns"
        multiple
        emit-value
        map-options
        hide-bottom-space
        option-value="name"
        option-label="label"
        style="max-width: 150px"
        :options="columns"
        :display-value="$q.lang.table.columns"
      >
        <template #option="scope">
          <q-item v-bind="scope.itemProps">
            <q-item-section>
              <q-checkbox dense :model-value="scope.selected" @update:model-value="scope.toggleOption(scope.opt)" />
            </q-item-section>
            <q-item-section>
              <q-item-label dense>{{ scope.opt.label }}</q-item-label>
            </q-item-section>
          </q-item>
        </template>
        <q-tooltip> {{ $t('S.SELECT_COLUMNS_HINT') }} </q-tooltip>
      </q-select>
    </template>
    <template #pagination="scope">
      <q-pagination
        v-model="scope.pagination.page"
        input
        outline
        boundary-links
        direction-links
        boundary-numbers
        size="sm"
        :ellipses="false"
        :max-pages="maxPage"
        :max="scope.pagesNumber"
        :disable="!userInfoStore.hasPermission(props.target + '-query')"
        @update:model-value="doUpdatePage"
      />
      {{ $q.lang.table.allRows }} {{ scope.pagination.rowsNumber }}
    </template>
    <template #loading>
      <q-inner-loading showing>
        <q-spinner-ios size="50px" color="primary" />
      </q-inner-loading>
    </template>
  </q-table>
</template>

<script setup vapor>
import { onMounted, ref, computed } from 'vue'

import { minLength } from '@/assets/rules'
import { useTable } from '@/assets/useTable'
import { createColumns } from '@/components/QTable/columns/index'
import { usePaginationStore } from '@/stores/PaginationStore'
import { useUserInfoStore } from '@/stores/UserInfoStore'

// props
const props = defineProps({
  target: { type: String, required: true },
  readonly: { type: Boolean, default: false }
})

// common vars
const userInfoStore = useUserInfoStore()
const paginationStore = usePaginationStore()
const { rowsPerPageOptions, maxPage } = paginationStore

const columns = computed(() => createColumns(props.target))
const visibleColumns = ref(columns.value.map(col => col.name))

// use table
const {
  showLoading,
  rows,
  selected,
  searchingVal,
  pagination,
  doLoad,
  doLoadThenSelectFirst,
  doSearch,
  doUpdatePage,
  doSelect,
  doAdd,
  doRemove
} = useTable(props.target, props.readonly)

// events
onMounted(() => {
  doLoadThenSelectFirst({ pagination: pagination.value })
})
</script>
<style lang="scss">
.q-pagination .q-field__control {
  height: 36px;
  padding: 0px;
}
</style>
