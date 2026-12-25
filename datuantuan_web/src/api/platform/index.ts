import { fenToYuan } from '@/api/dtt/money'
import {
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
    ReputationRow,
    ResellRelation,
    RiskEvent,
    SensitiveExport,
    SupplierSettlement,
} from './types'

export type { PageResult }

function mapDashboard(row: Record<string, unknown>): DashboardSummary {
    return {
        gmvFen: num(row.gmv_fen ?? row.gmvFen),
        selfGmvFen: num(row.self_gmv_fen ?? row.selfGmvFen),
        resellGmvFen: num(row.resell_gmv_fen ?? row.resellGmvFen),
        activityCount: num(row.activity_count ?? row.activityCount),
        supplyCaptainCount: num(row.supply_captain_count ?? row.supplyCaptainCount),
        resellCaptainCount: num(row.resell_captain_count ?? row.resellCaptainCount),
        pendingGoodsCount: num(row.pending_goods_count ?? row.pendingGoodsCount),
        pendingCaptainCount: num(row.pending_captain_count ?? row.pendingCaptainCount),
        pendingRiskCount: num(row.pending_risk_count ?? row.pendingRiskCount),
        pendingSettlementCount: num(row.pending_settlement_count ?? row.pendingSettlementCount),
        lowStockCount: num(row.low_stock_count ?? row.lowStockCount),
        pendingAftersaleCount: num(row.pending_aftersale_count ?? row.pendingAftersaleCount),
    }
}

function mapActivity(row: Record<string, unknown>): PlatformActivity {
    return {
        id: str(row.id),
        title: str(row.title),
        coverUrl: str(row.cover_url ?? row.coverUrl),
        captainId: str(row.captain_id ?? row.captainId),
        captainName: str(row.captain_name ?? row.captainName ?? row.shop_name),
        activityType: str(row.activity_type ?? row.activityType, 'normal'),
        resellMode: str(row.resell_mode ?? row.resellMode, 'none'),
        status: str(row.status_text ?? row.status),
        pinned: bool(row.pinned ?? row.is_pinned),
        hidden: bool(row.hidden ?? row.is_hidden),
        evaluation: str(row.activity_type ?? row.activityType) === 'evaluation' || bool(row.evaluation),
        orderCount: num(row.order_count ?? row.orderCount),
        gmvFen: num(row.gmv_fen ?? row.gmvFen),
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
        ownerName: str(row.owner_name ?? row.ownerName ?? row.captain_name ?? row.supplier_name),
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
        verificationSn: str(row.verification_sn ?? row.verificationSn ?? row.id),
        orderSn: str(row.order_sn ?? row.orderSn),
        goodsTitle: str(row.goods_title ?? row.goodsTitle),
        memberName: str(row.member_name ?? row.memberName ?? row.buyer_nickname),
        captainName: str(row.captain_name ?? row.captainName),
        pickupPoint: str(row.pickup_point ?? row.pickupPoint),
        requiredQty: num(row.required_qty ?? row.requiredQty ?? row.quantity, 1),
        verifiedQty: num(row.verified_qty ?? row.verifiedQty),
        verifierName: str(row.verifier_name ?? row.verifierName),
        verifiedAt: str(row.verified_at ?? row.verifiedAt),
        status: str(row.status_text ?? row.status),
        reverseStatus: num(row.reverse_status ?? row.reverseStatus),
    }
}

function mapDelivery(row: Record<string, unknown>): PlatformDelivery {
    return {
        id: str(row.id),
        orderSn: str(row.order_sn ?? row.orderSn),
        activityTitle: str(row.activity_title ?? row.activityTitle),
        captainName: str(row.captain_name ?? row.captainName),
        expressNo: str(row.express_no ?? row.expressNo),
        shipStatus: str(row.ship_status ?? row.shipStatus ?? row.status),
        shippedAt: str(row.shipped_at ?? row.shippedAt),
        confirmReceiptAt: str(row.confirm_receipt_at ?? row.confirmReceiptAt),
        verifiedRate: num(row.verified_rate ?? row.verifiedRate),
        confirmRate: num(row.confirm_rate ?? row.confirmRate),
        riskFlag: str(row.risk_flag ?? row.riskFlag),
        activityType: str(row.activity_type ?? row.activityType),
        deliveryDays: num(row.delivery_days ?? row.deliveryDays),
    }
}

function mapCaptain(row: Record<string, unknown>): PlatformCaptain {
    return {
        id: str(row.id ?? row.user_id),
        nickname: str(row.nickname ?? row.captain_name),
        avatarUrl: str(row.avatar_url ?? row.avatarUrl),
        phone: str(row.phone),
        groupName: str(row.group_name ?? row.groupName, '未分组'),
        businessStatus: str(row.business_status ?? row.businessStatus, 'active'),
        auditStatus: str(row.audit_status ?? row.auditStatus, 'approved'),
        enablePcAdmin: bool(row.enable_pc_admin ?? row.enablePcAdmin),
        enableSelfGoods: bool(row.enable_self_goods ?? row.enableSelfGoods),
        enableCostPriceVisible: bool(row.enable_cost_price_visible ?? row.enableCostPriceVisible),
        isSupplyCaptain: bool(row.is_supply_captain ?? row.isSupplyCaptain),
        isResellCaptain: bool(row.is_resell_captain ?? row.isResellCaptain),
        enablePresale: bool(row.enable_presale ?? row.enablePresale),
        enableShopResell: bool(row.enable_shop_resell ?? row.shop_resell_enabled ?? row.enableShopResell),
        resellCaptainCount: num(row.resell_captain_count ?? row.resellCaptainCount),
        grossResellGmvFen: num(row.gross_resell_gmv_fen ?? row.grossResellGmvFen ?? row.resell_gmv_fen),
        netResellGmvFen: num(row.net_resell_gmv_fen ?? row.netResellGmvFen),
        ship72hRate: num(row.ship_72h_rate ?? row.ship72hRate),
        aftersaleRate: num(row.aftersale_rate ?? row.aftersaleRate),
        reputationLevel: str(row.reputation_level ?? row.reputationLevel, 'none'),
        lastOpenedAt: str(row.last_opened_at ?? row.lastOpenedAt ?? row.updated_at),
    }
}

function mapRelation(row: Record<string, unknown>): ResellRelation {
    const gross = num(row.gross_resell_gmv_fen ?? row.grossResellGmvFen)
    const refund = num(row.refund_amount_fen ?? row.refundFen)
    return {
        id: str(row.id),
        resellCaptainId: str(row.resell_captain_id ?? row.resellCaptainId),
        resellCaptainName: str(row.resell_captain_name ?? row.resellCaptainName),
        supplyCaptainId: str(row.supply_captain_id ?? row.supplyCaptainId),
        supplyCaptainName: str(row.supply_captain_name ?? row.supplyCaptainName),
        groupName: str(row.group_name ?? row.groupName, '未分组'),
        segment: str(row.segment ?? row.tier_label),
        exclusiveCommissionRateBp: num(row.exclusive_commission_rate_bp ?? row.exclusiveCommissionRateBp),
        grossResellGmvFen: gross,
        refundFen: refund,
        netResellGmvFen: num(row.net_resell_gmv_fen ?? row.netResellGmvFen, gross - refund),
        orderCount: num(row.order_count ?? row.orderCount),
        walletBalanceFen: num(row.wallet_balance_fen ?? row.walletBalanceFen),
        auditStatus: str(row.audit_status ?? row.auditStatus),
    }
}

function mapAdmin(row: Record<string, unknown>): CaptainAdminRow {
    return {
        id: str(row.id),
        captainId: str(row.captain_id ?? row.captainId),
        captainName: str(row.captain_name ?? row.captainName),
        adminUserId: str(row.admin_user_id ?? row.adminUserId),
        adminName: str(row.admin_name ?? row.adminName ?? row.nickname),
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
                thresholdFen: num(t.threshold_fen ?? t.thresholdFen),
                rewardText: str(t.reward_text ?? t.rewardText ?? t.reward),
            }
        })
    } else if (typeof tiersRaw === 'string' && tiersRaw.trim()) {
        try {
            const parsed = JSON.parse(tiersRaw)
            if (Array.isArray(parsed)) {
                tiers = parsed.map((item, idx) => {
                    const t = asRecord(item)
                    return {
                        rank: num(t.rank ?? t.level, idx + 1),
                        thresholdFen: num(t.threshold_fen ?? t.thresholdFen),
                        rewardText: str(t.reward_text ?? t.rewardText ?? t.reward),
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
        supplyCaptainName: str(row.supply_captain_name ?? row.supplyCaptainName),
        startTime: str(row.start_time ?? row.startTime),
        endTime: str(row.end_time ?? row.endTime),
        rewardWechatId: str(row.reward_wechat_id ?? row.rewardWechatId),
        payoutType: str(row.payout_type ?? row.payoutType, 'offline_wechat'),
        tierCount: num(row.tier_count ?? row.tierCount, tiers.length),
        participantCount: num(row.participant_count ?? row.participantCount),
        status: str(row.status),
        tiers,
    }
}

function mapLeaderboardEntry(row: Record<string, unknown>): LeaderboardEntry {
    return {
        rankNo: num(row.rank_no ?? row.rankNo),
        captainName: str(row.captain_name ?? row.captainName ?? row.resell_captain_name),
        netResellGmvFen: num(row.net_resell_gmv_fen ?? row.netResellGmvFen),
        orderCount: num(row.order_count ?? row.orderCount),
        matchedTier: str(row.matched_tier ?? row.matchedTier),
        redeemStatus: str(row.redeem_status ?? row.redeemStatus),
    }
}

function mapReputation(row: Record<string, unknown>): ReputationRow {
    return {
        captainId: str(row.captain_id ?? row.captainId ?? row.id),
        captainName: str(row.captain_name ?? row.captainName ?? row.nickname),
        reputationLevel: str(row.reputation_level ?? row.reputationLevel, 'none'),
        score: num(row.score),
        goodCount: num(row.good_count ?? row.goodCount),
        badCount: num(row.bad_count ?? row.badCount),
        commentCount: num(row.comment_count ?? row.commentCount),
        ship72hRate: num(row.ship_72h_rate ?? row.ship72hRate),
        aftersaleRate: num(row.aftersale_rate ?? row.aftersaleRate),
        status: str(row.status, 'normal'),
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
        captainId: str(row.captain_id ?? row.captainId),
        captainName: str(row.captain_name ?? row.captainName),
        spendFen: num(row.spend_fen ?? row.spendFen),
        refundFen: num(row.refund_fen ?? row.refundFen),
        orderCount: num(row.order_count ?? row.orderCount),
        isAdmin: bool(row.is_admin ?? row.isAdmin),
        isResellCaptain: bool(row.is_resell_captain ?? row.isResellCaptain),
        blocked: bool(row.blocked ?? row.is_blocked),
        lastOrderAt: str(row.last_order_at ?? row.lastOrderAt),
    }
}

function mapSupplier(row: Record<string, unknown>): PlatformSupplier {
    return {
        id: str(row.id),
        name: str(row.name ?? row.shop_name ?? row.nickname),
        boundCaptainCount: num(row.bound_captain_count ?? row.boundCaptainCount),
        settlementMode: str(row.settlement_mode ?? row.settlementMode),
        autoPush: bool(row.auto_push ?? row.autoPush),
        status: str(row.status),
    }
}

function mapSettlement(row: Record<string, unknown>): SupplierSettlement {
    return {
        id: str(row.id),
        settlementSn: str(row.settlement_sn ?? row.settlementSn),
        supplierName: str(row.supplier_name ?? row.supplierName),
        captainName: str(row.captain_name ?? row.captainName),
        purchaseCount: num(row.purchase_count ?? row.order_count ?? row.purchaseCount),
        amountFen: num(row.amount_fen ?? row.amountFen),
        feeFen: num(row.fee_fen ?? row.feeFen),
        subsidyFen: num(row.subsidy_fen ?? row.subsidyFen),
        payChannel: str(row.pay_channel ?? row.payChannel),
        status: str(row.status),
    }
}

function mapLedger(row: Record<string, unknown>): FinanceLedger {
    return {
        id: str(row.id),
        bizType: str(row.biz_type ?? row.bizType),
        bizId: str(row.biz_id ?? row.bizId),
        userName: str(row.user_name ?? row.userName ?? row.nickname),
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
        beneficiaryName: str(row.beneficiary_name ?? row.beneficiaryName),
        amountFen: num(row.amount_fen ?? row.amountFen),
        payoutMode: str(row.payout_mode ?? row.payoutMode),
        status: str(row.status),
        refundType: str(row.refund_type ?? row.refundType),
        clawbackStatus: str(row.commission_clawback_status ?? row.clawbackStatus),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapFinanceSummary(row: Record<string, unknown>): FinanceSummary {
    const orderAmountFen = num(row.order_amount_fen ?? row.orderAmountFen)
    const refundAmountFen = num(row.refund_amount_fen ?? row.refundAmountFen)
    return {
        orderAmountFen,
        refundAmountFen,
        effectiveAmountFen: num(row.effective_amount_fen ?? row.effectiveAmountFen, orderAmountFen - refundAmountFen),
        selfAmountFen: num(row.self_amount_fen ?? row.selfAmountFen),
        resellAmountFen: num(row.resell_amount_fen ?? row.resellAmountFen),
        resellCommissionFen: num(row.resell_commission_fen ?? row.resellCommissionFen),
        referralCommissionFen: num(row.referral_commission_fen ?? row.referralCommissionFen),
        exclusiveCommissionFen: num(row.exclusive_commission_fen ?? row.exclusiveCommissionFen),
        feeFen: num(row.fee_fen ?? row.feeFen),
        bookedIncomeFen: num(row.booked_income_fen ?? row.bookedIncomeFen),
    }
}

function mapRisk(row: Record<string, unknown>): RiskEvent {
    return {
        id: str(row.id),
        type: str(row.type),
        title: str(row.title),
        captainName: str(row.captain_name ?? row.captainName),
        severity: str(row.severity, 'medium'),
        status: str(row.status),
        createdAt: str(row.created_at ?? row.createdAt),
        remark: str(row.remark ?? row.reason),
    }
}

function mapExport(row: Record<string, unknown>): SensitiveExport {
    return {
        id: str(row.id),
        reportName: str(row.report_name ?? row.reportName),
        operatorName: str(row.operator_name ?? row.operatorName),
        encrypted: bool(row.encrypted),
        status: str(row.status),
        createdAt: str(row.created_at ?? row.createdAt),
    }
}

function mapSettings(row: Record<string, unknown>): PlatformSettings {
    return {
        goodsSourceMode: str(row.goods_source_mode ?? row.goodsSourceMode, 'single_table_dual_track'),
        leaderboardPayoutType: str(row.leaderboard_payout_type ?? row.leaderboardPayoutType, 'offline_wechat'),
        commissionBase: str(row.commission_base ?? row.commissionBase, 'paid_goods_amount'),
        autoConfirmDays: num(row.auto_confirm_days ?? row.autoConfirmDays, 7),
        platformCommissionRateBp: num(row.platform_commission_rate_bp ?? row.platformCommissionRateBp, 0),
        channelFeeRateBp: num(row.channel_fee_rate_bp ?? row.channelFeeRateBp, 60),
        balancePaySubsidyRateBp: num(row.balance_pay_subsidy_rate_bp ?? row.balancePaySubsidyRateBp, 60),
        captainDisableEntryMode: str(row.captain_disable_entry_mode ?? row.captainDisableEntryMode, 'keep_with_hint'),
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
    const result = await platformRequest({ url: '/api/platform/activities', params: cleanParams(params) })
    return pickPage(result, mapActivity)
}

export async function fetchPlatformActivityDetail(id: string): Promise<PlatformActivity> {
    const result = await platformRequest({ url: `/api/platform/activities/${id}` })
    return mapActivity(asRecord(result))
}

export async function governPlatformActivity(id: string, action: 'pin' | 'offline' | 'hide' | 'unhide') {
    return platformRequest({ url: `/api/platform/activities/${id}/${action}`, method: 'POST', data: {} })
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
    return platformRequest({ url: `/api/platform/goods/${id}`, method: 'PATCH', data: payload })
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
    const result = await platformRequest({ url: '/api/platform/verifications', params: cleanParams(params) })
    return pickPage(result, mapVerification)
}

export async function verifyPlatformRecord(id: string, quantity = 1) {
    return platformRequest({ url: `/api/platform/verifications/${id}/verify`, method: 'POST', data: { quantity } })
}

export async function reversePlatformVerification(id: string) {
    return platformRequest({ url: `/api/platform/verifications/${id}/reverse`, method: 'POST', data: {} })
}

export async function fetchPlatformDelivery(params: Record<string, unknown>): Promise<PageResult<PlatformDelivery>> {
    const result = await platformRequest({ url: '/api/platform/fulfillment/delivery', params: cleanParams(params) })
    return pickPage(result, mapDelivery)
}

export async function fetchPlatformCaptains(params: Record<string, unknown>): Promise<PageResult<PlatformCaptain>> {
    const result = await platformRequest({ url: '/api/platform/captains', params: cleanParams(params) })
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
    const result = await platformRequest({ url: '/api/platform/resell/relations', params: cleanParams(params) })
    return pickPage(result, mapRelation)
}

export async function auditResellRelation(id: string, action: string) {
    return platformRequest({ url: `/api/resell/supply/captains/${id}/audit`, method: 'POST', data: { action } })
}

export async function updateResellRelation(id: string, payload: Record<string, unknown>) {
    return platformRequest({ url: `/api/platform/resell/relations/${id}`, method: 'PATCH', data: payload })
}

export async function fetchCaptainAdmins(params: Record<string, unknown>): Promise<PageResult<CaptainAdminRow>> {
    const result = await platformRequest({ url: '/api/captain/admins', params: cleanParams(params) })
    return pickPage(result, mapAdmin)
}

export async function updateCaptainAdminPerms(id: string, payload: Record<string, unknown>) {
    return platformRequest({ url: `/api/captain/admins/${id}`, method: 'PATCH', data: payload })
}

export async function fetchLeaderboards(params: Record<string, unknown>): Promise<PageResult<LeaderboardPeriod>> {
    const result = await platformRequest({ url: '/api/platform/resell/leaderboards', params: cleanParams(params) })
    return pickPage(result, mapLeaderboard)
}

export async function saveLeaderboard(payload: Record<string, unknown>, id?: string) {
    if (id) return platformRequest({ url: `/api/resell/leaderboards/${id}`, method: 'PUT', data: payload })
    return platformRequest({ url: '/api/resell/leaderboards', method: 'POST', data: payload })
}

export async function fetchLeaderboardEntries(id: string): Promise<LeaderboardEntry[]> {
    const result = await platformRequest({ url: `/api/platform/resell/leaderboards/${id}/entries` })
    return pickPage(result, mapLeaderboardEntry).list
}

export async function endLeaderboard(id: string) {
    return platformRequest({ url: `/api/resell/leaderboards/${id}`, method: 'PUT', data: { status: 'ended' } })
}

export async function fetchReputation(params: Record<string, unknown>): Promise<PageResult<ReputationRow>> {
    const result = await platformRequest({ url: '/api/platform/captains/reputation', params: cleanParams(params) })
    return pickPage(result, mapReputation)
}

export async function governReputation(captainId: string, action: string) {
    return platformRequest({ url: `/api/platform/captains/${captainId}/reputation`, method: 'POST', data: { action } })
}

export async function fetchPlatformMembers(params: Record<string, unknown>): Promise<PageResult<PlatformMember>> {
    const result = await platformRequest({ url: '/api/platform/members', params: cleanParams(params) })
    return pickPage(result, mapMember)
}

export async function operatePlatformMember(id: string, action: 'set-admin' | 'set-resell-captain' | 'block' | 'unblock') {
    return platformRequest({ url: `/api/platform/members/${id}/${action}`, method: 'POST', data: {} })
}

export async function fetchPlatformSuppliers(params: Record<string, unknown>): Promise<PageResult<PlatformSupplier>> {
    const result = await platformRequest({ url: '/api/platform/suppliers', params: cleanParams(params) })
    return pickPage(result, mapSupplier)
}

export async function fetchSupplierSettlements(params: Record<string, unknown>): Promise<PageResult<SupplierSettlement>> {
    const result = await platformRequest({ url: '/api/platform/suppliers/settlements', params: cleanParams(params) })
    return pickPage(result, mapSettlement)
}

export async function transitionSupplierSettlement(id: string, status: string) {
    return platformRequest({
        url: `/api/platform/suppliers/settlements/${id}/transition`,
        method: 'POST',
        data: { status },
    })
}

export async function fetchFinanceSummary(): Promise<FinanceSummary> {
    const result = await platformRequest({ url: '/api/platform/finance/summary' })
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

export async function clawbackCommission(id: string) {
    return platformRequest({ url: `/api/platform/resell/commissions/${id}/clawback`, method: 'POST', data: {} })
}

export async function fetchRiskEvents(params: Record<string, unknown>): Promise<PageResult<RiskEvent>> {
    const result = await platformRequest({ url: '/api/platform/risk/events', params: cleanParams(params) })
    return pickPage(result, mapRisk)
}

export async function updateRiskEvent(id: string, status: string) {
    return platformRequest({ url: `/api/platform/risk/events/${id}`, method: 'PATCH', data: { status } })
}

export async function fetchSensitiveExports(params: Record<string, unknown>): Promise<PageResult<SensitiveExport>> {
    const result = await platformRequest({ url: '/api/platform/risk/exports', params: cleanParams(params) })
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
            goods_source_mode: payload.goodsSourceMode,
            leaderboard_payout_type: payload.leaderboardPayoutType,
            commission_base: payload.commissionBase,
            auto_confirm_days: payload.autoConfirmDays,
            platform_commission_rate_bp: payload.platformCommissionRateBp,
            channel_fee_rate_bp: payload.channelFeeRateBp,
            balance_pay_subsidy_rate_bp: payload.balancePaySubsidyRateBp,
            captain_disable_entry_mode: payload.captainDisableEntryMode,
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
        url: '/api/resell/supply/settings',
        params: { supply_captain_id: supplyCaptainId },
    })
}
