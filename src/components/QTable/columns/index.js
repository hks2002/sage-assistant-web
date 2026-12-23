/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-14 23:17:21                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-24 00:47:00                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/

import { AccountEntryLines } from './AccountEntryLines.js'
import { Chart } from './Chart.js'
import { Data } from './Data.js'
import { DeliveryLines } from './DeliveryLines.js'
import { DeliveryPackLines } from './DeliveryPackLines.js'
import { Log } from './Log.js'
import { NCLines } from './NCLines.js'
import { Permission } from './Permission.js'
import { ProjectProfit } from './ProjectProfit.js'
import { ProjectProfitDetails } from './ProjectProfitDetails.js'
import { PurchaseOrderLines } from './PurchaseOrderLines.js'
import { Role } from './Role.js'
import { SageMenus } from './SageMenus.js'
import { SageTableFields } from './SageTableFields.js'
import { SageTableIndexes } from './SageTableIndexes.js'
import { SageTables } from './SageTables.js'
import { SalesOrderLines } from './SalesOrderLines.js'
import { StockHistory } from './StockHistory.js'
import { User } from './User.js'

const columnFactory = {
  user: User,
  log: Log,
  role: Role,
  permission: Permission,
  data: Data,
  chart: Chart,
  SageMenus: SageMenus,
  SageTables: SageTables,
  SageTableFields: SageTableFields,
  SageTableIndexes: SageTableIndexes,
  SalesOrderLines: SalesOrderLines,
  PurchaseOrderLines: PurchaseOrderLines,
  ProjectProfit: ProjectProfit,
  ProjectProfitDetails: ProjectProfitDetails,
  DeliveryLines: DeliveryLines,
  DeliveryPackLines: DeliveryPackLines,
  StockHistory: StockHistory,
  NCLines: NCLines,
  AccountEntryLines: AccountEntryLines
}

export function createColumns(type) {
  return columnFactory[type]?.() ?? []
}
