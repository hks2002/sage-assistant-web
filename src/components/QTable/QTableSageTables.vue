<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-24 00:27:40
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <QTableColumn
    columnName="SageTables"
    url="/sa-api/data-query/s/sage-tables"
    :title="$t('S.TABLES')"
    :searchFun="useSageTableSearch"
  />
</template>
<script setup>
import { useSageTableSearch } from '@/assets/useSageTableSearch'

import QTableColumn from '@/components/QTable/template/QTableWithColumn.vue'
</script>
