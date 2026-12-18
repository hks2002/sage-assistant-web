/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : NaN-NaN-NaN NaN:NaN:NaN                            *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-10 21:39:59                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { acceptHMRUpdate, defineStore } from 'pinia'

export const useIdStore = defineStore('IdStore', {
  persist: {
    storage: localStorage,
    pick: ['ids', 'models']
  },

  state: () => ({
    ids: {},
    models: {},
    refreshTriggers: {}
  }),

  actions: {
    setId(entity, id) {
      this.ids[entity] = id
    },

    getId(entity) {
      return this.ids[entity] ?? '-1'
    },

    removeId(entity) {
      delete this.ids[entity]
    },

    clearIds() {
      for (const key of Object.keys(this.ids)) delete this.ids[key]
    },

    setModel(entity, value) {
      this.models[entity] = value
    },

    getModel(entity) {
      return this.models[entity] ?? ''
    },

    removeModel(entity) {
      delete this.models[entity]
    },

    clearModels() {
      for (const key of Object.keys(this.models)) delete this.models[key]
    },

    triggerRefresh(target) {
      this.refreshTriggers[target] = (this.refreshTriggers[target] || 0) + 1
    }
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useIdStore, import.meta.hot))
}
