/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : NaN-NaN-NaN NaN:NaN:NaN                            *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-10 21:40:12                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { acceptHMRUpdate, defineStore } from 'pinia'

export const usePagesStore = defineStore('PagesStore', {
  persist: import.meta.env.PROD,

  state: () => ({
    activeName: 'HomePage',
    pages: [{ name: 'HomePage' }]
  }),

  actions: {
    goHome() {
      if (this.hasPage('HomePage')) {
        this.setActivePage('HomePage')
      } else {
        this.addPage({ name: 'HomePage' })
      }
    },

    addPage(page) {
      this.pages.push(page)
      this.activeName = page.name
    },

    removePage(name) {
      if (name === this.activeName) {
        const idx = this.pages.findIndex(r => r.name === name)

        if (idx + 1 === this.pages.length) {
          this.activeName = this.pages[idx - 1].name
        } else {
          this.activeName = this.pages[idx + 1].name
        }
      }
      this.pages.splice(
        this.pages.findIndex(r => r.name === name),
        1
      )
    },

    hasPage(name) {
      return this.pages.findIndex(r => r.name === name) >= 0
    },

    setActivePage(name) {
      const pageFind = this.pages.find(r => r.name === name)
      if (pageFind) {
        this.activeName = pageFind.name
      }
    },

    getRouteByName(name) {
      const idx = this.pages.findIndex(r => r.name === name)
      return idx > -1 ? { name: this.pages[idx].name } : {}
    }
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(usePagesStore, import.meta.hot))
}
