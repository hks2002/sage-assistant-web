<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:18:20
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <QTableColumn
    columnName="PurchaseOrderLines"
    url="/sa-api/data-query/s/purchase-order-line-details"
    :searchFun="usePurchaseOrderSearch"
    :title="$t('S.PURCHASE_ORDER_LINES')"
  />
</template>

<script setup vapor>
import { usePurchaseOrderSearch } from '@/assets/usePurchaseOrderSearch'

import QTableColumn from '@/components/QTable/template/QTableWithColumn.vue'
</script>
