<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:07:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:54:22
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-card>
    <q-item class="text-h6 text-weight-bold q-pr-md q-pb-xs">
      <q-icon color="teal" class="q-pr-md q-pt-xs" name="fas fa-address-book" />
      {{ info['SupplierCode'] }}
      {{ info['SupplierName'] }}
    </q-item>
    <q-item class="q-pt-xs q-pb-xs">
      <q-icon
        v-if="
          info['Tel0'] != ' ' ||
          info['Tel1'] != ' ' ||
          info['Tel2'] != ' ' ||
          info['Tel3'] != ' ' ||
          info['Tel4'] != ' ' ||
          info['Mobile0'] != ' '
        "
        color="teal"
        name="fas fa-phone"
        class="q-pr-md q-pt-xs"
      />
      {{ info['Tel0'] }}
      {{ info['Tel1'] }}
      {{ info['Tel2'] }}
      {{ info['Tel3'] }}
      {{ info['Tel4'] }}
      {{ info['Mobile0'] }}
      <q-icon v-if="info['Fax0'] != ' '" color="teal" name="fas fa-fax" class="q-pr-md q-pl-md q-pt-xs" />
      {{ info['Fax0'] }}

      <q-icon
        v-if="
          info['Web0'] != ' ' ||
          info['Web1'] != ' ' ||
          info['Web2'] != ' ' ||
          info['Web3'] != ' ' ||
          info['Web4'] != ' '
        "
        color="teal"
        name="fas fa-envelope"
        class="q-pr-md q-pl-md q-pt-xs"
      />
      {{ info['Web0'] }}
      {{ info['Web1'] }}
      {{ info['Web2'] }}
      {{ info['Web3'] }}
      {{ info['Web4'] }}

      <q-icon
        v-if="
          info['PostalCode'] != ' ' ||
          info['CountryName'] != ' ' ||
          info['UsStateCode'] != ' ' ||
          info['CityName'] != ' ' ||
          info['Address0'] != ' ' ||
          info['Address1'] != ' ' ||
          info['Address2'] != ' '
        "
        color="teal"
        name="fas fa-map-marker"
        class="q-pr-md q-pl-md q-pt-xs"
      />
      {{ info['PostalCode'] }}{{ info['CountryName'] }} {{ info['UsStateCode'] }} {{ info['CityName'] }}
      {{ info['Address0'] }}{{ info['Address1'] }}{{ info['Address2'] }}
    </q-item>
    <q-inner-loading :showing="showLoading">
      <q-spinner-ios size="50px" color="primary" />
    </q-inner-loading>
  </q-card>
</template>

<script setup vapor>
import { onMounted, ref, watch } from 'vue'

import { axiosGet } from '@/assets/axiosActions'

const props = defineProps({
  supplierCode: String
})

//common vars
const showLoading = ref(false)

// component vars
const info = ref({})

// actions
const doUpdate = () => {
  if (!props.supplierCode) return

  showLoading.value = true

  axiosGet('/sa-api/data-query/s/bp-supplier-info', { SupplierCode: props.supplierCode })
    .then(response => {
      info.value = response?.data?.[0] || {}
    })
    .finally(() => {
      showLoading.value = false
    })
}

// events
onMounted(() => {
  doUpdate()
})

watch(props, () => {
  doUpdate()
})
</script>
<style lang="sass" scoped>
.q-item
  min-height: 24px
</style>
