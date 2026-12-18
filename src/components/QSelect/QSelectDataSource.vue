<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-05-20 12:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:06:07
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-select
    v-model="model"
    emit-value
    option-value="name"
    option-label="name"
    :options="options"
    :readonly="readonly"
    @focus="load"
  >
    <template #no-option>
      <q-item>
        <q-item-section class="text-red">
          {{ $t('S.NO_RESULTS') }}
        </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>

<script setup vapor>
import { ref, onMounted, inject } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'

const model = ref(null)
/** @type {import('vue').Ref<Record<string, string>[]>} */
const options = ref([])
const readonly = inject('readonly', ref(false))

const load = () => {
  if (options.value.length > 0) {
    return
  }

  axiosGetData('/sa-api/data-query/source', {}, t('S.DATA')).then(data => {
    options.value = data
    model.value = data[0]?.name || null
  })
}
onMounted(() => {
  load()
})
</script>
<style lang="sass"></style>
