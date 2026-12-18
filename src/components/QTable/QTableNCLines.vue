<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:17:37
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <QTableColumn
    columnName="NCLines"
    url="/sa-api/data-query/s/nc-line-details"
    :searchFun="useNCSearch"
    :title="$t('S.NC_LINES')"
  />
</template>

<script setup vapor>
import { useNCSearch } from '@/assets/useNCSearch'

import QTableColumn from '@/components/QTable/template/QTableWithColumn.vue'
</script>
