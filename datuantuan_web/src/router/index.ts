import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import MainLayout from '@/layout/dtt/MainLayout.vue'
import { supplierTrackARoutes } from './supplierTrackA'
import PlaceholderPage from '@/views/dtt/SpecDrivenPage.vue'
import { ALL_DTT_ROUTES } from '@/config/menu'
import { supplierTrackBRoutes } from './supplierTrackB'
import { platformRoutes } from './platform'
import { getPlatformActor, getPlatformToken, setPlatformAuthFailureHandler } from '@/api/platform/auth'
import { firstAllowedPlatformPath, hasPlatformPermission } from '@/config/platformMenu'
import { fetchCurrentUser, getStoredToken, getStoredUser, setDttAuthFailureHandler } from '@/api/dtt/request'
import { defaultHomePathForStoredUser, isSupplierRole } from '@/api/supplier/session'

const viewModules = import.meta.glob('@/views/dtt/**/*.vue')

const ROUTE_TITLE_OVERRIDES: Record<string, string> = {
    '/orders/package_center': '物流信息 > 包裹中心'
}

const STANDALONE_PATHS = new Set(['/print/pendingOrder'])

const childrenRoutes: RouteRecordRaw[] = ALL_DTT_ROUTES.filter(item => !STANDALONE_PATHS.has(item.path)).map(item => {
    const modulePath = `/src/views/dtt/${item.viewKey}.vue`
    const loader = viewModules[modulePath]
    return {
        path: item.path,
        name: item.slug,
        alias: item.aliases || [],
        component: loader ? loader : PlaceholderPage,
        meta: {
            title: ROUTE_TITLE_OVERRIDES[item.path] || item.title,
            headerTitle: item.headerTitle,
            activeMenu: item.activeMenu || item.path,
            slug: item.slug,
            viewKey: item.viewKey
        }
    }
})

// 独立二级详情页路由（不重复占用左侧菜单）
const subpageRoutes: RouteRecordRaw[] = [
    {
        path: '/violation/detail',
        name: 'violation_detail',
        component: () => import('@/views/dtt/violation/detail.vue'),
        meta: {
            title: '待申诉',
            breadcrumbs: [{ label: '违规信息', to: '/violation/list' }, { label: '待申诉' }],
            activeMenu: '/violation/list',
            slug: 'violation_detail',
            viewKey: 'violation/detail'
        }
    },
    {
        path: '/data/report_form/report_group',
        name: 'data_report_form_report_group',
        component: () => import('@/views/dtt/data/report_group.vue'),
        meta: {
            title: '团经营数据报表',
            breadcrumbs: [{ label: '数据报表', to: '/data/report_form/report_list' }, { label: '团经营数据报表' }],
            activeMenu: '/data/report_form/report_list',
            slug: 'data_report_form_report_group',
            viewKey: 'data/report_group'
        }
    },    {
        path: '/groups/batch-move-category',
        name: 'groups_batch_move_category',
        component: () => import('@/views/dtt/groups/batch_move_category.vue'),
        meta: {
            title: '批量移动分类',
            breadcrumbs: [{ label: '团购活动', to: '/groups' }, { label: '批量移动分类' }],
            activeMenu: '/groups',
            slug: 'groups',
            viewKey: 'groups/batch_move_category'
        }
    },
    {
        path: '/groups/detail/:id',
        name: 'groups_detail',
        component: () => import('@/views/dtt/groups/detail.vue'),
        meta: {
            title: '活动详情',
            breadcrumbs: [{ label: '团购活动', to: '/groups' }, { label: '活动详情' }],
            activeMenu: '/groups',
            slug: 'groups',
            viewKey: 'groups/detail'
        }
    },
    {
        path: '/data/group_data/analysis/funds',
        name: 'group_data_analysis_funds',
        component: () => import('@/views/dtt/data/group_data_funds.vue'),
        meta: {
            title: '团购数据统计',
            breadcrumbs: [{ label: '团购管理', to: '/groups' }, { label: '团购数据统计' }],
            activeMenu: '/groups',
            slug: 'groups',
            viewKey: 'data/group_data_funds'
        }
    },
    {
        path: '/orders/batch_refund/task_list',
        name: 'orders_batch_refund_task_list',
        component: () => import('@/views/dtt/orders/batch_refund_task_list.vue'),
        meta: {
            title: '批量退款记录',
            activeMenu: '/orders/batch_refund',
            slug: 'orders_batch_refund',
            viewKey: 'orders/batch_refund_task_list'
        }
    },
    {
        path: '/members/detail',
        name: 'members_detail',
        component: () => import('@/views/dtt/members/detail.vue'),
        meta: {
            title: '查看详情',
            activeMenu: '/members/list',
            slug: 'members_detail',
            viewKey: 'members/detail'
        }
    },
    {
        path: '/orders/order_detail',
        name: 'orders-order-detail',
        component: () => import('@/views/dtt/orders/order_detail.vue'),
        meta: { title: '订单详情', groupTitle: '订单', groupKey: 'orders' }
    },
    {
        path: '/orders/verification_record',
        name: 'orders-verification-record',
        component: () => import('@/views/dtt/orders/verification_record.vue'),
        meta: { title: '查看核销记录', groupTitle: '订单', groupKey: 'orders' }
    }
]

const routes: RouteRecordRaw[] = [
    {
        path: '/login',
        name: 'dtt_login',
        component: () => import('@/views/dtt/login.vue'),
        meta: { public: true, title: '登录' }
    },
    {
        path: '/print/pendingOrder',
        name: 'print_pendingOrder',
        component: () => import('@/views/dtt/print/pending_order.vue'),
        meta: {
            title: '打单平台',
            activeMenu: '/print/pendingOrder',
            slug: 'print_pendingOrder',
            viewKey: 'print/pending_order'
        }
    },
    {
        path: '/',
        component: MainLayout,
        redirect: () => defaultHomePathForStoredUser(),
        children: [...childrenRoutes, ...subpageRoutes]
    },
    ...supplierTrackBRoutes,
    ...supplierTrackARoutes,
    ...platformRoutes,
    {
        path: '/:pathMatch(.*)*',
        redirect: () => defaultHomePathForStoredUser()
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

setPlatformAuthFailureHandler((redirectPath) => {
    const current = router.currentRoute.value
    if (current.path === '/platform/login') return
    void router.replace({
        path: '/platform/login',
        query: { redirect: redirectPath || current.fullPath || '/platform/dashboard' },
    })
})

setDttAuthFailureHandler((redirectPath) => {
    const current = router.currentRoute.value
    if (current.path === '/login') return
    void router.replace({
        path: '/login',
        query: { redirect: redirectPath || current.fullPath || '/groups' },
    })
})

router.beforeEach(async (to, _from, next) => {
    NProgress.configure({ showSpinner: false })
    NProgress.start()
    const isSupplierRoute = to.path === '/supplier' || to.path.startsWith('/supplier/')
    if (isSupplierRoute || to.meta?.platform === 'supplier') {
        document.title = to.meta?.title ? `${to.meta.title} - 大团团供货商平台` : '大团团供货商平台'
    } else if (to.meta?.platform) {
        document.title = to.meta?.title ? `${to.meta.title} - 大团团平台端` : '大团团平台端'
    } else if (to.meta?.title) {
        document.title = `${to.meta.title} - 大团团`
    } else {
        document.title = '大团团 - 社群团购运营管理后台'
    }

    const isPlatformRoute = to.path === '/platform' || to.path.startsWith('/platform/')
    // 平台路由只走平台登录态，禁止触发团长端 /api/auth/dev-login
    if (isPlatformRoute && to.path !== '/platform/login') {
        if (!getPlatformToken()) {
            next({
                path: '/platform/login',
                query: { redirect: to.fullPath || '/platform/dashboard' },
            })
            return
        }
    }
    if (to.path === '/platform/login' && getPlatformToken()) {
        const redirect = String(to.query.redirect || '')
        const fallback = firstAllowedPlatformPath(getPlatformActor())
        next(redirect.startsWith('/platform') && !redirect.startsWith('/platform/login') ? redirect : fallback)
        return
    }
    if (isPlatformRoute && to.path !== '/platform/login') {
        const permission = String(to.meta?.permission || '')
        const actor = getPlatformActor()
        if (permission && actor && !hasPlatformPermission(actor, permission)) {
            const fallback = firstAllowedPlatformPath(actor)
            if (fallback && fallback !== to.path) {
                next(fallback)
                return
            }
        }
    }

    const isPublicRoute = Boolean(to.meta?.public) || to.path === '/login'
    if (!isPlatformRoute && !isPublicRoute && !getStoredToken()) {
        next({
            path: '/login',
            query: { redirect: to.fullPath || defaultHomePathForStoredUser() },
        })
        return
    }
    if (to.path === '/login' && getStoredToken()) {
        const redirect = String(to.query.redirect || '')
        let home = defaultHomePathForStoredUser()
        if (home !== '/supplier/home') {
            try {
                const me = await fetchCurrentUser()
                if (isSupplierRole(me?.role)) home = '/supplier/home'
            } catch {
                // 保持已存角色对应首页
            }
        }
        if (redirect.startsWith('/') && !redirect.startsWith('/login') && !redirect.startsWith('/platform')) {
            next(home === '/supplier/home' && (redirect === '/groups' || redirect === '/') ? home : redirect)
            return
        }
        next(home)
        return
    }
    if (isSupplierRoute && getStoredToken()) {
        let role = String((getStoredUser<Record<string, unknown>>() || {}).role || '')
        if (!role) {
            try {
                const me = await fetchCurrentUser()
                role = String(me?.role || '')
            } catch {
                next({ path: '/login', query: { redirect: to.fullPath || '/supplier/home' } })
                return
            }
        }
        if (!isSupplierRole(role)) {
            next(role === 'captain' ? '/groups' : '/login')
            return
        }
    }
    next()
})

router.afterEach(() => {
    NProgress.done()
})

export default router

