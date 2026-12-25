import type { RouteRecordRaw } from 'vue-router'
import SupplierLayout from '@/layout/supplier/SupplierLayout.vue'
import { supplierTrackBChildren } from './supplierTrackB'

export const supplierTrackARoutes: RouteRecordRaw[] = [
    {
        path: '/supplier/help_center/investmentPromotion',
        name: 'supplier_help_center',
        component: () => import('@/views/supplier/SupplierHelpCenterView.vue'),
        meta: {
            title: '帮助中心 - 大团团供货商平台',
            platform: 'supplier'
        }
    },
    {
        path: '/supplier/customer_service',
        name: 'supplier_customer_service',
        component: () => import('@/views/supplier/SupplierCustomerServiceView.vue'),
        meta: {
            title: '官方客服 - 大团团供货商平台',
            platform: 'supplier'
        }
    },
    {
        path: '/supplier/chat',
        name: 'supplier_chat',
        component: () => import('@/views/supplier/SupplierChatView.vue'),
        meta: {
            title: '聊天系统 - 大团团供货商平台',
            platform: 'supplier'
        }
    },
    {
        path: '/supplier',
        component: SupplierLayout,
        redirect: '/supplier/home',
        meta: {
            platform: 'supplier'
        },
        children: [
            {
                path: 'home',
                name: 'supplier_home',
                component: () => import('@/views/supplier/HomeView.vue'),
                meta: {
                    title: '首页',
                    headerTitle: '首页',
                    activeMenu: '/supplier/home'
                }
            },
            {
                path: 'identity/base',
                name: 'supplier_identity_base',
                component: () => import('@/views/supplier/IdentityBaseView.vue'),
                meta: {
                    title: '基本信息',
                    headerTitle: '供货商信息',
                    activeMenu: '/supplier/identity/base'
                }
            },
            {
                path: 'identity/company',
                name: 'supplier_identity_company',
                component: () => import('@/views/supplier/IdentityCompanyView.vue'),
                meta: {
                    title: '主体信息',
                    headerTitle: '供货商信息',
                    activeMenu: '/supplier/identity/base'
                }
            },
            {
                path: 'identity/brand_list',
                name: 'supplier_identity_brand_list',
                component: () => import('@/views/supplier/IdentityBrandListView.vue'),
                meta: {
                    title: '品牌资质',
                    headerTitle: '供货商信息',
                    activeMenu: '/supplier/identity/base'
                }
            },
            {
                path: 'identity/homepage',
                name: 'supplier_identity_homepage',
                component: () => import('@/views/supplier/IdentityHomepageView.vue'),
                meta: {
                    title: '供货商主页预览',
                    headerTitle: '供货商信息',
                    breadcrumb: [
                        { title: '供货商信息', path: '/supplier/identity/base' },
                        { title: '供货商主页预览' }
                    ],
                    activeMenu: '/supplier/identity/base'
                }
            },
            {
                path: 'brand_goods/list',
                name: 'supplier_brand_goods_list',
                component: () => import('@/views/supplier/BrandGoodsListView.vue'),
                meta: {
                    title: '商品库',
                    headerTitle: '商品库',
                    activeMenu: '/supplier/brand_goods/list'
                }
            },
            {
                path: 'brand_goods/edit',
                name: 'supplier_brand_goods_edit',
                component: () => import('@/views/supplier/BrandGoodsEditView.vue'),
                meta: {
                    title: '创建商品',
                    headerTitle: '商品库',
                    breadcrumb: [
                        { title: '商品库', path: '/supplier/brand_goods/list' },
                        { title: '创建商品' }
                    ],
                    activeMenu: '/supplier/brand_goods/list'
                }
            },
            {
                path: 'quick_activity/list',
                name: 'supplier_quick_activity_list',
                component: () => import('@/views/supplier/QuickActivityListView.vue'),
                meta: {
                    title: '素材团',
                    headerTitle: '素材团',
                    activeMenu: '/supplier/quick_activity/list'
                }
            },
            {
                path: 'quick_activity/edit',
                name: 'supplier_quick_activity_edit',
                component: () => import('@/views/supplier/QuickActivityEditView.vue'),
                meta: {
                    title: '配置素材团',
                    headerTitle: '素材团',
                    breadcrumb: [
                        { title: '素材团', path: '/supplier/quick_activity/list' },
                        { title: '配置素材团' }
                    ],
                    activeMenu: '/supplier/quick_activity/list'
                }
            },
            {
                path: 'goods_store_list',
                name: 'supplier_goods_store_list',
                component: () => import('@/views/supplier/GoodsStoreListView.vue'),
                meta: {
                    title: '渠道商品',
                    headerTitle: '渠道商品',
                    activeMenu: '/supplier/goods_store_list'
                }
            },
            {
                path: 'follower',
                name: 'supplier_follower',
                component: () => import('@/views/supplier/FollowerView.vue'),
                meta: {
                    title: '我的团长',
                    headerTitle: '我的团长',
                    activeMenu: '/supplier/follower'
                }
            },
            {
                path: 'send_samples_sticker',
                name: 'supplier_send_samples_sticker',
                component: () => import('@/views/supplier/SendSamplesStickerView.vue'),
                meta: {
                    title: '寄样贴纸',
                    headerTitle: '寄样贴纸',
                    activeMenu: '/supplier/send_samples_sticker'
                }
            },
            ...supplierTrackBChildren,
            {
                path: ':pathMatch(.*)*',
                name: 'supplier_module_placeholder',
                component: () => import('@/views/supplier/SupplierModulePlaceholderView.vue'),
                meta: {
                    title: '大团团供货商平台',
                    headerTitle: '大团团供货商平台'
                }
            }
        ]
    }
]
