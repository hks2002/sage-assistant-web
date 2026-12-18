/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-20 17:13:18                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-07-20 17:13:25                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

export function User() {
  return [
    {
      label: '#',
      name: 'row_num',
      field: 'row_num',
      align: 'center',
      headerStyle: 'width: 30px'
    },
    {
      label: t('F.login_name'),
      name: 'login_name',
      field: 'login_name',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.first_name'),
      name: 'first_name',
      field: 'first_name',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.last_name'),
      name: 'last_name',
      field: 'last_name',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.email'),
      name: 'email',
      field: 'email',
      align: 'left',
      sortable: true
    }
  ]
}
