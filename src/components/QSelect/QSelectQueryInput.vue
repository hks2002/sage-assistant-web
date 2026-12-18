<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2022-05-20 12:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:07:19
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<!--
If want to set value to one object prop, set optionValue to the name,
without set it, the model value is an object.

Note: 'multiple' can't with 'fill-input', 'hide-selected'
      'multiple' suggest with 'use-chip'
-->
<template>
  <q-select
    v-model="model"
    clearable
    use-input
    emit-value
    hide-dropdown-icon
    input-debounce="300"
    :options="options"
    :readonly="readonly"
    :option-label="optionLabel"
    :option-value="optionValue"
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
import { ref, inject, onMounted } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()
const { language } = storeToRefs(localeStore)

const props = defineProps({
  dataUrl: {
    type: String,
    required: true
  },
  optionLabel: {
    type: String,
    required: true
  },
  optionValue: {
    type: String,
    required: true
  },
  minQueryLen: {
    type: Number,
    default: 2,
    required: false
  },
  initOptions: {
    type: Boolean,
    default: false,
    required: false
  },
  searchParam: {
    type: String,
    default: 'q',
    required: false
  }
})

const model = ref(null)
/** @type {import('vue').Ref<Record<string, string>[]>} */
const options = ref([])
const readonly = inject('readonly', ref(false))

const doSearch = params => {
  axiosGetData(props.dataUrl, params, t('S.DATA')).then(data => {
    options.value = data
  })
}

const filterFn = async (inputVal, done, abort) => {
  if (inputVal.length < props.minQueryLen) {
    abort()
    return
  }

  const params = {}
  params[props.searchParam] = inputVal
  params['Language'] = language.value

  done(doSearch(params))
}

onMounted(() => {
  if (props.initOptions) {
    doSearch({ Language: language.value })
  }
})
</script>
<style lang="sass"></style>
