<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-08 01:38:33
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-table
    v-model:selected="selected"
    v-model:pagination="pagination"
    flat
    dense
    bordered
    virtual-scroll
    hide-selected-banner
    row-key="_uid"
    class="my-table"
    virtual-scroll-slice-size="50"
    virtual-scroll-slice-ratio-after="1"
    virtual-scroll-slice-ratio-before="1"
    :rows="rows"
    :columns="columns"
    :loading="showLoading"
    :rows-per-page-options="rowsPerPageOptions"
    :selection="linkModel === 'list' ? 'none' : 'single'"
    @request="doLoad"
    @selection="doSelect"
  >
    <template #top>
      <template v-if="linkModel === 'assign'">
        <div class="text-h6">{{ $t('S.ASSIGN') }}</div>
      </template>
      <template v-if="linkModel === 'unassign'">
        <div class="text-h6">{{ $t('S.UNASSIGN') }}</div>
      </template>
      <q-btn
        v-if="targetModel === 'edit'"
        round
        icon="link"
        :outline="linkModel === 'assign' ? false : true"
        :disable="
          !userInfoStore.hasPermission(props.target + '-' + props.linkTo + '-assign') ||
          linkModel === 'assign' ||
          linkModel === 'unassign'
        "
        @click="doAssignModel"
      >
        <q-tooltip>{{ $t('S.ADD') }}</q-tooltip>
      </q-btn>
      <q-btn
        v-if="targetModel === 'edit'"
        round
        icon="link_off"
        :outline="linkModel === 'unassign' ? false : true"
        :disable="
          !userInfoStore.hasPermission(props.target + '-' + props.linkTo + '-unassign') ||
          linkModel === 'assign' ||
          linkModel === 'unassign'
        "
        @click="doUnAssignModel"
      >
        <q-tooltip>{{ $t('S.REMOVE') }}</q-tooltip>
      </q-btn>
      <q-btn v-if="linkModel === 'assign' || linkModel === 'unassign'" round outline icon="logout" @click="doListModel">
        <q-tooltip>{{ $t('S.EXIT') }}</q-tooltip>
      </q-btn>
      <q-space />
      <!-- Search -->
      <q-input
        v-model="searchingVal"
        clearable
        hide-bottom-space
        debounce="200"
        :label="$t('S.SEARCH')"
        :hint="$t('S.SEARCH_HINT')"
        :rules="[val => minLength(val, 1)]"
        @keyup.enter="doSearch"
        @update:model-value="doSearch"
      >
        <template #append>
          <q-btn flat dense icon="search" @click="doSearch" />
        </template>
      </q-input>
    </template>
    <template #pagination="scope">
      <q-pagination
        v-model="scope.pagination.page"
        outline
        boundary-links
        direction-links
        boundary-numbers
        size="sm"
        :ellipses="false"
        :max-pages="maxPage"
        :max="scope.pagesNumber"
        @update:model-value="updatePage"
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
import { computed, onMounted, watch } from 'vue'

import { minLength } from '@/assets/rules'
import { useTableLink } from '@/assets/useTableLink'
import { createColumns } from '@/components/QTable/columns/index'
import { usePaginationStore } from '@/stores/PaginationStore'
import { useUserInfoStore } from '@/stores/UserInfoStore'

// props
const props = defineProps({
  target: { type: String, required: true },
  linkTo: { type: String, required: true }
})

// common vars
const userInfoStore = useUserInfoStore()
const paginationStore = usePaginationStore()
const { rowsPerPageOptions, maxPage } = paginationStore

const columns = computed(() => createColumns(props.linkTo))

// use table link
const {
  showLoading,
  rows,
  selected,
  searchingVal,
  pagination,
  linkModel,
  targetModel,
  targetId,
  doLoad,
  doListModel,
  doAssignModel,
  doUnAssignModel,
  doSearch,
  updatePage,
  doSelect
} = useTableLink(props.target, props.linkTo)

// events
onMounted(() => {
  doListModel()
})
watch(targetId, () => {
  doLoad({ pagination: pagination.value })
})
</script>

<style lang="scss"></style>
