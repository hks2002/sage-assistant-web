<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-10-09 17:38:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-13 15:54:48
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <div ref="lottieplayer" />
</template>
<script setup vapor>
import lottie from 'lottie-web'
import { onMounted, ref } from 'vue'

const props = defineProps({
  animationLink: {
    type: String,
    required: true
  },
  animationData: {
    type: Object,
    default: null,
    required: false
  },
  loop: {
    type: [Boolean, Number],
    default: true
  },
  autoplay: {
    type: Boolean,
    default: true
  }
})

const lottieplayer = ref(null)

onMounted(() => {
  if (lottieplayer.value) {
    const animation = lottie.loadAnimation({
      container: lottieplayer.value,
      renderer: 'svg',
      loop: props.loop,
      autoplay: props.autoplay,
      // animationData/Path, use only one of them at a time
      // animationData: props.animationData,
      path: props.animationLink,
      rendererSettings: {
        preserveAspectRatio: 'xMidYMid meet',
        progressiveLoad: true
      }
    })
    animation.resize(400, 400)
  }
})
</script>
