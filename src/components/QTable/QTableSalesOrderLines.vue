<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:18:28
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <QTableColumn
    columnName="SalesOrderLines"
    url="/sa-api/data-query/s/sales-order-line-details"
    :searchFun="useSalesOrderSearch"
    :title="$t('S.SALES_ORDER_LINES')"
  />
</template>

<script setup vapor>
import { useSalesOrderSearch } from '@/assets/useSalesOrderSearch'

import QTableColumn from '@/components/QTable/template/QTableWithColumn.vue'
</script>
