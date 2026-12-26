import { apiRequest } from './request'
import type { ModifyAddressRecord } from './logisticsSupply'

export const ADDRESS_RULE_FORBIDDEN = 0
export const ADDRESS_RULE_AUTO = 1
export const ADDRESS_RULE_MANUAL = 2

export const ADDRESS_RULE_LABELS: Record<number, string> = {
    [ADDRESS_RULE_FORBIDDEN]: '团员不可修改地址',
    [ADDRESS_RULE_AUTO]: '团员可修改地址且发货前自动审核通过',
    [ADDRESS_RULE_MANUAL]: '团员可修改地址但需要团长人工审核'
}

export type AddressAuditTab = '全部' | '待审核' | '已通过' | '已驳回'

const TAB_STATUS: Record<AddressAuditTab, string> = {
    全部: 'all',
    待审核: 'pending',
    已通过: 'approved',
    已驳回: 'rejected'
}

export interface AddressAuditRule {
    rule: number
    ruleLabel: string
}

export interface AddressAuditListResult {
    page: number
    pageSize: number
    total: number
    pendingCount: number
    list: ModifyAddressRecord[]
}

function asRecord(value: unknown): Record<string, any> {
    return value && typeof value === 'object' ? (value as Record<string, any>) : {}
}

export function addressAuditErrorMessage(err: unknown, fallback: string): string {
    const anyErr = err as { status?: number; response?: { status?: number }; message?: string }
    const status = Number(anyErr?.status || anyErr?.response?.status || 0)
    if (status === 404) return '改地址接口尚未接通，暂无法完成该操作'
    const msg = String(anyErr?.message || '').trim()
    if (msg.includes('尚未接通')) return msg
    return msg || fallback
}

function mapAuditStatus(row: Record<string, any>): ModifyAddressRecord['auditStatus'] {
    const label = String(row.auditStatusLabel || row.audit_status_label || '').trim()
    if (label === '已通过' || label === '已驳回' || label === '待审核') return label
    const raw = row.status ?? row.auditStatus ?? row.audit_status
    if (raw === 1 || raw === '1' || raw === 'approved' || raw === '已通过') return '已通过'
    if (raw === 2 || raw === '2' || raw === 'rejected' || raw === '已驳回') return '已驳回'
    return '待审核'
}

export function mapAddressAuditRow(raw: unknown): ModifyAddressRecord {
    const row = asRecord(raw)
    return {
        id: String(row.id ?? ''),
        orderNo: String(row.orderNo || row.order_sn || row.order_no || ''),
        activityTitle: String(row.activityTitle || row.activity_title || ''),
        ownerName: String(row.ownerName || row.owner_name || ''),
        followNo: String(row.followNo ?? row.follow_no ?? ''),
        nickname: String(row.nickname || row.buyer_nickname || ''),
        goodsName: String(row.goodsName || row.goods_name || row.goods_title || ''),
        quantity: Number(row.quantity || 0),
        orderTime: String(row.orderTime || row.order_time || row.created_at || ''),
        beforeInfo: String(row.beforeInfo || row.before_info || '--'),
        afterInfo: String(row.afterInfo || row.after_info || '--'),
        remark: String(row.remark || ''),
        orderStatus: String(row.orderStatusLabel || row.order_status_label || row.orderStatus || ''),
        auditStatus: mapAuditStatus(row)
    }
}

export function ruleValueFromLabel(label: string): number {
    if (label === ADDRESS_RULE_LABELS[ADDRESS_RULE_FORBIDDEN]) return ADDRESS_RULE_FORBIDDEN
    if (label === ADDRESS_RULE_LABELS[ADDRESS_RULE_AUTO]) return ADDRESS_RULE_AUTO
    return ADDRESS_RULE_MANUAL
}

export async function fetchAddressAuditRule(): Promise<AddressAuditRule> {
    const result = asRecord(await apiRequest({ url: '/api/address-audit/rule', method: 'GET' }))
    const rule = Number(result.rule ?? result.modify_shipping_address_rule ?? result.modifyShippingAddressRule)
    const safeRule = [ADDRESS_RULE_FORBIDDEN, ADDRESS_RULE_AUTO, ADDRESS_RULE_MANUAL].includes(rule)
        ? rule
        : ADDRESS_RULE_MANUAL
    return {
        rule: safeRule,
        ruleLabel: String(result.ruleLabel || ADDRESS_RULE_LABELS[safeRule])
    }
}

export async function saveAddressAuditRule(rule: number): Promise<AddressAuditRule> {
    const result = asRecord(await apiRequest({
        url: '/api/address-audit/rule',
        method: 'PUT',
        data: { rule }
    }))
    const saved = Number(result.rule ?? rule)
    const safeRule = [ADDRESS_RULE_FORBIDDEN, ADDRESS_RULE_AUTO, ADDRESS_RULE_MANUAL].includes(saved)
        ? saved
        : rule
    return {
        rule: safeRule,
        ruleLabel: String(result.ruleLabel || ADDRESS_RULE_LABELS[safeRule])
    }
}

export async function fetchAddressAuditRequests(params: {
    tab: AddressAuditTab
    orderNo?: string
    page: number
    pageSize: number
}): Promise<AddressAuditListResult> {
    const result = asRecord(await apiRequest({
        url: '/api/address-audit/requests',
        method: 'GET',
        params: {
            status: TAB_STATUS[params.tab],
            orderNo: params.orderNo || undefined,
            page: params.page,
            pageSize: params.pageSize
        }
    }))
    const list = Array.isArray(result.list) ? result.list.map(mapAddressAuditRow) : []
    return {
        page: Number(result.page || params.page),
        pageSize: Number(result.pageSize || params.pageSize),
        total: Number(result.total || 0),
        pendingCount: Number(result.pendingCount ?? result.pending_count ?? 0),
        list
    }
}

export async function approveAddressAuditRequest(id: string | number) {
    return apiRequest({
        url: `/api/address-audit/requests/${id}/approve`,
        method: 'POST',
        data: {}
    })
}

export async function rejectAddressAuditRequest(id: string | number) {
    return apiRequest({
        url: `/api/address-audit/requests/${id}/reject`,
        method: 'POST',
        data: {}
    })
}
