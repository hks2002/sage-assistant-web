<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 00:06:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-29 13:20:31
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-list>
    <q-item v-if="pnsInFamily?.['length'] === 0">
      <q-item-label style="font-size: 20px; color: #999">
        {{ $t('S.NO_PN_INFO') }}
      </q-item-label>
    </q-item>
    <template v-for="pn in pnsInFamily" :key="pn.ID">
      <q-item dense class="q-px-sm q-pt-none">
        <q-item-section style="padding: 0px" :class="txtColor(pn.Status)">
          <q-item-label class="q-gutter-xs">
            <q-badge :color="budgeColor(pn.Status, 'orange')"> {{ pn.PnProgramName }}</q-badge>
            <q-badge :color="budgeColor(pn.Status, 'orange')"> {{ pn.PnFamilyName }}</q-badge>
          </q-item-label>
          <q-item-label style="font-weight: bolder; font-size: 20px">
            {{ pn.PN }}
            <q-badge v-if="pn.Status === 1" color="purple">Active</q-badge>
          </q-item-label>
          <q-item-label>{{ pn.Description }}</q-item-label>
          <q-item-label v-if="pn.Comment">{{ pn.Comment }}</q-item-label>
        </q-item-section>
        <q-item-section top side :class="txtColor(pn.Status)">
          <q-item-label class="q-gutter-xs" style="font-size: 18px; text-align: right">
            <q-badge :color="budgeColor(pn.Status, 'blue')"> {{ pn.PnGroup2Name }}</q-badge>
            <q-badge :color="budgeColor(pn.Status, 'blue')"> {{ pn.PnGroup3Name }}</q-badge>
          </q-item-label>
          <q-item-label style="font-size: 18px">{{ date.formatDate(pn.CreateDate, 'YYYY-MM-DD') }}</q-item-label>
          <q-item-label lines="3" style="font-size: 18px; max-width: 120px; text-align: right">
            {{ pn.Cat }}<q-tooltip>{{ pn.PnGroup1Name }}</q-tooltip>
          </q-item-label>
        </q-item-section>
      </q-item>
    </template>
    <q-inner-loading :showing="showLoading">
      <q-spinner-ios size="50px" color="primary" />
    </q-inner-loading>
  </q-list>
</template>

<script setup vapor>
import { date } from 'quasar'
import { onMounted, ref, watch } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { usePNSearch } from '@/assets/usePNSearch'
import { t } from '@/i18n/i18n'

const props = defineProps({
  PN: {
    type: String,
    default: ''
  }
})

const pnsInFamily = ref(null)
const showLoading = ref(false)
const { watchList, requestParams } = usePNSearch()

const txtColor = status => {
  if (status === 1) {
    return 'text-green-10'
  } else {
    return 'text-grey'
  }
}

const budgeColor = (status, color) => {
  if (status === 1) {
    return color
  } else {
    return 'grey'
  }
}

const doUpdate = () => {
  if (!props.PN) {
    return
  }

  showLoading.value = true
  const params = {
    ...requestParams(),
    PN: props.PN
  }

  axiosGetData('/sa-api/data-query/s/pn-all-pn-in-root', params, t('F.PN'))
    .then(data => {
      pnsInFamily.value = data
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
