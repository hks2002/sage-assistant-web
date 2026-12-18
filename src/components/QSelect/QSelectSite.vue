<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-07-17 18:39:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-14 17:43:00
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-select
    v-model="site"
    dense
    borderless
    emit-value
    options-dense
    color="primary"
    style="min-width: 100px"
    :options="siteList"
    :label="$t('S.SITES')"
  >
  </q-select>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const { site } = storeToRefs(useLocaleStore())
const siteList = ref([])

// event handing
onMounted(() => {
  axiosGetData('/sa-api/data-query/s/all-sites', {}, t('S.SITES'))
    .then(data => {
      siteList.value = []
      // @ts-ignore
      siteList.value.push('ALL')
      // @ts-ignore
      siteList.value.push('CHINA')
      const temp = data || []
      temp.forEach(item => {
        // @ts-ignore
        return siteList.value.push(item.Site)
      })
      return null
    })
    .catch(err => {
      console.error('Sites', err)
    })
})
</script>
