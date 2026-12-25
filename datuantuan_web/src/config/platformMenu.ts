export interface PlatformMenuChild {
    path: string
    title: string
}

export interface PlatformMenuGroup {
    key: string
    title: string
    icon: string
    children: PlatformMenuChild[]
}

export const PLATFORM_MENUS: PlatformMenuGroup[] = [
    {
        key: 'workbench',
        title: '工作台',
        icon: 'Odometer',
        children: [{ path: '/platform/dashboard', title: '经营概览' }],
    },
    {
        key: 'activities',
        title: '团购管理',
        icon: 'Flag',
        children: [{ path: '/platform/activities', title: '团购列表' }],
    },
    {
        key: 'goods',
        title: '商品管理',
        icon: 'Goods',
        children: [
            { path: '/platform/goods', title: '商品列表' },
            { path: '/platform/goods/categories', title: '商品分类' },
        ],
    },
    {
        key: 'fulfillment',
        title: '履约管理',
        icon: 'Van',
        children: [
            { path: '/platform/fulfillment/verifications', title: '商品核销' },
            { path: '/platform/fulfillment/delivery', title: '发货与预售履约' },
        ],
    },
    {
        key: 'captains',
        title: '团长管理',
        icon: 'Avatar',
        children: [
            { path: '/platform/captains/supply', title: '供货团长' },
            { path: '/platform/captains/resell', title: '帮卖团长' },
            { path: '/platform/captains/admins', title: '团长管理员' },
            { path: '/platform/captains/leaderboard', title: '帮卖龙虎榜' },
            { path: '/platform/captains/reputation', title: '帮卖口碑' },
        ],
    },
    {
        key: 'members',
        title: '团员管理',
        icon: 'User',
        children: [{ path: '/platform/members', title: '团员列表' }],
    },
    {
        key: 'suppliers',
        title: '供货商与货盘',
        icon: 'OfficeBuilding',
        children: [
            { path: '/platform/suppliers', title: '供货商管理' },
            { path: '/platform/suppliers/settlements', title: '采购与结算单' },
        ],
    },
    {
        key: 'finance',
        title: '资金与佣金',
        icon: 'Wallet',
        children: [{ path: '/platform/finance', title: '财务对账与佣金' }],
    },
    {
        key: 'risk',
        title: '合规风控',
        icon: 'Warning',
        children: [{ path: '/platform/risk', title: '风控台' }],
    },
    {
        key: 'settings',
        title: '平台设置',
        icon: 'Setting',
        children: [{ path: '/platform/settings', title: '系统设置' }],
    },
]

export const HARD_ISOLATION_ITEMS = [
    '查看团长资产明细与钱包流水、发起提现',
    '加入社群',
    '查看团长个人跟团订单',
    '供货商结算支付',
    '供货商批量退款（本人扫码确认且不可撤回）',
    '团员运营定向发券短信提醒',
    '直播红包发放',
]
