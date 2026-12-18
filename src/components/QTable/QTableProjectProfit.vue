<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 22:34:44
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <QTableColumn
    columnName="ProjectProfit"
    url="/sa-api/data-query/s/project-profit"
    :title="$t('S.PROJECT_PROFIT')"
    :searchFun="useProjectProfitSearch"
  >
    <template v-if="showExpand" #body-expand="props">
      <q-tr v-if="props.row.details.length > 0">
        <q-td style="width: 30px" />
        <q-td style="white-space: pre-wrap; word-break: break-all" :colspan="props.cols.length - 1">
          <q-table
            hide-bottom
            style="width: fit-content; max-width: 100%"
            :columns="subColumns"
            :rows="props.row.details"
          >
            <template #body-cell-index="props">
              <q-td :props="props">
                {{ props.rowIndex + 1 }}
              </q-td>
            </template>
          </q-table>
        </q-td>
      </q-tr>
    </template>
  </QTableColumn>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { useProjectProfitSearch } from '@/assets/useProjectProfitSearch'
import { createColumns } from '@/components/QTable/columns/index'
import { useLocaleStore } from '@/stores/LocaleStore'

import QTableColumn from '@/components/QTable/template/QTableWithColumn.vue'

const { profitDetails } = storeToRefs(useLocaleStore())
const showExpand = computed(() => profitDetails.value === 'Y')
const subColumns = computed(() => createColumns('ProjectProfitDetails'))
</script>
