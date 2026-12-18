<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-07-30 11:13:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:53:58
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-btn-group outline>
    <q-btn
      outline
      no-caps
      color="primary"
      icon="watch_later"
      :label="$t('S.LAST_5YEAR')"
      @click="updateDateRange('lastNYear', 5)"
    />
    <q-btn
      outline
      no-caps
      color="primary"
      icon="watch_later"
      :label="$t('S.LAST_YEAR')"
      @click="updateDateRange('lastNYear', 1)"
    />
    <q-btn
      outline
      no-caps
      color="primary"
      icon="watch_later"
      :label="$t('S.THIS_YEAR')"
      @click="updateDateRange('lastNYear', 0)"
    />
  </q-btn-group>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'

import { getDateRange } from '@/assets/dateUtils'
import { useLocaleStore } from '@/stores/LocaleStore'

const { dateFrom, dateTo, timeInterval } = storeToRefs(useLocaleStore())

const updateDateRange = (rangeName, n) => {
  const dateRange = getDateRange(rangeName, n)
  dateFrom.value = dateRange.dateFrom
  dateTo.value = dateRange.dateTo
  if (rangeName === 'lastNYear' && n > 1) {
    timeInterval.value = 'YEAR'
  } else {
    timeInterval.value = 'MONTH'
  }
}
</script>
