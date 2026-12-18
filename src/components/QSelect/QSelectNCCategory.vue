<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-17 16:39:27
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="ncCatCode"
    clearable
    emit-value
    style="min-width: 230px"
    option-label="NCCatName"
    option-value="NCCatCode"
    :options="options"
    :readonly="readonly"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.NC_CATEGORY') })"
    @focus="load"
  >
    <template #option="scope">
      <q-item v-bind="scope.itemProps">
        <q-item-section>
          <q-item-label class="q-gutter-md">
            <q-badge>{{ scope.opt.NCCatCode }}</q-badge>
            <span>{{ scope.opt.NCCatName }}</span>
          </q-item-label>
        </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref, inject } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { ncCatCode } = storeToRefs(localeStore)

/** @type {import('vue').Ref<Record<string, string>[]>} */
const options = ref([])
const readonly = inject('readonly', ref(false))

const load = () => {
  axiosGetData('/sa-api/data-query/s/nc-category', {}, t('S.NC_CATEGORY')).then(data => {
    options.value = []
    options.value.push({ NCCatCode: 'ALL', NCCatName: 'ALL' })
    options.value.push(...data)
  })
}
</script>
