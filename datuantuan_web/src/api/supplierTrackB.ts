import {
    BATCH_REFUND_LIST_FIXTURE,
    CHAT_CONV_LIST_FIXTURE,
    CHAT_TRANSFER_PREF_FIXTURE,
    DATA_CENTER_AFTERSALES_FIXTURE,
    DATA_CENTER_GOODS_FIXTURE,
    DATA_CENTER_OVERVIEW_FIXTURE,
    DATA_CENTER_UNPAY_FIXTURE,
    FUNDS_FLOW_FIXTURE,
    FUNDS_OVERVIEW_FIXTURE,
    FUNDS_WITHDRAW_LIST_FIXTURE,
    HELP_CENTER_CATEGORIES,
    INITIAL_RETURN_ADDRESSES,
    PRINT_ORDER_LIST_FIXTURE,
    PRINT_TEMPLATE_LIST_FIXTURE,
    PRINT_USER_INFO_FIXTURE,
    PURCHASE_ORDER_COUNTERS_FIXTURE,
    PURCHASE_ORDER_LIST_FIXTURE,
    PURCHASE_PAY_LIST_FIXTURE,
    SUPPLIER_USER_FIXTURE,
    type SupplierReturnAddress
} from '@/mock/supplierTrackB/apiFixtures'

const clone = <T>(val: T): T => JSON.parse(JSON.stringify(val))

// In-memory store for interactive Track B flows (e.g. return addresses & chat settings)
let returnAddressesState: SupplierReturnAddress[] = clone(INITIAL_RETURN_ADDRESSES)
let transferModeState: number = CHAT_TRANSFER_PREF_FIXTURE.result.transfer_mode

export async function fetchSupplierUserInfo() {
    return clone(SUPPLIER_USER_FIXTURE)
}

export async function queryPurchaseOrderList(_params?: Record<string, any>) {
    return clone(PURCHASE_ORDER_LIST_FIXTURE)
}

export async function queryPurchaseOrderCounters() {
    return clone(PURCHASE_ORDER_COUNTERS_FIXTURE)
}

export async function queryPurchasePayList(_params?: Record<string, any>) {
    return clone(PURCHASE_PAY_LIST_FIXTURE)
}

export async function queryBatchRefundOrders(_params?: Record<string, any>) {
    return clone(BATCH_REFUND_LIST_FIXTURE)
}

export async function fetchReturnAddresses() {
    return clone(returnAddressesState)
}

export async function saveReturnAddress(payload: Omit<SupplierReturnAddress, 'id' | 'fullAddress' | 'isDefault' | 'boundGoodsCount'> & { id?: string }) {
    const fullAddress = payload.region.join('') + payload.detailAddress
    if (payload.id) {
        returnAddressesState = returnAddressesState.map(item =>
            item.id === payload.id
                ? { ...item, ...payload, fullAddress }
                : item
        )
    } else {
        returnAddressesState = [
            ...returnAddressesState,
            {
                id: 'addr-' + Date.now(),
                receiver: payload.receiver,
                phone: payload.phone,
                region: [...payload.region],
                detailAddress: payload.detailAddress,
                fullAddress,
                isDefault: false,
                boundGoodsCount: 0
            }
        ]
    }
    return clone(returnAddressesState)
}

export async function deleteReturnAddress(id: string) {
    returnAddressesState = returnAddressesState.filter(item => item.id !== id)
    return clone(returnAddressesState)
}

export async function setDefaultReturnAddress(id: string) {
    returnAddressesState = returnAddressesState.map(item => ({
        ...item,
        isDefault: item.id === id
    }))
    return clone(returnAddressesState)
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
    return clone(FUNDS_OVERVIEW_FIXTURE)
}

export async function queryFundsFlow(_params?: Record<string, any>) {
    return clone(FUNDS_FLOW_FIXTURE)
}

export async function queryWithdrawList(_params?: Record<string, any>) {
    return clone(FUNDS_WITHDRAW_LIST_FIXTURE)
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
