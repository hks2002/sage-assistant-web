<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-09 16:20:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:06:18
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="pnFamilyName"
    clearable
    style="min-width: 180px"
    :options="options"
    :readonly="readonly"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.PN_FAMILY') })"
  >
  </q-select>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref, onMounted, inject } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { pnFamilyName, language } = storeToRefs(localeStore)

/** @type {import('vue').Ref<string[]>} */
const options = ref([])
const readonly = inject('readonly', ref(false))

const load = () => {
  axiosGetData('/sa-api/data-query/s/pn-family', { Language: language.value }, t('S.PN_FAMILY')).then(data => {
    options.value = []
    options.value.push('ALL')
    // 去重, different code maybe have same Name
    let familyNames = [...new Set(data.map(item => item.PnFamilyName))]
    options.value.push(...familyNames)
  })
}
onMounted(() => {
  load()
})
</script>
