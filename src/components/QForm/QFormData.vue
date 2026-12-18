<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-02-08 09:49:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:36:17
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-form class="q-gutter-md" @reset="doLoad" @submit="doSave">
    <q-card flat>
      <QFormActionBtn entity-name="data" :is-dirty="isDirty" :disable-save="false" @edit="doEdit" />

      <q-card-section class="row q-pa-none q-gutter-sm">
        <QSelectDataSource v-model="form.data_source" style="width: 150px" :label="$t('F.data_source')" />
        <QInputRules
          v-model="form.data_group"
          clearable
          rule-required
          style="width: 400px"
          :rule-max-length="255"
          :label="$t('F.data_group')"
        />
        <QInputRules
          v-model="form.data_code"
          clearable
          rule-unique
          rule-required
          debounce="300"
          style="width: 400px"
          rule-unique-entity="data"
          rule-unique-field="data_code"
          :rule-min-length="3"
          :rule-max-length="255"
          :label="$t('F.data_code')"
          :rule-unique-message="$t('S.DATA_CODE_EXISTS')"
        />
        <QInputRules v-model="form.cache_time" rule-is-number style="width: 200px" :label="$t('F.cache_time_minute')" />
        <QInputRules
          v-model.number="form.data_description"
          clearable
          hint=""
          style="width: 98%"
          :label="$t('F.data_description')"
        />
        <div style="width: 98%; height: 400px; border: 1px solid #ccc">
          <VueMonacoEditor
            v-model:value="form.data_definition"
            language="sql"
            :options="monacoOptions"
            @change="updatedCode"
          />
        </div>
      </q-card-section>

      <q-card-section>
        <q-toolbar class="text-primary text-h6">{{ $t('S.PARAMS') }}</q-toolbar>
        <div class="q-gutter-md row">
          <q-input
            v-for="param in uniqueParams"
            :key="param"
            v-model="paramsValues[param]"
            debounce="300"
            :label="param"
            :readonly="isReadonly"
            @change="updateParamValues"
          />
        </div>
      </q-card-section>

      <q-card-actions>
        <q-btn round outline icon="img:imgs/debug.svg" @click="testSql">
          <q-tooltip>{{ $t('S.TEST') }}</q-tooltip>
        </q-btn>
        <span style="margin-left: 10px" :class="testSuccess ? 'text-positive text-h6' : 'text-negative text-h6'">
          {{ testMessage }}
        </span>
      </q-card-actions>

      <q-card-section>
        <QTableAuto :loading="loading" :data="testResults" :file-name="form.data_code" :sheet-name="paramsValuesStr" />
      </q-card-section>
    </q-card>
  </q-form>
</template>

<script setup vapor>
import { loader } from '@guolao/vue-monaco-editor'
import { VueMonacoEditor } from '@guolao/vue-monaco-editor'
import { onMounted, provide, watch } from 'vue'

import { useForm } from '@/assets/useForm'
import { useMonaco } from '@/assets/useMonaco'
import { useParam } from '@/assets/useParam'
import { useTestSql } from '@/assets/useTestSql'
import { useUserInfoStore } from '@/stores/UserInfoStore'

import QFormActionBtn from '@/components/QForm/QFormActionBtn.vue'
import QInputRules from '@/components/QInput/QInputRules.vue'
import QSelectDataSource from '@/components/QSelect/QSelectDataSource.vue'
import QTableAuto from '@/components/QTable/template/QTableAuto.vue'

// loader config for monaco editor
loader.config({
  paths: { vs: 'monaco-editor/min/vs' }
})

// common vars
const userInfoStore = useUserInfoStore()
const { userId } = userInfoStore

// use form
const { form, isDirty, isReadonly, doEdit, doSave, doLoad } = useForm('data', {
  data_source: 'sage',
  data_code: '',
  data_description: '',
  data_group: '',
  data_definition: '',
  data_params: {},
  data_columns: [],
  owner_id: userId,
  cache_time: 3
})

// provide readOnly to form inputs
provide('readonly', isReadonly)
const { monacoOptions } = useMonaco(isReadonly)
const { uniqueParams, paramsValues, paramsValuesStr, updateParams, updateParamValues, initParams } = useParam(form)
const { testResults, testSuccess, testMessage, loading, testSql, resetStatus } = useTestSql(form, paramsValues)

const updatedCode = () => {
  updateParams()
  resetStatus()
}

onMounted(() => {
  doLoad()
})

watch(
  () => form.value.id,
  () => {
    initParams()
    resetStatus()
  }
)
</script>
