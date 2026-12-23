import type { RouteRecordRaw } from 'vue-router'
import SupplierTrackBShell from '@/views/supplier/components/SupplierTrackBShell.vue'

// 供应商后台（thh.pinduoduo.com）B 线 12 个路由（独立命名空间 /supplier/*，与 PC 团长后台及 A 线完全隔离）
// 注：#6（电子面单账号设置-去设置）、#8（明细-对账中心）、#11（官方客服）为外部站点，仅实现入口按钮与外链跳转。
export const supplierTrackBRoutes: RouteRecordRaw[] = [
    {
        path: '/supplier',
        component: SupplierTrackBShell,
        children: [
            {
                path: 'purchase_order_list',
                name: 'supplier_purchase_order_list',
                component: () => import('@/views/supplier/orders/PurchaseOrderList.vue'),
                meta: { title: '采购订单' }
            },
            {
                path: 'purchase_pay_list',
                name: 'supplier_purchase_pay_list',
                component: () => import('@/views/supplier/orders/PurchasePayList.vue'),
                meta: { title: '结算单' }
            },
            {
                path: 'batch_refund',
                name: 'supplier_batch_refund',
                component: () => import('@/views/supplier/aftersale/BatchRefund.vue'),
                meta: { title: '批量退款' }
            },
            {
                path: 'aftersale_setting',
                name: 'supplier_aftersale_setting',
                component: () => import('@/views/supplier/aftersale/AftersaleSetting.vue'),
                meta: { title: '售后设置' }
            },
            {
                path: 'funds',
                name: 'supplier_funds',
                component: () => import('@/views/supplier/funds/FundsCenter.vue'),
                meta: { title: '资金中心' }
            },
            {
                path: 'data_center',
                name: 'supplier_data_center',
                component: () => import('@/views/supplier/data/DataCenter.vue'),
                meta: { title: '数据中心' }
            }
        ]
    },
    {
        path: '/supplier/print/supplier/pendingOrder',
        name: 'supplier_print_pending_order',
        component: () => import('@/views/supplier/print/PendingOrderPrint.vue'),
        meta: { title: '供货商打单平台' }
    },
    {
        path: '/supplier/help_center/investmentPromotion',
        name: 'supplier_help_center',
        component: () => import('@/views/supplier/help/HelpCenter.vue'),
        meta: { title: '帮助中心' }
    },
    {
        path: '/supplier/chat',
        name: 'supplier_chat',
        component: () => import('@/views/supplier/chat/ChatSystem.vue'),
        meta: { title: '聊天系统' }
    }
]
