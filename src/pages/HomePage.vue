<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 02:25:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-13 15:31:30
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page class="column flex flex-center" :style-fn="layoutStore.getPageStyle">
    <div class="column flex flex-center">
      <LottiePlayerVue width="35vh" height="35vh" animation-link="json/working.json" />
      <div class="text-h1 text-primary">
        {{ $t('S.WELCOME_TO {APP}', { APP: $t('S.APP_NAME') }) }}
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { useLayoutStore } from '@/stores/LayoutStore'

import LottiePlayerVue from '@/components/Lottie/LottiePlayer.vue'
const layoutStore = useLayoutStore()
</script>
