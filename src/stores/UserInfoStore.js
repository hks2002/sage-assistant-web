/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : NaN-NaN-NaN NaN:NaN:NaN                            *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-10 21:40:22                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { acceptHMRUpdate, defineStore } from 'pinia'

export const useUserInfoStore = defineStore('UserInfoStore', {
  persist: {
    storage: sessionStorage
  },

  state: () => ({
    userInfo: {
      id: '',
      login_name: ''
    },
    permissions: ['']
  }),

  getters: {
    userId(state) {
      return state.userInfo.id
    },
    loginName(state) {
      return state.userInfo.login_name
    }
  },

  actions: {
    setPermissions(perms) {
      if (perms instanceof Set) {
        this.permissions = Array.from(perms)
      } else if (Array.isArray(perms)) {
        this.permissions = perms
      } else {
        this.permissions = []
      }
    },

    addPermission(perm) {
      if (perm && !this.permissions.includes(perm)) {
        this.permissions.push(perm)
      }
    },

    hasPermission(perm) {
      console.debug('permission checking skipped', perm)
      return true
    }
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUserInfoStore, import.meta.hot))
}
