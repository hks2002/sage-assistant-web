<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-17 23:07:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-14 16:42:48
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <div class="row q-gutter-sm q-px-sm q-pt-sm">
    <QSelectQueryVue
      class="col-grow"
      option-label="customerName"
      option-value="customerCode"
      data-url="/sa-api/CustomerHelper"
      popup-content-class="text-secondary"
      popup-content-style="font-weight:bold;font-size:25px"
      input-style="font-weight:bolder;font-size:25px;text-transform:uppercase"
      :label="$t('S.SEARCH_CUSTOMER') + ' ' + $t('S.DOUBLE_PERCENT_FOR_ALL')"
      @input-value="checkInputAll"
      @update:model-value="searchCustomer"
    />
    <q-toggle v-model="proSearch" class="col-1" :label="$t('S.PRO_SEARCH')" />
    <q-option-group
      v-model="dateType"
      inline
      class="col-3"
      :options="[
        { label: $t('F.InvoiceDate'), value: 'invoiceDate' },
        { label: $t('F.DueDate'), value: 'dueDate' },
        { label: $t('F.PaymentDate'), value: 'payDate' }
      ]"
    />
    <q-input
      v-model="dateFrom"
      dense
      outlined
      mask="date"
      type="date"
      class="col-2"
      debounce="1000"
      :label="$t('S.FROM')"
    />
    <q-input
      v-model="dateTo"
      dense
      outlined
      mask="date"
      type="date"
      class="col-2"
      debounce="1000"
      :label="$t('S.TO')"
    />
  </div>
  <q-list v-if="customerCode" class="q-pa-sm">
    <q-table-invoice-pay-vue
      :site="site"
      :date-to="dateTo"
      :date-from="dateFrom"
      :date-type="dateType"
      :pro-search="proSearch"
      :customer-code="customerCode"
    />
  </q-list>
</template>

<script setup vapor>
import { LocalStorage, date } from 'quasar'
import { inject, onBeforeUnmount, ref } from 'vue'

import QSelectQueryVue from '@/components/QSelect/QSelectQueryInput.vue'
import QTableInvoicePayVue from '@/components/QTable/QTableInvoicePay.vue'

/* eslint-disable */
const props = defineProps({
  pageHeight: { type: Number, default: 0 /* not passing  */ }
})

// common vars
const ebus = inject('ebus')
const site = ref(LocalStorage.getItem('site'))
// page vars
const customerCode = ref(null)
const proSearch = ref(false)
const dateType = ref('invoiceDate')

const { formatDate, addToDate } = date
const nowTimeStamp = Date.now()
const fromTimeStamp = addToDate(nowTimeStamp, { years: -2 })
const dateFrom = ref(formatDate(fromTimeStamp, 'YYYY-MM-DD'))
const dateTo = ref(formatDate(nowTimeStamp, 'YYYY-MM-DD'))

// check if searchAll
const checkInputAll = inputText => {
  if (inputText === '%%') {
    customerCode.value = '%%'
  }
}

const searchCustomer = Code => {
  customerCode.value = Code
}

// events
ebus.on('changeSite', newSite => {
  site.value = newSite
})

onBeforeUnmount(() => {
  ebus.off('changeSite')
})
</script>
