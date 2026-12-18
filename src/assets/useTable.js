import { uid } from 'quasar'
/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:13:46                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:48:52                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { ref, shallowRef, watch } from 'vue'

import { axiosDelete, axiosGet } from '@/assets/axiosActions'
import { usePagination } from '@/assets/usePagination'
import { t } from '@/i18n/i18n'
import { useIdStore } from '@/stores/IdStore'

/**
 *
 * @param {string} target
 * @param {boolean} readonly
 * @returns
 */
export const useTable = (target = '', readonly = false) => {
  const rows = shallowRef([{}])
  const selected = shallowRef([])
  const searchingVal = ref('')
  const showLoading = ref(false)

  const idStore = useIdStore()

  const { pagination, pageRequestParam } = usePagination()

  const doLoad = async requestProp => {
    const requestParam = pageRequestParam(requestProp.pagination)

    if (searchingVal.value && searchingVal.value.length > 2) {
      requestParam.q = '%' + searchingVal.value + '%'
    } else if (searchingVal.value && searchingVal.value.length <= 2) {
      return Promise.resolve('Skip')
    }

    showLoading.value = true
    return axiosGet(`/sa-api/${target}/query`, requestParam)
      .then(val => {
        pagination.value.rowsNumber = val?.['total'] || 0
        rows.value =
          val?.data?.map(row => ({
            ...row,
            _uid: row._uid || uid()
          })) || []
        selected.value = []
        return val
      })
      .catch(err => {
        console.error(err)
      })
      .finally(() => {
        showLoading.value = false
      })
  }

  const doLoadThenSelectFirst = requestProp => {
    void doLoad(requestProp).then(() => {
      selectFirst()
    })
  }

  const doSearch = () => {
    pagination.value.page = 1
    doLoadThenSelectFirst({ pagination: pagination.value })
  }

  const doUpdatePage = page => {
    pagination.value.page = page
    doLoadThenSelectFirst({ pagination: pagination.value })
  }

  const selectFirst = () => {
    const id = rows.value.length > 0 ? String(rows.value[0].id) : '-1'
    idStore.setId(`${target}Id`, id)
    idStore.setModel(target, 'show')
  }

  const doSelect = (evt, row) => {
    // @ts-ignore
    selected.value = [row]
    idStore.setId(`${target}Id`, String(row.id))
    idStore.setModel(target, 'show')
  }

  const doAdd = () => {
    if (readonly) return
    idStore.setId(`${target}Id`, '-1')
    idStore.setModel(target, 'new')
  }

  const doRemove = async () => {
    if (readonly) return

    if (selected.value.length === 0) {
      return
    }

    return axiosDelete(
      `/sa-api/${target}/delete`,
      { id: selected.value[0]['id'], owner_id: selected.value[0]['owner_id'] },
      t(`S.${target.toUpperCase()}`)
    )
      .then(() => {
        if (selected.value[0]['id'] === idStore.getId(`${target}Id`)) {
          selectFirst()
        }
        void doLoad({ pagination: pagination.value })
        return null
      })
      .catch(err => {
        console.error(err)
      })
  }

  watch(
    () => idStore.refreshTriggers[target],
    () => {
      void doLoad({ pagination: pagination.value })
    }
  )

  return {
    showLoading,
    rows,
    selected,
    searchingVal,
    pagination,
    doLoad,
    selectFirst,
    doLoadThenSelectFirst,
    doSearch,
    doUpdatePage,
    doSelect,
    doAdd,
    doRemove
  }
}
