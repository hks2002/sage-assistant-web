/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-15 12:47:31                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-11-20 00:48:52                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

export function NCLines() {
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
      field: 'Site',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Category'),
      field: 'RECat',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.NCNO'),
      field: 'NCNo',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Line'),
      field: 'Line',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.NCDate'),
      field: 'NCDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerCode'),
      field: 'CustomerCode',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerName'),
      field: 'CustomerName',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.SupplierCode'),
      field: 'SupplierCode',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.SupplierName'),
      field: 'SupplierName',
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
      label: t('F.SupplierName'),
      field: 'SupplierName',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.QCName'),
      field: 'QCName',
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
      headerClasses: 'bg-primary text-white',
      style: 'max-width: 300px; overflow: hidden'
    },
    {
      label: t('F.Description'),
      field: 'SreDescription',
      align: 'left',
      headerClasses: 'bg-primary text-white',
      style: 'max-width: 300px; overflow: hidden'
    },
    {
      label: t('F.Category'),
      field: 'NCCatCode',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Type'),
      field: 'NCTypeCode',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Criteria'),
      field: 'NCCir',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Description'),
      field: 'NCDes',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    }
  ]
}
