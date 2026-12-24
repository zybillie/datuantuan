import type { RouteRecordRaw } from 'vue-router'

// 供应商后台（thh.pinduoduo.com）B 线路由：
// - 6 个后台主页面统一挂载在 PR #11 已验收的 SupplierLayout.vue 壳子下（经 supplierTrackA.ts children 引入）
// - #81 /supplier/print/supplier/pendingOrder 保留独立全屏打单平台路由
// - #86 help_center/investmentPromotion、#87 customer_service、#88 chat 统一沿用 PR #11 已验收版本
// - #82 电子面单账号设置、#84 明细（对账中心）保留外部站点入口跳转
export const supplierTrackBChildren: RouteRecordRaw[] = [
    {
        path: 'purchase_order_list',
        name: 'supplier_purchase_order_list',
        component: () => import('@/views/supplier/orders/PurchaseOrderList.vue'),
        meta: {
            title: '采购订单',
            headerTitle: '采购订单',
            activeMenu: '/supplier/purchase_order_list'
        }
    },
    {
        path: 'purchase_pay_list',
        name: 'supplier_purchase_pay_list',
        component: () => import('@/views/supplier/orders/PurchasePayList.vue'),
        meta: {
            title: '结算单',
            headerTitle: '结算单',
            activeMenu: '/supplier/purchase_pay_list'
        }
    },
    {
        path: 'batch_refund',
        name: 'supplier_batch_refund',
        component: () => import('@/views/supplier/aftersale/BatchRefund.vue'),
        meta: {
            title: '批量退款',
            headerTitle: '批量退款',
            activeMenu: '/supplier/batch_refund'
        }
    },
    {
        path: 'aftersale_setting',
        name: 'supplier_aftersale_setting',
        component: () => import('@/views/supplier/aftersale/AftersaleSetting.vue'),
        meta: {
            title: '售后设置',
            headerTitle: '售后设置',
            activeMenu: '/supplier/aftersale_setting'
        }
    },
    {
        path: 'funds',
        name: 'supplier_funds',
        component: () => import('@/views/supplier/funds/FundsCenter.vue'),
        meta: {
            title: '资金中心',
            headerTitle: '资金中心',
            activeMenu: '/supplier/funds'
        }
    },
    {
        path: 'data_center',
        name: 'supplier_data_center',
        component: () => import('@/views/supplier/data/DataCenter.vue'),
        meta: {
            title: '数据中心',
            headerTitle: '数据中心',
            activeMenu: '/supplier/data_center'
        }
    }
]

export const supplierTrackBRoutes: RouteRecordRaw[] = [
    {
        path: '/supplier/print/supplier/pendingOrder',
        name: 'supplier_print_pending_order',
        component: () => import('@/views/supplier/print/PendingOrderPrint.vue'),
        meta: {
            title: '供货商打单平台',
            platform: 'supplier'
        }
    }    ,
    {
        path: '/supplier/print/supplier/expressTemplate',
        name: 'supplier_print_express_template',
        component: () => import('@/views/supplier/print/PendingOrderPrint.vue'),
        meta: {
            title: '快递模板设置',
            platform: 'supplier',
            printTab: 'expressTemplate'
        }
    },
    {
        path: '/supplier/print/supplier/accountSetting',
        name: 'supplier_print_account_setting',
        component: () => import('@/views/supplier/print/PendingOrderPrint.vue'),
        meta: {
            title: '电子面单账号设置',
            platform: 'supplier',
            printTab: 'accountSetting'
        }
    }
]

