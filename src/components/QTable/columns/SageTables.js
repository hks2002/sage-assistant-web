/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-15 12:44:23                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-24 01:06:33                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/

import { t } from '@/i18n/i18n'
export function SageTables() {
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
      label: t('F.TableAbbr'),
      field: 'TableAbbr',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.TableTitle'),
      field: 'TableTitle',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ModuleName'),
      field: 'ModuleName',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ActivityCode'),
      field: 'ActivityCode',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.TableTypeName'),
      field: 'TableTypeName',
      align: 'center',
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
