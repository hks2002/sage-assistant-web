/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-09-08 01:17:03                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:48:42                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { ref } from 'vue'

import { usePaginationStore } from '@/stores/PaginationStore'

export const usePagination = () => {
  const paginationStore = usePaginationStore()
  const pagination = ref({
    page: 1,
    rowsPerPage: paginationStore.rowsPerPage,
    rowsNumber: 0,
    sortBy: '',
    descending: false
  })

  const pageRequestParam = newPagination => {
    const { page, rowsPerPage, rowsNumber, sortBy, descending } = newPagination
    const offset = (page - 1) * rowsPerPage || 0
    const limit = rowsPerPage === 0 ? rowsNumber : rowsPerPage
    // update the pagination state
    pagination.value.rowsPerPage = rowsPerPage
    pagination.value.rowsNumber = rowsNumber

    return sortBy?.length > 0
      ? {
          offset: offset,
          limit: limit,
          sortBy,
          descending: descending || false
        }
      : { offset: offset, limit: limit }
  }

  return { pagination, pageRequestParam }
}
