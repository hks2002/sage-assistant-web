<!--
* @Author                : Robert Huang<56649783@qq.com>
* @CreatedDate           : 2023-06-23 01:09:00
* @LastEditors           : Robert Huang<56649783@qq.com>
* @LastEditDate          : 2026-12-23 15:20:56
* @CopyRight             : Dedienne Aerospace China Zhuhai
-->

<template>
  <QTableColumn
    columnName="AccountEntryLines"
    url="/sa-api/data-query/s/finance-account-entry"
    :title="$t('S.ACCOUNT_ENTRY')"
    :searchFun="useAccountEntrySearch"
  />
</template>

<script setup>
import { useAccountEntrySearch } from '@/assets/useAccountEntrySearch'

import QTableColumn from '@/components/QTable/template/QTableWithColumn.vue'
</script>
