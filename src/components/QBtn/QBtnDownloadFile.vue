<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-04-21 00:58:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-10 12:16:11
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-btn icon="rocket" target="_blank" @click="doDownload">
    <q-tooltip>{{ props.tooltip }}</q-tooltip>
  </q-btn>
</template>
<script setup vapor>
import { exportFile } from 'quasar'
import { useQuasar } from 'quasar'
const $q = useQuasar()

const props = defineProps({
  fileName: {
    type: String,
    required: true
  },
  tooltip: {
    type: String,
    required: true
  }
})

function doDownload() {
  const url = `/sa-api/data-query/b/download-file?fileName=${encodeURIComponent(props.fileName)}`
  // fetch拉取blob，交给quasar exportFile下载
  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error()
      return res.blob()
    })
    .then(blob => {
      exportFile(props.fileName, blob) // quasar内置工具，一键触发下载
    })
    .catch(() => {
      $q.notify({ type: 'negative', message: '文件下载失败' })
    })
}
</script>
