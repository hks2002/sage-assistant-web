/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-18 17:31:07                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:53:12                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { defineBoot } from '#q-app'
import { i18n, loadLanguage } from '@/i18n/i18n'
import { useLocaleStore } from '@/stores/LocaleStore'

const langIso = useLocaleStore().locale || 'en-US'
await loadLanguage(langIso)

export default defineBoot(({ app }) => {
  app.use(i18n)
})
