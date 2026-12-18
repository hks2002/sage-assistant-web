<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2026-03-21 20:30:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-10-01 13:06:10
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->
<template>
  <q-select
    v-model="model"
    use-input
    input-debounce="300"
    new-value-mode="add-unique"
    :readonly="readonly"
    :options="localOptions"
    @new-value="createNewOption"
    @click="$event => $event.stopPropagation()"
  >
    <template #prepend>
      <q-icon name="edit" />
    </template>
  </q-select>
</template>
<script setup vapor>
import { ref, inject } from 'vue'

const model = defineModel()
const props = defineProps({
  options: {
    type: Array,
    default: () => []
  }
})

const readonly = inject('readonly', ref(false))
const localOptions = ref(props.options)

// add modelValue to options if not exists
if (!props.options.includes(model.value)) {
  localOptions.value.push(model.value)
}

const createNewOption = newOption => {
  localOptions.value.push(newOption)
}
</script>
