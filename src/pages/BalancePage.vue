<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-17 23:04:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-07 13:33:08
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page class="flex flex-center" :style-fn="getPageStyle">
    <div class="row q-gutter-sm q-px-sm q-pt-sm">
      <q-input
        v-model="accountNO"
        dense
        outlined
        hide-hint
        hide-bottom-space
        debounce="1000"
        class="col-grow"
        input-style="font-weight:bolder;font-size:25px;text-transform:uppercase"
        :label="$t('F.AccountNO')"
        :hint="$t('S.SUCH_AS') + ': ' + '1001000 ' + $t('S.OR') + ' 1001000, 1001001, 1001002'"
      />
      <q-input v-model="year" dense outlined class="col-1" debounce="1000" :label="$t('S.YEAR')" />
      <q-toggle v-model="showBalance" dense class="col-1" :label="$t('S.BALANCE')" />
      <q-toggle v-model="showDebit" dense class="col-1" :label="$t('S.DEBIT')" />
      <q-toggle v-model="showCredit" dense class="col-1" :label="$t('S.CREDIT')" />
      <q-toggle v-model="showMovement" dense class="col-1" :label="$t('S.MOVEMENT')" />
    </div>
    <q-list v-if="accountNO" class="q-pa-sm">
      <div class="row" style="padding: 0px; height: 250px">
        <echart-financial-account-balance-vue
          v-if="showBalance"
          cat="B"
          class="col-3"
          :site="site"
          :year="year"
          :account-n-o="accountNO"
        />
        <echart-financial-account-balance-vue
          v-if="showDebit"
          cat="D"
          class="col-3"
          :site="site"
          :year="year"
          :account-n-o="accountNO"
        />
        <echart-financial-account-balance-vue
          v-if="showCredit"
          cat="C"
          class="col-3"
          :site="site"
          :year="year"
          :account-n-o="accountNO"
        />
        <echart-financial-account-balance-vue
          v-if="showMovement"
          cat="M"
          class="col-3"
          :site="site"
          :year="year"
          :account-n-o="accountNO"
        />
      </div>
      <q-markup-table-balance-vue
        :year="year"
        :site="site"
        :show-debit="showDebit"
        :account-n-o="accountNO"
        :show-credit="showCredit"
        :show-balance="showBalance"
        :show-movement="showMovement"
      />
    </q-list>
  </q-page>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { date } from 'quasar'
import { ref } from 'vue'

import { useLayoutStore } from '@/stores/LayoutStore'
import { useLocaleStore } from '@/stores/LocaleStore'

import QMarkupTableBalanceVue from '@/components/QMarkupTable/QMarkupTableBalance.vue'

// common vars
const layoutStore = useLayoutStore()
const localeStore = useLocaleStore()
const { getPageStyle } = layoutStore
const { site } = storeToRefs(localeStore)

// page vars
const accountNO = ref(null)
const nowTimeStamp = Date.now()
const formattedString = date.formatDate(nowTimeStamp, 'YYYY-MM-DDTHH:mm:ss.SSSZ')
const year = ref(formattedString.substring(0, 4))

const showBalance = ref(true)
const showDebit = ref(true)
const showCredit = ref(true)
const showMovement = ref(true)
</script>
