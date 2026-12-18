<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-02-08 09:49:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:56:05
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-form class="q-gutter-md" @reset="doLoad" @submit="doSave">
    <q-card flat>
      <QFormActionBtn entity-name="user" :is-dirty="isDirty" @edit="doEdit" />

      <q-card-section class="row q-pa-none q-gutter-sm">
        <QInputRules
          v-model="form.login_name"
          clearable
          rule-unique
          rule-required
          debounce="500"
          style="width: 200px"
          rule-unique-entity="user"
          rule-unique-field="login_name"
          :rule-min-length="2"
          :rule-max-length="20"
          :label="$t('F.login_name')"
          :rule-unique-message="$t('S.LOGIN_NAME_EXISTS')"
        />
        <QInputRules
          v-model="form.first_name"
          clearable
          rule-required
          style="width: 200px"
          :rule-max-length="50"
          :label="$t('F.first_name')"
        />
        <QInputRules
          v-model.number="form.last_name"
          clearable
          rule-required
          style="width: 200px"
          :rule-max-length="50"
          :label="$t('F.last_name')"
        />
        <QInputRules
          v-model="form.email"
          clearable
          rule-is-email
          style="width: 300px"
          :rule-max-length="50"
          :label="$t('F.email')"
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
const { form, isDirty, isReadonly, doEdit, doSave, doLoad } = useForm('user', {
  login_name: '',
  first_name: '',
  last_name: '',
  email: ''
})
// provide readOnly to form inputs
provide('readonly', isReadonly)

// event
onMounted(() => {
  doLoad()
})
</script>
