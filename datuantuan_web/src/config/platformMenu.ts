export interface PlatformMenuChild {
    path: string
    title: string
    /** Backend read permission required to open this page (requirePlatformPermission). */
    permission: string
}

export interface PlatformMenuGroup {
    key: string
    title: string
    icon: string
    children: PlatformMenuChild[]
}

export interface PlatformMenuActor {
    roleCode?: string
    permissions?: string[]
}

export const PLATFORM_MENUS: PlatformMenuGroup[] = [
    {
        key: 'workbench',
        title: '工作台',
        icon: 'Odometer',
        children: [{ path: '/platform/dashboard', title: '经营概览', permission: 'dashboard:read' }],
    },
    {
        key: 'activities',
        title: '团购管理',
        icon: 'Flag',
        children: [{ path: '/platform/activities', title: '团购列表', permission: 'activities:read' }],
    },
    {
        key: 'goods',
        title: '商品管理',
        icon: 'Goods',
        children: [
            { path: '/platform/goods', title: '商品列表', permission: 'goods:read' },
            { path: '/platform/goods/categories', title: '商品分类', permission: 'goods:read' },
        ],
    },
    {
        key: 'fulfillment',
        title: '履约管理',
        icon: 'Van',
        children: [
            { path: '/platform/fulfillment/verifications', title: '商品核销', permission: 'fulfillment:read' },
            { path: '/platform/fulfillment/delivery', title: '发货与预售履约', permission: 'fulfillment:read' },
        ],
    },
    {
        key: 'orders',
        title: '订单管理',
        icon: 'Tickets',
        children: [{ path: '/platform/orders', title: '订单列表', permission: 'finance:read' }],
    },
    {
        key: 'captains',
        title: '团长管理',
        icon: 'Avatar',
        children: [
            { path: '/platform/captains/supply', title: '供货团长', permission: 'captains:read' },
            { path: '/platform/captains/resell', title: '帮卖团长', permission: 'resell:read' },
            { path: '/platform/captains/admins', title: '团长管理员', permission: 'captains:read' },
            { path: '/platform/captains/leaderboard', title: '帮卖龙虎榜', permission: 'resell:read' },
            { path: '/platform/captains/reputation', title: '帮卖口碑', permission: 'resell:read' },
        ],
    },
    {
        key: 'members',
        title: '团员管理',
        icon: 'User',
        children: [{ path: '/platform/members', title: '团员列表', permission: 'members:read' }],
    },
    {
        key: 'suppliers',
        title: '供货商与货盘',
        icon: 'OfficeBuilding',
        children: [
            { path: '/platform/suppliers', title: '供货商管理', permission: 'suppliers:read' },
            { path: '/platform/suppliers/settlements', title: '采购与结算单', permission: 'suppliers:read' },
        ],
    },
    {
        key: 'finance',
        title: '资金与佣金',
        icon: 'Wallet',
        children: [
            { path: '/platform/finance', title: '财务对账与佣金', permission: 'finance:read' },
            { path: '/platform/payments/reconcile', title: '支付与三方对账', permission: 'finance:read' },
        ],
    },
    {
        key: 'risk',
        title: '合规风控',
        icon: 'Warning',
        children: [{ path: '/platform/risk', title: '风控台', permission: 'compliance:read' }],
    },
    {
        key: 'settings',
        title: '平台设置',
        icon: 'Setting',
        children: [
            { path: '/platform/settings', title: '系统设置', permission: 'settings:read' },
            { path: '/platform/payments/config', title: '支付配置', permission: 'settings:read' },
        ],
    },
]

/** Align with backend hasPermission(): `*`, exact code, or `module:*`. Super admin sees every item. */
export function hasPlatformPermission(actor: PlatformMenuActor | null | undefined, perm: string): boolean {
    if (!actor) return false
    if (actor.roleCode === 'super_admin') return true
    const permissions = actor.permissions || []
    if (permissions.includes('*')) return true
    if (permissions.includes(perm)) return true
    const [mod] = perm.split(':')
    return Boolean(mod) && permissions.includes(`${mod}:*`)
}

export function canPlatform(actor: PlatformMenuActor | null | undefined, ...perms: string[]): boolean {
    return perms.some((perm) => hasPlatformPermission(actor, perm))
}

export function findPlatformMenuPermission(path: string): string | undefined {
    for (const group of PLATFORM_MENUS) {
        const child = group.children.find((item) => item.path === path)
        if (child) return child.permission
    }
    return undefined
}

export function firstAllowedPlatformPath(actor: PlatformMenuActor | null | undefined): string {
    const menus = filterPlatformMenus(actor)
    return menus[0]?.children[0]?.path || '/platform/dashboard'
}

export function filterPlatformMenus(
    actor: PlatformMenuActor | null | undefined,
    menus: PlatformMenuGroup[] = PLATFORM_MENUS,
): PlatformMenuGroup[] {
    return menus
        .map((group) => ({
            ...group,
            children: group.children.filter((child) => hasPlatformPermission(actor, child.permission)),
        }))
        .filter((group) => group.children.length > 0)
}

export const HARD_ISOLATION_ITEMS = [
    '查看团长资产明细与钱包流水、发起提现',
    '加入社群',
    '查看团长个人跟团订单',
    '供货商结算支付',
    '供货商批量退款（本人扫码确认且不可撤回）',
    '团员运营定向发券短信提醒',
    '直播红包发放',
]
