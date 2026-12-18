<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-05-20 12:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-12 22:57:34
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<!--
Note: 'multiple' can't with 'fill-input', 'hide-selected'
      'multiple' suggest with 'use-chip'
-->
<template>
  <q-select
    v-model="salesOrderNO"
    clearable
    use-input
    fill-input
    emit-value
    hide-dropdown-icon
    input-debounce="500"
    option-value="OrderNO"
    option-label="OrderNO"
    popup-content-class="text-secondary"
    popup-content-style="font-weight:bold;font-size:25px"
    input-style="font-weight:bolder;font-size:25px;text-transform:uppercase"
    :options="options"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.SALES_ORDER') })"
    @filter="filterFn"
  >
    <template #no-option>
      <q-item>
        <q-item-section class="text-red">
          {{ $t('S.NO_RESULTS') }}
        </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const options = ref([])
const { site, salesOrderNO, dateFrom, dateTo, salesOrderDateType } = storeToRefs(useLocaleStore())

const filterFn = (inputVal, done, abort) => {
  if (inputVal.length < 2 || inputVal == salesOrderNO.value) {
    abort()
    return
  }

  const params = {
    OrderNO: inputVal.toUpperCase(),
    Site: site.value,
    DateFrom: dateFrom.value,
    DateTo: dateTo.value,
    DateType: salesOrderDateType.value,
    limit: 99
  }

  done(
    axiosGetData('/sa-api/data-query/s/so-by-like', params, t('S.SALES_ORDER')).then(data => {
      options.value = data
      return null
    })
  )
}
</script>
<style lang="sass"></style>
