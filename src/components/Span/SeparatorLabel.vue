<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-04-13 09:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-07-03 01:15:17
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <div class="row items-center">
    <span class="q-pl-md">{{ props.label }}</span>
    <q-separator inset class="col" color="primary" />
    <q-icon name="home" />
  </div>
</template>

<script setup vapor>
const props = defineProps({
  label: {
    type: String,
    default: 'label'
  },
  unfold: {
    type: Boolean,
    default: false
  }
})
</script>
