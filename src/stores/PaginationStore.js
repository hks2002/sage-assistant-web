/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : NaN-NaN-NaN NaN:NaN:NaN                            *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-10 21:40:17                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { acceptHMRUpdate, defineStore } from 'pinia'

export const usePaginationStore = defineStore('PaginationStore', {
  persist: import.meta.env.PROD,

  state: () => ({
    maxPage: 10,
    rowsPerPage: 100,
    rowsPerPageOptions: [10, 20, 50, 100, 200, 500, 1000, 0],
    requestLimitN: 100,
    requestLimitNOptions: [20, 50, 100, 200, 500, 1000, 9999]
  })
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(usePaginationStore, import.meta.hot))
}
