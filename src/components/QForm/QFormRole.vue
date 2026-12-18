<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-02-08 09:49:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:55:58
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-form class="q-gutter-md" @reset="doLoad" @submit="doSave">
    <q-card flat>
      <QFormActionBtn entity-name="role" :is-dirty="isDirty" @edit="doEdit" />

      <q-card-section class="row q-pa-none q-gutter-sm">
        <QInputRules
          v-model="form.role_code"
          clearable
          rule-unique
          rule-required
          debounce="500"
          style="width: 200px"
          rule-unique-entity="role"
          rule-unique-field="role_code"
          :rule-min-length="3"
          :rule-max-length="50"
          :label="$t('F.role_code')"
          :rule-unique-message="$t('S.ROLE_CODE_EXISTS')"
        />
        <QInputRules
          v-model="form.role_name"
          clearable
          rule-required
          style="width: 200px"
          :rule-max-length="255"
          :label="$t('F.role_name')"
        />
      </q-card-section>
    </q-card>
  </q-form>
</template>

<script setup vapor>
import { onMounted, provide } from 'vue'

import { useForm } from '@/assets/useForm'

import QFormActionBtn from '@/components/QForm/QFormActionBtn.vue'
import QInputRules from '@/components/QInput/QInputRules.vue'

// use form
const { form, isDirty, isReadonly, doEdit, doSave, doLoad } = useForm('role', {
  role_code: '',
  role_name: ''
})

// provide readOnly to form inputs
provide('readonly', isReadonly)

// event
onMounted(() => {
  doLoad()
})
</script>
