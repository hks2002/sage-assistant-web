/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-14 23:16:45                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-07-20 11:40:45                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

export function Chart() {
  return [
    {
      label: '#',
      name: 'row_num',
      field: 'row_num',
      align: 'center',
      headerStyle: 'width: 30px'
    },
    {
      label: t('F.chart_code'),
      name: 'chart_code',
      field: 'chart_code',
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
      label: t('F.chart_description'),
      name: 'chart_description',
      field: 'chart_description',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.create_at'),
      name: 'create_at',
      field: 'create_at',
      align: 'left',
      sortable: true,
      format: val => {
        return val ? new Date().toLocaleString() : ''
      }
    },
    {
      label: t('F.update_at'),
      name: 'update_at',
      field: 'update_at',
      align: 'left',
      sortable: true,
      format: val => {
        return val ? new Date().toLocaleString() : ''
      }
    }
  ]
}
