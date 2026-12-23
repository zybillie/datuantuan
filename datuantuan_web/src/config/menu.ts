export interface DttMenuItem {
    title: string
    path: string
    slug: string
    viewKey: string
    icon?: string
    aliases?: string[]
}

export interface DttMenuGroup {
    key: string
    title: string
    icon: string
    items: DttMenuItem[]
}

export const DTT_MENU_GROUPS: DttMenuGroup[] = [
    {
        key: 'core',
        title: '核心经营',
        icon: 'Shop',
        items: [
            { title: '团购活动', path: '/groups', slug: 'groups', viewKey: 'groups/index' },
            { title: '我的店铺', path: '/mall', slug: 'mall', viewKey: 'mall/index' },
            { title: '商品库', path: '/goods_list', slug: 'goods_list', viewKey: 'goods/list' },
            { title: '违规信息', path: '/violation/list', slug: 'violation_list', viewKey: 'violation/list' }
        ]
    },
    {
        key: 'orders',
        title: '订单与履约',
        icon: 'Document',
        items: [
            { title: '团购订单', path: '/orders/order_list', slug: 'orders_order_list', viewKey: 'orders/order_list' },
            { title: '店铺订单', path: '/orders/mall_order_list', slug: 'orders_mall_order_list', viewKey: 'orders/mall_order_list' },
            { title: '积分商城订单', path: '/orders/integral_order_list', slug: 'orders_integral_order_list', viewKey: 'orders/integral_order_list' },
            { title: '本地生活订单', path: '/orders/local_life/order_list', slug: 'orders_local_life_order_list', viewKey: 'orders/local_life_order_list' },
            { title: '待处理售后', path: '/orders/pending_aftersale', slug: 'orders_pending_aftersale', viewKey: 'orders/pending_aftersale' },
            { title: '批量退款', path: '/orders/batch_refund', slug: 'orders_batch_refund', viewKey: 'orders/batch_refund' },
            { title: '团单管理', path: '/orders/group_order/list', slug: 'orders_group_order_list', viewKey: 'orders/group_order_list' },
            { title: '商品核销', path: '/orders/verification', slug: 'orders_verification', viewKey: 'orders/verification' },
            { title: '自提点管理', path: '/site_manage', slug: 'site_manage', viewKey: 'site/manage' },
            { title: '配送路线', path: '/orders/distribution_route/list', slug: 'orders_distribution_route_list', viewKey: 'orders/distribution_route_list' },
            { title: '快递电子面单', path: '/print/pendingOrder', slug: 'print_pendingOrder', viewKey: 'print/pending_order' },
            { title: '包裹中心', path: '/orders/package_center', slug: 'orders_package_center', viewKey: 'orders/package_center' },
            { title: '团员改地址', path: '/orders/modify_address', slug: 'orders_modify_address', viewKey: 'orders/modify_address' }
        ]
    },
    {
        key: 'members',
        title: '团员与会员',
        icon: 'User',
        items: [
            { title: '团员管理', path: '/members/list', slug: 'members_list', viewKey: 'members/list' },
            { title: '团长管理', path: '/owners/list', slug: 'owners_list', viewKey: 'owners/list' },
            { title: '团员运营', path: '/data/crm', slug: 'data_crm', viewKey: 'data/crm' },
            { title: '会员管理', path: '/vip/detail', slug: 'vip_detail', viewKey: 'vip/detail' },
            { title: '积分商城', path: '/score/detail', slug: 'score_loading', viewKey: 'score/detail', aliases: ['/score/loading'] }
        ]
    },
    {
        key: 'local_life',
        title: '本地生活',
        icon: 'Location',
        items: [
            { title: '商品管理', path: '/local_life/list', slug: 'local_life_list', viewKey: 'local_life/list' },
            { title: '门店管理', path: '/local_life/store_list', slug: 'local_life_store_list', viewKey: 'local_life/store_list' },
            { title: '门店数据', path: '/local_life/store_statistics', slug: 'local_life_store_statistics', viewKey: 'local_life/store_statistics' }
        ]
    },
    {
        key: 'supply',
        title: '供货与进货',
        icon: 'Box',
        items: [
            { title: '供货商品库', path: '/supply/goods', slug: 'supply_goods', viewKey: 'supply/goods' },
            { title: '去进货', path: '/supply/purchase', slug: 'supply_purchase', viewKey: 'supply/purchase' },
            { title: '进货管理', path: '/supply/manage', slug: 'supply_manage', viewKey: 'supply/manage' },
            { title: '供货批量退款', path: '/supply_batch_refund', slug: 'supply_batch_refund', viewKey: 'supply/batch_refund' },
            { title: '推单记录', path: '/orders/grouper/push_order_record', slug: 'orders_grouper_push_order_record', viewKey: 'orders/grouper_push_order_record' },
            { title: '供货数据中心', path: '/orders/grouper/data_center', slug: 'orders_grouper_data_center', viewKey: 'orders/grouper_data_center' }
        ]
    },
    {
        key: 'data',
        title: '数据与资金',
        icon: 'DataAnalysis',
        items: [
            { title: '资金中心', path: '/data/funds_home', slug: 'data_funds_home', viewKey: 'data/funds_home' },
            { title: '数据中心', path: '/data/data_center_overview', slug: 'data_data_center_overview', viewKey: 'data/data_center_overview' },
            { title: '数据报表', path: '/data/report_form/report_list', slug: 'data_report_form_report_list', viewKey: 'data/report_list' },
            { title: '客服数据', path: '/data/customer_service_admin', slug: 'data_customer_service_admin', viewKey: 'data/customer_service_admin' }
        ]
    },
    {
        key: 'tools',
        title: '直播与企微',
        icon: 'Promotion',
        items: [
            { title: '直播工具', path: '/live/list', slug: 'live_list', viewKey: 'live/list' },
            { title: '企微助手', path: '/work_wechat', slug: 'work_wechat', viewKey: 'work_wechat/index', aliases: ['/work_wechat/index'] },
            { title: '客户画像', path: '/work_wechat/portrait', slug: 'work_wechat_portrait', viewKey: 'work_wechat/portrait' },
            { title: '话术库', path: '/work_wechat/quick_reply', slug: 'work_wechat_quick_reply', viewKey: 'work_wechat/quick_reply' },
            { title: '员工活码', path: '/work_wechat/live_code', slug: 'work_wechat_live_code', viewKey: 'work_wechat/live_code' },
            { title: '企微账号管理', path: '/work_wechat/charge', slug: 'work_wechat_charge', viewKey: 'work_wechat/charge' },
            { title: '绑定团长', path: '/work_wechat/bind_ktt', slug: 'work_wechat_bind_ktt', viewKey: 'work_wechat/bind_ktt' },
            { title: '应用管理', path: '/work_wechat/application', slug: 'work_wechat_application', viewKey: 'work_wechat/application' },
            { title: '操作权限', path: '/work_wechat/auth_manage', slug: 'work_wechat_auth_manage', viewKey: 'work_wechat/auth_manage' }
        ]
    },
    {
        key: 'setting',
        title: '设置与反馈',
        icon: 'Setting',
        items: [
            { title: '主页设置', path: '/setting/home', slug: 'setting_home', viewKey: 'setting/home', aliases: ['/setting'] },
            { title: '团购设置', path: '/setting/group', slug: 'setting_group', viewKey: 'setting/group' },
            { title: '订单设置', path: '/orders/order_setting', slug: 'orders_order_setting', viewKey: 'orders/order_setting' },
            { title: '通知设置', path: '/setting/inform', slug: 'setting_inform', viewKey: 'setting/inform' },
            { title: '店铺设置', path: '/setting/mall', slug: 'setting_mall', viewKey: 'setting/mall' },
            { title: '二维码设置', path: '/setting/code', slug: 'setting_code', viewKey: 'setting/code' },
            { title: '账户管理', path: '/identity/license_detail', slug: 'identity_license_detail', viewKey: 'identity/license_detail' },
            { title: '功能反馈', path: '/data/feedback_create', slug: 'data_feedback_create', viewKey: 'data/feedback_create' }
        ]
    }
]

export const ALL_DTT_ROUTES: Array<DttMenuItem & { groupTitle: string; groupKey: string }> = DTT_MENU_GROUPS.flatMap(group =>
    group.items.map(item => ({
        ...item,
        groupTitle: group.title,
        groupKey: group.key
    }))
)