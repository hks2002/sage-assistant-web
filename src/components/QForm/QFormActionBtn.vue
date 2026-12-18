<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-04-04 00:00:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 12:55:09
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-card-actions>
    <q-btn round outline type="reset" icon="refresh" color="primary" :disabled="!hasPermission(queryPermission)">
      <q-tooltip>{{ $t('S.RESET') }}</q-tooltip>
    </q-btn>
    <q-btn
      round
      outline
      icon="edit"
      color="primary"
      :disabled="!hasPermission(updatePermission) || !readonly"
      @click="onEdit"
    >
      <q-tooltip>{{ $t('S.EDIT') }}</q-tooltip>
    </q-btn>
    <q-btn
      round
      outline
      icon="save"
      type="submit"
      color="primary"
      :disabled="
        (!hasPermission(updatePermission) && !hasPermission(createPermission)) || !props.isDirty || props.disableSave
      "
    >
      <q-tooltip>{{ $t('S.SAVE') }}</q-tooltip>
    </q-btn>
  </q-card-actions>
</template>

<script setup vapor>
import { ref, inject } from 'vue'

import { useUserInfoStore } from '@/stores/UserInfoStore'

const props = defineProps({
  entityName: {
    type: String,
    required: true
  },
  isDirty: {
    type: Boolean,
    default: false
  },
  disableSave: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['edit'])
const readonly = inject('readonly', ref(false))

const { hasPermission } = useUserInfoStore()

const queryPermission = `${props.entityName}-query`
const updatePermission = `${props.entityName}-update`
const createPermission = `${props.entityName}-create`

const onEdit = () => {
  emit('edit')
}
</script>
