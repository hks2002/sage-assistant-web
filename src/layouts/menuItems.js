/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-14 23:16:32                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-12-24 00:17:31                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/

export function createMenuItems(t) {
  return [
    {
      name: 'Dashboard',
      title: 'Dashboard',
      caption: '',
      icon: 'fas fa-chalkboard-teacher',
      split: false,
      expansion: true,
      enable: false
    },
    {
      name: 'Todo',
      title: t('S.TODO'),
      caption: '',
      icon: 'fas fa-tasks',
      split: false,
      expansion: true,
      enable: false
    },
    {
      name: 'ProductsPage',
      title: t('S.PRODUCTS'),
      caption: '',
      icon: 'img:imgs/products.svg',
      split: false,
      expansion: true,
      enable: true
    },
    {
      name: 'ComponentsPage',
      title: t('S.COMPONENTS'),
      caption: '',
      icon: 'img:imgs/components.svg',
      split: false,
      expansion: true,
      enable: true
    },
    {
      name: 'Stock',
      title: t('S.STOCK'),
      caption: '',
      icon: 'img:imgs/stock.svg',
      split: false,
      enable: true,
      expansion: false,
      children: [
        {
          name: 'StockSummaryPage',
          title: t('S.SUMMARY'),
          caption: '',
          icon: 'img:imgs/stock.svg',
          split: false,
          enable: true
        },
        {
          name: 'StockHistoryPage',
          title: t('S.HISTORY'),
          caption: '',
          icon: 'img:imgs/stock.svg',
          split: false,
          enable: true
        }
      ]
    },
    {
      name: 'SalesPage',
      title: t('S.SALES'),
      caption: '',
      icon: 'img:imgs/sale.svg',
      split: false,
      expansion: true,
      enable: true
    },
    {
      name: 'PurchasingPage',
      title: t('S.PURCHASING'),
      caption: '',
      icon: 'img:imgs/purchasing.svg',
      split: false,
      expansion: true,
      enable: true
    },
    {
      name: 'QCPage',
      title: t('S.QC'),
      caption: '',
      icon: 'img:imgs/qc.svg',
      split: false,
      expansion: true,
      enable: false,
      children: []
    },
    {
      name: 'NCPage',
      title: t('S.NC'),
      caption: '',
      icon: 'img:imgs/nc.svg',
      split: false,
      enable: true
    },
    {
      name: 'DeliveryPage',
      title: t('S.DELIVERY'),
      caption: '',
      icon: 'img:imgs/delivery.svg',
      split: false,
      expansion: true,
      enable: true
    },
    {
      name: 'ProfitPage',
      title: t('S.PROFIT'),
      caption: '',
      icon: 'img:imgs/money.svg',
      split: false,
      expansion: true,
      enable: true
    },
    {
      name: 'Financial',
      title: t('S.FINANCIAL'),
      caption: '',
      icon: 'img:imgs/dollar.svg',
      split: false,
      enable: true,
      expansion: true,
      children: [
        {
          name: 'AccountEntryPage',
          title: t('S.ACCOUNT_ENTRY'),
          caption: '',
          icon: 'img:imgs/dollar.svg',
          split: false,
          enable: true
        }
      ]
    },
    {
      name: 'Suspect Duplicate Records',
      title: t('S.SUSPECT_DUPLICATE_RECORDS'),
      caption: '',
      icon: 'fas fa-user-nurse',
      split: true,
      enable: false,
      expansion: false
    },
    {
      name: 'Link Sales Purchase Receipt Delivery Invoice',
      title: t('S.LINK_SALES_PURCHASE_RECEIPT_DELIVERY_INVOICE'),
      caption: '',
      icon: 'fas fa-link',
      split: true,
      enable: false,
      expansion: false
    },
    {
      name: 'ReportsPage',
      title: t('S.REPORTS'),
      caption: '',
      icon: 'img:imgs/pdf.svg',
      split: true,
      expansion: true,
      enable: true
    },
    {
      name: 'DevPage',
      title: t('S.DEV'),
      caption: '',
      icon: 'img:imgs/dev.svg',
      split: true,
      expansion: true,
      enable: true,
      children: [
        {
          name: 'SageTablePage',
          title: t('S.SAGE_TABLE'),
          caption: '',
          icon: 'img:imgs/data.svg',
          split: false,
          enable: true
        },
        {
          name: 'DataPage',
          title: t('S.DATA'),
          caption: '',
          icon: 'img:imgs/data.svg',
          split: false,
          enable: true
        }
      ]
    },
    {
      name: 'AdminPage',
      title: t('S.ADMIN'),
      caption: '',
      icon: 'img:imgs/setting.svg',
      split: true,
      expansion: true,
      enable: false,
      children: [
        {
          name: 'UserPage',
          title: t('S.USER'),
          caption: '',
          icon: 'img:imgs/user.svg',
          split: false,
          enable: true
        },
        {
          name: 'RolePage',
          title: t('S.ROLE'),
          caption: '',
          icon: 'img:imgs/role.svg',
          split: false,
          enable: true
        },
        {
          name: 'LogPage',
          title: t('S.LOG'),
          caption: '',
          icon: 'img:imgs/log.svg',
          split: false,
          enable: true
        }
      ]
    },
    {
      name: 'AboutPage',
      title: t('S.ABOUT'),
      caption: '',
      icon: 'info',
      split: true,
      expansion: true,
      enable: true
    }
  ]
}
