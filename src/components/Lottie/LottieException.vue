<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-05-29 19:44:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-13 15:50:41
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <LottiePlayer style="height: 800px" :animation-link="'json/' + ErrorCode + '.json'" />
</template>

<script setup vapor>
import LottiePlayer from '@/components/Lottie/LottiePlayer.vue'

/* eslint-disable */
const props = defineProps(['ErrorCode'])
</script>
