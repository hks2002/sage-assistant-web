/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-19 16:37:17                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:48:35                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { ref, computed, watch } from 'vue'

import { axiosCreate, axiosGet, axiosModify } from '@/assets/axiosActions'
import { t } from '@/i18n/i18n'
import { useIdStore } from '@/stores/IdStore'

/**
 *
 * @param {string} target
 * @param {Record<string, any>} initForm
 * @returns
 */
export const useForm = (target, initForm) => {
  const oriForm = ref({ ...initForm })
  const form = ref({ ...initForm })

  const idStore = useIdStore()

  const targetId = computed(() => idStore.ids[`${target}Id`] ?? '-1')
  const targetModel = computed(() => idStore.models[target] ?? '')

  const isReadonly = computed(() => targetModel.value !== 'edit' && targetModel.value !== 'new')
  const isDirty = computed(() => JSON.stringify(form.value) !== JSON.stringify(oriForm.value))

  const doEdit = () => {
    idStore.setModel(target, 'edit')
  }

  const doSave = () => {
    switch (targetModel.value) {
      case 'new':
        axiosCreate(`/sa-api/${target}/create`, form.value, t(`S.${target.toUpperCase()}`))
          .then(val => {
            idStore.setId(`${target}Id`, String(val?.data?.id || ''))
            idStore.setModel(target, 'edit')
            idStore.triggerRefresh(target)
            return null
          })
          .catch(resp => {
            console.error(resp)
          })
        break
      case 'edit':
        axiosModify(`/sa-api/${target}/update`, { id: targetId.value, ...form.value }, t(`S.${target.toUpperCase()}`))
          .then(() => {
            oriForm.value = { ...form.value }
            idStore.setModel(target, 'edit')
            idStore.triggerRefresh(target)
            return null
          })
          .catch(resp => {
            console.error(resp)
          })
        break
      case 'show':
        break
      default:
        console.error('Invalid formModel:', targetModel.value)
    }
  }

  const doLoad = async () => {
    switch (targetModel.value) {
      case 'new':
        form.value = { ...initForm }
        return
      case 'edit':
      case 'show':
        try {
          const val = await axiosGet(`/sa-api/${target}/query`, {
            id: targetId.value,
            details: true
          })
          if (val && val['total'] && val['total'] > 0 && val['data'] && val['data'].length > 0) {
            idStore.setModel(target, 'show')
            oriForm.value = val['data'][0] || {}
            form.value = { ...oriForm.value }
          } else {
            idStore.setModel(target, 'new')
            form.value = { ...initForm }
          }
        } catch (resp) {
          console.error(resp)
        }
        break
      default:
        console.error('Invalid formModel:', targetModel.value)
    }
  }

  watch(targetId, () => doLoad())

  return { form, isDirty, isReadonly, doEdit, doSave, doLoad }
}
