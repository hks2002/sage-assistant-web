/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-20 17:13:43                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-07-20 17:13:48                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

export function Role() {
  return [
    {
      label: '#',
      name: 'row_num',
      field: 'row_num',
      align: 'center',
      headerStyle: 'width: 30px'
    },
    {
      label: t('F.role_code'),
      name: 'role_code',
      field: 'role_code',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.role_name'),
      name: 'role_name',
      field: 'role_name',
      align: 'left',
      sortable: true
    }
  ]
}
