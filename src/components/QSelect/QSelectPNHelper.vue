<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-05-20 12:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-21 15:55:59
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<!--
Note: 'multiple' can't with 'fill-input', 'hide-selected'
      'multiple' suggest with 'use-chip'
-->
<template>
  <q-select
    v-model="model"
    clearable
    use-input
    fill-input
    emit-value
    hide-dropdown-icon
    option-value="PN"
    option-label="PN"
    input-debounce="500"
    popup-content-class="text-secondary"
    popup-content-style="font-weight:bold;font-size:25px"
    input-style="font-weight:bolder;font-size:25px;text-transform:uppercase"
    :options="options"
    :label="$t('S.SEARCH_{TARGET}', { TARGET: $t('S.PRODUCTS') })"
    @filter="filterFn"
  >
    <template #option="scope">
      <q-item v-bind="scope.itemProps">
        <q-item-section>
          <q-item-label class="q-gutter-xs">
            {{ scope.opt.PN }} <q-badge color="orange"> {{ scope.opt.PnProgramName }}</q-badge>
            <q-badge color="orange">{{ scope.opt.PnFamilyName }}</q-badge>
            <q-badge color="blue">{{ scope.opt.PnGroup1Name }}</q-badge>
            <q-badge color="blue">{{ scope.opt.PnGroup2Name }}</q-badge>
            <q-badge color="blue">{{ scope.opt.PnGroup3Name }}</q-badge>
          </q-item-label>
          <q-item-label class="text-h5 text-grey">{{ scope.opt.Description }}</q-item-label>
        </q-item-section>
      </q-item>
    </template>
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

const model = ref(null)
const options = ref([])
const { withPN, withCSPN, withOptionPN, withPNOG } = storeToRefs(useLocaleStore())

const filterFn = (inputVal, done, abort) => {
  if (inputVal.length < 2 || inputVal == model.value) {
    abort()
    return
  }

  const params = {
    PN: inputVal.toUpperCase(),
    WithPN: withPN.value,
    WithCSPN: withCSPN.value,
    WithOptionPN: withOptionPN.value,
    WithPNOG: withPNOG.value,
    MatchMode: 'PLIKE',
    limit: 999
  }

  done(
    axiosGetData('/sa-api/data-query/s/pn-by-like', params, t('F.PN')).then(data => {
      options.value = data
      return null
    })
  )
}
</script>
<style lang="sass"></style>
