<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2025-07-30 10:54:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:56:41
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-input
    v-model="modelValue"
    :rules="rules"
    :readonly="readonly"
    :error="!!inputError"
    :error-message="inputError"
    @update:model-value="checkInput"
  >
  </q-input>
</template>

<script setup vapor>
import { inject, ref } from 'vue'

import { axiosGet } from '@/assets/axiosActions'
import { isNumber, maxLength, minLength, required, isEmail } from '@/assets/rules'

const props = defineProps({
  ruleRequired: {
    type: Boolean,
    default: false,
    required: false
  },
  ruleMinLength: {
    type: Number,
    default: 0,
    required: false
  },
  ruleMaxLength: {
    type: Number,
    default: 0,
    required: false
  },
  ruleIsNumber: {
    type: Boolean,
    default: false,
    required: false
  },
  ruleIsEmail: {
    type: Boolean,
    default: false,
    required: false
  },
  ruleUnique: {
    type: Boolean,
    default: false,
    required: false
  },
  ruleUniqueEntity: {
    type: String,
    default: '',
    required: false
  },
  ruleUniqueField: {
    type: String,
    default: '',
    required: false
  },
  ruleUniqueMessage: {
    type: String,
    default: '',
    required: false
  }
})

const modelValue = ref(null)

const readonly = inject('readonly', ref(false))
/** @type {import('vue').Ref<Array<(val: any) => string | true>>} */
const rules = ref([])
if (props.ruleRequired) {
  rules.value.push(val => required(val))
}
if (props.ruleMinLength > 0) {
  rules.value.push(val => minLength(val, props.ruleMinLength))
}
if (props.ruleMaxLength > 0) {
  rules.value.push(val => maxLength(val, props.ruleMaxLength))
}
if (props.ruleIsNumber) {
  rules.value.push(val => isNumber(val))
}
if (props.ruleIsEmail) {
  rules.value.push(val => isEmail(val))
}

// error handlers
const inputError = ref('')
const checkInput = val => {
  if (!props.ruleUnique) {
    return
  }
  if (!val) {
    inputError.value = ''
    return
  }
  if (!props.ruleUniqueEntity) {
    console.error('ruleUniqueEntity is required')
    return
  }
  if (!props.ruleUniqueField) {
    console.error('ruleUniqueField is required')
    return
  }
  if (!props.ruleUniqueMessage) {
    console.error('ruleUniqueMessage is required')
    return
  }

  const params = {}
  params[props.ruleUniqueField] = val
  params['queryCnt'] = true

  axiosGet(`/sa-api/${props.ruleUniqueEntity}/query`, params)
    .then(resp => {
      if (resp['total'] > 0) {
        inputError.value = props.ruleUniqueMessage
      } else {
        inputError.value = ''
      }
      return null
    })
    .catch(err => {
      console.error(err)
    })
}
</script>
