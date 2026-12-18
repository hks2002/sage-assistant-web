<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-15 14:17:49
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <QTableColumn
    columnName="DeliveryLines"
    url="/sa-api/data-query/s/delivery-line-details"
    :searchFun="useDeliverySearch"
    :title="$t('S.DELIVERY_LINES')"
  />
</template>

<script setup vapor>
import { useDeliverySearch } from '@/assets/useDeliverySearch'

import QTableColumn from '@/components/QTable/template/QTableWithColumn.vue'
</script>
