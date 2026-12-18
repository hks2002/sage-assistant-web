/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-20 11:41:16                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-07-20 11:41:33                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

export function Data() {
  return [
    {
      label: '#',
      name: 'row_num',
      field: 'row_num',
      align: 'center',
      headerStyle: 'width: 30px'
    },
    {
      label: t('F.data_source'),
      name: 'data_source',
      field: 'data_source',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.data_group'),
      name: 'data_group',
      field: 'data_group',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.data_code'),
      name: 'data_code',
      field: 'data_code',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.owner'),
      name: 'owner',
      field: 'owner',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.data_description'),
      name: 'data_description',
      field: 'data_description',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.create_at'),
      name: 'create_at',
      field: 'create_at',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.update_at'),
      name: 'update_at',
      field: 'update_at',
      align: 'left',
      sortable: true
    }
  ]
}
