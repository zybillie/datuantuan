import type { RouteRecordRaw } from 'vue-router'
import PlatformLayout from '@/layout/platform/PlatformLayout.vue'

const page = (
    path: string,
    name: string,
    title: string,
    loader: RouteRecordRaw['component'],
    permission?: string,
): RouteRecordRaw => ({
    path,
    name,
    component: loader,
    meta: {
        title,
        platform: true,
        activeMenu: path,
        permission,
    },
})

export const platformRoutes: RouteRecordRaw[] = [
    {
        path: '/platform/login',
        name: 'platform_login',
        component: () => import('@/views/platform/login.vue'),
        meta: { title: '平台登录', platform: true },
    },
    {
        path: '/platform',
        component: PlatformLayout,
        redirect: '/platform/dashboard',
        meta: { platform: true },
        children: [
            page('/platform/dashboard', 'platform_dashboard', '经营概览', () => import('@/views/platform/dashboard.vue'), 'dashboard:read'),
            page('/platform/activities', 'platform_activities', '团购列表', () => import('@/views/platform/activities/index.vue'), 'activities:read'),
            page('/platform/goods', 'platform_goods', '商品列表', () => import('@/views/platform/goods/list.vue'), 'goods:read'),
            page('/platform/goods/categories', 'platform_goods_categories', '商品分类', () => import('@/views/platform/goods/categories.vue'), 'goods:read'),
            page('/platform/fulfillment/verifications', 'platform_verifications', '商品核销', () => import('@/views/platform/fulfillment/verifications.vue'), 'fulfillment:read'),
            page('/platform/fulfillment/delivery', 'platform_delivery', '发货与预售履约', () => import('@/views/platform/fulfillment/delivery.vue'), 'fulfillment:read'),
            page('/platform/orders', 'platform_orders', '订单列表', () => import('@/views/platform/orders/index.vue'), 'finance:read'),
            page('/platform/captains/supply', 'platform_captains_supply', '供货团长', () => import('@/views/platform/captains/supply.vue'), 'captains:read'),
            page('/platform/captains/resell', 'platform_captains_resell', '帮卖团长', () => import('@/views/platform/captains/resell.vue'), 'resell:read'),
            page('/platform/captains/admins', 'platform_captains_admins', '团长管理员', () => import('@/views/platform/captains/admins.vue'), 'captains:read'),
            page('/platform/captains/leaderboard', 'platform_captains_leaderboard', '帮卖龙虎榜', () => import('@/views/platform/captains/leaderboard.vue'), 'resell:read'),
            page('/platform/captains/reputation', 'platform_captains_reputation', '帮卖口碑', () => import('@/views/platform/captains/reputation.vue'), 'resell:read'),
            page('/platform/members', 'platform_members', '团员列表', () => import('@/views/platform/members/index.vue'), 'members:read'),
            page('/platform/suppliers', 'platform_suppliers', '供货商管理', () => import('@/views/platform/suppliers/index.vue'), 'suppliers:read'),
            page('/platform/suppliers/settlements', 'platform_supplier_settlements', '采购与结算单', () => import('@/views/platform/suppliers/settlements.vue'), 'suppliers:read'),
            page('/platform/finance', 'platform_finance', '财务对账与佣金', () => import('@/views/platform/finance/index.vue'), 'finance:read'),
            page('/platform/payments/reconcile', 'platform_payments_reconcile', '支付与三方对账', () => import('@/views/platform/payments/reconcile.vue'), 'finance:read'),
            page('/platform/payments/config', 'platform_payments_config', '支付配置', () => import('@/views/platform/payments/config.vue'), 'settings:read'),
            page('/platform/risk', 'platform_risk', '合规风控台', () => import('@/views/platform/risk/index.vue'), 'compliance:read'),
            page('/platform/settings', 'platform_settings', '系统设置', () => import('@/views/platform/settings/index.vue'), 'settings:read'),
        ],
    },
]
