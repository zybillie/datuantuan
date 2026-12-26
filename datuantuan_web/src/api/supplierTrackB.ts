import { type SupplierReturnAddress } from '@/mock/supplierTrackB/apiFixtures'
import { HELP_CENTER_CATEGORIES } from '@/mock/supplierTrackB/apiFixtures'

const clone = <T>(val: T): T => JSON.parse(JSON.stringify(val))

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

function captainLabel(row: Record<string, any>): string {
    return String(row.captain_shop_name || row.captain_nickname || row.captainName || row.leader || '').trim() || '--'
}

export async function fetchSupplierUserInfo() {
    const { fetchFinanceSummary } = await import('@/api/dtt/realApi')
    const { fetchCurrentUser } = await import('@/api/dtt/request')
    const [summary, user] = await Promise.all([fetchFinanceSummary(), fetchCurrentUser()])
    const fen = Number(summary.availableBalanceFen || summary.available_balance_fen || 0)
    const frozen = Number(summary.frozen_balance_fen || summary.frozenBalanceFen || 0)
    return {
        nick_name: String(user.shopName || user.nickname || ''),
        avatar: String(user.avatarUrl || ''),
        follower_count: 0,
        available_balance: fen,
        withdrawable_amt: fen,
        limited_balance: frozen,
        activity_count: 0,
        wb: false,
    }
}

export async function queryPurchaseOrderList(params?: Record<string, any>) {
    const { fetchSupplierPurchaseOrders, mapPurchaseOrderToView } = await import('@/api/dtt/remainingOps')
    const query: Record<string, unknown> = {
        page: 1,
        pageSize: params?.pageSize || 100,
    }
    const keyword = String(params?.orderSn || params?.keyword || params?.goodsName || '').trim()
    if (keyword) query.keyword = keyword
    const shipStatus = String(params?.shipStatus || '')
    const quickFilter = String(params?.quickFilter || '')
    if (shipStatus === '待发货' || quickFilter === '待发货' || quickFilter === '已支付待发货') query.status = 20
    if (shipStatus === '已发货') query.status = 30
    if (params?.payStatus && params.payStatus !== '全部') query.payStatus = params.payStatus
    if (params?.trackingNo) query.trackingNo = params.trackingNo
    if (params?.leader && params.leader !== '全部') query.leader = params.leader
    if (params?.aftersaleStatus && params.aftersaleStatus !== '全部') query.aftersaleStatus = params.aftersaleStatus
    if (params?.closeStatus && params.closeStatus !== '全部') query.closeStatus = params.closeStatus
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
    const { fetchSupplierPurchaseOrders } = await import('@/api/dtt/remainingOps')
    const page = await fetchSupplierPurchaseOrders({ page: 1, pageSize: 100 })
    const list = page.list || []
    return {
        success: true,
        error_code: 0,
        result: {
            wait_purchase_num: list.filter((row) => Number(row.status) === 10).length,
            purchase_num: list.length,
            push_success_num: list.length,
            push_fail_num: 0,
            not_deliver_num: list.filter((row) => Number(row.status) === 20).length,
            wait_supplier_handle_num: 0,
            wait_supply_audit_num: 0,
            wait_supplier_handle_close_num: 0,
            paid_not_deliver_num: list.filter((row) => Number(row.status) === 20).length,
            wait_supply_handle_num: 0,
        },
    }
}

function settlementStatusText(row: Record<string, any>): string {
    const settleStatus = String(row.settle_status || row.settleStatus || '').trim()
    if (settleStatus === 'frozen') return '已冻结'
    if (settleStatus === 'settled' || Number(row.status) === 2) return '已支付'
    if (settleStatus === 'pending' || Number(row.status) === 1) return '待支付'
    return '待确认'
}

export async function queryPurchasePayList(params?: Record<string, any>) {
    const { fetchSupplierSettlements } = await import('@/api/dtt/realApi')
    const { fenToYuanText } = await import('@/api/dtt/money')
    const result = await fetchSupplierSettlements({
        page: 1,
        pageSize: params?.pageSize || 20,
        keyword: params?.settleSn || undefined,
    })
    const tab = String(params?.status || '全部')
    let list = (result.list || []).map((row: any) => {
        const status = settlementStatusText(row)
        return {
            id: row.id,
            leader: captainLabel(row),
            groupTitle: String(row.group_title || row.activity_title || row.groupTitle || '').trim() || '--',
            goodsInfo: String(row.goods_info || row.goods_title || row.goodsInfo || '').trim() || '--',
            amount: fenToYuanText(row.amount_fen),
            settleSn: row.settlement_sn,
            createTime: row.created_at,
            payTime: status === '已支付' ? (row.paid_at || row.updated_at || '--') : '--',
            status,
            rawStatus: Number(row.status),
            settleStatus: String(row.settle_status || ''),
            freezeReason: String(row.freeze_reason || ''),
        }
    })
    if (tab === '待支付') list = list.filter((r) => r.status === '待支付')
    if (tab === '已支付') list = list.filter((r) => r.status === '已支付')
    if (tab === '待确认') list = list.filter((r) => r.status === '待确认')
    return {
        success: true,
        error_code: 0,
        result: {
            total: list.length,
            list,
            summary: result.summary,
        },
    }
}

function batchRefundUnavailable(err: any): never {
    const status = Number(err?.status || err?.response?.status || 0)
    if (status === 404 || status === 501) {
        throw new Error('批量退款暂不可用')
    }
    throw new Error(err?.message || '批量退款暂不可用')
}

const BATCH_REFUND_STATUS_TEXT: Record<number, string> = {
    10: '待支付',
    20: '待发货',
    30: '已发货',
    40: '已完成',
    50: '已取消',
    60: '已退款',
}

function mapBatchRefundOrder(row: Record<string, any>) {
    const items = Array.isArray(row.items) ? row.items : []
    const first = items[0] || {}
    const goodsInfo = first.goodsTitle || first.goods_title
        ? `${first.goodsTitle || first.goods_title}${first.skuName || first.sku_name ? ' / ' + (first.skuName || first.sku_name) : ''} × ${first.quantity || 1}`
        : String(row.goodsInfo || row.goods_info || '--')
    const refundFen = Number(row.refundAmountFen ?? row.refund_amount_fen ?? 0)
    const paidFen = Number(row.paidAmountFen ?? row.paid_amount_fen ?? row.amountFen ?? 0)
    const status = Number(row.status ?? row.rawStatus ?? 0)
    const orderSn = String(row.orderSn || row.order_sn || '')
    const captainName = String(row.captainName || row.captain_name || row.leader || '').trim()
    return {
        id: row.id || row.orderId || row.order_id,
        orderInfo: [captainName, orderSn].filter(Boolean).join(' / ') || orderSn || '--',
        goodsInfo,
        refundInfo: refundFen > 0 ? `已退 ¥${(refundFen / 100).toFixed(2)}` : (row.refundable === false ? '不可退' : '待退款'),
        orderAmount: `¥${(paidFen / 100).toFixed(2)}`,
        createTime: String(row.createdAt || row.created_at || row.createTime || '--'),
        payTime: String(row.paidAt || row.paid_at || row.payTime || '--'),
        logisticsInfo: String(row.logisticsInfo || row.expressNo || row.express_no || '--'),
        orderStatus: BATCH_REFUND_STATUS_TEXT[status] || String(row.orderStatus || status || '--'),
        remark: String(row.remark || ''),
        rawStatus: status,
        refundAmountFen: refundFen,
        captainName,
        orderSn,
        refundable: row.refundable,
    }
}

export async function queryBatchRefundOrders(params?: Record<string, any>) {
    const { apiRequest } = await import('@/api/dtt/request')
    try {
        const result = await apiRequest<Record<string, any>>({
            url: '/api/supplier/batch-refund-orders',
            method: 'GET',
            params: {
                page: 1,
                pageSize: params?.pageSize || 20,
                keyword: String(params?.orderSn || params?.goods || '').trim() || undefined,
                refundable: params?.tab === '待退款' ? 1 : undefined,
                status: params?.orderStatus === '待发货' ? 20 : params?.orderStatus === '已发货' ? 30 : undefined,
            },
        })
        const rawList = Array.isArray(result?.list) ? result.list : Array.isArray(result) ? result : []
        let list = rawList.map((row: Record<string, any>) => mapBatchRefundOrder(row))
        const tab = String(params?.tab || '全部')
        if (tab === '待退款') {
            list = list.filter((row) => row.refundable !== false && row.rawStatus !== 60 && row.refundAmountFen <= 0 && row.rawStatus !== 50)
        }
        if (params?.orderStatus === '待发货') list = list.filter((row) => row.rawStatus === 20)
        if (params?.orderStatus === '已发货') list = list.filter((row) => row.rawStatus === 30)
        const leader = String(params?.leader || '').trim()
        if (leader && leader !== '全部') {
            list = list.filter((row) => String(row.captainName || row.orderInfo || '').includes(leader))
        }
        const goods = String(params?.goods || '').trim()
        if (goods) list = list.filter((row) => String(row.goodsInfo || '').includes(goods))
        const orderSn = String(params?.orderSn || '').trim()
        if (orderSn) list = list.filter((row) => String(row.orderSn || row.orderInfo || '').includes(orderSn))
        const range = Array.isArray(params?.timeRange) ? params.timeRange : []
        if (range[0] && range[1]) {
            const start = String(range[0])
            const end = String(range[1])
            const timeKey = params?.timeType === '支付时间' ? 'payTime' : 'createTime'
            list = list.filter((row) => {
                const day = String(row[timeKey] || '').slice(0, 10)
                return day >= start && day <= end
            })
        }
        return {
            success: true,
            error_code: 0,
            result: {
                total: Number(result?.total ?? list.length),
                list,
            },
        }
    } catch (err: any) {
        batchRefundUnavailable(err)
    }
}

export async function submitSupplierBatchRefund(orderIds: Array<string | number>) {
    const { apiRequest } = await import('@/api/dtt/request')
    try {
        return await apiRequest<Record<string, any>>({
            url: '/api/supplier/batch-refund',
            method: 'POST',
            data: {
                confirmed: true,
                order_ids: orderIds,
                orderIds,
            },
        })
    } catch (err: any) {
        batchRefundUnavailable(err)
    }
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
    const { fetchCurrentUser } = await import('@/api/dtt/request')
    const user = await fetchCurrentUser()
    return {
        success: true,
        errorCode: 0,
        errorMessage: '成功',
        errorMsg: '成功',
        result: {
            nickname: String(user.shopName || user.nickname || ''),
            avatar: String(user.avatarUrl || ''),
            wb: false,
        },
        toast: null,
    }
}

function printUnavailable(err: any): never {
    const status = Number(err?.status || err?.response?.status || 0)
    if (status === 404 || status === 501) {
        throw new Error('打单数据暂不可用')
    }
    throw new Error(err?.message || '打单数据暂不可用')
}

export async function fetchPrintTemplateList() {
    const { apiRequest } = await import('@/api/dtt/request')
    try {
        const result = await apiRequest<any>({ url: '/api/supplier/print/templates', method: 'GET' })
        return {
            success: true,
            errorCode: 0,
            errorMessage: '成功',
            errorMsg: '成功',
            result: Array.isArray(result) ? result : Array.isArray(result?.list) ? result.list : [],
            toast: null,
        }
    } catch (err: any) {
        printUnavailable(err)
    }
}

export async function queryPrintOrderList(params?: Record<string, any>) {
    const { apiRequest } = await import('@/api/dtt/request')
    try {
        const result = await apiRequest<Record<string, any>>({
            url: '/api/supplier/print/orders',
            method: 'GET',
            params: params || {},
        })
        const list = Array.isArray(result?.list) ? result.list : Array.isArray(result) ? result : []
        return {
            success: true,
            errorCode: 0,
            errorMessage: '成功',
            errorMsg: '成功',
            result: {
                total: Number(result?.total ?? list.length),
                skuList: Array.isArray(result?.skuList) ? result.skuList : [],
                list,
            },
            toast: null,
        }
    } catch (err: any) {
        printUnavailable(err)
    }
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

function dataCenterUnavailable(err: any): never {
    const status = Number(err?.status || err?.response?.status || 0)
    if (status === 404 || status === 501) {
        throw new Error('数据暂不可用')
    }
    throw new Error(err?.message || '数据暂不可用')
}

async function querySupplierDataCenter(path: string, params?: Record<string, any>) {
    const { apiRequest } = await import('@/api/dtt/request')
    try {
        return await apiRequest<Record<string, any>>({
            url: path,
            method: 'GET',
            params: params || {},
        })
    } catch (err: any) {
        dataCenterUnavailable(err)
    }
}

function normalizeDataCenterResult(result: Record<string, any> | null | undefined) {
    const records = Array.isArray(result?.records)
        ? result!.records
        : Array.isArray(result?.list)
            ? result!.list
            : []
    return {
        success: true,
        error_code: 0,
        result: {
            total: Number(result?.total ?? records.length),
            records,
            updated_at: result?.updated_at || result?.updatedAt || '',
            total_refund_amount: Number(result?.total_refund_amount ?? result?.totalRefundAmount ?? 0),
        },
    }
}

export async function queryDataCenterOverview(params?: Record<string, any>) {
    const result = await querySupplierDataCenter('/api/supplier/data-center/sales', params)
    return normalizeDataCenterResult(result)
}

export async function queryDataCenterGoods(params?: Record<string, any>) {
    const result = await querySupplierDataCenter('/api/supplier/data-center/goods', params)
    return normalizeDataCenterResult(result)
}

export async function queryDataCenterUnpay(params?: Record<string, any>) {
    const result = await querySupplierDataCenter('/api/supplier/data-center/unpaid', params)
    return normalizeDataCenterResult(result)
}

export async function queryDataCenterAftersales(params?: Record<string, any>) {
    const result = await querySupplierDataCenter('/api/supplier/data-center/aftersales', params)
    return normalizeDataCenterResult(result)
}

export async function fetchHelpCategories() {
    return clone(HELP_CENTER_CATEGORIES)
}
