import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import MainLayout from '@/layout/dtt/MainLayout.vue'
import PlaceholderPage from '@/views/dtt/SpecDrivenPage.vue'
import { ALL_DTT_ROUTES } from '@/config/menu'
import { supplierTrackBRoutes } from './supplierTrackB'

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
            groupTitle: item.groupTitle,
            groupKey: item.groupKey,
            slug: item.slug,
            viewKey: item.viewKey
        }
    }
})

// 独立二级详情页路由（不重复占用左侧菜单）
const subpageRoutes: RouteRecordRaw[] = [
    {
        path: '/members/detail',
        name: 'members_detail',
        component: () => import('@/views/dtt/members/detail.vue'),
        meta: {
            title: '查看详情',
            groupTitle: '团员与会员',
            groupKey: 'members',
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
            groupTitle: '团员与会员',
            groupKey: 'members',
            slug: 'data_crm_detail',
            viewKey: 'data/crm_detail'
        }
    }
]

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: MainLayout,
        redirect: '/groups',
        children: [...childrenRoutes, ...subpageRoutes]
    },
    ...supplierTrackBRoutes,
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
