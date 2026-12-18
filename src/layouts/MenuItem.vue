<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-03-25 11:01:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-07 17:25:16
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-separator v-if="enable && split" />
  <!-- with sub menu items -->
  <q-expansion-item
    v-if="enable && children.length > 0"
    expand-separator
    expand-icon-toggle
    header-class="q-px-sm"
    :default-opened="expansion"
  >
    <template #header>
      <q-item-section v-if="icon" avatar>
        <q-icon color="primary" :name="icon" />
      </q-item-section>

      <q-item-section>
        <q-item-label class="text-primary text-bold">
          {{ $t("VAR_HOLD", { VAR_HOLD: title }) }}
        </q-item-label>
        <q-item-label caption class="text-primary">
          {{ $t("VAR_HOLD", { VAR_HOLD: caption }) }}
        </q-item-label>
      </q-item-section>
    </template>

    <q-item
      v-for="child in children"
      :key="child.name"
      v-bind="child"
      clickable
      class="q-px-md"
      @click="showPage(child.name)"
    >
      <q-item-section v-if="child.icon" avatar>
        <q-icon color="primary" :name="child.icon" />
      </q-item-section>

      <q-item-section>
        <q-item-label class="text-primary text-bold">
          {{ $t("VAR_HOLD", { VAR_HOLD: child.title }) }}
        </q-item-label>
        <q-item-label caption class="text-primary">
          {{ $t("VAR_HOLD", { VAR_HOLD: child.caption }) }}
        </q-item-label>
      </q-item-section>
    </q-item>
  </q-expansion-item>

  <!-- without sub menu items -->
  <q-item v-if="enable && children.length === 0" clickable class="q-px-sm" @click="showPage(name)">
    <q-item-section v-if="icon" avatar>
      <q-icon color="primary" :name="icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label class="text-primary text-bold">
        {{ $t("VAR_HOLD", { VAR_HOLD: title }) }}
      </q-item-label>
      <q-item-label caption class="text-primary">
        {{ $t("VAR_HOLD", { VAR_HOLD: caption }) }}
      </q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup vapor>
import { useRouter } from "vue-router";

/* eslint-disable */
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    default: "",
  },
  icon: {
    type: String,
    default: "",
  },
  split: {
    type: Boolean,
    default: false,
  },
  expansion: {
    type: Boolean,
    default: false,
  },
  children: {
    type: Array,
    default: () => [],
  },

  enable: {
    type: Boolean,
    default: false,
  },
});

// common vars
const $router = useRouter();

// actions
const showPage = (name) => {
  $router.push({ name: name });
};
</script>

<style lang="scss">
.q-icon > img {
  transform: translateX(-60px);
  filter: drop-shadow(var(--q-primary) 60px 0);
}
.q-item__section--avatar {
  min-width: 40px;
}
</style>
