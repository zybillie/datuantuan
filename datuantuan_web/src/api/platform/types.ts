export interface DashboardSummary {
    gmvFen: number
    selfGmvFen: number
    resellGmvFen: number
    activityCount: number
    supplyCaptainCount: number
    resellCaptainCount: number
    pendingGoodsCount: number
    pendingCaptainCount: number
    pendingRiskCount: number
    pendingSettlementCount: number
    lowStockCount: number
    pendingAftersaleCount: number
}

export interface PlatformActivity {
    id: string
    title: string
    coverUrl: string
    captainId: string
    captainName: string
    activityType: string
    resellMode: string
    status: string
    pinned: boolean
    hidden: boolean
    evaluation: boolean
    orderCount: number
    gmvFen: number
    refundFen: number
    startTime: string
    endTime: string
    privacyDisplayMode: string
    pickupPointCount: number
}

export interface PlatformGoods {
    id: string
    title: string
    coverUrl: string
    sourceType: string
    ownerName: string
    costPriceFen: number | null
    minPriceFen: number
    priceFen: number
    stock: number
    auditStatus: string
    auditRemark: string
    shelfStatus: string
    costVisible: boolean
    isSeckill: boolean
    allowMemberDiscount: boolean
    purchaseRuleType: string
    purchaseRuleQty: number
    categoryName: string
    captainId: string
}

export interface PlatformCategory {
    id: string
    name: string
    parentId: string
    sortOrder: number
    displayStyle: string
    goodsCount: number
}

export interface PlatformVerification {
    id: string
    verificationSn: string
    orderSn: string
    goodsTitle: string
    memberName: string
    captainName: string
    pickupPoint: string
    requiredQty: number
    verifiedQty: number
    verifierName: string
    verifiedAt: string
    status: string
    reverseStatus: number
}

export interface PlatformOrder {
    id: string
    orderSn: string
    activityId: string
    activityTitle: string
    captainId: string
    buyerNickname: string
    buyerPhone: string
    totalAmountFen: number
    paidAmountFen: number
    refundAmountFen: number
    status: number
    resellMode: string
    expressNo: string
    createdAt: string
    paidAt: string
    shippedAt: string
    confirmReceiptAt: string
}

export interface PlatformDelivery {
    id: string
    orderSn: string
    activityTitle: string
    captainName: string
    expressNo: string
    shipStatus: string
    shippedAt: string
    confirmReceiptAt: string
    verifiedRate: number
    confirmRate: number
    riskFlag: string
    activityType: string
    deliveryDays: number
    orderId: string
}

export interface PlatformCaptain {
    id: string
    nickname: string
    avatarUrl: string
    phone: string
    groupName: string
    businessStatus: string
    effectiveStatus: string
    auditStatus: string
    enablePcAdmin: boolean
    enableSelfGoods: boolean
    enableCostPriceVisible: boolean
    isSupplyCaptain: boolean
    isResellCaptain: boolean
    enablePresale: boolean
    enableShopResell: boolean
    resellCaptainCount: number
    grossResellGmvFen: number
    netResellGmvFen: number
    ship72hRate: number
    aftersaleRate: number
    reputationLevel: string
    lastOpenedAt: string
}

export interface ResellRelation {
    id: string
    resellCaptainId: string
    resellCaptainName: string
    supplyCaptainId: string
    supplyCaptainName: string
    groupName: string
    segment: string
    exclusiveCommissionRateBp: number
    grossResellGmvFen: number
    refundFen: number
    netResellGmvFen: number
    orderCount: number
    walletBalanceFen: number
    auditStatus: string
    effectiveStatus: string
    businessStatus: string
}

export interface CaptainAdminRow {
    id: string
    captainId: string
    captainName: string
    adminUserId: string
    adminName: string
    adminPhone: string
    inviteType: string
    status: string
    permHomeManage: boolean
    permBizData: boolean
    permOrderManage: boolean
    permActivityManage: boolean
    permResellData: boolean
    permGroupManage: boolean
    createdAt: string
}

export interface LeaderboardPeriod {
    id: string
    title: string
    supplyCaptainId: string
    supplyCaptainName: string
    startTime: string
    endTime: string
    rewardWechatId: string
    payoutType: string
    tierCount: number
    participantCount: number
    status: string
    tiers: Array<{ rank: number; thresholdFen: number; rewardText: string }>
}

export interface LeaderboardEntry {
    rankNo: number
    captainName: string
    netResellGmvFen: number
    orderCount: number
    matchedTier: string
    redeemStatus: string
}

export interface ReputationRow {
    captainId: string
    captainName: string
    reputationLevel: string
    score: number
    goodCount: number
    badCount: number
    commentCount: number
    ship72hRate: number
    aftersaleRate: number
    status: string
}

export interface PlatformMember {
    id: string
    nickname: string
    phone: string
    tags: string[]
    captainId: string
    captainName: string
    spendFen: number
    refundFen: number
    orderCount: number
    isAdmin: boolean
    isResellCaptain: boolean
    blocked: boolean
    lastOrderAt: string
}

export interface PlatformSupplier {
    id: string
    name: string
    boundCaptainCount: number
    settlementMode: string
    autoPush: boolean
    status: string
}

export interface SupplierSettlement {
    id: string
    settlementSn: string
    supplierName: string
    captainName: string
    purchaseCount: number
    amountFen: number
    feeFen: number
    subsidyFen: number
    payChannel: string
    status: string
}

export interface FinanceLedger {
    id: string
    bizType: string
    bizId: string
    userName: string
    amountFen: number
    remark: string
    createdAt: string
}

export interface CommissionRecord {
    id: string
    orderId: string
    commissionKind: string
    beneficiaryName: string
    amountFen: number
    payoutMode: string
    status: string
    refundType: string
    clawbackStatus: string
    createdAt: string
}

export interface FinanceSummary {
    orderAmountFen: number
    refundAmountFen: number
    effectiveAmountFen: number
    selfAmountFen: number
    resellAmountFen: number
    resellCommissionFen: number
    referralCommissionFen: number
    exclusiveCommissionFen: number
    feeFen: number
    bookedIncomeFen: number
}

export interface RiskEvent {
    id: string
    type: string
    title: string
    captainName: string
    severity: string
    status: string
    createdAt: string
    remark: string
}

export interface SensitiveExport {
    id: string
    reportName: string
    operatorName: string
    encrypted: boolean
    status: string
    createdAt: string
}

export interface PlatformSettings {
    goodsSourceMode: string
    leaderboardPayoutType: string
    commissionBase: string
    autoConfirmDays: number
    platformCommissionRateBp: number
    channelFeeRateBp: number
    balancePaySubsidyRateBp: number
    captainDisableEntryMode: string
}

export interface PlatformRole {
    id: string
    code: string
    name: string
    permissions: string[]
    status: string
}

export interface PlatformAdminUser {
    id: string
    userId: string
    nickname: string
    roleName: string
    status: string
}

export interface FinanceDebtRow {
    userId: string
    nickname: string
    debtFen: number
    frozenBalanceFen: number
    availableBalanceFen: number
    withdrawBlocked: boolean
}

export interface UnfreezeDueResult {
    unlockedCount: number
    unlockedAmountFen: number
    debtOffsetFen: number
}

export interface ForceRefundDebt {
    userId: string
    debtFen: number
}

export interface ForceRefundResult {
    refundAmountFen: number
    debtCreated: ForceRefundDebt[]
}

export interface PlatformWithdraw {
    id: string
    userId: string
    nickname: string
    amountFen: number
    statusCode: string
    reviewedBy: string
    reviewerName: string
    reviewedAt: string
    payoutBy: string
    payoutName: string
    payoutAt: string
    payoutRef: string
    failReason: string
    closeReason: string
    createdAt: string
}

export interface PaymentConfig {
    mchId: string
    appid: string
    serialNo: string
    platformSerialNo: string
    notifyUrl: string
    refundNotifyUrl: string
    mode: string
    enabled: boolean
    apiV3KeyConfigured: boolean
    privateKeyConfigured: boolean
    platformCertConfigured: boolean
}

export interface PaymentOrderRow {
    id: string
    orderId: string
    orderSn: string
    outTradeNo: string
    transactionId: string
    amountFen: number
    status: string
    paidAt: string
    createdAt: string
}

export interface PaymentRefundRow {
    id: string
    orderId: string
    orderSn: string
    refundSn: string
    amountFen: number
    status: string
    createdAt: string
}

export interface ReconcileBatch {
    id: string
    billDate: string
    billType: string
    status: string
    totalCount: number
    diffCount: number
    createdAt: string
}

export interface ReconcileDiff {
    id: string
    batchId: string
    diffType: string
    orderSn: string
    localAmountFen: number
    remoteAmountFen: number
    status: string
    remark: string
}
