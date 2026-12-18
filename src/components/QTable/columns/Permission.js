/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-20 17:13:43                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-07-20 17:13:48                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

export function Permission() {
  return [
    {
      label: '#',
      name: 'row_num',
      field: 'row_num',
      align: 'center',
      headerStyle: 'width: 30px'
    },
    {
      label: t('F.group'),
      name: 'group',
      field: 'group',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.permission_code'),
      name: 'permission_code',
      field: 'permission_code',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.description'),
      name: 'permission_description',
      field: 'permission_description',
      align: 'left',
      sortable: true
    }
  ]
}
