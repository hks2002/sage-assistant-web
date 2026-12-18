/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-20 11:42:36                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-09-01 10:16:20                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'

export function Log() {
  return [
    {
      label: '#',
      name: 'row_num',
      field: 'row_num',
      align: 'center',
      headerClasses: 'sticky-col',
      headerStyle: 'min-width: var(--stick-width-col-1); max-width:var(--stick-width-col-1)',
      classes: 'sticky-col',
      style: 'min-width: var(--stick-width-col-1); max-width:var(--stick-width-col-1)'
    },
    {
      label: t('F.template_code'),
      name: 'template_code',
      field: 'template_code',
      align: 'left',
      sortable: true,
      headerClasses: 'sticky-col',
      headerStyle: 'min-width: var(--stick-width-col-2); max-width:var(--stick-width-col-2)',
      classes: 'sticky-col',
      style: 'min-width: var(--stick-width-col-2); max-width:var(--stick-width-col-2)'
    },
    {
      label: t('F.log_at'),
      name: 'log_at',
      field: 'log_at',
      align: 'left',
      format: val => {
        return val ? val : ''
      },
      sortable: true,
      headerClasses: 'sticky-col',
      headerStyle: 'min-width: var(--stick-width-col-3); max-width:var(--stick-width-col-3)',
      classes: 'sticky-col',
      style: 'min-width: var(--stick-width-col-3); max-width:var(--stick-width-col-3)'
    },
    {
      label: t('F.ip'),
      name: 'ip',
      field: 'ip',
      align: 'left',
      sortable: true,
      headerClasses: 'sticky-col',
      headerStyle: 'min-width: var(--stick-width-col-4); max-width:var(--stick-width-col-4)',
      classes: 'sticky-col',
      style: 'min-width: var(--stick-width-col-4); max-width:var(--stick-width-col-4)'
    },
    {
      label: t('F.login_name'),
      name: 'login_name',
      field: 'login_name',
      align: 'left',
      sortable: true,
      headerClasses: 'sticky-col',
      headerStyle: 'min-width: var(--stick-width-col-5); max-width:var(--stick-width-col-5)',
      classes: 'sticky-col',
      style: 'min-width: var(--stick-width-col-5); max-width:var(--stick-width-col-5)'
    },
    {
      label: t('F.v0'),
      name: 'v0',
      field: 'v0',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v1'),
      name: 'v1',
      field: 'v1',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v2'),
      name: 'v2',
      field: 'v2',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v3'),
      name: 'v3',
      field: 'v3',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v4'),
      name: 'v4',
      field: 'v4',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v5'),
      name: 'v5',
      field: 'v5',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v6'),
      name: 'v6',
      field: 'v6',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v7'),
      name: 'v7',
      field: 'v7',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v8'),
      name: 'v8',
      field: 'v8',
      align: 'left',
      sortable: true
    },
    {
      label: t('F.v9'),
      name: 'v9',
      field: 'v9',
      align: 'left',
      sortable: true
    }
  ]
}
