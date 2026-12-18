/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : NaN-NaN-NaN NaN:NaN:NaN                            *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-12 22:36:29                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { acceptHMRUpdate, defineStore } from 'pinia'

export const useLayoutStore = defineStore('LayoutStore', {
  persist: import.meta.env.PROD,

  state: () => ({
    miniState: true,
    miniDrawerWidth: 40,
    leftDrawerOpen: false,
    drawerWidth: 300,

    pageHeaderHeight: 40,
    pageFooterHeight: 18,
    pageHeight: 600,
    tabHeaderHeight: 36,
    usingTabPage: true,

    splitterModel: 25,
    splitCount: 0,
    splitIcon: 'swap_horiz'
  }),

  actions: {
    setMiniStatus(mini) {
      this.miniState = mini
    },

    toggleLeftDrawer() {
      this.leftDrawerOpen = !this.leftDrawerOpen
    },

    getPageStyle(pageOffset, containerHeight) {
      this.pageHeight = this.usingTabPage
        ? containerHeight - pageOffset - this.tabHeaderHeight
        : containerHeight - pageOffset
      return { height: `${this.pageHeight}px`, overflow: 'auto' }
    },

    getDomStyle(domOffset) {
      return {
        height: `${this.pageHeight - domOffset}px`,
        overflow: 'auto'
      }
    },

    goTo(refMap, tabName) {
      refMap[tabName]?.value?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    },

    clickSeparator() {
      this.splitCount++
      if (this.splitCount % 3 === 1) {
        this.splitterModel = 0
        this.splitIcon = 'arrow_forward'
      } else if (this.splitCount % 3 === 2) {
        this.splitterModel = 100
        this.splitIcon = 'arrow_back'
      } else {
        this.splitterModel = 50
        this.splitIcon = 'swap_horiz'
      }
    }
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useLayoutStore, import.meta.hot))
}
