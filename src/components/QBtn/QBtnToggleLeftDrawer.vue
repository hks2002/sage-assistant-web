<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-04-21 00:58:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:53:53
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-btn round aria-label="Menu" icon="format_indent_decrease" @click="layoutStore.toggleLeftDrawer()" />
</template>
<script setup vapor>
import { useLayoutStore } from '@/stores/LayoutStore'
const layoutStore = useLayoutStore()
</script>
