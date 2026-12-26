import { apiRequest } from './request'
import { fenToYuan, fenToYuanText } from './money'
import type { DttShopInfo, DttViolationItem } from './coreData'
import type { BatchRefundTask, OrderRecord, VerificationLog } from './orders'
import type { PageResult } from './realApi'
import { fetchPickupPointsPage } from './realApi'

function pickList(result: any): any[] {
  if (Array.isArray(result)) return result
  if (Array.isArray(result?.list)) return result.list
  return []
}

function formatDisplayTime(raw: unknown): string {
  const text = String(raw || '').trim()
  if (!text) return '--'
  return text.replace(/-/g, '/').replace('T', ' ').slice(0, 19)
}

const VIOLATION_STATUS_TEXT: Record<number, DttViolationItem['status']> = {
  1: '生效中',
  2: '处理中',
  3: '申诉成功',
  4: '申诉失败',
}

const LICENSE_STATUS_TEXT: Record<number, string> = {
  0: '未提交',
  1: '审核中',
  2: '审核通过',
  3: '审核驳回',
}

export interface ShopProfile {
  captainId: number
  shopName: string
  intro: string
  logoUrl: string
  servicePhone: string
  serviceWechat: string
  licenseType: string
  licenseNo: string
  licenseImageUrl: string
  foodLicenseImageUrl: string
  licenseStatus: number
  updatedAt: string
}

export interface DistributionRouteItem {
  id: string
  name: string
  sites: string[]
  pickupPointIds: number[]
  driver: string
  phone: string
  vehicleNo: string
  scheduleTime: string
  status: number
  remark: string
}

export interface VerificationItem {
  id: number
  verifyCode: string
  orderId: number
  orderSn: string
  pickupPointId: number | null
  pickupPointName: string
  buyerNickname: string
  buyerPhone: string
  status: number
  operatorName: string
  verifiedAt: string
  orderStatus?: number
  paidAmountFen?: number
  createdAt: string
}

export interface BatchRefundTaskItem {
  id: number
  taskSn: string
  operatorName: string
  reason: string
  totalCount: number
  succeededCount: number
  failedCount: number
  totalRefundFen: number
  status: number
  items: Array<Record<string, unknown>>
  createdAt: string
}

export interface SupplierReturnAddressApi {
  id: number
  supplierId: number
  receiverName: string
  receiverPhone: string
  province: string
  city: string
  district: string
  detailAddress: string
  isDefault: boolean
  remark: string
  createdAt: string
  updatedAt: string
}

export interface SupplierAftersaleSettings {
  supplierId: number
  autoApproveRefundOnly: boolean
  autoApproveLimitFen: number
  allowBuyerReturnDays: number
  returnShippingPayer: string
  autoConfirmReceiveDays: number
  contactName: string
  contactPhone: string
  remark: string
  updatedAt: string
}

export interface SupplierPurchaseOrderItem {
  id: number
  goodsId: number
  goodsTitle: string
  skuName: string
  priceFen: number
  quantity: number
  subtotalFen: number
}

export interface SupplierPurchaseOrder {
  id: number
  purchaseOrderSn: string
  orderId: number
  orderSn: string
  captainId: number
  captainName: string
  buyerNickname: string
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  status: number
  expressCompany: string
  expressNo: string
  totalQuantity: number
  retailAmountFen: number
  supplyAmountFen: number
  refundAmountFen: number
  items: SupplierPurchaseOrderItem[]
  createdAt: string
  updatedAt: string
}

export function mapViolationRow(row: Record<string, any>): DttViolationItem {
  const statusNum = Number(row.status ?? 1)
  const createdAt = formatDisplayTime(row.createdAt || row.created_at)
  return {
    id: String(row.id),
    violationNo: String(row.violationSn || row.violation_sn || row.id),
    targetType: '商品',
    groupName: String(row.title || '--'),
    goodsName: String(row.title || '--'),
    goodsId: String(row.id || ''),
    punishContent: String(row.penalty || '--'),
    violationType: String(row.type || row.reason || '--'),
    suggestion: String(row.reason || '--'),
    limitStartTime: createdAt,
    limitEndTime: '--',
    status: VIOLATION_STATUS_TEXT[statusNum] || '生效中',
    appealReason: String(row.appealReason || row.appeal_reason || ''),
  }
}

export function mapShopProfileToInfo(profile: ShopProfile, fallback?: DttShopInfo): DttShopInfo {
  return {
    shopName: profile.shopName || fallback?.shopName || '',
    logistics: fallback?.logistics || '快递',
    notice: profile.intro || fallback?.notice || '',
    shareDesc: fallback?.shareDesc || '',
    deliveryScope: fallback?.deliveryScope || '',
    pickupName: fallback?.pickupName || '',
    orderTip: fallback?.orderTip || '',
    shopNo: fallback?.shopNo || `DTT-${profile.captainId || 1}`,
  }
}

export function licenseStatusText(status: unknown): string {
  return LICENSE_STATUS_TEXT[Number(status)] || '未提交'
}

export async function fetchViolationsPage(params: Record<string, unknown> = {}) {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/violations',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
  return {
    page: Number(result.page || 1),
    pageSize: Number(result.pageSize || 100),
    total: Number(result.total || 0),
    list: pickList(result).map(mapViolationRow),
    rawList: pickList(result),
  }
}

export async function appealViolationApi(
  id: string | number,
  payload: { appealReason: string; appealEvidence?: string[] },
) {
  const updated = await apiRequest<Record<string, any>>({
    url: `/api/violations/${id}/appeal`,
    method: 'POST',
    data: {
      appealReason: payload.appealReason,
      appealEvidence: payload.appealEvidence || [],
    },
  })
  return mapViolationRow(updated)
}

export async function fetchShopProfile(): Promise<ShopProfile> {
  return apiRequest<ShopProfile>({ url: '/api/shop/profile', method: 'GET' })
}

export async function updateShopProfileApi(payload: Partial<ShopProfile> & Record<string, unknown>) {
  return apiRequest<ShopProfile>({
    url: '/api/shop/profile',
    method: 'PUT',
    data: payload,
  })
}

function mapDistributionRoute(row: Record<string, any>): DistributionRouteItem {
  const stops = Array.isArray(row.stops) ? row.stops.map((s: unknown) => String(s)) : []
  const pickupPointIds = Array.isArray(row.pickupPointIds)
    ? row.pickupPointIds.map((n: unknown) => Number(n)).filter((n: number) => Number.isFinite(n) && n > 0)
    : []
  return {
    id: String(row.id),
    name: String(row.name || ''),
    sites: stops,
    pickupPointIds,
    driver: String(row.driverName || row.driver_name || ''),
    phone: String(row.driverPhone || row.driver_phone || ''),
    vehicleNo: String(row.vehicleNo || row.vehicle_no || ''),
    scheduleTime: String(row.scheduleTime || row.schedule_time || ''),
    status: Number(row.status ?? 1),
    remark: String(row.remark || ''),
  }
}

export async function fetchDistributionRoutes(params: Record<string, unknown> = {}) {
  const result = await apiRequest<{ total?: number; list?: Record<string, any>[] }>({
    url: '/api/distribution-routes',
    method: 'GET',
    params,
  })
  const list = pickList(result).map(mapDistributionRoute)
  return { total: Number(result.total || list.length), list }
}

export async function createDistributionRouteApi(payload: {
  name: string
  driverName?: string
  driverPhone?: string
  pickupPointIds?: number[]
  stops?: string[]
  remark?: string
  status?: number
}) {
  const created = await apiRequest<Record<string, any>>({
    url: '/api/distribution-routes',
    method: 'POST',
    data: payload,
  })
  return mapDistributionRoute(created)
}

export async function updateDistributionRouteApi(
  id: string | number,
  payload: {
    name?: string
    driverName?: string
    driverPhone?: string
    pickupPointIds?: number[]
    stops?: string[]
    remark?: string
    status?: number
  },
) {
  const updated = await apiRequest<Record<string, any>>({
    url: `/api/distribution-routes/${id}`,
    method: 'PUT',
    data: payload,
  })
  return mapDistributionRoute(updated)
}

export async function deleteDistributionRouteApi(id: string | number) {
  return apiRequest<{ id: number; deleted: boolean }>({
    url: `/api/distribution-routes/${id}`,
    method: 'DELETE',
  })
}

export async function fetchPickupPointOptions() {
  const page = await fetchPickupPointsPage({ page: 1, pageSize: 100 })
  return (page.list || []).map((row: Record<string, any>) => ({
    id: Number(row.id),
    name: String(row.name || ''),
  })).filter((item) => item.id > 0 && item.name)
}

function mapVerification(row: Record<string, any>): VerificationItem {
  return {
    id: Number(row.id),
    verifyCode: String(row.verifyCode || row.verify_code || ''),
    orderId: Number(row.orderId || row.order_id || 0),
    orderSn: String(row.orderSn || row.order_sn || ''),
    pickupPointId: row.pickupPointId ?? row.pickup_point_id ?? null,
    pickupPointName: String(row.pickupPointName || row.pickup_point_name || ''),
    buyerNickname: String(row.buyerNickname || row.buyer_nickname || ''),
    buyerPhone: String(row.buyerPhone || row.buyer_phone || ''),
    status: Number(row.status ?? 0),
    operatorName: String(row.operatorName || row.operator_name || ''),
    verifiedAt: String(row.verifiedAt || row.verified_at || ''),
    orderStatus: row.orderStatus !== undefined ? Number(row.orderStatus) : undefined,
    paidAmountFen: row.paidAmountFen !== undefined ? Number(row.paidAmountFen) : undefined,
    createdAt: String(row.createdAt || row.created_at || ''),
  }
}

export async function fetchVerificationsPage(params: Record<string, unknown> = {}) {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/verifications',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
  return {
    page: Number(result.page || 1),
    pageSize: Number(result.pageSize || 100),
    total: Number(result.total || 0),
    list: pickList(result).map(mapVerification),
  }
}

export async function verifyOrderApi(id: string | number) {
  const updated = await apiRequest<Record<string, any>>({
    url: `/api/verifications/${id}/verify`,
    method: 'POST',
    data: {},
  })
  return mapVerification(updated)
}

const ORDER_STATUS_TEXT: Record<number, OrderRecord['orderStatus']> = {
  10: '待发货',
  20: '待发货',
  30: '已发货',
  40: '已提货',
  50: '已取消',
  60: '已取消',
}

export function mapVerificationToOrder(row: VerificationItem, extra?: Partial<OrderRecord>): OrderRecord {
  const verified = Number(row.status) === 1
  return {
    id: String(row.id),
    orderNo: row.orderSn || String(row.orderId),
    channel: 'group',
    activityTitle: extra?.activityTitle || row.pickupPointName || '团购订单',
    shopName: extra?.shopName || '大团团精选店',
    ownerName: extra?.ownerName || '团长',
    supplyOwner: extra?.supplyOwner || '自营仓',
    followNo: extra?.followNo || `#${row.orderId}`,
    nickname: row.buyerNickname || extra?.nickname || '',
    receiverName: extra?.receiverName || row.buyerNickname || '',
    receiverPhone: extra?.receiverPhone || row.buyerPhone || '',
    virtualPhone: extra?.virtualPhone || '',
    virtualPhoneStatus: extra?.virtualPhoneStatus || '未申请',
    address: extra?.address || row.pickupPointName || '',
    siteName: row.pickupPointName || extra?.siteName || '',
    goodsName: extra?.goodsName || '团购商品',
    skuName: extra?.skuName || '',
    quantity: extra?.quantity || 1,
    verifiedQty: verified ? extra?.quantity || 1 : 0,
    amount: extra?.amount ?? fenToYuan(row.paidAmountFen || 0),
    refundAmount: extra?.refundAmount || 0,
    logisticsType: extra?.logisticsType || '团长自提',
    expressCompany: extra?.expressCompany || '',
    expressNo: extra?.expressNo || '',
    remark: extra?.remark || '',
    activityNo: extra?.activityNo || '',
    orderTime: extra?.orderTime || row.createdAt || '',
    orderStatus: verified ? '已提货' : ORDER_STATUS_TEXT[Number(row.orderStatus)] || extra?.orderStatus || '待提货',
    aftersaleStatus: extra?.aftersaleStatus || '无售后',
    shipUrgency: extra?.shipUrgency || '正常',
    orderType: extra?.orderType || '普通团购',
  }
}

export function mapVerificationToLog(row: VerificationItem, extra?: Partial<OrderRecord>): VerificationLog {
  return {
    id: String(row.id),
    orderNo: row.orderSn || String(row.orderId),
    activityTitle: extra?.activityTitle || row.pickupPointName || '团购订单',
    followNo: extra?.followNo || `#${row.orderId}`,
    nickname: row.buyerNickname || extra?.nickname || '',
    goodsName: extra?.goodsName || '团购商品',
    skuName: extra?.skuName || '',
    verifyQty: extra?.quantity || 1,
    verifyTime: row.verifiedAt || row.createdAt || '',
    operator: row.operatorName || '团长',
    way: '后台核销',
  }
}

function mapBatchRefundTask(row: Record<string, any>): BatchRefundTaskItem {
  return {
    id: Number(row.id),
    taskSn: String(row.taskSn || row.task_sn || ''),
    operatorName: String(row.operatorName || row.operator_name || ''),
    reason: String(row.reason || ''),
    totalCount: Number(row.totalCount || row.total_count || 0),
    succeededCount: Number(row.succeededCount || row.succeeded_count || 0),
    failedCount: Number(row.failedCount || row.failed_count || 0),
    totalRefundFen: Number(row.totalRefundFen || row.total_refund_fen || 0),
    status: Number(row.status ?? 1),
    items: Array.isArray(row.items) ? row.items : [],
    createdAt: String(row.createdAt || row.created_at || ''),
  }
}

export function mapBatchRefundTaskToView(row: BatchRefundTaskItem): BatchRefundTask & {
  operatedAt: string
  taskNo: string
  refundAmount: string
  refundCount: number
  operator: string
} {
  return {
    id: String(row.id),
    createTime: row.createdAt,
    count: row.totalCount,
    totalAmount: fenToYuan(row.totalRefundFen),
    reason: row.reason,
    status: row.status === 1 ? '已完成' : '处理中',
    operator: row.operatorName,
    operatedAt: row.createdAt,
    taskNo: row.taskSn,
    refundAmount: `¥${fenToYuanText(row.totalRefundFen)}`,
    refundCount: row.totalCount,
  }
}

export async function fetchBatchRefundTasksPage(params: Record<string, unknown> = {}) {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/orders/batch-refund-tasks',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
  return {
    page: Number(result.page || 1),
    pageSize: Number(result.pageSize || 100),
    total: Number(result.total || 0),
    list: pickList(result).map(mapBatchRefundTask),
  }
}

export async function createBatchRefundTaskApi(payload: {
  orderIds?: number[]
  items?: Array<{ orderId: number; amountFen?: number; reason?: string }>
  reason?: string
}) {
  const created = await apiRequest<Record<string, any>>({
    url: '/api/orders/batch-refund-tasks',
    method: 'POST',
    data: payload,
  })
  return mapBatchRefundTask(created)
}

export async function fetchSupplierReturnAddresses() {
  const result = await apiRequest<{ total?: number; list?: SupplierReturnAddressApi[] }>({
    url: '/api/supplier/return-addresses',
    method: 'GET',
  })
  return pickList(result) as SupplierReturnAddressApi[]
}

export async function createSupplierReturnAddressApi(payload: {
  receiverName: string
  receiverPhone: string
  province?: string
  city?: string
  district?: string
  detailAddress: string
  isDefault?: boolean
  remark?: string
}) {
  return apiRequest<SupplierReturnAddressApi>({
    url: '/api/supplier/return-addresses',
    method: 'POST',
    data: payload,
  })
}

export async function updateSupplierReturnAddressApi(
  id: string | number,
  payload: Partial<{
    receiverName: string
    receiverPhone: string
    province: string
    city: string
    district: string
    detailAddress: string
    isDefault: boolean
    remark: string
  }>,
) {
  return apiRequest<SupplierReturnAddressApi>({
    url: `/api/supplier/return-addresses/${id}`,
    method: 'PUT',
    data: payload,
  })
}

export async function deleteSupplierReturnAddressApi(id: string | number) {
  return apiRequest<{ id: number; deleted: boolean }>({
    url: `/api/supplier/return-addresses/${id}`,
    method: 'DELETE',
  })
}

export async function fetchSupplierAftersaleSettings() {
  return apiRequest<SupplierAftersaleSettings>({
    url: '/api/supplier/aftersale-settings',
    method: 'GET',
  })
}

export async function updateSupplierAftersaleSettingsApi(payload: Partial<SupplierAftersaleSettings>) {
  return apiRequest<SupplierAftersaleSettings>({
    url: '/api/supplier/aftersale-settings',
    method: 'PUT',
    data: payload,
  })
}

export async function shipSupplierPurchaseOrder(
  id: string | number,
  payload: { expressCompany: string; expressNo: string },
) {
  return apiRequest<Record<string, unknown>>({
    url: `/api/supplier/purchase-orders/${id}/ship`,
    method: 'POST',
    data: {
      expressCompany: payload.expressCompany,
      expressNo: payload.expressNo,
    },
  })
}

export async function fetchSupplierPurchaseOrders(params: Record<string, unknown> = {}) {
  const result = await apiRequest<
    PageResult<SupplierPurchaseOrder> & {
      summary?: { orderCount: number; totalRetailFen: number; totalSupplyFen: number }
    }
  >({
    url: '/api/supplier/purchase-orders',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
  return {
    page: Number(result.page || 1),
    pageSize: Number(result.pageSize || 100),
    total: Number(result.total || 0),
    summary: result.summary,
    list: pickList(result) as SupplierPurchaseOrder[],
  }
}

const PURCHASE_STATUS_TEXT: Record<number, string> = {
  10: '待支付',
  20: '待发货',
  30: '已发货',
  40: '已完成',
  50: '已取消',
  60: '已退款',
}

export function mapPurchaseOrderToView(row: SupplierPurchaseOrder) {
  const first = row.items?.[0]
  const goodsInfo = first
    ? `${first.goodsTitle}${first.skuName ? ' / ' + first.skuName : ''} × ${first.quantity}`
    : `共 ${row.totalQuantity || 0} 件`
  return {
    id: row.id,
    orderSn: row.orderSn,
    purchaseOrderSn: row.purchaseOrderSn,
    leaderOrderInfo: `${row.captainName} / ${row.purchaseOrderSn}`,
    groupNoWechat: row.buyerNickname || '--',
    goodsInfo,
    orderAmount: `¥${fenToYuanText(row.supplyAmountFen || row.retailAmountFen)}`,
    pushTime: row.createdAt,
    payTime: row.createdAt,
    logisticsInfo: [row.expressCompany, row.expressNo].filter(Boolean).join(' ') || '--',
    orderStatus: PURCHASE_STATUS_TEXT[Number(row.status)] || String(row.status),
    payStatus: Number(row.status) === 10 ? '未支付' : '已支付',
    remark: '',
    rawStatus: Number(row.status),
    captainName: row.captainName,
    receiverPhone: row.receiverPhone,
  }
}
