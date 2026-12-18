/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-14 23:16:34                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-02 11:58:11                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { formatNum } from '@/assets/dataUtils'
import { t } from '@/i18n/i18n'
export function SalesOrderLines() {
  return [
    {
      label: '#',
      field: 'ItemNO',
      align: 'center',
      headerClasses: 'bg-primary text-white',
      headerStyle: 'width: 30px'
    },
    {
      label: t('F.Site'),
      field: 'OrderSite',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OrderNO'),
      field: 'OrderNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OrderLine'),
      field: 'OrderLine',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OrderAssign'),
      field: 'OrderAssignStatus',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.RepresentativeCode'),
      field: 'RepresentativeCode',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.RepresentativeName'),
      field: 'RepresentativeName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerCode'),
      field: 'CustomerCode',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerName'),
      field: 'CustomerName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ProjectNO'),
      field: 'ProjectNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OriProjectNO'),
      field: 'OriProjectNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerOrderNO'),
      field: 'CustomerOrderNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PN'),
      field: 'PN',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Description'),
      field: 'Description',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Paint'),
      field: 'Paint',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Mark'),
      field: 'Mark',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Qty'),
      field: 'Qty',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Currency'),
      field: 'Currency',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.NetPrice'),
      field: 'NetPrice',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.NetPriceWithTax'),
      field: 'NetPriceWithTax',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.LineAmount'),
      field: 'LineAmount',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.LineAmountWithTax'),
      field: 'LineAmountWithTax',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.OrderDate'),
      field: 'OrderDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.RequestDate'),
      field: 'RequestDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PlanDate'),
      field: 'DeliveryPlanDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Priority'),
      field: 'Priority',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Status'),
      field: 'ProjectStatus',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.BlockReason'),
      field: 'ProjectBlockReason',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Action'),
      field: 'ProjectAction',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Comment'),
      field: 'ProjectComment',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LastShipDate'),
      field: 'LastDeliveryDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LastDeliveryNO'),
      field: 'LastDeliveryNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.TotalDeliveryQty'),
      field: 'DeliveredQty',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.RemainingQty'),
      field: 'RemainingQty',
      align: 'center',
      headerClasses: 'bg-primary text-white',
      format: val => (val === 0 ? '' : val)
    },
    {
      label: t('F.DaysDelay'),
      field: 'DaysDelay',
      align: 'center',
      headerClasses: 'bg-primary text-white',
      style: row => ({
        color: row.DaysDelay > 30 ? 'red' : row.DaysDelay > 15 ? 'orange' : row.DaysDelay > 0 ? 'pink' : ''
      })
    }
  ]
}
