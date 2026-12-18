<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:20:49
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <q-splitter v-model="splitterModel" class="q-gutter-md" :limits="[0, 100]">
      <template #before>
        <QTableList target="user" :style="layoutStore.getDomStyle(0)" />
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
          <q-tab name="role" :label="$t('S.ROLE')" />
          <q-tab name="permission" :label="$t('S.PERMISSION')" />
        </q-tabs>
        <div :style="layoutStore.getDomStyle(36)">
          <div ref="homeRef">
            <QFormUser />
          </div>
          <div ref="roleRef" class="row">
            <q-toolbar class="text-primary text-h6">
              {{ $t('S.ROLE') }}
            </q-toolbar>
            <QTableLink target="user" link-to="role" class="col-auto" />
          </div>
          <div ref="permissionRef" class="row">
            <q-toolbar class="text-primary text-h6">
              {{ $t('S.PERMISSION') }}
            </q-toolbar>
            <QTableLink target="user" class="col-auto" link-to="permission" />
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

import QFormUser from '@/components/QForm/QFormUser.vue'
import QTableLink from '@/components/QTable/template/QTableLink.vue'
import QTableList from '@/components/QTable/template/QTableList.vue'

// page/dom height
const layoutStore = useLayoutStore()
const { splitterModel, splitIcon } = storeToRefs(layoutStore)

// for tab navigation
const tab = ref('home')
const homeRef = ref(null)
const roleRef = ref(null)
const permissionRef = ref(null)

const refMap = {
  home: homeRef,
  role: roleRef,
  permission: permissionRef
}
</script>
<style lang="scss" scoped></style>
