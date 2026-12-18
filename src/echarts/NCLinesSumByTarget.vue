<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-09-30 18:29:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-19 16:12:16
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <template v-if="reNcCategory !== 'ALL'">
    <div class="col-12-fix">
      <EchartLinesSumBarByTarget
        v-bind="commonProps"
        :AdditionalParams="{ NCRECat: reNcCategory }"
        :Label="`${$t('S.NC_LINES')} [${reNcCategory}]`"
      />
    </div>
  </template>
  <template v-if="reNcCategory === 'ALL'">
    <div class="col-3">
      <EchartLinesSumBarByTarget
        v-bind="commonProps"
        :Label="`${$t('S.NC_LINES')} [ALL]`"
        :AdditionalParams="{ NCRECat: 'ALL' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesSumBarByTarget
        v-bind="commonProps"
        :Label="`${$t('S.NC_LINES')} [REN]`"
        :AdditionalParams="{ NCRECat: 'REN' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesSumBarByTarget
        v-bind="commonProps"
        :Label="`${$t('S.NC_LINES')} [RFN]`"
        :AdditionalParams="{ NCRECat: 'RFN' }"
      />
    </div>
    <div class="col-3">
      <EchartLinesSumBarByTarget
        v-bind="commonProps"
        :Label="`${$t('S.NC_LINES')} [RCL]`"
        :AdditionalParams="{ NCRECat: 'RCL' }"
      />
    </div>
  </template>
</template>

<script setup vapor>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { useNCSearch } from '@/assets/useNCSearch'
import { useLocaleStore } from '@/stores/LocaleStore'

import EchartLinesSumBarByTarget from '@/echarts/raw/EchartLinesSumBarByTarget.vue'

const props = defineProps({
  SerialsBy: {
    type: String,
    required: true
  }
})

const localeStore = useLocaleStore()
const { reNcCategory } = storeToRefs(localeStore)

const commonProps = computed(() => ({
  SerialsBy: props.SerialsBy,
  style: 'height: 400px',
  SumTargetFields: 'LineCount',
  SumGroupByFields: [props.SerialsBy, 'Target'],
  RequestUrl: 'nc-line-count-sum',
  FunctionSearch: useNCSearch
}))
</script>
