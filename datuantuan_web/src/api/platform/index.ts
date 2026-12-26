import { fenToYuan } from '@/api/dtt/money'
import {
    asList,
    asRecord,
    bool,
    cleanParams,
    num,
    pickPage,
    platformRequest,
    str,
    type PageResult,
} from './http'
import type {
    CaptainAdminRow,
    CommissionRecord,
    DashboardSummary,
    FinanceLedger,
    FinanceSummary,
    LeaderboardEntry,
    LeaderboardPeriod,
    FinanceDebtRow,
    ForceRefundResult,
    PaymentConfig,
    PaymentOrderRow,
    PaymentRefundRow,
    PlatformActivity,
    PlatformAdminUser,
    PlatformCaptain,
    PlatformCategory,
    PlatformDelivery,
    PlatformGoods,
    PlatformMember,
    PlatformRole,
    PlatformSettings,
    PlatformSupplier,
    PlatformVerification,
    PlatformWithdraw,
    ReconcileBatch,
    ReconcileDiff,
    ReputationRow,
    ResellRelation,
    RiskEvent,
    SensitiveExport,
    SupplierSettlement,
    UnfreezeDueResult,
} from './types'
import { normalizeResellSegment, normalizeWithdrawStatus } from './labels'

export type { PageResult }

function mapDashboard(row: Record<string, unknown>): DashboardSummary {
    const gmv = asRecord(row.gmv)
    const captains = asRecord(row.captains)
    const todo = asRecord(row.todo)
    return {
        gmvFen: num(gmv.gross_gmv_fen ?? row.gmv_fen ?? row.gmvFen),
        selfGmvFen: num(gmv.self_gross_gmv_fen ?? row.self_gmv_fen ?? row.selfGmvFen),
        resellGmvFen: num(gmv.resell_gross_gmv_fen ?? row.resell_gmv_fen ?? row.resellGmvFen),
        activityCount: num(gmv.order_count ?? row.activity_count ?? row.activityCount),
        supplyCaptainCount: num(captains.supply_captain_count ?? row.supply_captain_count ?? row.supplyCaptainCount),
        resellCaptainCount: num(captains.resell_captain_count ?? row.resell_captain_count ?? row.resellCaptainCount),
        pendingGoodsCount: num(todo.pending_goods_audit ?? row.pending_goods_count ?? row.pendingGoodsCount),
        pendingCaptainCount: num(todo.pending_captain_audit ?? row.pending_captain_count ?? row.pendingCaptainCount),
        pendingRiskCount: num(todo.pending_compliance ?? row.pending_risk_count ?? row.pendingRiskCount),
        pendingSettlementCount: num(todo.pending_settlements ?? row.pending_settlement_count ?? row.pendingSettlementCount),
        lowStockCount: num(todo.low_stock_goods ?? row.low_stock_count ?? row.lowStockCount),
        pendingAftersaleCount: num(todo.pending_after_sales ?? row.pending_aftersale_count ?? row.pendingAftersaleCount),
    }
}

function mapActivity(row: Record<string, unknown>): PlatformActivity {
    return {
        id: str(row.id),
        title: str(row.title),
        coverUrl: str(row.cover_url ?? row.coverUrl),
        captainId: str(row.captain_id ?? row.captainId),
        captainName: str(row.captain_nickname ?? row.captain_name ?? row.captainName ?? row.shop_name),
        activityType: str(row.activity_type ?? row.activityType, 'normal'),
        resellMode: str(row.resell_mode ?? row.resellMode, 'none'),
        status: str(row.status_text ?? row.status),
        pinned: bool(row.pinned ?? row.is_pinned),
        hidden: bool(row.hidden ?? row.is_hidden ?? row.hidden_from_resell_market),
        evaluation: str(row.activity_type ?? row.activityType) === 'evaluation' || bool(row.evaluation ?? row.is_evaluation),
        orderCount: num(row.real_order_count ?? row.order_count ?? row.orderCount),
        gmvFen: num(row.gross_gmv_fen ?? row.gmv_fen ?? row.gmvFen),
        refundFen: num(row.refund_fen ?? row.refundFen),
        startTime: str(row.start_time ?? row.startTime),
        endTime: str(row.end_time ?? row.endTime),
        privacyDisplayMode: str(row.privacy_display_mode ?? row.privacyDisplayMode),
        pickupPointCount: num(row.pickup_point_count ?? row.pickupPointCount),
    }
}

function mapGoods(row: Record<string, unknown>): PlatformGoods {
    const costRaw = row.cost_price_fen ?? row.costPriceFen
    return {
        id: str(row.id),
        title: str(row.title),
        coverUrl: str(row.cover_url ?? row.coverUrl),
        sourceType: str(row.source_type ?? row.sourceType, 'captain_self'),
        ownerName: str(row.owner_name ?? row.ownerName ?? row.owner_nickname ?? row.captain_name ?? row.supplier_nickname ?? row.supplier_name),
        costPriceFen: costRaw === null || costRaw === undefined || costRaw === '' ? null : num(costRaw),
        minPriceFen: num(row.min_price_fen ?? row.minPriceFen),
        priceFen: num(row.price_fen ?? row.priceFen),
        stock: num(row.stock),
        auditStatus: str(row.audit_status ?? row.auditStatus, 'pending'),
        auditRemark: str(row.audit_remark ?? row.auditRemark),
        shelfStatus: str(row.shelf_status ?? row.status),
        costVisible: bool(row.cost_visible ?? row.costVisible ?? row.enable_cost_price_visible),
        isSeckill: bool(row.is_seckill ?? row.isSeckill),
        allowMemberDiscount: row.allow_member_discount === undefined ? true : bool(row.allow_member_discount),
        purchaseRuleType: str(row.purchase_rule_type ?? row.purchaseRuleType, 'unlimited'),
        purchaseRuleQty: num(row.purchase_rule_qty ?? row.purchaseRuleQty),
        categoryName: str(row.category_name ?? row.categoryName ?? row.platform_category_path),
        captainId: str(row.captain_id ?? row.captainId),
    }
}

function mapCategory(row: Record<string, unknown>): PlatformCategory {
    return {
        id: str(row.id),
        name: str(row.name),
        parentId: str(row.parent_id ?? row.parentId, '0'),
        sortOrder: num(row.sort_order ?? row.sortOrder),
        displayStyle: str(row.display_style ?? row.displayStyle, 'vertical'),
        goodsCount: num(row.goods_count ?? row.goodsCount),
    }
}

function mapVerification(row: Record<string, unknown>): PlatformVerification {
    return {
        id: str(row.id),
        verificationSn: str(row.verify_code ?? row.verification_sn ?? row.verificationSn ?? row.id),
        orderSn: str(row.order_sn ?? row.orderSn),
        goodsTitle: str(row.goods_title ?? row.goodsTitle ?? row.goods_name),
        memberName: str(row.member_name ?? row.memberName ?? row.buyer_nickname),
        captainName: str(row.captain_nickname ?? row.captain_name ?? row.captainName),
        pickupPoint: str(row.pickup_point_name ?? row.pickup_point ?? row.pickupPoint),
        requiredQty: num(row.required_times ?? row.required_qty ?? row.requiredQty ?? row.quantity, 1),
        verifiedQty: num(row.verified_times ?? row.verified_qty ?? row.verifiedQty),
        verifierName: str(row.operator_name ?? row.verifier_name ?? row.verifierName),
        verifiedAt: str(row.verified_at ?? row.verifiedAt),
        status: str(row.verify_status ?? row.status_text ?? row.status),
        reverseStatus: num(row.reverse_status ?? row.reverseStatus),
    }
}

function mapDelivery(row: Record<string, unknown>): PlatformDelivery {
    return {
        id: str(row.id),
        orderSn: str(row.order_sn ?? row.orderSn),
        activityTitle: str(row.activity_title ?? row.activityTitle),
        captainName: str(row.captain_nickname ?? row.captain_name ?? row.captainName),
        expressNo: str(row.express_no ?? row.expressNo),
        shipStatus: str(row.ship_status ?? row.shipStatus ?? row.status),
        shippedAt: str(row.shipped_at ?? row.shippedAt),
        confirmReceiptAt: str(row.confirm_receipt_at ?? row.confirmReceiptAt),
        verifiedRate: num(row.verified_rate ?? row.verifiedRate),
        confirmRate: num(row.confirm_rate ?? row.confirmRate),
        riskFlag: bool(row.ship_overdue_72h) ? '超72h未发货' : bool(row.presale_watch) ? '预售履约观察' : str(row.risk_flag ?? row.riskFlag),
        activityType: str(row.activity_type ?? row.activityType),
        deliveryDays: num(row.delivery_days ?? row.deliveryDays),
        orderId: str(row.order_id ?? row.orderId ?? row.id),
    }
}

function mapCaptain(row: Record<string, unknown>): PlatformCaptain {
    return {
        id: str(row.user_id ?? row.id),
        nickname: str(row.nickname ?? row.captain_name),
        avatarUrl: str(row.avatar_url ?? row.avatarUrl),
        phone: str(row.phone),
        groupName: str(row.group_name ?? row.groupName, '未分组'),
        businessStatus: str(row.business_status ?? row.businessStatus, 'active'),
        effectiveStatus: str(row.effective_status ?? row.effectiveStatus ?? row.business_status ?? row.businessStatus, 'active'),
        auditStatus: str(row.audit_status ?? row.auditStatus, 'approved'),
        enablePcAdmin: bool(row.enable_pc_admin ?? row.enablePcAdmin),
        enableSelfGoods: bool(row.enable_self_goods ?? row.enableSelfGoods),
        enableCostPriceVisible: bool(row.enable_cost_price_visible ?? row.enableCostPriceVisible),
        isSupplyCaptain: bool(row.is_supply_captain ?? row.isSupplyCaptain),
        isResellCaptain: bool(row.is_resell_captain ?? row.isResellCaptain),
        enablePresale: bool(row.enable_presale ?? row.enablePresale),
        enableShopResell: bool(row.enable_shop_resell ?? row.shop_resell_enabled ?? row.enableShopResell),
        lastOpenedAt: str(row.opened_at ?? row.last_opened_at ?? row.lastOpenedAt ?? row.updated_at),
        resellCaptainCount: num(row.resell_captain_count ?? row.resellCaptainCount),
        grossResellGmvFen: num(row.gross_resell_gmv_fen ?? row.grossResellGmvFen ?? row.resell_gmv_fen),
        netResellGmvFen: num(row.net_resell_gmv_fen ?? row.netResellGmvFen),
        ship72hRate: num(row.ship_72h_rate ?? row.ship72hRate),
        aftersaleRate: num(row.aftersale_rate ?? row.aftersaleRate),
        reputationLevel: str(row.reputation_level ?? row.reputationLevel, 'none'),
    }
}

function mapRelation(row: Record<string, unknown>): ResellRelation {
    const gross = num(row.gross_resell_gmv_fen ?? row.grossResellGmvFen)
    const refund = num(row.resell_refund_fen ?? row.refund_amount_fen ?? row.refundFen)
    return {
        id: str(row.id),
        resellCaptainId: str(row.resell_captain_id ?? row.resellCaptainId),
        resellCaptainName: str(row.resell_captain_nickname ?? row.resell_captain_name ?? row.resellCaptainName),
        supplyCaptainId: str(row.supply_captain_id ?? row.supplyCaptainId),
        supplyCaptainName: str(row.supply_captain_nickname ?? row.supply_captain_name ?? row.supplyCaptainName),
        groupId: str(row.group_id ?? row.groupId, '0'),
        groupName: str(row.group_name ?? row.groupName, '未分组'),
        segment: str(row.ops_segment ?? row.segment ?? row.tier_label),
        exclusiveCommissionRateBp: num(row.exclusive_commission_rate_bp ?? row.exclusiveCommissionRateBp),
        grossResellGmvFen: gross,
        refundFen: num(row.resell_refund_fen ?? row.refund_amount_fen ?? row.refundFen, refund),
        netResellGmvFen: num(row.net_resell_gmv_fen ?? row.netResellGmvFen, gross - refund),
        orderCount: num(row.resell_order_count ?? row.order_count ?? row.orderCount),
        walletBalanceFen: num(row.wallet_balance_fen ?? row.walletBalanceFen),
        auditStatus: str(row.audit_status ?? row.auditStatus),
        effectiveStatus: str(row.effective_status ?? row.effectiveStatus ?? row.business_status ?? row.businessStatus, 'active'),
        businessStatus: str(row.business_status ?? row.businessStatus, 'active'),
    }
}

function mapAdmin(row: Record<string, unknown>): CaptainAdminRow {
    return {
        id: str(row.id),
        captainId: str(row.captain_id ?? row.captainId),
        captainName: str(row.captain_nickname ?? row.captain_name ?? row.captainName),
        adminUserId: str(row.admin_user_id ?? row.adminUserId),
        adminName: str(row.admin_nickname ?? row.admin_name ?? row.adminName ?? row.nickname),
        adminPhone: str(row.admin_phone ?? row.phone),
        inviteType: str(row.invite_type ?? row.inviteType, 'member'),
        status: str(row.status),
        permHomeManage: bool(row.perm_home_manage ?? row.permHomeManage),
        permBizData: bool(row.perm_biz_data ?? row.permBizData),
        permOrderManage: bool(row.perm_order_manage ?? row.permOrderManage),
        permActivityManage: bool(row.perm_activity_manage ?? row.permActivityManage),
        permResellData: bool(row.perm_resell_data ?? row.permResellData),
        permGroupManage: bool(row.perm_group_manage ?? row.permGroupManage),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapLeaderboard(row: Record<string, unknown>): LeaderboardPeriod {
    const tiersRaw = row.tiers ?? row.tiers_json
    let tiers: LeaderboardPeriod['tiers'] = []
    if (Array.isArray(tiersRaw)) {
        tiers = tiersRaw.map((item, idx) => {
            const t = asRecord(item)
            return {
                rank: num(t.rank ?? t.level, idx + 1),
                thresholdFen: num(t.threshold_amount_fen ?? t.threshold_fen ?? t.thresholdFen),
                rewardText: str(t.reward_desc ?? t.reward_text ?? t.rewardText ?? t.reward),
            }
        })
    } else if (typeof tiersRaw === 'string' && tiersRaw.trim()) {
        try {
            const parsed = JSON.parse(tiersRaw)
            if (Array.isArray(parsed)) {
                tiers = parsed.map((item, idx) => {
                    const t = asRecord(item)
                    return {
                        rank: num(t.tier_no ?? t.rank ?? t.level, idx + 1),
                        thresholdFen: num(t.threshold_amount_fen ?? t.threshold_fen ?? t.thresholdFen),
                        rewardText: str(t.reward_desc ?? t.reward_text ?? t.rewardText ?? t.reward),
                    }
                })
            }
        } catch {
            tiers = []
        }
    }
    return {
        id: str(row.id),
        title: str(row.title),
        supplyCaptainId: str(row.supply_captain_id ?? row.supplyCaptainId),
        supplyCaptainName: str(row.supply_captain_nickname ?? row.supply_captain_name ?? row.supplyCaptainName),
        startTime: str(row.start_time ?? row.startTime),
        endTime: str(row.end_time ?? row.endTime),
        rewardWechatId: str(row.reward_wechat_id ?? row.rewardWechatId),
        payoutType: str(row.payout_type ?? row.payoutType, 'offline_wechat'),
        tierCount: num(row.tier_count ?? row.tierCount, tiers.length),
        participantCount: num(row.participant_count ?? row.participantCount),
        status: str(row.display_status ?? row.displayStatus ?? row.status),
        tiers,
    }
}

function mapLeaderboardEntry(row: Record<string, unknown>): LeaderboardEntry {
    return {
        rankNo: num(row.rank_no ?? row.rankNo),
        captainName: str(row.nickname ?? row.captain_name ?? row.captainName ?? row.resell_captain_name),
        netResellGmvFen: num(row.net_resell_gmv_fen ?? row.netResellGmvFen),
        orderCount: num(row.order_count ?? row.orderCount),
        matchedTier: str(row.matched_tier ?? row.matchedTier),
        redeemStatus: str(row.reward_status ?? row.redeem_status ?? row.redeemStatus),
    }
}

function mapReputation(row: Record<string, unknown>): ReputationRow {
    return {
        captainId: str(row.supply_captain_id ?? row.captain_id ?? row.captainId ?? row.id),
        captainName: str(row.nickname ?? row.captain_name ?? row.captainName),
        reputationLevel: str(row.reputation_level ?? row.reputationLevel, 'none'),
        score: num(row.avg_score ?? row.score),
        goodCount: num(row.good_count ?? row.goodCount),
        badCount: num(row.bad_count ?? row.badCount),
        commentCount: num(row.score_count ?? row.comment_count ?? row.commentCount),
        ship72hRate: num(row.ship_72h_rate ?? row.ship72hRate),
        aftersaleRate: num(row.aftersale_rate ?? row.aftersaleRate),
        status: str(row.effective_status ?? row.status ?? row.business_status, 'active'),
    }
}

function mapMember(row: Record<string, unknown>): PlatformMember {
    const tagsRaw = row.tags ?? row.tags_json
    let tags: string[] = []
    if (Array.isArray(tagsRaw)) tags = tagsRaw.map((item) => str(item)).filter(Boolean)
    else if (typeof tagsRaw === 'string' && tagsRaw.trim()) {
        try {
            const parsed = JSON.parse(tagsRaw)
            if (Array.isArray(parsed)) tags = parsed.map((item) => str(item)).filter(Boolean)
        } catch {
            tags = tagsRaw.split(',').map((item) => item.trim()).filter(Boolean)
        }
    }
    return {
        id: str(row.id ?? row.user_id),
        nickname: str(row.nickname),
        phone: str(row.phone),
        tags,
        captainId: str(row.bound_captain_id ?? row.captain_id ?? row.captainId),
        captainName: str(row.bound_captain_nickname ?? row.captain_name ?? row.captainName),
        spendFen: num(row.consume_fen ?? row.spend_fen ?? row.spendFen),
        refundFen: num(row.refund_fen ?? row.refundFen),
        orderCount: num(row.order_count ?? row.orderCount),
        isAdmin: bool(row.is_admin ?? row.isAdmin),
        isResellCaptain: bool(row.is_resell_captain ?? row.isResellCaptain),
        blocked: bool(row.blocked ?? row.is_blocked),
        lastOrderAt: str(row.last_order_at ?? row.lastOrderAt ?? row.created_at),
    }
}

function mapSupplier(row: Record<string, unknown>): PlatformSupplier {
    return {
        id: str(row.id),
        name: str(row.name ?? row.shop_name ?? row.nickname),
        boundCaptainCount: num(row.bound_captain_count ?? row.boundCaptainCount),
        settlementMode: str(row.settlement_mode ?? row.settlementMode),
        autoPush: bool(row.auto_push_enabled ?? row.auto_push ?? row.autoPush),
        status: str(row.status),
    }
}

function mapSettlement(row: Record<string, unknown>): SupplierSettlement {
    return {
        id: str(row.id),
        settlementSn: str(row.settlement_sn ?? row.settlementSn),
        supplierName: str(row.supplier_name ?? row.supplierName),
        captainName: str(row.captain_nickname ?? row.captain_name ?? row.captainName),
        purchaseCount: num(row.purchase_order_count ?? row.purchase_count ?? row.order_count ?? row.purchaseCount),
        amountFen: num(row.amount_fen ?? row.amountFen),
        feeFen: num(row.fee_fen ?? row.channel_fee_fen ?? row.feeFen),
        subsidyFen: num(row.platform_subsidy_fen ?? row.subsidy_fen ?? row.subsidyFen),
        payChannel: str(row.pay_channel ?? row.payChannel),
        status: str(row.settle_status ?? row.status),
    }
}

function mapLedger(row: Record<string, unknown>): FinanceLedger {
    return {
        id: str(row.id),
        bizType: str(row.biz_type ?? row.bizType),
        bizId: str(row.biz_id ?? row.bizId),
        userName: str(row.nickname ?? row.user_name ?? row.userName),
        amountFen: num(row.amount_fen ?? row.amountFen),
        remark: str(row.remark),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapCommission(row: Record<string, unknown>): CommissionRecord {
    return {
        id: str(row.id),
        orderId: str(row.order_id ?? row.orderId),
        commissionKind: str(row.commission_kind ?? row.commissionKind),
        beneficiaryName: str(row.beneficiary_nickname ?? row.beneficiary_name ?? row.beneficiaryName),
        amountFen: num(row.amount_fen ?? row.amountFen),
        payoutMode: str(row.payout_mode ?? row.payoutMode),
        status: str(row.status),
        refundType: str(row.refund_type ?? row.refundType),
        clawbackStatus: str(row.commission_clawback_status ?? row.clawbackStatus),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapFinanceSummary(row: Record<string, unknown>): FinanceSummary {
    const orderAmountFen = num(row.gross_gmv_fen ?? row.order_amount_fen ?? row.orderAmountFen)
    const refundAmountFen = num(row.refund_amount_fen ?? row.refundAmountFen)
    return {
        orderAmountFen,
        refundAmountFen,
        effectiveAmountFen: num(row.effective_reconciliation_fen ?? row.effective_amount_fen ?? row.effectiveAmountFen, orderAmountFen - refundAmountFen),
        selfAmountFen: num(row.self_amount_fen ?? row.selfAmountFen),
        resellAmountFen: num(row.resell_amount_fen ?? row.resellAmountFen),
        resellCommissionFen: num(row.resell_commission_fen ?? row.resellCommissionFen),
        referralCommissionFen: num(row.referral_commission_fen ?? row.referralCommissionFen),
        exclusiveCommissionFen: num(row.exclusive_commission_fen ?? row.exclusiveCommissionFen),
        feeFen: num(row.net_channel_fee_fen ?? row.channel_fee_fen ?? row.fee_fen ?? row.feeFen),
        bookedIncomeFen: num(row.booked_income_fen ?? row.bookedIncomeFen),
    }
}

function mapRisk(row: Record<string, unknown>): RiskEvent {
    return {
        id: str(row.id),
        type: str(row.category ?? row.risk_type ?? row.type),
        title: str(row.title),
        captainName: str(row.captain_nickname ?? row.captain_name ?? row.captainName),
        severity: str(row.severity, 'medium'),
        status: str(row.status),
        createdAt: str(row.created_at ?? row.createdAt),
        remark: str(row.detail ?? row.handle_remark ?? row.remark ?? row.reason),
    }
}

function mapExport(row: Record<string, unknown>): SensitiveExport {
    return {
        id: str(row.id),
        reportName: str(row.title ?? row.report_name ?? row.reportName),
        operatorName: str(row.captain_nickname ?? row.operator_name ?? row.operatorName),
        encrypted: bool(row.encrypted ?? true),
        status: str(row.status),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapSettings(row: Record<string, unknown>): PlatformSettings {
    const values = asRecord(row.values)
    const src = Object.keys(values).length ? values : row
    const commission = str(src.commission_base_mode ?? src.commission_base ?? src.commissionBase, 'paid')
    const entryMode = str(src.empower_disabled_entry_mode ?? src.captain_disable_entry_mode ?? src.captainDisableEntryMode, 'keep_and_prompt')
    return {
        goodsSourceMode: str(src.goods_source_model ?? src.goods_source_mode ?? src.goodsSourceMode, 'single_table_dual_track'),
        leaderboardPayoutType: str(src.leaderboard_payout_type ?? src.leaderboardPayoutType, 'offline_wechat'),
        commissionBase: commission === 'original' || commission === 'original_goods_amount' ? 'original_goods_amount' : 'paid_goods_amount',
        autoConfirmDays: num(src.auto_confirm_receipt_days ?? src.auto_confirm_days ?? src.autoConfirmDays, 7),
        platformCommissionRateBp: num(src.platform_commission_rate_bp ?? src.platformCommissionRateBp, 0),
        channelFeeRateBp: num(src.channel_fee_rate_bp ?? src.channelFeeRateBp, 60),
        balancePaySubsidyRateBp: num(src.balance_pay_subsidy_rate_bp ?? src.balancePaySubsidyRateBp, 60),
        captainDisableEntryMode: entryMode === 'hide' ? 'hide' : 'keep_with_hint',
    }
}

function mapRole(row: Record<string, unknown>): PlatformRole {
    const raw = row.permissions ?? row.permissions_json
    let permissions: string[] = []
    if (Array.isArray(raw)) permissions = raw.map((item) => str(item))
    else if (typeof raw === 'string' && raw.trim()) {
        try {
            const parsed = JSON.parse(raw)
            if (Array.isArray(parsed)) permissions = parsed.map((item) => str(item))
        } catch {
            permissions = []
        }
    }
    return {
        id: str(row.id),
        code: str(row.code),
        name: str(row.name),
        permissions,
        status: str(row.status, 'active'),
    }
}

function mapAdminUser(row: Record<string, unknown>): PlatformAdminUser {
    return {
        id: str(row.id),
        userId: str(row.user_id ?? row.userId),
        nickname: str(row.nickname ?? row.name),
        roleName: str(row.role_name ?? row.roleName),
        status: str(row.status, 'active'),
    }
}

export function yuanText(fen: number | null | undefined): string {
    if (fen === null || fen === undefined) return '—'
    return `¥${fenToYuan(fen).toFixed(2)}`
}

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
    const result = await platformRequest({ url: '/api/platform/dashboard/summary' })
    return mapDashboard(asRecord(result))
}

export async function fetchPlatformActivities(params: Record<string, unknown>): Promise<PageResult<PlatformActivity>> {
    const query = { ...params }
    if (query.resellMode) query.resell_attr = query.resellMode
    const result = await platformRequest({ url: '/api/platform/activities', params: cleanParams(query) })
    return pickPage(result, mapActivity)
}

export async function fetchPlatformActivityDetail(id: string): Promise<PlatformActivity> {
    const result = await platformRequest({ url: `/api/platform/activities/${id}` })
    return mapActivity(asRecord(result))
}

export async function governPlatformActivity(id: string, action: 'pin' | 'offline' | 'hide' | 'unhide') {
    const mapped = action === 'hide' ? 'mark_evaluation' : action === 'unhide' ? 'unmark_evaluation' : action
    return platformRequest({ url: `/api/platform/activities/${id}/govern`, method: 'POST', data: { action: mapped } })
}

export async function fetchPlatformGoods(params: Record<string, unknown>): Promise<PageResult<PlatformGoods>> {
    const result = await platformRequest({ url: '/api/platform/goods', params: cleanParams(params) })
    return pickPage(result, mapGoods)
}

export async function auditPlatformGoods(id: string, action: 'approve' | 'reject', remark = '') {
    return platformRequest({
        url: `/api/platform/goods/${id}/audit`,
        method: 'POST',
        data: { action, remark, audit_remark: remark },
    })
}

export async function updatePlatformGoods(id: string, payload: Record<string, unknown>) {
    return platformRequest({ url: `/api/platform/goods/${id}/pricing`, method: 'PATCH', data: payload })
}

export async function shelfPlatformGoods(id: string, onSale: boolean) {
    return platformRequest({ url: `/api/platform/goods/${id}/shelf`, method: 'POST', data: { status: onSale ? 1 : 2 } })
}

export async function batchPlatformGoods(payload: Record<string, unknown>) {
    return platformRequest({ url: '/api/platform/goods/batch-action', method: 'POST', data: payload })
}

export async function fetchPlatformCategories(params: Record<string, unknown> = {}): Promise<PageResult<PlatformCategory>> {
    const result = await platformRequest({ url: '/api/platform/goods/categories', params: cleanParams(params) })
    return pickPage(result, mapCategory)
}

export async function savePlatformCategory(payload: Record<string, unknown>, id?: string) {
    if (id) return platformRequest({ url: `/api/platform/goods/categories/${id}`, method: 'PUT', data: payload })
    return platformRequest({ url: '/api/platform/goods/categories', method: 'POST', data: payload })
}

export async function fetchPlatformVerifications(params: Record<string, unknown>): Promise<PageResult<PlatformVerification>> {
    const query = { ...params }
    if (query.tab === 'pending') query.status = 'pending'
    else if (query.tab === 'partial') query.status = 'partial'
    else if (query.tab === 'done') query.status = 'verified'
    const result = await platformRequest({ url: '/api/platform/verifications', params: cleanParams(query) })
    return pickPage(result, mapVerification)
}

export async function verifyPlatformRecord(id: string, quantity = 1) {
    return platformRequest({ url: `/api/platform/verifications/${id}/verify`, method: 'POST', data: { times: quantity } })
}

export async function reversePlatformVerification(id: string) {
    return platformRequest({ url: `/api/platform/verifications/${id}/reverse`, method: 'POST', data: {} })
}

export async function fetchPlatformDelivery(params: Record<string, unknown>): Promise<PageResult<PlatformDelivery>> {
    const query = { ...params }
    if (query.risk_flag === 'presale_overdue') {
        query.presale = '1'
        query.overdue = '1'
    } else if (query.risk_flag === 'high_verify_low_confirm') {
        query.overdue = '1'
    }
    const result = await platformRequest({ url: '/api/platform/fulfillment/shipments', params: cleanParams(query) })
    return pickPage(result, mapDelivery)
}

export async function fetchPlatformCaptains(params: Record<string, unknown>): Promise<PageResult<PlatformCaptain>> {
    const view = str(params.view)
    const url = view === 'supply' ? '/api/platform/captains/supply' : view === 'resell' ? '/api/platform/captains/resell' : '/api/platform/captains'
    const result = await platformRequest({ url, params: cleanParams(params) })
    return pickPage(result, mapCaptain)
}

export async function fetchPlatformCaptainDetail(id: string): Promise<PlatformCaptain> {
    const result = await platformRequest({ url: `/api/platform/captains/${id}` })
    return mapCaptain(asRecord(result))
}

export async function empowerPlatformCaptain(id: string, payload: Record<string, unknown>) {
    return platformRequest({ url: `/api/platform/captains/${id}/empower`, method: 'PATCH', data: payload })
}

export async function auditPlatformCaptain(id: string, action: string) {
    return platformRequest({ url: `/api/platform/captains/${id}/audit`, method: 'POST', data: { action } })
}

export async function fetchResellRelations(params: Record<string, unknown>): Promise<PageResult<ResellRelation>> {
    const query = { ...params }
    const segment = normalizeResellSegment(str(query.segment || query.ops_segment))
    if (segment) {
        query.ops_segment = segment
        query.segment = segment
    }
    const result = await platformRequest({ url: '/api/platform/resell/relations', params: cleanParams(query) })
    return pickPage(result, mapRelation)
}

export async function auditResellRelation(id: string, action: string) {
    const mapped = action === 'approved' || action === 'approve'
        ? 'approve'
        : action === 'rejected' || action === 'reject'
            ? 'reject'
            : action === 'blocked' || action === 'block'
                ? 'block'
                : action
    return platformRequest({ url: `/api/platform/resell/relations/${id}/audit`, method: 'POST', data: { action: mapped } })
}

export async function fetchResellGroups(params: Record<string, unknown> = {}): Promise<Array<{ id: string; name: string; supplyCaptainId: string }>> {
    const result = await platformRequest({ url: '/api/platform/resell/groups', params: cleanParams(params) })
    return pickPage(result, (row) => ({
        id: str(row.id),
        name: str(row.name),
        supplyCaptainId: str(row.supply_captain_id ?? row.supplyCaptainId),
    })).list
}

async function resolveResellGroupId(supplyCaptainId: string, groupName: string, groupId?: unknown): Promise<number> {
    if (groupId !== undefined && groupId !== null && String(groupId) !== '') return Number(groupId) || 0
    const name = str(groupName)
    if (!name || name === '未分组') return 0
    if (!supplyCaptainId) throw new Error('缺少供货团长 ID，无法调整分组')
    const groups = await fetchResellGroups({ supply_captain_id: supplyCaptainId })
    const matched = groups.find((item) => item.name === name)
    if (matched) return Number(matched.id) || 0
    const created = asRecord(await platformRequest({
        url: '/api/platform/resell/groups',
        method: 'POST',
        data: { supply_captain_id: Number(supplyCaptainId), name },
    }))
    const createdId = num(created.id)
    if (!createdId) throw new Error('分组创建失败')
    return createdId
}

export async function updateResellRelation(id: string, payload: Record<string, unknown>) {
    const hasCommission = payload.exclusive_commission_rate_bp !== undefined
    const hasGroup = payload.group_id !== undefined || payload.group_name !== undefined
    if (!hasCommission && !hasGroup) {
        return auditResellRelation(id, str(payload.audit_status || 'block'))
    }
    if (hasCommission) {
        await platformRequest({
            url: '/api/platform/resell/exclusive-commission/batch',
            method: 'POST',
            data: {
                relation_ids: [Number(id)],
                exclusive_commission_rate_bp: payload.exclusive_commission_rate_bp,
                exclusive_commission_fen: payload.exclusive_commission_fen ?? 0,
            },
        })
    }
    if (hasGroup) {
        const groupId = await resolveResellGroupId(str(payload.supply_captain_id), str(payload.group_name), payload.group_id)
        await platformRequest({
            url: `/api/platform/resell/relations/${id}/group`,
            method: 'PATCH',
            data: { group_id: groupId },
        })
    }
}

export async function fetchCaptainAdmins(params: Record<string, unknown>): Promise<PageResult<CaptainAdminRow>> {
    const result = await platformRequest({ url: '/api/platform/captain-admins', params: cleanParams(params) })
    return pickPage(result, mapAdmin)
}

export async function fetchCaptainAdminAuditLogs(params: Record<string, unknown> = {}) {
    const result = await platformRequest({ url: '/api/platform/captain-admins/audit-logs', params: cleanParams(params) })
    return pickPage(result, (row) => row)
}

export async function updateCaptainAdminPerms(id: string, payload: Record<string, unknown>) {
    return platformRequest({ url: `/api/platform/captain-admins/${id}/permissions`, method: 'PATCH', data: payload })
}

export async function fetchLeaderboards(params: Record<string, unknown>): Promise<PageResult<LeaderboardPeriod>> {
    const result = await platformRequest({ url: '/api/platform/resell/leaderboards', params: cleanParams(params) })
    return pickPage(result, mapLeaderboard)
}

export async function saveLeaderboard(payload: Record<string, unknown>, id?: string) {
    if (id) return platformRequest({ url: `/api/platform/resell/leaderboards/${id}`, method: 'PUT', data: payload })
    return platformRequest({ url: '/api/platform/resell/leaderboards', method: 'POST', data: payload })
}

export async function fetchLeaderboardEntries(id: string): Promise<LeaderboardEntry[]> {
    const result = await platformRequest<Record<string, unknown>>({ url: `/api/platform/resell/leaderboards/${id}/ranking` })
    const ranking = Array.isArray(result?.ranking) ? result.ranking : asList(result)
    return ranking.map((item) => mapLeaderboardEntry(asRecord(item)))
}

export async function endLeaderboard(id: string) {
    return platformRequest({ url: `/api/platform/resell/leaderboards/${id}/end`, method: 'POST', data: {} })
}

export async function fetchReputation(params: Record<string, unknown>): Promise<PageResult<ReputationRow>> {
    const result = await platformRequest({ url: '/api/platform/resell/reputation', params: cleanParams(params) })
    return pickPage(result, mapReputation)
}

export async function fetchReputationScores(params: Record<string, unknown> = {}) {
    const result = await platformRequest({ url: '/api/platform/resell/scores', params: cleanParams(params) })
    return pickPage(result, (row) => row)
}

export async function governReputation(captainId: string, action: string) {
    return platformRequest({
        url: `/api/platform/captains/${captainId}/empower`,
        method: 'PATCH',
        data: { business_status: action === 'freeze' ? 'risk_frozen' : 'active' },
    })
}

export async function fetchPlatformMembers(params: Record<string, unknown>): Promise<PageResult<PlatformMember>> {
    const result = await platformRequest({ url: '/api/platform/members', params: cleanParams(params) })
    return pickPage(result, mapMember)
}

export async function operatePlatformMember(
    id: string,
    action: 'set-admin' | 'set-resell-captain' | 'block' | 'unblock',
    captainId = '',
) {
    if (action === 'block' || action === 'unblock') {
        return platformRequest({
            url: `/api/platform/members/${id}/block`,
            method: 'POST',
            data: { captain_id: captainId ? Number(captainId) : 0, action, blocked: action === 'block' },
        })
    }
    return platformRequest({
        url: `/api/platform/members/${id}/${action}`,
        method: 'POST',
        data: {
            captain_id: captainId ? Number(captainId) : undefined,
            supply_captain_id: captainId ? Number(captainId) : undefined,
        },
    })
}

export async function fetchPlatformSuppliers(params: Record<string, unknown>): Promise<PageResult<PlatformSupplier>> {
    const result = await platformRequest({ url: '/api/platform/suppliers', params: cleanParams(params) })
    return pickPage(result, mapSupplier)
}

export async function fetchSupplierSettlements(params: Record<string, unknown>): Promise<PageResult<SupplierSettlement>> {
    const result = await platformRequest({ url: '/api/platform/supplier-settlements', params: cleanParams(params) })
    return pickPage(result, mapSettlement)
}

export async function transitionSupplierSettlement(id: string, action: string) {
    return platformRequest({
        url: `/api/platform/supplier-settlements/${id}/status`,
        method: 'POST',
        data: { action },
    })
}

export async function fetchFinanceSummary(): Promise<FinanceSummary> {
    const result = await platformRequest({ url: '/api/platform/finance/reconciliation' })
    return mapFinanceSummary(asRecord(result))
}

export async function fetchFinanceLedgers(params: Record<string, unknown>): Promise<PageResult<FinanceLedger>> {
    const result = await platformRequest({ url: '/api/platform/finance/ledgers', params: cleanParams(params) })
    return pickPage(result, mapLedger)
}

export async function fetchCommissionRecords(params: Record<string, unknown>): Promise<PageResult<CommissionRecord>> {
    const result = await platformRequest({ url: '/api/platform/resell/commissions', params: cleanParams(params) })
    return pickPage(result, mapCommission)
}

export async function clawbackCommission(_id: string) {
    throw new Error('平台端 v1 佣金回退走售后退款链路，当前无独立扣回接口')
}

export async function fetchRiskEvents(params: Record<string, unknown>): Promise<PageResult<RiskEvent>> {
    const result = await platformRequest({ url: '/api/platform/compliance', params: cleanParams(params) })
    return pickPage(result, mapRisk)
}

export async function updateRiskEvent(id: string, status: string) {
    const action = status === 'resolved' ? 'resolve' : status === 'processing' ? 'process' : status
    return platformRequest({ url: `/api/platform/compliance/${id}/handle`, method: 'POST', data: { action } })
}

export async function fetchSensitiveExports(params: Record<string, unknown>): Promise<PageResult<SensitiveExport>> {
    const result = await platformRequest({
        url: '/api/platform/compliance',
        params: cleanParams({ ...params, category: 'sensitive_export' }),
    })
    return pickPage(result, mapExport)
}

export async function fetchPlatformSettings(): Promise<PlatformSettings> {
    const result = await platformRequest({ url: '/api/platform/settings' })
    return mapSettings(asRecord(result))
}

export async function savePlatformSettings(payload: PlatformSettings) {
    return platformRequest({
        url: '/api/platform/settings',
        method: 'PUT',
        data: {
            goods_source_model: payload.goodsSourceMode,
            leaderboard_payout_type: payload.leaderboardPayoutType === 'wallet' ? 'platform_balance' : payload.leaderboardPayoutType,
            commission_base_mode: payload.commissionBase === 'original_goods_amount' ? 'original' : 'paid',
            auto_confirm_receipt_days: payload.autoConfirmDays,
            platform_commission_rate_bp: payload.platformCommissionRateBp,
            channel_fee_rate_bp: payload.channelFeeRateBp,
            balance_pay_subsidy_rate_bp: payload.balancePaySubsidyRateBp,
            empower_disabled_entry_mode: payload.captainDisableEntryMode === 'hide' ? 'hide' : 'keep_and_prompt',
        },
    })
}

export async function fetchPlatformRoles(): Promise<PlatformRole[]> {
    const result = await platformRequest({ url: '/api/platform/roles' })
    return pickPage(result, mapRole).list
}

export async function savePlatformRole(payload: Record<string, unknown>, id?: string) {
    if (id) return platformRequest({ url: `/api/platform/roles/${id}`, method: 'PUT', data: payload })
    return platformRequest({ url: '/api/platform/roles', method: 'POST', data: payload })
}

export async function fetchPlatformAdminUsers(): Promise<PlatformAdminUser[]> {
    const result = await platformRequest({ url: '/api/platform/admins' })
    return pickPage(result, mapAdminUser).list
}

export async function fetchSupplySettings(supplyCaptainId: string) {
    return platformRequest({
        url: `/api/platform/captains/${supplyCaptainId}/settings`,
    })
}

function mapDebt(row: Record<string, unknown>): FinanceDebtRow {
    return {
        userId: str(row.user_id ?? row.userId ?? row.captain_id ?? row.id),
        nickname: str(row.nickname ?? row.captain_name ?? row.captainName ?? row.user_name),
        debtFen: num(row.debt_fen ?? row.debtFen),
        frozenBalanceFen: num(row.frozen_balance_fen ?? row.frozenBalanceFen),
        availableBalanceFen: num(row.available_balance_fen ?? row.availableBalanceFen),
        withdrawBlocked: bool(row.withdraw_blocked ?? row.withdrawBlocked),
    }
}

function mapWithdraw(row: Record<string, unknown>): PlatformWithdraw {
    return {
        id: str(row.id),
        userId: str(row.user_id ?? row.userId),
        nickname: str(row.nickname ?? row.captain_name ?? row.user_name),
        amountFen: num(row.amount_fen ?? row.amountFen),
        statusCode: normalizeWithdrawStatus(row.status_code ?? row.statusCode ?? row.status),
        reviewedBy: str(row.reviewed_by ?? row.reviewedBy),
        reviewerName: str(row.reviewer_name ?? row.reviewed_by_name ?? row.reviewerName ?? row.reviewed_by),
        reviewedAt: str(row.reviewed_at ?? row.reviewedAt),
        payoutBy: str(row.payout_by ?? row.payoutBy),
        payoutName: str(row.payout_name ?? row.payout_by_name ?? row.payoutName ?? row.payout_by),
        payoutAt: str(row.payout_at ?? row.payoutAt),
        payoutRef: str(row.payout_ref ?? row.payoutRef),
        failReason: str(row.fail_reason ?? row.failReason),
        closeReason: str(row.close_reason ?? row.closeReason),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapPaymentConfig(row: Record<string, unknown>): PaymentConfig {
    return {
        mchId: str(row.mch_id ?? row.mchId),
        appid: str(row.appid ?? row.app_id),
        serialNo: str(row.serial_no ?? row.serialNo),
        platformSerialNo: str(row.platform_serial_no ?? row.platformSerialNo),
        notifyUrl: str(row.notify_url ?? row.notifyUrl),
        refundNotifyUrl: str(row.refund_notify_url ?? row.refundNotifyUrl),
        mode: str(row.mode, 'mock'),
        enabled: bool(row.enabled),
        apiV3KeyConfigured: bool(row.api_v3_key_configured ?? row.apiV3KeyConfigured),
        privateKeyConfigured: bool(row.private_key_configured ?? row.privateKeyConfigured),
        platformCertConfigured: bool(row.platform_cert_configured ?? row.platformCertConfigured),
    }
}

function mapPaymentOrder(row: Record<string, unknown>): PaymentOrderRow {
    return {
        id: str(row.id),
        orderId: str(row.order_id ?? row.orderId),
        orderSn: str(row.order_sn ?? row.orderSn),
        outTradeNo: str(row.out_trade_no ?? row.outTradeNo),
        transactionId: str(row.transaction_id ?? row.transactionId),
        amountFen: num(row.amount_fen ?? row.paid_amount_fen ?? row.amountFen),
        status: str(row.status_code ?? row.status),
        paidAt: str(row.paid_at ?? row.paidAt),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapPaymentRefund(row: Record<string, unknown>): PaymentRefundRow {
    return {
        id: str(row.id),
        orderId: str(row.order_id ?? row.orderId),
        orderSn: str(row.order_sn ?? row.orderSn),
        refundSn: str(row.refund_sn ?? row.out_refund_no ?? row.refundSn ?? row.id),
        amountFen: num(row.refund_amount_fen ?? row.amount_fen ?? row.amountFen),
        status: str(row.status_code ?? row.status),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapReconcileBatch(row: Record<string, unknown>): ReconcileBatch {
    return {
        id: str(row.id),
        billDate: str(row.bill_date ?? row.billDate),
        billType: str(row.bill_type ?? row.billType),
        status: str(row.status),
        totalCount: num(row.total_count ?? row.totalCount ?? row.row_count),
        diffCount: num(row.diff_count ?? row.diffCount),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapReconcileDiff(row: Record<string, unknown>): ReconcileDiff {
    return {
        id: str(row.id),
        batchId: str(row.batch_id ?? row.batchId),
        diffType: str(row.diff_type ?? row.diffType),
        orderSn: str(row.order_sn ?? row.orderSn ?? row.out_trade_no),
        localAmountFen: num(row.local_amount_fen ?? row.localAmountFen),
        remoteAmountFen: num(row.remote_amount_fen ?? row.channel_amount_fen ?? row.remoteAmountFen),
        status: str(row.status ?? row.handle_status),
        remark: str(row.remark ?? row.handle_remark),
    }
}

export async function fetchFinanceDebts(params: Record<string, unknown> = {}): Promise<PageResult<FinanceDebtRow>> {
    const result = await platformRequest({ url: '/api/platform/finance/debts', params: cleanParams(params) })
    return pickPage(result, mapDebt)
}

export async function unfreezeDueSettlements(): Promise<UnfreezeDueResult> {
    const result = asRecord(await platformRequest({ url: '/api/platform/settlements/unfreeze-due', method: 'POST', data: {} }))
    return {
        unlockedCount: num(result.unlocked_count ?? result.unlockedCount),
        unlockedAmountFen: num(result.unlocked_amount_fen ?? result.unlockedAmountFen),
        debtOffsetFen: num(result.debt_offset_fen ?? result.debtOffsetFen),
    }
}

export async function forceRefundPlatformOrder(
    orderId: string,
    payload: { refund_amount_fen?: number; refund_mode?: string; reason: string },
): Promise<ForceRefundResult> {
    const result = asRecord(await platformRequest({
        url: `/api/platform/orders/${orderId}/force-refund`,
        method: 'POST',
        data: payload,
    }))
    const debts = asList(result.debt_created ?? result.debtCreated).map((item) => {
        const row = asRecord(item)
        return { userId: str(row.user_id ?? row.userId), debtFen: num(row.debt_fen ?? row.debtFen) }
    })
    return {
        refundAmountFen: num(result.refund_amount_fen ?? result.refundAmountFen),
        debtCreated: debts,
    }
}

export async function confirmPlatformReceipt(orderId: string) {
    return platformRequest({ url: `/api/platform/orders/${orderId}/confirm-receipt`, method: 'POST', data: {} })
}

export async function fetchPlatformWithdraws(params: Record<string, unknown> = {}): Promise<PageResult<PlatformWithdraw>> {
    const result = await platformRequest({ url: '/api/platform/withdraws', params: cleanParams(params) })
    return pickPage(result, mapWithdraw)
}

export async function reviewPlatformWithdraw(id: string, action: 'approve' | 'reject', remark = '') {
    return platformRequest({
        url: `/api/platform/withdraws/${id}/review`,
        method: 'POST',
        data: { action, remark },
    })
}

export async function closePlatformWithdraw(id: string, closeReason: string) {
    return platformRequest({
        url: `/api/platform/withdraws/${id}/close`,
        method: 'POST',
        data: { close_reason: closeReason },
    })
}

export async function confirmPlatformWithdrawPayout(id: string, payoutRef: string) {
    return platformRequest({
        url: `/api/platform/withdraws/${id}/payout-confirm`,
        method: 'POST',
        data: { payout_ref: payoutRef },
    })
}

export async function failPlatformWithdrawPayout(id: string, failReason: string) {
    return platformRequest({
        url: `/api/platform/withdraws/${id}/payout-fail`,
        method: 'POST',
        data: { fail_reason: failReason },
    })
}

export async function fetchPaymentConfig(): Promise<PaymentConfig> {
    const result = await platformRequest({ url: '/api/platform/payments/config' })
    return mapPaymentConfig(asRecord(result))
}

export async function savePaymentConfig(payload: PaymentConfig) {
    return platformRequest({
        url: '/api/platform/payments/config',
        method: 'PUT',
        data: {
            mch_id: payload.mchId,
            appid: payload.appid,
            serial_no: payload.serialNo,
            platform_serial_no: payload.platformSerialNo,
            notify_url: payload.notifyUrl,
            refund_notify_url: payload.refundNotifyUrl,
            mode: payload.mode,
            enabled: payload.enabled,
        },
    })
}

export async function fetchPaymentOrders(params: Record<string, unknown> = {}): Promise<PageResult<PaymentOrderRow>> {
    const result = await platformRequest({ url: '/api/platform/payments/orders', params: cleanParams(params) })
    return pickPage(result, mapPaymentOrder)
}

export async function mockPaymentNotify(payload: Record<string, unknown>) {
    return platformRequest({ url: '/api/platform/payments/mock/notify', method: 'POST', data: payload })
}

export async function fetchPaymentRefunds(params: Record<string, unknown> = {}): Promise<PageResult<PaymentRefundRow>> {
    const result = await platformRequest({ url: '/api/platform/payments/refunds', params: cleanParams(params) })
    return pickPage(result, mapPaymentRefund)
}

export async function fetchReconcileBatches(params: Record<string, unknown> = {}): Promise<PageResult<ReconcileBatch>> {
    const result = await platformRequest({ url: '/api/platform/payments/reconcile/batches', params: cleanParams(params) })
    return pickPage(result, mapReconcileBatch)
}

export async function importReconcileBill(payload: Record<string, unknown>) {
    return platformRequest({ url: '/api/platform/payments/reconcile/import', method: 'POST', data: payload })
}

export async function syncWechatReconcileBill(payload: Record<string, unknown> = {}) {
    return platformRequest({ url: '/api/platform/payments/reconcile/sync', method: 'POST', data: payload })
}

export async function fetchReconcileDiffs(batchId: string, params: Record<string, unknown> = {}): Promise<PageResult<ReconcileDiff>> {
    const result = await platformRequest({
        url: `/api/platform/payments/reconcile/batches/${batchId}/diffs`,
        params: cleanParams(params),
    })
    return pickPage(result, mapReconcileDiff)
}

export async function handleReconcileItem(id: string, payload: Record<string, unknown> = {}) {
    return platformRequest({
        url: `/api/platform/payments/reconcile/items/${id}/handle`,
        method: 'POST',
        data: payload,
    })
}
