import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import MainLayout from '@/layout/dtt/MainLayout.vue'
import PlaceholderPage from '@/views/dtt/SpecDrivenPage.vue'
import { ALL_DTT_ROUTES } from '@/config/menu'

const viewModules = import.meta.glob('@/views/dtt/**/*.vue')

const childrenRoutes: RouteRecordRaw[] = ALL_DTT_ROUTES.map(item => {
    const modulePath = `/src/views/dtt/${item.viewKey}.vue`
    const loader = viewModules[modulePath]
    return {
        path: item.path,
        name: item.slug,
        alias: item.aliases || [],
        component: loader ? loader : PlaceholderPage,
        meta: {
            title: item.title,
            activeMenu: item.activeMenu || item.path,
            slug: item.slug,
            viewKey: item.viewKey
        }
    }
})

// 独立二级详情页路由（不重复占用左侧菜单）
const subpageRoutes: RouteRecordRaw[] = [
    {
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
        path: '/data/crm/detail',
        name: 'data_crm_detail',
        component: () => import('@/views/dtt/data/crm_detail.vue'),
        meta: {
            title: '查看用户',
            activeMenu: '/data/crm',
            slug: 'data_crm_detail',
            viewKey: 'data/crm_detail'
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
    },
    {
        path: '/orders/batch_refund/task_list',
        name: 'orders-batch-refund-task-list',
        component: () => import('@/views/dtt/orders/batch_refund_task_list.vue'),
        meta: { title: '批量退款记录', groupTitle: '订单', groupKey: 'orders' }
    },
    {
        path: '/data/group_data/analysis/funds',
        name: 'data-group-analysis-funds',
        component: () => import('@/views/dtt/data/funds_home.vue'),
        meta: { title: '收入详情', groupTitle: '数据', groupKey: 'data' }
    }
]

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: MainLayout,
        redirect: '/groups',
        children: [...childrenRoutes, ...subpageRoutes]
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/groups'
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

router.beforeEach((to, _from, next) => {
    NProgress.configure({ showSpinner: false })
    NProgress.start()
    if (to.meta?.title) {
        document.title = `${to.meta.title} - 大团团`
    } else {
        document.title = '大团团 - 社群团购运营管理后台'
    }
    next()
})

router.afterEach(() => {
    NProgress.done()
})

export default router
