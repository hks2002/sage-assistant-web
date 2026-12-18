<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-17 15:29:07
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="ncTypeCode"
    clearable
    emit-value
    style="min-width: 230px"
    option-label="NCTypeName"
    option-value="NCTypeCode"
    :options="options"
    :readonly="readonly"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.NC_TYPE') })"
    @focus="load"
  >
    <template #option="scope">
      <q-item v-bind="scope.itemProps">
        <q-item-section>
          <q-item-label class="q-gutter-md">
            <q-badge>{{ scope.opt.NCTypeCode }}</q-badge>
            <span>{{ scope.opt.NCTypeName }}</span>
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
const { ncTypeCode } = storeToRefs(localeStore)

/** @type {import('vue').Ref<Record<string, string>[]>} */
const options = ref([])
const readonly = inject('readonly', ref(false))

const load = () => {
  axiosGetData('/sa-api/data-query/s/nc-type', {}, t('S.NC_TYPE')).then(data => {
    options.value = []
    options.value.push({ NCTypeCode: 'ALL', NCTypeName: 'ALL' })
    options.value.push(...data)
  })
}
</script>
