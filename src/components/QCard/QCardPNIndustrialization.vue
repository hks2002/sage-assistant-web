<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:07:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:54:17
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-card v-if="indus" bordered>
    <q-toolbar class="q-gutter-md">
      <span class="text-h4 text-primary"> {{ indus.typo }}{{ indus.complex }} </span>
      <q-separator vertical />
      <span v-if="indus.warnManufTool == 2"> {{ $t('S.WARN_MANULF_TOOL') }} </span>
      <span v-if="indus.warnCE == 2">{{ $t('S.WARN_CE') }}</span>
      <span v-if="indus.warnExtraSize == 2">{{ $t('S.WARN_EXTRA_SIZE') }}</span>
      <span v-if="indus.warnCasters == 2">{{ $t('S.WARN_CASTERS') }}</span>
      <span v-if="indus.warnLifting == 2">{{ $t('S.WARN_LIFTING') }}</span>
      <q-separator vertical />
      <span v-if="indus.isComponents == 2">{{ $t('S.IS_COMPONENTS') }}</span>
      <q-separator vertical />
      <span v-if="indus.rawAluminum == 2">{{ $t('S.RAW_ALUMINUM') }}</span>
      <span v-if="indus.rawSteel == 2">{{ $t('S.RAW_STEEL') }}</span>
      <span v-if="indus.rawPlastic == 2">{{ $t('S.RAW_PLASTIC') }}</span>
      <span v-if="indus.rawVariousMaterial == 2"> {{ $t('S.RAW_VARIOUS') }} </span>
      <span v-if="indus.rawSpecific == 2">{{ $t('S.RAW_SPECIFIC') }}</span>
      <q-separator vertical />
      <span v-if="indus.heatTreatment == 2">{{ $t('S.HEAT_TREATMENT') }}</span>
      <span v-if="indus.machineGrinding == 2"> {{ $t('S.MACHINING_GRINDING') }} </span>
      <span v-if="indus.machineGear == 2">{{ $t('S.MACHINING_GEAR') }}</span>
      <q-separator vertical />
      <span v-if="indus.ttsStand == 2">{{ $t('S.TTS_STANDARD') }}</span>
      <span v-if="indus.ttsSpecific == 2">{{ $t('S.TTS_SPECIFIC') }}</span>
      <span v-if="indus.ttsPainting == 2">{{ $t('S.TTS_PAINTING') }}</span>
      <span v-if="indus.ttsPlastic == 2">{{ $t('S.TTS_PLASTIC') }}</span>
      <q-separator vertical />
      <span v-if="indus.specialPackingBox == 2"> {{ $t('S.SPECIAL_PACKING_BOX') }} </span>
      <q-separator vertical />
      <span v-if="indus.testLoad == 2">{{ $t('S.TEST_LOAD') }}</span>
      <span v-if="indus.testHydraulic == 2">{{ $t('S.TEST_HYDROSTATIC') }}</span>
      <span v-if="indus.testBalancing == 2">{{ $t('S.TEST_BALANCE') }}</span>
      <span v-if="indus.testVarious == 2">{{ $t('S.TEST_VARIOUS') }}</span>
      <q-separator vertical />
      <span v-if="indus.controlCalibration == 2">{{ $t('S.CONTROL_CALIBATION') }}</span>
      <span v-if="indus.controlSpecific == 2">{{ $t('S.CONTROL_SPECIFIC') }}</span>
      <span v-if="indus.control3D == 2">{{ $t('S.CONTROL_3D') }}</span>
    </q-toolbar>

    <q-inner-loading :showing="showLoading">
      <q-spinner-ios size="50px" color="primary" />
    </q-inner-loading>
  </q-card>
</template>

<script setup vapor>
import { Notify } from 'quasar'
import { onMounted, ref, watch } from 'vue'

import { axiosGet } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'

const props = defineProps({
  PN: String
})

//common vars
const showLoading = ref(false)
const indus = ref()

// actions
const doUpdate = () => {
  if (!props.PN) return

  showLoading.value = true

  axiosGet('/sa-api/data-query/s/pn-industrialization', { PN: props.PN, limit: 20 })
    .then(val => {
      indus.value = val?.data?.[0] || {}
      return null
    })
    .catch(() => {
      Notify.create({
        type: 'error',
        message: t('S.LOADING') + t('VAR_HOLD_WITH_SPACE', t('S.INDUSTRIALIZATION')) + t('S.FAILED')
      })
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
