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

export const REPUTATION_LEVEL_LABELS: Record<string, string> = {
    none: '未评级',
    silver: '白银',
    gold: '黄金',
    platinum: '铂金',
    black_gold: '黑金',
}

export const RESELL_AUDIT_STATUS_LABELS: Record<string, string> = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝',
    blocked: '已清退',
}

export const SUPPLY_AUDIT_STATUS_LABELS: Record<string, string> = {
    pending: '待审',
    approved: '已通过',
    disabled: '已禁用',
    rejected: '已拒绝',
}

export const RESELL_SEGMENT_LABELS: Record<string, string> = {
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
    core_partner: '核心合作',
}

export const RESELL_SEGMENT_FILTERS = [
    { label: '核心前30%', value: 'core_top30' },
    { label: '中层30-70%', value: 'middle_30_70' },
    { label: '尾部70-100%', value: 'tail_70_100' },
    { label: '高潜新秀', value: 'rising_star' },
    { label: '下降需关注', value: 'declining' },
    { label: '连续12周高粘性', value: 'loyal' },
] as const

export const CAPTAIN_ADMIN_STATUS_LABELS: Record<string, string> = {
    invited: '待接受',
    active: '已生效',
    revoked: '已撤销',
}

export const CAPTAIN_ADMIN_INVITE_LABELS: Record<string, string> = {
    member_select: '团员指定',
    wechat_card: '微信名片',
    member: '团员指定',
}

export const LEADERBOARD_STATUS_LABELS: Record<string, string> = {
    draft: '草稿',
    not_started: '未开始',
    active: '进行中',
    ended: '已结束',
    void: '已作废',
}

export const LEADERBOARD_PAYOUT_LABELS: Record<string, string> = {
    offline_wechat: '线下微信兑奖',
    wallet: '平台余额发奖',
    platform_balance: '平台余额发奖',
}

export const LEADERBOARD_REDEEM_LABELS: Record<string, string> = {
    pending: '待兑奖',
    claimed: '已兑奖',
    unclaimed: '未兑奖',
}

export const REPUTATION_STATUS_LABELS: Record<string, string> = {
    normal: '正常',
    watch: '关注中',
    frozen: '已冻结',
    active: '正常营业',
    pending_audit: '待审核',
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

function labelOf(map: Record<string, string>, value: string, fallback = '—'): string {
    const key = String(value || '').trim()
    if (!key) return fallback
    return map[key] || key
}

export function reputationLevelText(level: string): string {
    return labelOf(REPUTATION_LEVEL_LABELS, level)
}

export function resellAuditStatusText(status: string): string {
    return labelOf(RESELL_AUDIT_STATUS_LABELS, status)
}

export function resellSegmentText(segment: string): string {
    return labelOf(RESELL_SEGMENT_LABELS, segment, '未分层')
}

export function captainAdminStatusText(status: string): string {
    return labelOf(CAPTAIN_ADMIN_STATUS_LABELS, status)
}

export function captainAdminInviteText(inviteType: string): string {
    return labelOf(CAPTAIN_ADMIN_INVITE_LABELS, inviteType)
}

export function leaderboardStatusText(status: string): string {
    return labelOf(LEADERBOARD_STATUS_LABELS, status)
}

export function leaderboardPayoutText(payoutType: string): string {
    return labelOf(LEADERBOARD_PAYOUT_LABELS, payoutType)
}

export function leaderboardRedeemText(status: string): string {
    return labelOf(LEADERBOARD_REDEEM_LABELS, status)
}

export function reputationStatusText(status: string): string {
    return labelOf(REPUTATION_STATUS_LABELS, status)
}

export function reputationStatusType(status: string): 'warning' | 'success' | 'info' | 'danger' | '' {
    if (status === 'watch') return 'warning'
    if (status === 'frozen' || status === 'risk_frozen' || status === 'disabled') return 'danger'
    if (status === 'pending_audit') return 'warning'
    if (status === 'closed_temp' || status === 'paused') return 'info'
    return 'success'
}

export function normalizeResellSegment(segment: string): string {
    const value = String(segment || '').trim()
    if (value === 'core') return 'core_top30'
    if (value === 'middle') return 'middle_30_70'
    if (value === 'tail') return 'tail_70_100'
    if (value === 'rising') return 'rising_star'
    return value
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
