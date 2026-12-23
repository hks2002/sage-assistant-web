/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-15 12:44:23                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-24 01:41:30                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { formatNum } from '@/assets/dataUtils'
import { t } from '@/i18n/i18n'
export function AccountEntryLines() {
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
      label: t('F.EntryNO'),
      field: 'EntryNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PurchaseLine'),
      field: 'Line',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.EntryDate'),
      field: 'EntryDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Accountant'),
      field: 'AccountantName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.EntryType'),
      field: 'EntryType',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.FiscalYear'),
      field: 'FiscalYear',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Period'),
      field: 'Period',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Control'),
      field: 'Control',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.AccountNO'),
      field: 'AccountNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Sign'),
      field: 'Sign',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.EntryCurrency'),
      field: 'EntryCurrency',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.EntryAmount'),
      field: 'EntryAmount',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      style: row => ({
        color: row.Sign > 0 ? 'green' : 'red'
      }),
      format: val => formatNum(val)
    },
    {
      label: t('F.LedgerCurrency'),
      field: 'LedgerCurrency',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LedgerAmount'),
      field: 'LedgerAmount',
      align: 'right',
      headerClasses: 'bg-primary text-white',
      style: row => ({
        color: row.Sign > 0 ? 'green' : 'red'
      }),
      format: val => formatNum(val)
    },
    {
      label: t('F.Description'),
      field: 'Description',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Description'),
      field: 'Description2',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.BusinessPartner'),
      field: 'BusinessPartner',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.InternalReference'),
      field: 'InternalReference',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Match'),
      field: 'Match',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.MatchDate'),
      field: 'MatchDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    }
  ]
}
