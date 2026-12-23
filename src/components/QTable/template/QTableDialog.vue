<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-23 10:26:23
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-dialog ref="dialogRef" full-width full-height @hide="onDialogHide">
    <q-card style="height: 98vh; max-height: 98vh; display: flex; flex-direction: column">
      <q-card-section style="flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column">
        <q-table
          dense
          bordered
          virtual-scroll
          row-key="_uid"
          class="table-sticky"
          virtual-scroll-slice-size="50"
          virtual-scroll-slice-ratio-after="1"
          virtual-scroll-slice-ratio-before="1"
          style="flex: 1 1 auto; min-height: 0; max-height: none"
          :rows="rows"
          :columns="columns"
          :rows-per-page-options="[200, 500, 0]"
          :table-row-class-fn="row => row._rowColor"
        >
          <template #top="scope">
            <slot name="top" v-bind="scope">
              <div class="col-12 text-h6 text-center">
                {{ title }}
                <q-btn flat dense icon="get_app" color="primary" @click="download()" />
              </div>
            </slot>
          </template>
        </q-table>
      </q-card-section>
      <q-card-actions align="right">
        <q-btn label="OK" color="primary" @click="onDialogOK" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { uid, useDialogPluginComponent } from 'quasar'
import { computed } from 'vue'

import { jsonToExcel } from '@/assets/dataUtils'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  data: {
    type: Array,
    default: () => [{}]
  },
  header: {
    type: Array,
    default: () => []
  }
})
defineEmits([
  // 必需；需要指定组件通过 useDialogPluginComponent() 发出的事件
  ...useDialogPluginComponent.emits
])
const { dialogRef, onDialogHide, onDialogOK } = useDialogPluginComponent()

const columns = computed(() => {
  // 有传 header 时按 header 的顺序显示，否则使用数据字段顺序
  const fields = props.header.length > 0 ? props.header : Object.keys(props.data[0] ?? {})

  return fields.map(key => ({
    name: key,
    label: key,
    field: key,
    align: 'left'
  }))
})

const rows = computed(() => {
  // 使用当前显示的第一列字段
  const firstField = columns.value[0]?.field

  let previousValue
  let colorIndex = -1
  let hasPrevious = false

  return props.data.map(row => {
    // @ts-ignore
    const currentValue = row[firstField]

    if (!hasPrevious || currentValue !== previousValue) {
      colorIndex = (colorIndex + 1) % 2
      previousValue = currentValue
      hasPrevious = true
    }
    return {
      .../** @type {Object} */ (row),
      _uid: uid(),
      _rowColor: colorIndex === 1 ? 'bg-grey-4' : ''
    }
  })
})

const download = () => {
  jsonToExcel(props.title, props.title, props.data)
}
</script>
