<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-17 23:13:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-19 23:35:20
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-markup-table dense bordered class="col-grow">
    <thead style="position: sticky; top: 0px; z-index: 1">
      <tr>
        <th></th>
        <th>
          <div class="col-12 text-h6 text-center">
            {{ $t('S.STOCK_SUMMARY') }}
            <q-btn flat dense icon="get_app" color="primary" @click="download()" />
          </div>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(item, index) in dataByFirstChar" :key="index">
        <td>
          <!-- PN index  -->
          <q-avatar color="primary" text-color="white">
            {{ index }}
          </q-avatar>
        </td>
        <td>
          <!-- PN list  -->
          <div class="row">
            <div
              v-for="(subitem, subindex) in item"
              :key="subindex"
              style="padding-right: 16px"
              @click="showHistory(subitem['PN'])"
            >
              <q-tooltip>
                {{ subitem['Description'] }}
                <div v-if="subitem['OptionalPN']">{{ $t('S.OPTIONAL_PN') }}:{{ subitem['OptionalPN'] }}</div>
              </q-tooltip>
              <span class="text-h6">{{ subitem['PN'] }}[{{ subitem['Location'] }}:{{ subitem['Qty'] }}]</span>
            </div>
          </div>
        </td>
      </tr>
    </tbody>
    <q-inner-loading :showing="showLoading">
      <q-spinner-ios size="50px" color="primary" />
    </q-inner-loading>
  </q-markup-table>
</template>

<script setup vapor>
import { cloneDeep, forEach } from 'lodash-es'
import { storeToRefs } from 'pinia'
import { Dialog, Notify } from 'quasar'
import { onMounted, ref, watch } from 'vue'

import { axiosGet } from '@/assets/axiosActions'
import { jsonToExcel, jsonToTable } from '@/assets/dataUtils'
import { useStockSummarySearch } from '@/assets/useStockSummarySearch'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

// common vars

const showLoading = ref(false)
const { site } = storeToRefs(useLocaleStore())
const { watchList, requestParams } = useStockSummarySearch()

// component vars
let data = []
const dataByFirstChar = ref({})

// actions
const doUpdate = () => {
  showLoading.value = true
  const params = {
    ...requestParams()
  }

  axiosGet('/sa-api/data-query/s/stock-summary', params)
    .then(val => {
      data = val.data
      const grouped = {}
      forEach(data, item => {
        const firstChar = item.PN ? item.PN.charAt(0).toUpperCase() : '#'
        if (!grouped[firstChar]) {
          grouped[firstChar] = []
        }
        grouped[firstChar].push(item)
      })
      dataByFirstChar.value = grouped
    })
    .catch(() => {
      Notify.create({
        type: 'error',
        message: t('S.LOADING') + t('{VAR_HOLD_WITH_SPACE}', t('S.STOCK_SUMMARY')) + t('S.FAILED')
      })
    })
    .finally(() => {
      showLoading.value = false
    })
}

const showHistory = pn => {
  const params = {
    ...requestParams(),
    PnOrName: pn,
    DateFrom: '2020-01-01',
    DateTo: '2999-12-31',
    limit: 50,
    offset: 0
  }

  axiosGet('/sa-api/data-query/s/stock-history', params)
    .then(response => {
      const history = response.data
      const header = [
        'Location',
        'Qty',
        'ProjectNO',
        'SourceNO',
        'SourceLine',
        'EntryNO',
        'EntryLine',
        'CreateUser',
        'CreateDate'
      ]
      const message = jsonToTable(t('S.{pn}STOCK_HISTORY_AT{site}', { pn: pn, site: site.value }), history, header)

      Dialog.create({
        message: message,
        html: true,
        fullWidth: true
      })
        .onOk(() => {
          // console.log('OK')
        })
        .onCancel(() => {
          // console.log('Cancel')
        })
        .onDismiss(() => {
          // console.log('I am triggered on both OK and Cancel')
        })
    })
    .catch(() => {
      Notify.create({
        type: 'error',
        message: t('S.LOADING') + t('{VAR_HOLD_WITH_SPACE}', t('S.STOCK_HISTORY')) + t('S.FAILED')
      })
    })
}

const download = () => {
  const header = ['Location', 'PN', 'Description', 'OptionPN', 'Qty']
  const strPNData = cloneDeep(data)
  // PN with #
  forEach(strPNData, value => {
    value.PN = '#' + value.PN
  })
  jsonToExcel(t('S.STOCK_HISTORY'), t('S.STOCK_HISTORY'), strPNData, header)
}

onMounted(() => {
  doUpdate()
})

watch(watchList, () => {
  doUpdate()
})
</script>
<style lang="sass" scoped></style>
