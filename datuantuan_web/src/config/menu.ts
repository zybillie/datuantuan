export interface DttMenuItem {
    title: string
    headerTitle?: string
    path: string
    slug: string
    viewKey: string
    icon?: string
    badge?: string
    aliases?: string[]
}

export type DttSidebarEntry =
    | {
          kind: 'item'
          title: string
          headerTitle?: string
          path: string
          slug: string
          viewKey: string
          icon: string
          badge?: string
          aliases?: string[]
      }
    | {
          kind: 'submenu'
          key: string
          title: string
          icon: string
          children: DttMenuItem[]
      }

/**
 * 团长后台仅保留已接通真实 API 的菜单入口
 */
export const DTT_SIDEBAR_MENUS: DttSidebarEntry[] = [
    { kind: 'item', title: '团购活动', path: '/groups', slug: 'groups', viewKey: 'groups/index', icon: 'CollectionTag' },
    { kind: 'item', title: '我的店铺', headerTitle: '店铺信息', path: '/mall', slug: 'mall', viewKey: 'mall/index', icon: 'Shop' },
    { kind: 'item', title: '商品库', path: '/goods_list', slug: 'goods_list', viewKey: 'goods/list', icon: 'Box' },
    { kind: 'item', title: '选品', path: '/goods/catalog', slug: 'goods_catalog', viewKey: 'goods/catalog', icon: 'ShoppingCart' },
    {
        kind: 'submenu',
        key: 'orders',
        title: '订单管理',
        icon: 'Document',
        children: [
            { title: '团购订单', path: '/orders/order_list', slug: 'orders_order_list', viewKey: 'orders/order_list' },
            { title: '店铺订单', path: '/orders/mall_order_list', slug: 'orders_mall_order_list', viewKey: 'orders/mall_order_list' },
            { title: '积分商城订单', path: '/orders/integral_order_list', slug: 'orders_integral_order_list', viewKey: 'orders/integral_order_list' },
            { title: '团单管理', path: '/orders/group_order/list', slug: 'orders_group_order_list', viewKey: 'orders/group_order_list' }
        ]
    },
    { kind: 'item', title: '违规信息', path: '/violation/list', slug: 'violation_list', viewKey: 'violation/list', icon: 'Warning' },
    {
        kind: 'submenu',
        key: 'aftersale',
        title: '售后管理',
        icon: 'Service',
        children: [
            { title: '批量退款', path: '/orders/batch_refund', slug: 'orders_batch_refund', viewKey: 'orders/batch_refund' },
            { title: '待处理售后', path: '/orders/pending_aftersale', slug: 'orders_pending_aftersale', viewKey: 'orders/pending_aftersale' }
        ]
    },
    { kind: 'item', title: '商品核销', path: '/orders/verification', slug: 'orders_verification', viewKey: 'orders/verification', icon: 'Goods' },
    {
        kind: 'submenu',
        key: 'logistics',
        title: '物流信息',
        icon: 'Van',
        children: [
            { title: '自提点管理', path: '/site_manage', slug: 'site_manage', viewKey: 'site/manage' },
            { title: '配送路线', path: '/orders/distribution_route/list', slug: 'orders_distribution_route_list', viewKey: 'orders/distribution_route_list' },
            { title: '快递电子面单', path: '/print/pendingOrder', slug: 'print_pendingOrder', viewKey: 'print/pending_order' },
            { title: '包裹中心', path: '/orders/package_center', slug: 'orders_package_center', viewKey: 'orders/package_center' },
            { title: '团员改地址', path: '/orders/modify_address', slug: 'orders_modify_address', viewKey: 'orders/modify_address' }
        ]
    },
    {
        kind: 'submenu',
        key: 'members',
        title: '团员管理',
        icon: 'User',
        children: [
            { title: '我的团员', path: '/members/list', slug: 'members_list', viewKey: 'members/list' }
        ]
    },
    {
        kind: 'submenu',
        key: 'owners',
        title: '团长管理',
        icon: 'UserFilled',
        children: [
            { title: '我的团长', path: '/owners/list', slug: 'owners_list', viewKey: 'owners/list' }
        ]
    },
    { kind: 'item', title: '资金中心', path: '/data/funds_home', slug: 'data_funds_home', viewKey: 'data/funds_home', icon: 'Coin' },
    {
        kind: 'submenu',
        key: 'marketing',
        title: '营销工具',
        icon: 'PriceTag',
        children: [
            { title: '会员管理', path: '/vip/detail', slug: 'vip_detail', viewKey: 'vip/detail' },
            { title: '积分商城', path: '/score/detail', slug: 'score_loading', viewKey: 'score/detail', aliases: ['/score/loading'] }
        ]
    },
    {
        kind: 'submenu',
        key: 'data_center',
        title: '数据中心',
        icon: 'DataAnalysis',
        children: [
            { title: '数据分析', headerTitle: '数据中心', path: '/data/data_center_overview', slug: 'data_data_center_overview', viewKey: 'data/data_center_overview' },
            { title: '数据报表', path: '/data/report_form/report_list', slug: 'data_report_form_report_list', viewKey: 'data/report_list' }
        ]
    }
]

/**
 * 其余已实现的站内路由（从顶栏账号菜单/业务页内入口跳转，保留路由注册不破坏现有功能）
 */
const EXTRA_DTT_ROUTES: Array<DttMenuItem & { activeMenu?: string }> = [
    { title: '供货商品库', path: '/supply/goods', slug: 'supply_goods', viewKey: 'supply/goods', activeMenu: '/goods_list' },
    { title: '进货单', path: '/supply/purchase', slug: 'supply_purchase', viewKey: 'supply/purchase', activeMenu: '/goods_list' },
    { title: '进货管理', path: '/supply/manage', slug: 'supply_manage', viewKey: 'supply/manage', activeMenu: '/goods_list' },
    { title: '官方商品库 > 批量退款', path: '/supply_batch_refund', slug: 'supply_batch_refund', viewKey: 'supply/batch_refund', activeMenu: '/orders/batch_refund' },
    { title: '供货商 > 推单记录', path: '/orders/grouper/push_order_record', slug: 'orders_grouper_push_order_record', viewKey: 'orders/grouper_push_order_record', activeMenu: '/orders/order_list' },
    { title: '供货商 > 数据中心', path: '/orders/grouper/data_center', slug: 'orders_grouper_data_center', viewKey: 'orders/grouper_data_center', activeMenu: '/data/data_center_overview' },
    { title: '主页设置', path: '/setting/home', slug: 'setting_home', viewKey: 'setting/home', aliases: ['/setting'] },
    { title: '团购设置', path: '/setting/group', slug: 'setting_group', viewKey: 'setting/group' },
    { title: '订单设置', path: '/orders/order_setting', slug: 'orders_order_setting', viewKey: 'orders/order_setting' },
    { title: '通知设置', path: '/setting/inform', slug: 'setting_inform', viewKey: 'setting/inform' },
    { title: '店铺设置', path: '/setting/mall', slug: 'setting_mall', viewKey: 'setting/mall' },
    { title: '二维码设置', path: '/setting/code', slug: 'setting_code', viewKey: 'setting/code' },
    { title: '账号管理', path: '/identity/license_detail', slug: 'identity_license_detail', viewKey: 'identity/license_detail' },
    { title: '功能反馈', path: '/data/feedback_create', slug: 'data_feedback_create', viewKey: 'data/feedback_create' }
]

const SIDEBAR_ROUTES: Array<DttMenuItem & { activeMenu?: string }> = DTT_SIDEBAR_MENUS.flatMap(entry =>
    entry.kind === 'item'
        ? [
              {
                  title: entry.title,
                  headerTitle: entry.headerTitle,
                  path: entry.path,
                  slug: entry.slug,
                  viewKey: entry.viewKey,
                  icon: entry.icon,
                  aliases: entry.aliases
              }
          ]
        : entry.children.map(child => ({ ...child }))
)

export const ALL_DTT_ROUTES: Array<DttMenuItem & { activeMenu?: string }> = [...SIDEBAR_ROUTES, ...EXTRA_DTT_ROUTES]
