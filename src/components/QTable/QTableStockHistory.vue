<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:18:40
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <QTableColumn
    columnName="StockHistory"
    url="/sa-api/data-query/s/stock-history"
    :title="$t('S.STOCK_HISTORY')"
    :searchFun="useStockHistorySearch"
  />
</template>

<script setup vapor>
import { useStockHistorySearch } from '@/assets/useStockHistorySearch'

import QTableColumn from '@/components/QTable/template/QTableWithColumn.vue'
</script>
