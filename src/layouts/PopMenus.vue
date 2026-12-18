<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2025-07-17 19:34:41
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-menu
    max-height="800px"
    transition-hide="jump-up"
    transition-show="jump-down"
    content-style="width: 400px;"
    :offset="[0, 36]"
  >
    <q-card class="full-width">
      <q-tabs narrow-indicator align="justify" class="text-grey" active-color="primary" indicator-color="primary">
        <q-tab v-if="true" name="Infos">
          <span>Infos({{}})</span>
        </q-tab>
      </q-tabs>
      <q-separator />
      <q-tab-panels animated />
    </q-card>
  </q-menu>
</template>

<script setup vapor></script>
<style lang="scss" scoped></style>
