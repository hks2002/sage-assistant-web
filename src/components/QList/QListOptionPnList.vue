<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 00:06:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:57:34
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-list>
    <q-item v-if="optionPNs?.['length'] === 0">
      <q-item-label style="font-size: 20px; color: #999">
        {{ $t('S.NO_OPTION_PN_INFO') }}
      </q-item-label>
    </q-item>
    <template v-for="pn in optionPNs" :key="pn.ROWID">
      <q-item dense class="q-px-sm q-pt-none">
        <q-item-section style="padding: 0px">
          <q-item-label class="text-green-10" style="font-weight: bolder; font-size: 20px">
            {{ pn.OptionPN + ' [' + pn.BPCode + '] ' + pn.BPName }}
          </q-item-label>
          <q-item-label class="text-green-10">{{ pn.Description }}</q-item-label>
        </q-item-section>
      </q-item>
    </template>
    <q-inner-loading :showing="showLoading">
      <q-spinner-ios size="50px" color="primary" />
    </q-inner-loading>
  </q-list>
</template>

<script setup vapor>
import { onMounted, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { usePNSearch } from '@/assets/usePNSearch'
import { t } from '@/i18n/i18n'

const props = defineProps({
  PN: String
})

const optionPNs = ref(null)
const showLoading = ref(false)
const { watchList, requestParams } = usePNSearch()

const doUpdate = () => {
  if (!props.PN) return
  showLoading.value = true

  const params = {
    ...requestParams(),
    PN: props.PN
  }

  axiosGetData('/sa-api/data-query/s/pn-option-pn', params, t('S.OptionPN'))
    .then(data => {
      optionPNs.value = data
      return null
    })
    .finally(() => {
      showLoading.value = false
    })
}

onMounted(() => {
  doUpdate()
})

watch(props, () => {
  doUpdate()
})
watch(watchList, () => {
  doUpdate()
})
</script>
