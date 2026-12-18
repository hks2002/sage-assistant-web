<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:49:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-07-03 01:29:18
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <LottieExceptionVue :ErrorCode="ErrorCode" />
</template>

<script setup vapor>
import LottieExceptionVue from '@/components/Lottie//LottieException.vue'

/* eslint-disable */
const props = defineProps(['ErrorCode'])
</script>
