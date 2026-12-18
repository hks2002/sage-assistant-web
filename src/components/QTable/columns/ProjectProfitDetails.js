/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-14 23:16:34                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-16 13:45:26                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { formatNum } from '@/assets/dataUtils'
import { t } from '@/i18n/i18n'
export function ProjectProfitDetails() {
  return [
    {
      label: '#',
      name: 'index',
      field: 'index',
      align: 'center',
      headerClasses: 'bg-transparent text-primary',
      headerStyle: 'width: 30px'
    },
    {
      label: t('F.Site'),
      field: 'PurchaseSite',
      align: 'center',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.ProjectNO'),
      field: 'PurchaseProjectNO',
      align: 'left',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.PurchaseNO'),
      field: 'PurchaseNO',
      align: 'left',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.PurchaseLine'),
      field: 'PurchaseLine',
      align: 'left',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.PurchaseDate'),
      field: 'PurchaseDate',
      align: 'left',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.PN'),
      field: 'PurchasePN',
      align: 'left',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.Description'),
      field: 'Description',
      align: 'left',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.SupplierName'),
      field: 'SupplierName',
      align: 'left',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.PurchaseQty'),
      field: 'PurchaseQty',
      align: 'center',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.ProvideQty'),
      field: 'ProvideQty',
      align: 'center',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.Unit'),
      field: 'Unit',
      align: 'center',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.LineCurrency'),
      field: 'LineCurrency',
      align: 'left',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.LineNetPrice'),
      field: 'LineNetPrice',
      align: 'right',
      headerClasses: 'bg-transparent text-primary',
      format: val => formatNum(val)
    },
    {
      label: t('F.LineAmount'),
      field: 'LineAmount',
      align: 'right',
      headerClasses: 'bg-transparent text-primary',
      format: val => formatNum(val)
    },
    {
      label: t('F.LineAmountWithTax'),
      field: 'LineAmountWithTax',
      align: 'right',
      headerClasses: 'bg-transparent text-primary',
      format: val => formatNum(val)
    },
    {
      label: t('F.Currency'),
      field: 'Currency',
      align: 'center',
      headerClasses: 'bg-transparent text-primary'
    },
    {
      label: t('F.PurchaseAmount'),
      field: 'PurchaseAmount',
      align: 'right',
      headerClasses: 'bg-transparent text-primary',
      format: val => formatNum(val)
    },
    {
      label: t('F.PurchaseAmountWithTax'),
      field: 'PurchaseAmountWithTax',
      align: 'right',
      headerClasses: 'bg-transparent text-primary',
      format: val => formatNum(val)
    }
  ]
}
