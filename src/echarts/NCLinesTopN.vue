<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:21:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 14:36:45
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <template v-if="reNcCategory !== 'ALL'">
    <div class="col-12-fix">
      <EchartLinesTopN
        v-bind="commonProps"
        :AdditionalParams="{ NCRECat: reNcCategory }"
        :Label="`${t('S.NC_LINES')} [${reNcCategory}]`"
      />
    </div>
  </template>
  <template v-if="reNcCategory === 'ALL'">
    <div class="col-3">
      <EchartLinesTopN
        v-bind="commonProps"
        :Label="`${t('S.NC_LINES')} [ALL]`"
        :AdditionalParams="{ NCRECat: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="commonProps"
        :Label="`${t('S.NC_LINES')} [REN]`"
        :AdditionalParams="{ NCRECat: 'REN' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="commonProps"
        :Label="`${t('S.NC_LINES')} [RFN]`"
        :AdditionalParams="{ NCRECat: 'RFN' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesTopN
        v-bind="commonProps"
        :Label="`${t('S.NC_LINES')} [RCL]`"
        :AdditionalParams="{ NCRECat: 'RCL' }"
      />
    </div>
  </template>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { useNCSearch } from '@/assets/useNCSearch'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

import EchartLinesTopN from '@/echarts/raw/EchartLinesTopN.vue'

const localeStore = useLocaleStore()
const { reNcCategory } = storeToRefs(localeStore)

const props = defineProps({
  TargetCode: {
    type: String,
    required: true
  },
  TargetName: {
    type: String,
    required: true
  },
  ShowWith: {
    type: String,
    default: 'Name'
  }
})

const commonProps = computed(() => ({
  style: 'height: 400px',
  TargetCode: props.TargetCode,
  TargetName: props.TargetName,
  SumGroupByFields: ['Site', props.TargetCode, props.TargetName],
  SumTargetFields: ['LineCount'],
  ShowWith: props.ShowWith,
  BarBy: 'Site',
  RequestUrl: 'nc-line-count-top-n',
  FunctionSearch: useNCSearch
}))
</script>
