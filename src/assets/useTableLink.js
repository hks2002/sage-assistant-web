import { uid } from 'quasar'
/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 17:14:03                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:48:56                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { ref, shallowRef, computed } from 'vue'

import { axiosAssign, axiosGet, axiosUnassign } from '@/assets/axiosActions'
import { usePagination } from '@/assets/usePagination'
import { t } from '@/i18n/i18n'
import { useIdStore } from '@/stores/IdStore'

/*
 *
 * @param {string} target
 * @param {string} linkTo
 * @returns
 */
export const useTableLink = (target, linkTo) => {
  const tlt = `${target}_${linkTo}`

  const showLoading = ref(false)
  const rows = shallowRef([])
  const selected = ref([])
  const searchingVal = ref('')

  const idStore = useIdStore()

  const targetId = computed(() => idStore.ids[`${target}Id`] ?? '-1')
  const targetModel = computed(() => idStore.models[target] ?? '')
  const linkModel = computed(() => idStore.models[tlt] ?? '')
  const { pagination, pageRequestParam } = usePagination()

  const doLoad = async requestProp => {
    const requestParam = pageRequestParam(requestProp.pagination)

    if (searchingVal.value && searchingVal.value.length > 2) {
      requestParam.q = '%' + searchingVal.value + '%'
    } else if (searchingVal.value && searchingVal.value.length <= 2) {
      return Promise.reject('Skip')
    }

    if (linkModel.value === 'assign') {
      requestParam.invert = 'true'
    }
    requestParam[`${target}_id`] = targetId.value

    showLoading.value = true

    return axiosGet(`/sa-api/${target}/${linkTo}-query`, requestParam)
      .then(val => {
        rows.value =
          val?.data?.map(row => ({
            ...row,
            _uid: row._uid || uid()
          })) || []
        selected.value = []
        pagination.value.rowsNumber = val?.['total'] || 0
        return val
      })
      .catch(err => {
        console.error(err)
      })
      .finally(() => {
        showLoading.value = false
      })
  }

  const doAdd = param => {
    axiosAssign(`/sa-api/${target}/${linkTo}-assign`, param, t(`S.${linkTo.toUpperCase()}`))
      .then(val => {
        void doLoad({ pagination: pagination.value })
        return val
      })
      .catch(err => {
        console.error(err)
      })
  }

  const doRemove = param => {
    axiosUnassign(`/sa-api/${target}/${linkTo}-unassign`, param, t(`S.${linkTo.toUpperCase()}`))
      .then(val => {
        void doLoad({ pagination: pagination.value })
        return val
      })
      .catch(err => {
        console.error(err)
      })
  }

  const doListModel = () => {
    idStore.setModel(tlt, 'list')
    void doLoad({ pagination: pagination.value })
  }

  const doAssignModel = () => {
    idStore.setModel(tlt, 'assign')
    void doLoad({ pagination: pagination.value })
  }

  const doUnAssignModel = () => {
    idStore.setModel(tlt, 'unassign')
    void doLoad({ pagination: pagination.value })
  }

  const doSearch = () => {
    pagination.value.page = 1
    void doLoad({ pagination: pagination.value })
  }

  const updatePage = page => {
    pagination.value.page = page
    void doLoad({ pagination: pagination.value })
  }

  const doSelect = details => {
    if (details.keys.length <= 0 || String(targetId.value) < '0' || String(details.rows[0]?.id) < '0') {
      return
    }

    const param = {
      [`${target}_id`]: targetId.value,
      [`${linkTo}_id`]: details.rows[0].id
    }

    switch (linkModel.value) {
      case 'assign':
        doAdd(param)
        break
      case 'unassign':
        doRemove(param)
        break
    }
  }

  return {
    showLoading,
    rows,
    selected,
    searchingVal,
    pagination,
    linkModel,
    targetModel,
    targetId,
    doLoad,
    doListModel,
    doAssignModel,
    doUnAssignModel,
    doSearch,
    updatePage,
    doSelect
  }
}
