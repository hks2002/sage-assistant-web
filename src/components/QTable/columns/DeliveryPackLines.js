/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-15 12:44:23                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-18 01:45:11                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { t } from '@/i18n/i18n'
export function DeliveryPackLines() {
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
      field: 'OrderSite',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.DeliveryNO'),
      field: 'DeliveryNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.DeliveryLine'),
      field: 'DeliveryLine',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PackNO'),
      field: 'PackNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Package'),
      field: 'Package',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PackDate'),
      field: 'PackDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Length'),
      field: 'Length',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Width'),
      field: 'Width',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Height'),
      field: 'Height',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Volume'),
      field: 'Volume',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.NetWeight'),
      field: 'NetWeight',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.WeightUnit'),
      field: 'WeightUnit',
      align: 'center',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OrderDate'),
      field: 'OrderDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PlanDate'),
      field: 'DeliveryPlanDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ShipDate'),
      field: 'ShipDate',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.ProjectNO'),
      field: 'ProjectNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.OriProjectNO'),
      field: 'OriProjectNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerOrderNO'),
      field: 'CustomerOrderNO',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Representative'),
      field: 'RepresentativeName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Customer'),
      field: 'CustomerName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerCategoryCode'),
      field: 'CustomerCategoryName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerTypeCode'),
      field: 'CustomerTypeName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.CustomerGeoRegionCode'),
      field: 'CustomerGeoRegionName',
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
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.Lot'),
      field: 'Lot',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.SN'),
      field: 'SN',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PnProgramCode'),
      field: 'PnProgramName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PnFamilyCode'),
      field: 'PnFamilyName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PnGroup1Code'),
      field: 'PnGroup1Name',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PnGroup2Code'),
      field: 'PnGroup2Name',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.PnGroup3Code'),
      field: 'PnGroup3Name',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    },
    {
      label: t('F.LogisticsOperatorCode'),
      field: 'LogisticsOperatorName',
      align: 'left',
      headerClasses: 'bg-primary text-white'
    }
  ]
}
