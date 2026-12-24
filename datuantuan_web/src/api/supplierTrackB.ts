import {
    BATCH_REFUND_LIST_FIXTURE,
    CHAT_CONV_LIST_FIXTURE,
    CHAT_TRANSFER_PREF_FIXTURE,
    DATA_CENTER_AFTERSALES_FIXTURE,
    DATA_CENTER_GOODS_FIXTURE,
    DATA_CENTER_OVERVIEW_FIXTURE,
    DATA_CENTER_UNPAY_FIXTURE,
    HELP_CENTER_CATEGORIES,
    PRINT_ORDER_LIST_FIXTURE,
    PRINT_TEMPLATE_LIST_FIXTURE,
    PRINT_USER_INFO_FIXTURE,
    PURCHASE_ORDER_COUNTERS_FIXTURE,
    PURCHASE_PAY_LIST_FIXTURE,
    SUPPLIER_USER_FIXTURE,
    type SupplierReturnAddress
} from '@/mock/supplierTrackB/apiFixtures'

const clone = <T>(val: T): T => JSON.parse(JSON.stringify(val))

let transferModeState: number = CHAT_TRANSFER_PREF_FIXTURE.result.transfer_mode

function mapReturnAddress(row: {
    id: number | string
    receiverName?: string
    receiverPhone?: string
    province?: string
    city?: string
    district?: string
    detailAddress?: string
    isDefault?: boolean
}): SupplierReturnAddress {
    const region = [row.province, row.city, row.district].map((item) => String(item || '').trim()).filter(Boolean)
    const detailAddress = String(row.detailAddress || '')
    return {
        id: String(row.id),
        receiver: String(row.receiverName || ''),
        phone: String(row.receiverPhone || ''),
        region,
        detailAddress,
        fullAddress: region.join('') + detailAddress,
        isDefault: Boolean(row.isDefault),
        boundGoodsCount: 0,
    }
}

export async function fetchSupplierUserInfo() {
    const { fetchFinanceSummary } = await import('@/api/dtt/realApi')
    const summary = await fetchFinanceSummary()
    const fen = Number(summary.availableBalanceFen || 0)
    return {
        ...clone(SUPPLIER_USER_FIXTURE),
        available_balance: fen,
        withdrawable_amt: fen,
        limited_balance: 0,
    }
}

export async function queryPurchaseOrderList(params?: Record<string, any>) {
    const { fetchSupplierPurchaseOrders, mapPurchaseOrderToView } = await import('@/api/dtt/remainingOps')
    const query: Record<string, unknown> = {
        page: 1,
        pageSize: params?.pageSize || 100,
    }
    const keyword = String(params?.orderSn || params?.keyword || '').trim()
    if (keyword) query.keyword = keyword
    const shipStatus = String(params?.shipStatus || '')
    const quickFilter = String(params?.quickFilter || '')
    if (shipStatus === '待发货' || quickFilter === '待发货' || quickFilter === '已支付待发货') query.status = 20
    if (shipStatus === '已发货') query.status = 30
    const page = await fetchSupplierPurchaseOrders(query)
    let list = (page.list || []).map(mapPurchaseOrderToView)
    if (params?.payStatus === '已支付') list = list.filter((row) => row.payStatus === '已支付')
    if (params?.payStatus === '未支付') list = list.filter((row) => row.payStatus === '未支付')
    if (params?.trackingNo) {
        const tracking = String(params.trackingNo).trim()
        list = list.filter((row) => String(row.logisticsInfo || '').includes(tracking))
    }
    return {
        success: true,
        error_code: 0,
        result: {
            total: list.length,
            has_more: false,
            order_list: list,
            summary: page.summary,
        },
    }
}

export async function queryPurchaseOrderCounters() {
    return clone(PURCHASE_ORDER_COUNTERS_FIXTURE)
}

export async function queryPurchasePayList(params?: Record<string, any>) {
    try {
        const { fetchSupplierSettlements, createSupplierSettlementApi } = await import('@/api/dtt/realApi')
        const { fenToYuanText } = await import('@/api/dtt/money')
        let result = await fetchSupplierSettlements({
            page: 1,
            pageSize: params?.pageSize || 20,
            keyword: params?.settleSn || undefined,
        })
        if (!result.total) {
            const end = new Date()
            const start = new Date()
            start.setDate(end.getDate() - 30)
            const fmt = (d: Date) => d.toISOString().slice(0, 10)
            await createSupplierSettlementApi({ periodStart: fmt(start), periodEnd: fmt(end) })
            result = await fetchSupplierSettlements({ page: 1, pageSize: params?.pageSize || 20 })
        }
        const statusMap: Record<number, string> = { 1: '待支付', 2: '已支付' }
        const tab = String(params?.status || '全部')
        let list = (result.list || []).map((row: any) => ({
            id: row.id,
            leader: '大团团团长',
            groupTitle: `${row.period_start || ''} ~ ${row.period_end || ''}`,
            goodsInfo: `订单 ${row.order_count || 0} 笔`,
            amount: fenToYuanText(row.amount_fen),
            settleSn: row.settlement_sn,
            createTime: row.created_at,
            payTime: Number(row.status) === 2 ? row.updated_at : '--',
            status: statusMap[Number(row.status)] || '待确认',
            rawStatus: Number(row.status),
        }))
        if (tab === '待支付') list = list.filter((r) => r.rawStatus === 1)
        if (tab === '已支付') list = list.filter((r) => r.rawStatus === 2)
        if (tab === '待确认') list = list.filter((r) => r.rawStatus === 1)
        return {
            success: true,
            error_code: 0,
            result: {
                total: list.length,
                list,
                summary: result.summary,
            },
        }
    } catch {
        return clone(PURCHASE_PAY_LIST_FIXTURE)
    }
}

export async function queryBatchRefundOrders(_params?: Record<string, any>) {
    return clone(BATCH_REFUND_LIST_FIXTURE)
}

export async function fetchReturnAddresses() {
    const { fetchSupplierReturnAddresses } = await import('@/api/dtt/remainingOps')
    const list = await fetchSupplierReturnAddresses()
    return list.map(mapReturnAddress)
}

export async function saveReturnAddress(payload: Omit<SupplierReturnAddress, 'id' | 'fullAddress' | 'isDefault' | 'boundGoodsCount'> & { id?: string }) {
    const {
        createSupplierReturnAddressApi,
        updateSupplierReturnAddressApi,
    } = await import('@/api/dtt/remainingOps')
    const body = {
        receiverName: payload.receiver,
        receiverPhone: payload.phone,
        province: payload.region[0] || '',
        city: payload.region[1] || '',
        district: payload.region[2] || '',
        detailAddress: payload.detailAddress,
    }
    if (payload.id) {
        await updateSupplierReturnAddressApi(payload.id, body)
    } else {
        await createSupplierReturnAddressApi(body)
    }
    return fetchReturnAddresses()
}

export async function deleteReturnAddress(id: string) {
    const { deleteSupplierReturnAddressApi } = await import('@/api/dtt/remainingOps')
    await deleteSupplierReturnAddressApi(id)
    return fetchReturnAddresses()
}

export async function setDefaultReturnAddress(id: string) {
    const { updateSupplierReturnAddressApi } = await import('@/api/dtt/remainingOps')
    await updateSupplierReturnAddressApi(id, { isDefault: true })
    return fetchReturnAddresses()
}

export async function fetchPrintUserInfo() {
    return clone(PRINT_USER_INFO_FIXTURE)
}

export async function fetchPrintTemplateList() {
    return clone(PRINT_TEMPLATE_LIST_FIXTURE)
}

export async function queryPrintOrderList(_params?: Record<string, any>) {
    return clone(PRINT_ORDER_LIST_FIXTURE)
}

export async function fetchFundsOverview(_params?: Record<string, any>) {
    const { fetchFinanceLedgers, fetchFinanceSummary } = await import('@/api/dtt/realApi')
    const { fenToYuan } = await import('@/api/dtt/money')
    const [summary, ledgers] = await Promise.all([
        fetchFinanceSummary(),
        fetchFinanceLedgers({ page: 1, pageSize: 100 }),
    ])
    const list = ledgers.list || []
    const incomes = list.filter((row: any) => Number(row.amount_fen) > 0)
    const outcomes = list.filter((row: any) => Number(row.amount_fen) < 0)
    return {
        success: true,
        error_code: 0,
        result: {
            total_income_amount: fenToYuan(summary.totalIncomeFen ?? incomes.reduce((s: number, r: any) => s + Number(r.amount_fen || 0), 0)),
            total_income_num: incomes.length,
            total_outcome_amount: fenToYuan(Math.abs(outcomes.reduce((s: number, r: any) => s + Number(r.amount_fen || 0), 0))),
            total_outcome_num: outcomes.length,
        },
    }
}

export async function queryFundsFlow(_params?: Record<string, any>) {
    const { fetchFinanceLedgers } = await import('@/api/dtt/realApi')
    const { fenToYuanText } = await import('@/api/dtt/money')
    const ledgers = await fetchFinanceLedgers({ page: 1, pageSize: _params?.pageSize || 100 })
    const typeMap: Record<string, string> = {
        order_income: '交易收入',
        tech_service_fee: '技术服务费',
        refund_deduct: '退款',
        withdraw: '其他',
    }
    const fund_flow_list = (ledgers.list || []).map((row: any) => ({
        entryTime: String(row.created_at || ''),
        settleSn: String(row.biz_id || ''),
        financeType: typeMap[String(row.biz_type)] || '其他',
        leaderName: '',
        amount: `${Number(row.amount_fen) >= 0 ? '+' : '-'}${fenToYuanText(Math.abs(Number(row.amount_fen || 0)))}`,
        remark: String(row.remark || ''),
    }))
    return {
        success: true,
        error_code: 0,
        result: {
            fund_flow_list,
            total: Number(ledgers.total || fund_flow_list.length),
        },
    }
}

export async function queryWithdrawList(_params?: Record<string, any>) {
    const { fetchFinanceWithdraws } = await import('@/api/dtt/realApi')
    const { fenToYuanText } = await import('@/api/dtt/money')
    const withdraws = await fetchFinanceWithdraws({ page: 1, pageSize: _params?.pageSize || 100 })
    const wx_withdraw_vos = (withdraws.list || []).map((row: any) => ({
        withdrawTime: String(row.created_at || ''),
        withdrawAmount: fenToYuanText(row.amount_fen),
        withdrawStatus: Number(row.status) === 2 ? '已到账' : Number(row.status) === 3 ? '已驳回' : '处理中',
    }))
    return {
        success: true,
        error_code: 0,
        result: {
            total: Number(withdraws.total || wx_withdraw_vos.length),
            wx_withdraw_vos,
        },
    }
}

export async function submitFinanceWithdraw(amountYuan: number, accountName?: string) {
    const { applyFinanceWithdraw, fetchFinanceSummary, fetchFinanceWithdraws } = await import('@/api/dtt/realApi')
    const result = await applyFinanceWithdraw(amountYuan, accountName)
    const [summary, withdraws] = await Promise.all([
        fetchFinanceSummary(),
        fetchFinanceWithdraws({ page: 1, pageSize: 100 }),
    ])
    return { result, summary, withdraws }
}

export async function queryDataCenterOverview(_params?: Record<string, any>) {
    return clone(DATA_CENTER_OVERVIEW_FIXTURE)
}

export async function queryDataCenterGoods(_params?: Record<string, any>) {
    return clone(DATA_CENTER_GOODS_FIXTURE)
}

export async function queryDataCenterUnpay(_params?: Record<string, any>) {
    return clone(DATA_CENTER_UNPAY_FIXTURE)
}

export async function queryDataCenterAftersales(_params?: Record<string, any>) {
    return clone(DATA_CENTER_AFTERSALES_FIXTURE)
}

export async function fetchHelpCategories() {
    return clone(HELP_CENTER_CATEGORIES)
}

export async function fetchChatTransferPreference() {
    const res = clone(CHAT_TRANSFER_PREF_FIXTURE)
    res.result.transfer_mode = transferModeState
    return res
}

export async function saveChatTransferPreference(mode: number) {
    transferModeState = mode
    return fetchChatTransferPreference()
}

export async function queryChatConvList(_params?: Record<string, any>) {
    return clone(CHAT_CONV_LIST_FIXTURE)
}
