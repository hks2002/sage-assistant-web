/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-14 23:16:34                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-20 13:37:39                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

export function StockHistory() {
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
      field: 'StockSite',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Location'),
      field: 'Location',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Seq'),
      field: 'Seq',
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
      label: t('F.Unit'),
      field: 'Unit',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ProjectNO'),
      field: 'ProjectNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.SourceNO'),
      field: 'SourceNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PurchaseLine'),
      field: 'SourceLine',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.EntryNO'),
      field: 'EntryNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.EntryLine'),
      field: 'EntryLine',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CreateUser'),
      field: 'CreateUser',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CreateDate'),
      field: 'CreateDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    }
  ]
}
