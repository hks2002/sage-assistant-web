<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-05-26 14:52:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-02 19:05:52
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-tabs
    v-model="activeName"
    dense
    shrink
    no-caps
    mobile-arrows
    narrow-indicator
    align="left"
    class="text-grey"
    active-color="primary"
    indicator-color="primary"
    :style="'height:' + tabHeaderHeight + 'px'"
    @update:model-value="onChangeTab"
  >
    <!-- Set the page label, such as 'S.HOME PAGE', replace space with '_' -->
    <q-tab
      v-for="tab in pages"
      :key="tab.name"
      :name="tab.name"
      :label="$t('S.' + snakeCase(tab.name.replace('Page', '')).toUpperCase())"
    >
      <span class="btn-close" @click.stop="onCloseTab(tab.name)">&times;</span>
    </q-tab>
  </q-tabs>

  <router-view />
</template>

<script setup vapor>
import { snakeCase } from 'lodash-es'
import { storeToRefs } from 'pinia'
import { watch } from 'vue'
import { useRouter } from 'vue-router'

import { useLayoutStore } from '@/stores/LayoutStore'
import { usePagesStore } from '@/stores/PagesStore'

// common vars
const $router = useRouter()
const pagesStore = usePagesStore()
const layoutStore = useLayoutStore()

const { activeName, pages } = storeToRefs(pagesStore)
const { tabHeaderHeight } = storeToRefs(layoutStore)

// events
const onCloseTab = name => {
  // always left one page
  if (pages.value.length > 1) {
    pagesStore.removePage(name)

    // @ts-ignore
    $router.push(pagesStore.getRouteByName(activeName.value))
  }
}

const onChangeTab = name => {
  pagesStore.setActivePage(name)
  // @ts-ignore
  $router.push(pagesStore.getRouteByName(name))
}

// Display title
watch(activeName, () => {
  //console.debug(activeName.value)
  // @ts-ignore
  $router.push(pagesStore.getRouteByName(activeName.value))
  document.title = 'Sage Assistant' + ' - ' + activeName.value
})
</script>

<style lang="scss" scoped>
.btn-close {
  position: absolute;
  display: inline-block;
  top: 6px;
  right: -12px;
  line-height: 12px;
  width: 14px;
  height: 14px;
  border-radius: 14px;
  font-size: 12px;
  transition: all 0.2s ease;

  &:hover {
    color: #333;
    transform: scale(1.5);
    cursor: pointer;
  }
}
</style>
