export const COMMISSION_STATUS_LABELS: Record<string, string> = {
    frozen: '支付冻结中',
    settleable: '可结算',
    settled: '已结算',
    reversed: '已冲回',
    pending_manual: '待人工发放',
}

export const WITHDRAW_STATUS_LABELS: Record<string, string> = {
    pending: '待初审',
    approved: '已初审待打款',
    paid: '已打款',
    rejected: '已驳回',
    failed: '打款失败',
    cancelled: '团长撤销',
    closed: '风控关闭',
}

export const CAPTAIN_STATUS_LABELS: Record<string, string> = {
    pending_audit: '待审核',
    active: '正常营业',
    closed_temp: '休市',
    risk_frozen: '风控冻结',
    disabled: '已停用',
    paused: '休市',
}

export const ENABLE_STATUS_LABELS: Record<string, string> = {
    '1': '启用',
    '0': '停用',
    active: '启用',
    enabled: '启用',
    disabled: '停用',
    inactive: '停用',
}

export const PLATFORM_ROLE_LABELS: Record<string, string> = {
    super_admin: '超级管理员',
    ops: '平台运营',
    auditor: '商品审核员',
    finance: '财务结算员',
    cashier: '出纳',
    cs: '客服/履约专员',
}

export const PLATFORM_PERMISSION_LABELS: Record<string, string> = {
    '*': '全部权限',
    'dashboard:read': '查看经营概览',
    'activities:read': '查看团购',
    'activities:write': '管理团购',
    'goods:read': '查看商品',
    'goods:write': '管理商品',
    'goods:audit': '审核商品',
    'captains:read': '查看团长',
    'captains:write': '管理团长',
    'members:read': '查看团员',
    'members:write': '管理团员',
    'resell:read': '查看帮卖',
    'resell:write': '管理帮卖',
    'suppliers:read': '查看供货商',
    'suppliers:write': '管理供货商',
    'fulfillment:read': '查看履约',
    'fulfillment:write': '管理履约',
    'finance:read': '查看财务',
    'finance:write': '管理财务',
    'finance:review': '提现初审',
    'finance:payout': '确认打款',
    'compliance:read': '查看合规风控',
    'compliance:write': '处理合规风控',
    'settings:read': '查看系统设置',
    'settings:write': '修改系统设置',
}

export const ACTIVITY_STATUS_LABELS: Record<string, string> = {
    '1': '进行中',
    '2': '已截团',
    '3': '草稿',
    '4': '已下架',
    ongoing: '进行中',
    ended: '已截团',
    offline: '已下架',
    draft: '草稿',
}

export const GOODS_AUDIT_STATUS_LABELS: Record<string, string> = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已驳回',
}

export const GOODS_SHELF_STATUS_LABELS: Record<string, string> = {
    '1': '销售中',
    '2': '已下架',
    '3': '已删除',
    on: '销售中',
    off: '已下架',
    on_sale: '销售中',
    off_sale: '已下架',
    销售中: '销售中',
}

export const VERIFY_STATUS_LABELS: Record<string, string> = {
    pending: '待核销',
    partial: '部分核销',
    verified: '已核销',
    reversed: '已反向核销',
    void: '已作废',
    refunded: '已退款',
}

export const SHIP_STATUS_LABELS: Record<string, string> = {
    '10': '待支付',
    '20': '待发货',
    '30': '已发货',
    '40': '已完成',
    '50': '已取消',
    '60': '已退款',
    pending_ship: '待发货',
    shipped: '已发货',
    verified: '已核销',
    cancelled: '已取消',
}

export const RESELL_AUDIT_STATUS_LABELS: Record<string, string> = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝',
    blocked: '已清退',
}

export const CAPTAIN_ADMIN_STATUS_LABELS: Record<string, string> = {
    invited: '待接受',
    active: '生效中',
    revoked: '已撤销',
}

export const INVITE_TYPE_LABELS: Record<string, string> = {
    member: '团员邀请',
    member_select: '团员选择',
    wechat_card: '微信名片',
}

export const LEADERBOARD_STATUS_LABELS: Record<string, string> = {
    draft: '草稿',
    not_started: '未开始',
    active: '进行中',
    ended: '已结束',
    void: '已作废',
}

export const PAYOUT_TYPE_LABELS: Record<string, string> = {
    offline_wechat: '线下微信兑奖',
    platform_balance: '平台余额发奖',
    wallet: '平台余额发奖',
}

export const REDEEM_STATUS_LABELS: Record<string, string> = {
    pending: '待兑奖',
    claimed: '已兑奖',
    unclaimed: '未兑奖',
}

export const REPUTATION_LEVEL_LABELS: Record<string, string> = {
    none: '未评级',
    silver: '白银',
    gold: '黄金',
    platinum: '铂金',
    black_gold: '黑金',
}

export const REPUTATION_STATUS_LABELS: Record<string, string> = {
    normal: '正常',
    watch: '关注中',
    frozen: '已冻结',
    risk_frozen: '风控冻结',
}

export const SEGMENT_LABELS: Record<string, string> = {
    core: '核心前30%',
    core_top30: '核心前30%',
    middle: '中层30-70%',
    middle_30_70: '中层30-70%',
    tail: '尾部70-100%',
    tail_70_100: '尾部70-100%',
    rising: '高潜新秀',
    rising_star: '高潜新秀',
    declining: '下降需关注',
    loyal: '连续12周高粘性',
}

export const SUPPLIER_STATUS_LABELS: Record<string, string> = {
    '1': '启用',
    '0': '停用',
    active: '启用',
    disabled: '停用',
}

export const SETTLEMENT_STATUS_LABELS: Record<string, string> = {
    pending: '待结算',
    settled: '已结算',
    frozen: '已冻结',
    reconciling: '待对账',
}

export const PAY_CHANNEL_LABELS: Record<string, string> = {
    wechat: '微信支付',
    balance: '余额支付',
    mock: '模拟支付',
}

export const LEDGER_BIZ_TYPE_LABELS: Record<string, string> = {
    order_income: '订单收入',
    self_order_income: '自卖订单收入',
    resell_income: '帮卖供货收入',
    commission_income: '帮卖佣金',
    referral_bonus: '推荐奖励',
    commission_clawback: '佣金回退',
    refund_deduct: '退款扣减',
    fee_refund: '手续费返还',
    tech_service_fee: '通道手续费',
    withdraw: '提现',
    withdraw_refund: '提现退回',
    order_reward: '下单奖励',
}

export const PAYOUT_MODE_LABELS: Record<string, string> = {
    realtime: '实时发放',
    manual: '人工发放',
}

export const CLAWBACK_STATUS_LABELS: Record<string, string> = {
    na: '无回退',
    none: '无回退',
    pending: '待回退',
    deducted: '已扣回',
    reversed: '已冲回',
    failed: '回退失败',
}

export const RISK_CATEGORY_LABELS: Record<string, string> = {
    fulfillment_risk: '履约风险',
    prohibited_goods: '违规商品',
    ip_complaint: '侵权投诉',
    sensitive_export: '敏感导出',
    package_abnormal: '包裹异常',
    recycle_cascade: '回收连带',
}

export const RISK_SEVERITY_LABELS: Record<string, string> = {
    low: '低',
    medium: '中',
    high: '高',
}

export const RISK_STATUS_LABELS: Record<string, string> = {
    pending: '待处理',
    processing: '处理中',
    resolved: '已处理',
    dismissed: '已忽略',
}

export const PAYMENT_ORDER_STATUS_LABELS: Record<string, string> = {
    created: '已创建',
    prepay: '待支付',
    paid: '已支付',
    refunded: '已退款',
    partial_refunded: '部分退款',
    closed: '已关闭',
    failed: '支付失败',
}

export const PAYMENT_REFUND_STATUS_LABELS: Record<string, string> = {
    created: '已创建',
    processing: '退款中',
    success: '退款成功',
    failed: '退款失败',
    closed: '已关闭',
}

export const RECONCILE_BATCH_STATUS_LABELS: Record<string, string> = {
    pending: '待处理',
    processing: '对账中',
    done: '已完成',
    failed: '对账失败',
}

export const RECONCILE_BILL_TYPE_LABELS: Record<string, string> = {
    trade: '交易账单',
    fundflow: '资金账单',
    all: '全部账单',
}

export const RECONCILE_DIFF_TYPE_LABELS: Record<string, string> = {
    matched: '已匹配',
    amount_mismatch: '金额不一致',
    refund_mismatch: '退款不一致',
    status_mismatch: '状态不一致',
    missing_local: '本地缺失',
    missing_remote: '渠道缺失',
    channel_only: '仅渠道有单',
    platform_only: '仅平台有单',
}

export const RECONCILE_HANDLE_STATUS_LABELS: Record<string, string> = {
    '0': '待处理',
    '1': '已处理',
    pending: '待处理',
    handled: '已处理',
    ignored: '已忽略',
}

export const PRIVACY_DISPLAY_LABELS: Record<string, string> = {
    public: '公开',
    anonymous: '匿名',
    hidden: '隐藏',
}

export const PLATFORM_ERROR_MESSAGES: Record<number, string> = {
    40105: '平台已关闭免密快捷登录，请使用账号和密码登录',
    40341: '当前团长状态不允许该操作（休市、风控冻结或已停用）',
    40342: '账户存在待追回欠款，提现已被拦截',
    40343: '审打分离：不可由初审人本人确认打款',
    40344: '当前账号无权执行该资金或履约操作',
    40962: '订单或资金状态已变更，请刷新后重试',
    40963: '当前为模拟支付模式，无法同步微信账单',
    40964: '对账数据冲突，请检查账单日期或批次后重试',
    42901: '操作过于频繁，请稍后再试',
}

export function enumText(map: Record<string, string>, value: unknown, fallback = '—'): string {
    if (value === null || value === undefined || value === '') return fallback
    const key = String(value)
    return map[key] || map[key.toLowerCase()] || key
}

export function enableStatusText(status: unknown): string {
    return enumText(ENABLE_STATUS_LABELS, status)
}

export function platformRoleText(code: unknown, fallbackName = ''): string {
    const mapped = enumText(PLATFORM_ROLE_LABELS, code, '')
    if (mapped && mapped !== String(code ?? '')) return mapped
    return fallbackName || mapped || '—'
}

export function platformPermissionText(code: unknown): string {
    return enumText(PLATFORM_PERMISSION_LABELS, code)
}

export function platformPermissionsText(permissions: unknown): string {
    if (!Array.isArray(permissions) || !permissions.length) return '—'
    return permissions.map((item) => platformPermissionText(item)).join('、')
}

export function activityStatusText(status: unknown): string {
    return enumText(ACTIVITY_STATUS_LABELS, status)
}

export function goodsAuditStatusText(status: unknown): string {
    return enumText(GOODS_AUDIT_STATUS_LABELS, status)
}

export function goodsShelfStatusText(status: unknown): string {
    return enumText(GOODS_SHELF_STATUS_LABELS, status)
}

export function verifyStatusText(status: unknown): string {
    return enumText(VERIFY_STATUS_LABELS, status)
}

export function shipStatusText(status: unknown): string {
    return enumText(SHIP_STATUS_LABELS, status)
}

export function resellAuditStatusText(status: unknown): string {
    return enumText(RESELL_AUDIT_STATUS_LABELS, status)
}

export function captainAdminStatusText(status: unknown): string {
    return enumText(CAPTAIN_ADMIN_STATUS_LABELS, status)
}

export function inviteTypeText(value: unknown): string {
    return enumText(INVITE_TYPE_LABELS, value)
}

export function leaderboardStatusText(status: unknown): string {
    return enumText(LEADERBOARD_STATUS_LABELS, status)
}

export function payoutTypeText(value: unknown): string {
    return enumText(PAYOUT_TYPE_LABELS, value)
}

export function redeemStatusText(status: unknown): string {
    return enumText(REDEEM_STATUS_LABELS, status)
}

export function reputationLevelText(value: unknown): string {
    return enumText(REPUTATION_LEVEL_LABELS, value)
}

export function reputationStatusText(status: unknown): string {
    return enumText(REPUTATION_STATUS_LABELS, status, '正常')
}

export function segmentText(value: unknown): string {
    return enumText(SEGMENT_LABELS, value)
}

export function supplierStatusText(status: unknown): string {
    return enumText(SUPPLIER_STATUS_LABELS, status)
}

export function settlementStatusText(status: unknown): string {
    return enumText(SETTLEMENT_STATUS_LABELS, status)
}

export function payChannelText(value: unknown): string {
    return enumText(PAY_CHANNEL_LABELS, value)
}

export function ledgerBizTypeText(value: unknown): string {
    return enumText(LEDGER_BIZ_TYPE_LABELS, value)
}

export function payoutModeText(value: unknown): string {
    return enumText(PAYOUT_MODE_LABELS, value)
}

export function clawbackStatusText(status: unknown): string {
    return enumText(CLAWBACK_STATUS_LABELS, status)
}

export function riskCategoryText(value: unknown): string {
    return enumText(RISK_CATEGORY_LABELS, value)
}

export function riskSeverityText(value: unknown): string {
    return enumText(RISK_SEVERITY_LABELS, value)
}

export function riskStatusText(status: unknown): string {
    return enumText(RISK_STATUS_LABELS, status)
}

export function paymentOrderStatusText(status: unknown): string {
    return enumText(PAYMENT_ORDER_STATUS_LABELS, status)
}

export function paymentRefundStatusText(status: unknown): string {
    return enumText(PAYMENT_REFUND_STATUS_LABELS, status)
}

export function reconcileBatchStatusText(status: unknown): string {
    return enumText(RECONCILE_BATCH_STATUS_LABELS, status)
}

export function reconcileBillTypeText(value: unknown): string {
    return enumText(RECONCILE_BILL_TYPE_LABELS, value)
}

export function reconcileDiffTypeText(value: unknown): string {
    return enumText(RECONCILE_DIFF_TYPE_LABELS, value)
}

export function reconcileHandleStatusText(status: unknown): string {
    return enumText(RECONCILE_HANDLE_STATUS_LABELS, status)
}

export function privacyDisplayText(value: unknown): string {
    return enumText(PRIVACY_DISPLAY_LABELS, value, '未配置')
}

export function commissionStatusText(status: string): string {
    return COMMISSION_STATUS_LABELS[status] || status || '—'
}

export function commissionStatusType(status: string): 'warning' | 'success' | 'info' | 'danger' | '' {
    if (status === 'frozen') return 'warning'
    if (status === 'settleable') return ''
    if (status === 'settled') return 'success'
    if (status === 'reversed') return 'danger'
    return 'info'
}

export function withdrawStatusText(status: string): string {
    return WITHDRAW_STATUS_LABELS[status] || status || '—'
}

export function withdrawStatusType(status: string): 'warning' | 'success' | 'info' | 'danger' | '' {
    if (status === 'pending') return 'warning'
    if (status === 'approved') return ''
    if (status === 'paid') return 'success'
    if (status === 'rejected' || status === 'failed' || status === 'closed') return 'danger'
    if (status === 'cancelled') return 'info'
    return 'info'
}

export function captainStatusText(status: string): string {
    return CAPTAIN_STATUS_LABELS[status] || status || '—'
}

export function captainStatusType(status: string): 'warning' | 'success' | 'info' | 'danger' | '' {
    if (status === 'active') return 'success'
    if (status === 'pending_audit') return 'warning'
    if (status === 'closed_temp' || status === 'paused') return 'info'
    if (status === 'risk_frozen' || status === 'disabled') return 'danger'
    return 'info'
}

export function normalizeWithdrawStatus(raw: unknown): string {
    const value = String(raw ?? '').trim()
    if (!value) return 'pending'
    if (WITHDRAW_STATUS_LABELS[value]) return value
    const numeric = Number(value)
    if (numeric === 1) return 'pending'
    if (numeric === 2) return 'approved'
    if (numeric === 3) return 'rejected'
    if (numeric === 4) return 'paid'
    return value
}
