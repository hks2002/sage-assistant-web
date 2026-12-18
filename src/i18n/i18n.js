/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-21 18:25:11                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-09-15 18:54:03                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { Quasar } from 'quasar'
import { createI18n } from 'vue-i18n'

import { useLocaleStore } from '@/stores/LocaleStore'

const localeStore = useLocaleStore()

const langOptions = [
  {
    label: 'English (US)',
    value: 'en-US'
  },
  {
    label: '中文（简体）',
    value: 'zh-CN'
  }
]

const quasarLangPacks = {
  'en-US': import('quasar/lang/en-US.js'),
  'zh-CN': import('quasar/lang/zh-CN.js')
}

const appMessages = {
  'en-US': import('@/i18n/en-US.json'),
  'zh-CN': import('@/i18n/zh-CN.json')
}

const sageLang = {
  'en-US': 'ENG',
  'zh-CN': 'CHI'
}

const i18n = createI18n({
  legacy: false,
  missingWarn: true,
  fallbackWarn: false,
  fallbackLocale: 'en-US',
  messages: {
    'en-US': {
      Home: 'Home'
    }
  }
})

const loadLanguage = async langIso => {
  console.debug('\u001B[35m' + '[i18n] ', langIso)

  try {
    const quasarLangPack = await quasarLangPacks[langIso]
    Quasar.lang.set(quasarLangPack.default)

    const messages = await appMessages[langIso]
    i18n.global.setLocaleMessage(langIso, messages)
    i18n.global.locale.value = langIso

    localeStore.language = sageLang[langIso]
  } catch (error) {
    console.error(`Failed to load language ${langIso}:`, error)
  }
}

export { i18n, langOptions, loadLanguage }
export const { d, n, t } = i18n.global
