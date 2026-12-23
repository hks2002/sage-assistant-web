/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-15 12:44:23                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-24 01:06:41                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/

import { t } from '@/i18n/i18n'
export function SageTableFields() {
  return [
    {
      label: '#',
      field: 'ItemNO',
      align: 'center',
      headerClasses: 'bg-primary text-white',
      headerStyle: 'width: 30px'
    },
    {
      label: t('F.TableName'),
      field: 'TableName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Line'),
      field: 'Line',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.FieldName'),
      field: 'FieldName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.FieldTitle'),
      field: 'FieldTitle',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.DataType'),
      field: 'DataType',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.FieldLength'),
      field: 'FieldLength',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Dimension'),
      field: 'Dimension',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LocalMenu'),
      field: 'LocalMenu',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LinkedTable'),
      field: 'LinkedTable',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CreateDate'),
      field: 'CreateDate',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.DeveloperName'),
      field: 'DeveloperCode',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.DeveloperName'),
      field: 'DeveloperName',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    }
  ]
}
