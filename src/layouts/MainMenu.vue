<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-07-22 10:05:26
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-scroll-area class="fit">
    <q-list>
      <MenuItem v-for="item in items" :key="item.title" v-bind="item" />
    </q-list>
  </q-scroll-area>
</template>

<script setup vapor>
import { computed } from 'vue'

import { t } from '@/i18n/i18n'
import { createMenuItems } from '@/layouts/menuItems.js'

import MenuItem from '@/layouts/MenuItem.vue'

const items = computed(() => createMenuItems(t))
</script>
