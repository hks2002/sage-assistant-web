/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-14 23:16:34                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-17 12:05:03                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { formatNum } from '@/assets/dataUtils'
import { t } from '@/i18n/i18n'
export function ProjectProfit() {
  return [
    {
      label: '#',
      field: 'ItemNO',
      align: 'center',
      headerClasses: 'bg-primary text-white',
      headerStyle: 'width: 30px'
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
      label: t('F.Site'),
      field: 'OrderSite',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerName'),
      field: 'CustomerName',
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
      label: t('F.OrderDate'),
      field: 'OrderDate',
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
      label: t('F.OrderLine'),
      field: 'OrderLine',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },

    {
      label: t('F.ProvideProjectNO'),
      field: 'ProvideProjectNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ProjectQty'),
      field: 'ProjectQty',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Unit'),
      field: 'Unit',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LineCurrency'),
      field: 'LineCurrency',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LineNetPrice'),
      field: 'LineNetPrice',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.Currency'),
      field: 'Currency',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.SalesAmount'),
      field: 'SalesAmount',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.SalesAmountWithTax'),
      field: 'SalesAmountWithTax',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.Cost'),
      field: 'Cost',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.CostWithTax'),
      field: 'CostWithTax',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.Profit'),
      field: 'Profit',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      style: row => ({
        color: row.Profit > 0 ? 'green' : 'red'
      }),
      format: val => formatNum(val)
    },
    {
      label: t('F.ProfitWithTax'),
      field: 'ProfitWithTax',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      style: row => ({
        color: row.ProfitWithTax > 0 ? 'green' : 'red'
      }),
      format: val => formatNum(val)
    },
    {
      label: t('F.ProfitRate'),
      field: 'ProfitRate',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      style: row => ({
        color: row.ProfitRate > 2 ? 'green' : row.ProfitRate > 1.5 ? 'orange' : 'red'
      }),
      format: val => formatNum(val)
    },
    {
      label: t('F.OrderStatus'),
      field: 'OrderStatus',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    }
  ]
}
