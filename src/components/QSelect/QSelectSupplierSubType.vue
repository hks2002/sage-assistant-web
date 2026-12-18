<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 18:20:02
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="bpSupplierSubTypeCode"
    clearable
    emit-value
    style="min-width: 230px"
    option-label="SupplierSubTypeName"
    option-value="SupplierSubTypeCode"
    :options="options"
    :readonly="readonly"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.SUPPLIER_SUB_TYPE') })"
    @focus="load"
  >
  </q-select>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref, inject } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { bpSupplierSubTypeCode, language } = storeToRefs(localeStore)

/** @type {import('vue').Ref<Record<string, string>[]>} */
const options = ref([])
const readonly = inject('readonly', ref(false))

const load = () => {
  axiosGetData(
    '/sa-api/data-query/s/bp-supplier-sub-type',
    { Language: language.value },
    t('S.SUPPLIER_SUB_TYPE')
  ).then(data => {
    options.value = []
    options.value.push({ SupplierSubTypeCode: 'ALL', SupplierSubTypeName: 'ALL' })
    options.value.push(...data)
  })
}
</script>
