<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-05-25 01:02:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-11-16 16:54:39
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <q-page :style-fn="layoutStore.getPageStyle">
    <div class="row" style="height: 100%">
      <div class="column col-md-4 col-lg-4 col-xl-3 q-pa-xs">
        <q-item>
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white"> C </q-avatar>
            <q-tooltip>{{ $t('S.COC') }}</q-tooltip>
          </q-item-section>
          <q-item-section>
            <q-input
              v-model="COCProj"
              outlined
              clearable
              class="q-pa-xs"
              input-class="text-uppercase"
              hint="ZCC190001-11 or ZDSRP190001"
              :hide-hint="true"
              :rules="[isValidCOC]"
              :label="$t('S.PROJECT') + ' Or ' + $t('S.SALES_ORDER_LINE')"
              @keydown="clickTarget($event, 'showCOC')"
            >
            </q-input>
          </q-item-section>
          <q-item-section side>
            <q-btn id="showCOC" flat @click="showReport('COC', 'pdf')">
              <img src="imgs/pdf.svg" style="width: 24px; height: 24px" />
            </q-btn>
          </q-item-section>
          <q-item-section side>
            <q-btn id="exportWord" flat @click="showReport('COC', 'doc')">
              <img src="imgs/word.svg" style="width: 24px; height: 24px" />
            </q-btn>
          </q-item-section>
        </q-item>

        <q-item>
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white"> R </q-avatar>
            <q-tooltip>{{ $t('S.RECEIPT') }}</q-tooltip>
          </q-item-section>
          <q-item-section>
            <q-input
              v-model="ReceiptNO"
              outlined
              clearable
              class="q-pa-xs"
              hint="ZRA1900607"
              input-class="text-uppercase"
              :hide-hint="true"
              :rules="[isValidRA]"
              :label="$t('F.ReceiptNO')"
              @keydown="clickTarget($event, 'showReceipt')"
            >
            </q-input>
          </q-item-section>
          <q-item-section side>
            <q-btn id="showReceipt" flat @click="showReport('Receipt', 'pdf')">
              <img src="imgs/pdf.svg" style="width: 24px; height: 24px" />
            </q-btn>
          </q-item-section>
          <q-item-section side>
            <q-btn flat @click="showReport('Receipt', 'doc')">
              <img src="imgs/word.svg" style="width: 24px; height: 24px" />
            </q-btn>
          </q-item-section>
        </q-item>

        <q-item>
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white"> R2 </q-avatar>
            <q-tooltip>{{ $t('S.RECEIPT') }}</q-tooltip>
          </q-item-section>
          <q-item-section>
            <q-input
              v-model="ReceiptNO2"
              outlined
              clearable
              class="q-pa-xs"
              input-class="text-uppercase"
              hint="ZRA1900607 or ZRA1900607-2000 or ZRA1900607-1000-5000"
              :hide-hint="true"
              :rules="[isValidRALines]"
              :label="$t('F.ReceiptNO')"
              @keydown="clickTarget($event, 'showReceipt2')"
            >
            </q-input>
          </q-item-section>
          <q-item-section side>
            <q-btn id="showReceipt2" flat @click="showReport('Receipt2', 'pdf')">
              <img src="imgs/pdf.svg" style="width: 24px; height: 24px" />
            </q-btn>
          </q-item-section>
          <q-item-section side>
            <q-btn flat @click="showReport('Receipt2', 'doc')">
              <img src="imgs/word.svg" style="width: 24px; height: 24px" />
            </q-btn>
          </q-item-section>
        </q-item>

        <q-item>
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white"> S </q-avatar>
            <q-tooltip>{{ $t('S.SOA') }}</q-tooltip>
          </q-item-section>
          <q-item-section>
            <q-input
              v-model="SiteAndBPCode"
              outlined
              clearable
              class="q-pa-xs"
              hint="ZHU00870 OR ZHU"
              input-class="text-uppercase"
              :hide-hint="true"
              :rules="[val => isValidSOA(val)]"
              :label="$t('S.SITE_AND_BP_CODE')"
              @keydown="clickTarget($event, 'showSOA')"
            >
            </q-input>
          </q-item-section>
          <q-item-section side>
            <q-btn id="showSOA" flat @click="showReport('SOA', 'pdf')">
              <img src="imgs/pdf.svg" style="width: 24px; height: 24px" />
            </q-btn>
          </q-item-section>
          <q-item-section side>
            <q-btn flat @click="showReport('SOA', 'doc')">
              <img src="imgs/word.svg" style="width: 24px; height: 24px" />
            </q-btn>
          </q-item-section>
        </q-item>
      </div>
      <q-separator inset vertical />
      <div class="col q-pa-xs">
        <PdfViewer :source="UrlShow">
          <template #empty>
            <LottieWaitInput />
          </template>
          <template #error>
            <LottieException ErrorCode="500" />
          </template>
          <template #loading>
            <q-inner-loading showing>
              <q-spinner-ios size="50px" color="primary" />
            </q-inner-loading>
          </template>
        </PdfViewer>
      </div>
    </div>
  </q-page>
</template>

<script setup vapor>
import { ref } from 'vue'
import { PdfViewer } from 'vue-pdfz'

import 'vue-pdfz/style.css'
import { isValidCOC, isValidSOA, isValidRA, isValidRALines } from '@/assets/rules'
import { useLayoutStore } from '@/stores/LayoutStore'

import LottieException from '@/components/Lottie/LottieException.vue'
import LottieWaitInput from '@/components/Lottie/LottieWaitInput.vue'

const layoutStore = useLayoutStore()

const UrlShow = ref('')
const COCProj = ref('')
const ReceiptNO = ref('')
const ReceiptNO2 = ref('')
const SiteAndBPCode = ref('')

/**
 * listen to Enter event and trigger click
 * @param {*} evt
 * @param {*} clickTarget
 */
const clickTarget = (evt, clickTarget) => {
  try {
    if (evt.key === 'Enter') {
      const btn = document.querySelector('#' + clickTarget)
      // @ts-ignore
      btn.click()
      return false
    }
  } catch (error) {
    console.log(error)
  }
}

/**
 * get rpt input value.
 * @param {*} rpt  report
 * @return UpperCased value
 */
const getInputValue = rpt => {
  let val = ''

  switch (rpt) {
    case 'COC':
      val = COCProj.value
      break
    case 'Receipt':
      val = ReceiptNO.value
      break
    case 'Receipt2':
      val = ReceiptNO2.value
      break
    case 'SOA':
      val = SiteAndBPCode.value
      break
    default:
  }

  return String(val ?? '')
    .trim()
    .toUpperCase()
}

/**
 * get report url from Sage Assistant
 * @param {String} rpt
 * @param {String} val
 * @param {String} type 'pdf','doc'
 */
const getSageAssistantUrl = (rpt, val, type) => {
  const origin = window.location.origin
  switch (rpt) {
    case 'COC':
      return val.includes('DSRP')
        ? origin + '/Report/' + `COC-CS/${type}?srenum=${val}&codelangue=ENG&usr=ANY&X3DOS=ANY&FileName=${val}`
        : origin + '/Report/' + `COC/${type}?ProjectNO=${val}&FileName=${val}`
    case 'Receipt':
      return origin + '/Report/' + `RA/${type}?ReceiptNO=${val}&FileName=${val}`
    case 'Receipt2': {
      const parts = val.split('-')
      if (parts.length === 3) {
        return (
          origin +
          '/Report/' +
          `RA2/${type}?numrcp=${parts[0]}&numligdeb=${parts[1]}&numligfin=${parts[2]}&X3DOS=ANY&X3LAN=ENG&FileName=${val}`
        )
      } else if (parts.length === 2) {
        return (
          origin +
          '/Report/' +
          `RA2/${type}?numrcp=${parts[0]}&numligdeb=${parts[1]}&numligfin=${parts[1]}&X3DOS=ANY&X3LAN=ENG&FileName=${val}`
        )
      } else {
        return (
          origin +
          '/Report/' +
          `RA2/${type}?numrcp=${parts[0]}&numligdeb=1000&numligfin=99000&X3DOS=ANY&X3LAN=ENG&FileName=${val}`
        )
      }
    }
    case 'SOA':
      return val.length === 3
        ? origin + '/Report/' + `SOA/${type}?Site=${val.slice(0, 3)}&FileName=${val}`
        : origin + '/Report/' + `SOA-VENDOR/${type}?Site=${val.slice(0, 3)}&Customer=${val.slice(3, 8)}&FileName=${val}`
    default:
      return '#/Exception/500'
  }
}

const showReport = async (rpt, type) => {
  let val = getInputValue(rpt)
  let url = getSageAssistantUrl(rpt, val, type)

  if (type === 'pdf') {
    UrlShow.value = url
  } else {
    window.open(url)
  }
}
</script>

<style lang="scss" scoped>
.vue-pdfz-viewer {
  --vue-pdfz-color-bg: transparent;
}
</style>
