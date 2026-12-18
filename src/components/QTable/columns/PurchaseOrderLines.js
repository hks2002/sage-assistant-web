/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-15 12:47:21                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-02 11:58:18                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { formatNum } from '@/assets/dataUtils'
import { t } from '@/i18n/i18n'
export function PurchaseOrderLines() {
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
      field: 'PurchaseSite',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OrderType'),
      field: 'OrderType',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.BuyerCode'),
      field: 'BuyerCode',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.BuyerName'),
      field: 'BuyerName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.SupplierCode'),
      field: 'SupplierCode',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.SupplierName'),
      field: 'SupplierName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PurchaseNO'),
      field: 'PurchaseNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PurchaseLine'),
      field: 'PurchaseLine',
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
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.NetPriceWithTax'),
      field: 'NetPriceWithTax',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      format: val => formatNum(val)
    },
    {
      label: t('F.PurchaseAmount'),
      field: 'PurchaseAmount',
      align: 'right',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OrderDate'),
      field: 'OrderDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.AckDate'),
      field: 'AckDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ExpectDate'),
      field: 'ExpDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LastReceiveDate'),
      field: 'LastReceiveDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LastReceiveNO'),
      field: 'LastReceiveNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.TotalReceptQty'),
      field: 'ReceivedQty',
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
