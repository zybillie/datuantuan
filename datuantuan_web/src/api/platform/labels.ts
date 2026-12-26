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

export const ACTIVITY_STATUS_LABELS: Record<string, string> = {
    ongoing: '进行中',
    ended: '已截团',
    offline: '已下架',
    draft: '草稿',
    '1': '进行中',
    '2': '已截团',
    '3': '草稿',
    '4': '已下架',
}

export const GOODS_AUDIT_STATUS_LABELS: Record<string, string> = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已驳回',
}

export const GOODS_SHELF_STATUS_LABELS: Record<string, string> = {
    '1': '销售中',
    '2': '已下架',
    on: '销售中',
    off: '已下架',
    销售中: '销售中',
}

export const SETTLEMENT_STATUS_LABELS: Record<string, string> = {
    pending: '待结算',
    settled: '已结算',
    frozen: '已冻结',
    reconciling: '待对账',
}

export const RISK_STATUS_LABELS: Record<string, string> = {
    pending: '待处理',
    processing: '处理中',
    resolved: '已处理',
    dismissed: '已忽略',
}

export const RISK_CATEGORY_LABELS: Record<string, string> = {
    fulfillment_risk: '履约风险',
    prohibited_goods: '违规商品',
    sensitive_export: '敏感导出',
    ip_complaint: '侵权投诉',
    package_abnormal: '包裹异常',
}

export const RISK_SEVERITY_LABELS: Record<string, string> = {
    low: '低',
    medium: '中',
    high: '高',
    critical: '紧急',
}

export const RESELL_AUDIT_STATUS_LABELS: Record<string, string> = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝',
    blocked: '已清退',
}

export function activityStatusText(status: string): string {
    return ACTIVITY_STATUS_LABELS[status] || status || '—'
}

export function goodsAuditStatusText(status: string): string {
    return GOODS_AUDIT_STATUS_LABELS[status] || status || '—'
}

export function goodsShelfStatusText(status: string): string {
    return GOODS_SHELF_STATUS_LABELS[status] || status || '—'
}

export function settlementStatusText(status: string): string {
    return SETTLEMENT_STATUS_LABELS[status] || status || '—'
}

export function riskStatusText(status: string): string {
    return RISK_STATUS_LABELS[status] || status || '—'
}

export function riskCategoryText(category: string): string {
    return RISK_CATEGORY_LABELS[category] || category || '—'
}

export function riskSeverityText(severity: string): string {
    return RISK_SEVERITY_LABELS[severity] || severity || '—'
}

export function resellAuditStatusText(status: string): string {
    return RESELL_AUDIT_STATUS_LABELS[status] || status || '—'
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
