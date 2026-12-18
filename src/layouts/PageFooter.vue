<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-07 17:25:59
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-footer :style="'height:' + pageFooterHeight + 'px'">
    <q-bar class="fit flex-center footer">
      <div>
        <span class="q-pa-ms">{{ $t('S.DEVELOPED_BY') }} </span>
      </div>
    </q-bar>
  </q-footer>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { useLayoutStore } from '@/stores/LayoutStore'

const layoutStore = useLayoutStore()
const { pageFooterHeight } = storeToRefs(layoutStore)
</script>

<style lang="scss" scoped>
.footer {
  background-color: grey;
}
.footer div {
  color: white;
  font-size: 10px;
}
</style>
