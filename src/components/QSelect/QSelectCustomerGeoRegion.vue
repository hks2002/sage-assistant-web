<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:05:58
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="bpCustomerGeoRegionCode"
    clearable
    emit-value
    style="min-width: 230px"
    option-label="CustomerGeoRegionName"
    option-value="CustomerGeoRegionCode"
    :options="options"
    :readonly="readonly"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.CUSTOMER_GEO_REGION') })"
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
const { bpCustomerGeoRegionCode, language } = storeToRefs(localeStore)

/** @type {import('vue').Ref<Record<string, string>[]>} */
const options = ref([])
const readonly = inject('readonly', ref(false))

const load = () => {
  if (options.value.length > 0) {
    return
  }

  axiosGetData(
    '/sa-api/data-query/s/bp-customer-geo-region',
    { Language: language.value },
    t('S.CUSTOMER_GEO_REGION')
  ).then(data => {
    options.value = []
    options.value.push({ CustomerGeoRegionCode: 'ALL', CustomerGeoRegionName: 'ALL' })
    options.value.push(...data)
  })
}
</script>
