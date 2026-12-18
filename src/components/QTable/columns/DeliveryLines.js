/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-15 12:44:23                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-19 20:20:15                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { formatNum } from '@/assets/dataUtils'
import { t } from '@/i18n/i18n'
export function DeliveryLines() {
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
      label: t('F.DeliveryNO'),
      field: 'DeliveryNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PurchaseLine'),
      field: 'DeliveryLine',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OrderNO'),
      field: 'OrderNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PurchaseLine'),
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
      label: t('F.PlanDate'),
      field: 'DeliveryPlanDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ShipDate'),
      field: 'ShipDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    }
  ]
}
