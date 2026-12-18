/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-09-07 14:14:29                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-10 22:34:12                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { createMemoryHistory, createRouter, createWebHashHistory, createWebHistory } from 'vue-router'

import { defineRouter } from '#q-app'
import routes from '@/router/routes'
import { useLocaleStore } from '@/stores/LocaleStore'
import { usePagesStore } from '@/stores/PagesStore'
import { useUserInfoStore } from '@/stores/UserInfoStore'

const createHistory = import.meta.env.SERVER
  ? createMemoryHistory
  : import.meta.env.VUE_ROUTER_MODE === 'history'
    ? createWebHistory
    : createWebHashHistory

const Router = createRouter({
  scrollBehavior: () => ({ left: 0, top: 0 }),
  routes,
  history: createHistory(import.meta.env.VUE_ROUTER_BASE)
})

Router.beforeEach(async (to, from) => {
  const pagesStore = usePagesStore()
  const userInfoStore = useUserInfoStore()
  const localeStore = useLocaleStore()

  // save query params
  if (typeof to.query.Site === 'string') {
    localeStore.site = to.query.Site
  }

  if (to.path === '/Login' || to.path.startsWith('/Exception')) {
    return true
  } else if (userInfoStore.loginName === undefined) {
    return { path: '/Login' }
  } else {
    if (to.path === from.path && to.name === from.name) {
      return true
    }

    if (!userInfoStore.hasPermission(to.name)) {
      return { path: '/Exception/403' }
    }

    const idx = to.matched.findIndex(r => r.name === to.name)
    if (idx >= 0) {
      const name = to.matched[idx].name || to.matched[0].name

      if (!pagesStore.hasPage(name)) {
        pagesStore.addPage({ name })
      } else {
        pagesStore.setActivePage(name)
      }
    }
    return undefined
  }
})

export { Router }
export default defineRouter(() => {
  return Router
})
