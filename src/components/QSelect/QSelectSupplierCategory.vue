<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-13 17:27:22
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="bpSupplierCategoryCode"
    clearable
    emit-value
    style="min-width: 230px"
    option-label="SupplierCategoryName"
    option-value="SupplierCategoryCode"
    :options="options"
    :readonly="readonly"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.SUPPLIER_CATEGORY') })"
    @focus="load"
  >
  </q-select>
</template>
Supplier

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref, inject } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { bpSupplierCategoryCode, language } = storeToRefs(localeStore)

/** @type {import('vue').Ref<Record<string, string>[]>} */
const options = ref([])
const readonly = inject('readonly', ref(false))

const load = () => {
  axiosGetData(
    '/sa-api/data-query/s/bp-supplier-category',
    { Language: language.value },
    t('S.SUPPLIER_CATEGORY')
  ).then(data => {
    options.value = []
    options.value.push({ SupplierCategoryCode: 'ALL', SupplierCategoryName: 'ALL' })
    options.value.push(...data)
  })
}
</script>
