/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 16:37:38                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:48:38                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { computed } from 'vue'

export const useMonaco = readonly => {
  const monacoOptions = computed(() => ({
    readOnly: readonly.value,
    fontSize: 14,
    lineHeight: 20,
    tabSize: 2,
    renderWhitespace: 'all',
    renderIndentGuides: true,
    contextmenu: false,
    autoSurround: true,
    folding: true,
    minimap: { enabled: false }
  }))

  return {
    monacoOptions
  }
}
