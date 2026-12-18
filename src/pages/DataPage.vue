<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:19:15
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <q-splitter v-model="splitterModel" class="q-gutter-md" :limits="[0, 100]">
      <template #before>
        <QTableList target="data" :style="layoutStore.getDomStyle(0)" />
      </template>
      <template #separator>
        <q-avatar
          size="28px"
          color="primary"
          text-color="white"
          :icon="splitIcon"
          @click="layoutStore.clickSeparator"
        />
      </template>

      <template #after>
        <q-tabs
          v-model="tab"
          dense
          no-caps
          inline-label
          align="left"
          class="text-primary"
          @update:model-value="() => layoutStore.goTo(refMap, tab)"
        >
          <q-tab label="" name="home" icon="home" />
        </q-tabs>
        <div :style="layoutStore.getDomStyle(36)">
          <div ref="homeRef">
            <QFormData />
          </div>
        </div>
      </template>
    </q-splitter>
  </q-page>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import { useLayoutStore } from '@/stores/LayoutStore'

import QFormData from '@/components/QForm/QFormData.vue'
import QTableList from '@/components/QTable/template/QTableList.vue'

const layoutStore = useLayoutStore()
const { splitIcon, splitterModel } = storeToRefs(layoutStore)

// for tab navigation
const tab = ref('home')
const homeRef = ref(null)

const refMap = {
  home: homeRef
}
</script>
