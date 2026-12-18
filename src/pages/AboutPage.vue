<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-21 16:13:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-09-07 13:52:11
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page class="flex flex-center" :style-fn="layoutStore.getPageStyle">
    <q-card>
      <div class="row text-h6 bg-primary text-white q-pl-sm">{{ $t('S.ABOUT') }} {{ $t('S.APP_NAME') }}</div>
      <div />

      <div class="text-h6 q-pa-sm">
        {{ $t('S.ABOUT_CONTENT') }}
      </div>

      <div class="row">
        <ul>
          <div class="text-bold">
            {{ productName }}
            <q-chip dense color="orange" text-color="white">
              {{ version }}
            </q-chip>
          </div>
          <li v-for="(ver, dep) in dependencies" :key="dep" class="">{{ dep }} : {{ ver }}</li>
        </ul>
        <ul>
          <div class="text-bold">
            {{ srvName }}
            <q-chip dense color="purple" text-color="white">
              {{ srvVersion }}
            </q-chip>
          </div>
          <li v-for="dep in srvProjectDependencies" :key="dep" class=""
            >{{ dep['artifactId'] }} : {{ dep['version'] }}</li
          >
        </ul>
        <ul>
          <div class="text-bold">
            {{ rptSrvName }}
            <q-chip dense color="purple" text-color="white">
              {{ rptSrvVersion }}
            </q-chip>
          </div>
          <li v-for="dep in rptSrvProjectDependencies" :key="dep" class="">{{ dep.artifactId }} : {{ dep.version }}</li>
        </ul>
      </div>
    </q-card>
  </q-page>
</template>

<script setup vapor>
import { Notify } from 'quasar'
import { ref } from 'vue'

import { axiosGetData } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useLayoutStore } from '@/stores/LayoutStore'

import pkg from '../../package.json'

const layoutStore = useLayoutStore()
const { productName, version, dependencies } = pkg

const srvName = ref('')
const srvVersion = ref('')
const srvProjectDependencies = ref([])
const rptSrvName = ref('')
const rptSrvVersion = ref('')
const rptSrvProjectDependencies = ref([])

axiosGetData('/sa-api/server/info')
  .then(data => {
    srvName.value = data?.name || ''
    srvVersion.value = data?.version || ''
  })
  .catch(() => {
    Notify.create({
      type: 'error',
      message: t('S.LOADING') + t('VAR_HOLD_WITH_SPACE', t('S.SERVER_INFO')) + t('S.FAILED')
    })
  })

axiosGetData('/sa-api/server/dependencies')
  .then(data => {
    srvProjectDependencies.value = data || []
  })
  .catch(() => {
    Notify.create({
      type: 'error',
      message: t('S.LOADING') + t('VAR_HOLD_WITH_SPACE', t('S.SERVER_DEPS')) + t('S.FAILED')
    })
  })

axiosGetData('/rpt-api/server/info')
  .then(data => {
    rptSrvName.value = data?.name || ''
    rptSrvVersion.value = data?.version || ''
  })
  .catch(() => {
    Notify.create({
      type: 'error',
      message: t('S.LOADING') + t('VAR_HOLD_WITH_SPACE', t('S.REPORT_SERVER_INFO')) + t('S.FAILED')
    })
  })
axiosGetData('/rpt-api/server/dependencies')
  .then(data => {
    rptSrvProjectDependencies.value = data || []
  })
  .catch(() => {
    Notify.create({
      type: 'error',
      message: t('S.LOADING') + t('VAR_HOLD_WITH_SPACE', t('S.REPORT_SERVER_DEPS')) + t('S.FAILED')
    })
  })
</script>
