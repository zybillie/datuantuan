import { apiRequest } from './request'
import { fenToYuan, yuanToFen } from './money'
import type { DttGoodsItem, DttGroupActivity, DttShopInfo } from './coreData'
import type { AftersaleRecord, OrderRecord } from './orders'
// type-only imports avoid runtime cycles with coreData/orders

export interface PageResult<T> {
  page: number
  pageSize: number
  total: number
  list: T[]
}

export interface AuthUserInfo {
  id: number
  role: string
  nickname: string
  avatarUrl?: string
  phone?: string
  realName?: string
  shopName?: string
}

function asRecord(value: unknown): Record<string, any> {
  return value && typeof value === 'object' ? (value as Record<string, any>) : {}
}

function pickList(result: any): any[] {
  if (Array.isArray(result)) return result
  if (Array.isArray(result?.list)) return result.list
  return []
}

export function parseGoodsImages(row: Record<string, any>): string[] {
  const cover = String(row.cover_url || row.coverUrl || '').trim()
  let images: string[] = []
  const raw = row.images_json ?? row.imagesJson ?? row.images
  if (Array.isArray(raw)) {
    images = raw.map((item) => String(item || '').trim()).filter(Boolean)
  } else if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) images = parsed.map((item) => String(item || '').trim()).filter(Boolean)
    } catch {
      images = [raw.trim()]
    }
  }
  if (cover && !images.includes(cover)) images = [cover, ...images]
  return images
}

export function mapGoodsRow(row: Record<string, any>): DttGoodsItem {
  const statusNum = Number(row.status)
  const images = parseGoodsImages(row)
  return {
    id: String(row.id),
    goodsId: String(row.id),
    title: String(row.title || ''),
    description: String(row.subtitle || row.description || ''),
    price: fenToYuan(row.price_fen ?? row.priceFen),
    originalPrice: fenToYuan(row.original_price_fen ?? row.originalPriceFen ?? row.price_fen),
    spec: '',
    category: String(row.platform_category_path || row.category || '未分类'),
    stock: Number(row.stock || 0),
    status: statusNum === 1 ? '销售中' : '已下架',
    inMall: statusNum === 1,
    image: String(row.cover_url || images[0] || ''),
    images,
    updatedAt: String(row.updated_at || row.created_at || ''),
    goodsCode: String(row.id),
  }
}

function mapActivityStatus(status: unknown): DttGroupActivity['status'] {
  const n = Number(status)
  if (n === 2) return '已结束'
  if (n === 3) return '未开始'
  return '进行中'
}

export function activityStatusToCode(status: DttGroupActivity['status'] | string): number {
  if (status === '已结束' || status === '回收站') return 2
  if (status === '未开始') return 3
  return 1
}

export function mapActivityRow(row: Record<string, any>, goodsIds: string[] = []): DttGroupActivity {
  return {
    id: String(row.id),
    title: String(row.title || ''),
    type: '普通团购',
    category: String(row.description || '未分类'),
    status: mapActivityStatus(row.status),
    publishTime: String(row.start_time || row.created_at || ''),
    endTime: String(row.end_time || ''),
    goodsIds,
    orderCount: Number(row.order_count || 0),
    gmv: fenToYuan(row.gmv_fen),
    viewCount: 0,
  }
}

const ORDER_STATUS_TEXT: Record<number, OrderRecord['orderStatus']> = {
  10: '待发货',
  20: '待发货',
  30: '已发货',
  40: '已完成',
  50: '已取消',
  60: '已取消',
}

const AFTERSALE_ORDER_STATUS_TEXT: Record<number, string> = {
  10: '待支付',
  20: '已支付，待发货',
  30: '已发货',
  40: '已完成',
  50: '已取消',
  60: '已退款',
}

function mapAftersaleStatus(row: Record<string, any>, status: number, refundFen: number): OrderRecord['aftersaleStatus'] {
  const raw = String(row.aftersale_status || row.aftersaleStatus || '').trim()
  if (raw === '待退款' || raw === '退款待处理') return '待退款'
  if (raw === '待团长收货' || raw === '待团员处理' || raw === '已拒绝退款' || raw === '售后已撤销') return raw
  if (raw === '已退款' || status === 60 || refundFen > 0) return '已退款'
  return '无售后'
}

function mapShipUrgency(row: Record<string, any>, status: number): OrderRecord['shipUrgency'] {
  const raw = String(row.ship_urgency || row.shipUrgency || '').trim()
  if (raw === '超过72小时未发货' || raw === '即将逾期发货' || raw === '已逾期发货' || raw === '正常') {
    return raw
  }
  if (status !== 10 && status !== 20) return '正常'
  const start = Date.parse(String(row.paid_at || row.created_at || '').replace(' ', 'T'))
  if (!Number.isFinite(start)) return '正常'
  const hours = (Date.now() - start) / 36e5
  if (hours >= 72) return '超过72小时未发货'
  if (hours >= 60) return '即将逾期发货'
  return '正常'
}

export function mapOrderRow(row: Record<string, any>, items: Record<string, any>[] = []): OrderRecord {
  const resolvedItems = items.length ? items : Array.isArray(row.items) ? row.items : []
  const first = resolvedItems[0] || {}
  const status = Number(row.status)
  const refundFen = Number(row.refund_amount_fen || 0)
  const resellId = Number(row.resell_captain_id || row.resellCaptainId || 0)
  const activityType = String(row.activity_type || row.activityType || '')
  const orderTypeRaw = String(row.order_type || row.orderType || '')
  const orderType: OrderRecord['orderType'] =
    orderTypeRaw === '帮卖团购' || orderTypeRaw === '秒杀团购' || orderTypeRaw === '积分兑换' || orderTypeRaw === '本地生活'
      ? orderTypeRaw
      : activityType === 'seckill'
        ? '秒杀团购'
        : resellId > 0
          ? '帮卖团购'
          : '普通团购'
  const logisticsRaw = String(row.logistics_type || row.logisticsType || '')
  const logisticsType: OrderRecord['logisticsType'] =
    logisticsRaw === '快递物流' || logisticsRaw === '团长自提' || logisticsRaw === '同城配送' || logisticsRaw === '到店核销'
      ? logisticsRaw
      : String(row.express_no || '').trim()
        ? '快递物流'
        : '团长自提'
  return {
    id: String(row.id),
    orderNo: String(row.order_sn || row.id),
    channel: 'group',
    activityTitle: String(row.activity_title || row.activityTitle || (row.activity_id ? `团购活动 #${row.activity_id}` : '团购订单')),
    shopName: String(row.shop_name || row.shopName || '大团团精选店'),
    ownerName: String(row.captain_name || row.owner_name || row.ownerName || '团长'),
    supplyOwner: String(row.supply_captain_name || row.supply_owner || row.supplyOwner || '自营仓'),
    followNo: String(row.follow_no || row.followNo || `#${row.buyer_id || row.id}`),
    nickname: String(row.buyer_nickname || ''),
    receiverName: String(row.receiver_name || ''),
    receiverPhone: String(row.receiver_phone || ''),
    virtualPhone: String(row.virtual_phone || row.virtualPhone || ''),
    virtualPhoneStatus: (row.virtual_phone_status || row.virtualPhoneStatus || '未申请') as OrderRecord['virtualPhoneStatus'],
    address: String(row.receiver_address || ''),
    siteName: String(row.pickup_point_name || row.site_name || row.siteName || ''),
    goodsName: String(row.goods_title || first.goods_title || first.title || '团购商品'),
    skuName: String(first.sku_name || row.sku_name || ''),
    quantity: Number(row.total_quantity || first.quantity || 1),
    verifiedQty: Number(row.verified_qty || row.verifiedQty || 0),
    amount: fenToYuan(row.paid_amount_fen ?? row.total_amount_fen),
    refundAmount: fenToYuan(refundFen),
    logisticsType,
    expressCompany: String(row.express_company || ''),
    expressNo: String(row.express_no || ''),
    remark: String(row.remark || ''),
    privateRemark: String(row.private_remark || row.privateRemark || ''),
    activityNo: row.activity_id ? String(row.activity_id) : '',
    orderTime: String(row.created_at || row.paid_at || ''),
    orderStatus: ORDER_STATUS_TEXT[status] || '待发货',
    aftersaleStatus: mapAftersaleStatus(row, status, refundFen),
    shipUrgency: mapShipUrgency(row, status),
    orderType,
  }
}

const AFTERSALE_STATUS_TEXT: Record<number, AftersaleRecord['aftersaleStatus']> = {
  1: '退款待处理',
  2: '待团长收货',
  3: '已拒绝',
  4: '已完成',
}

export function mapAftersaleRow(row: Record<string, any>): AftersaleRecord {
  const status = Number(row.status)
  return {
    id: String(row.id),
    orderNo: String(row.order_sn || row.order_id || ''),
    goodsName: String(row.reason || '售后退款'),
    skuName: '',
    quantity: 1,
    amount: fenToYuan(row.amount_fen),
    aftersaleStatus: AFTERSALE_STATUS_TEXT[status] || '退款待处理',
    handlerRole: '待我处理',
    aftersaleType: Number(row.type) === 2 ? '退货退款' : '仅退款',
    applyTime: String(row.created_at || ''),
    applyReason: String(row.reason || ''),
    orderStatus: AFTERSALE_ORDER_STATUS_TEXT[Number(row.order_status)] || String(row.order_status ?? ''),
    returnLogistics: '--',
    remark: '',
    activityTitle: '',
    followNo: '',
    nickname: String(row.buyer_nickname || ''),
    supplyOwner: '',
    helpOwner: '',
  }
}

export async function fetchAuthMe(): Promise<AuthUserInfo> {
  return apiRequest<AuthUserInfo>({ url: '/api/auth/me', method: 'GET' })
}

export async function fetchShopInfoFromMe(): Promise<DttShopInfo> {
  const me = await fetchAuthMe()
  return {
    shopName: String(me.shopName || me.nickname || '大团团精选店'),
    logistics: '快递',
    notice: String(me.shopName || me.nickname || ''),
    shareDesc: '',
    deliveryScope: '',
    pickupName: '',
    orderTip: '',
    shopNo: `DTT-${me.id || 1}`,
  }
}

export async function fetchGoodsPage(params: Record<string, unknown> = {}): Promise<PageResult<DttGoodsItem>> {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/goods',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
  return {
    page: Number(result.page || 1),
    pageSize: Number(result.pageSize || 100),
    total: Number(result.total || 0),
    list: pickList(result).map(mapGoodsRow),
  }
}

export interface CatalogGoodsItem {
  id: string
  title: string
  subtitle: string
  coverUrl: string
  priceYuan: number
  originalPriceYuan: number
  stock: number
  sourceType: string
  sourceLabel: string
  category: string
}

const CATALOG_SOURCE_LABEL: Record<string, string> = {
  platform_supply: '总部货盘',
  supplier: '供货商',
}

export function mapCatalogGoodsRow(row: Record<string, any>): CatalogGoodsItem {
  const sourceType = String(row.source_type || row.sourceType || '')
  return {
    id: String(row.id),
    title: String(row.title || ''),
    subtitle: String(row.subtitle || ''),
    coverUrl: String(row.cover_url || row.coverUrl || ''),
    priceYuan: fenToYuan(row.price_fen ?? row.priceFen),
    originalPriceYuan: fenToYuan(row.original_price_fen ?? row.originalPriceFen ?? row.price_fen ?? row.priceFen),
    stock: Number(row.stock || 0),
    sourceType,
    sourceLabel: CATALOG_SOURCE_LABEL[sourceType] || '选品',
    category: String(row.platform_category_path || row.platformCategoryPath || row.category || '未分类'),
  }
}

export async function fetchGoodsCatalog(params: Record<string, unknown> = {}): Promise<PageResult<CatalogGoodsItem>> {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/goods/catalog',
    method: 'GET',
    params: { page: 1, pageSize: 20, ...params },
  })
  return {
    page: Number(result.page || 1),
    pageSize: Number(result.pageSize || 20),
    total: Number(result.total || 0),
    list: pickList(result)
      .filter((row) => {
        const source = String((row as Record<string, any>).source_type || (row as Record<string, any>).sourceType || '')
        return source === 'platform_supply' || source === 'supplier'
      })
      .map((row) => mapCatalogGoodsRow(row as Record<string, any>)),
  }
}

export async function fetchGoodsDetail(id: string | number) {
  const row = await apiRequest<Record<string, any>>({ url: `/api/goods/${id}`, method: 'GET' })
  return { ...mapGoodsRow(row), raw: row }
}

export async function createGoodsApi(payload: {
  title: string
  subtitle?: string
  priceYuan: number
  originalPriceYuan?: number
  stock?: number
  platformCategoryId?: number | null
  platformCategoryPath?: string
  libraryCategoryId?: number | null
  status?: number
  coverUrl?: string
  images?: string[]
}) {
  const images = (payload.images || []).map((item) => String(item || '').trim()).filter(Boolean)
  const coverUrl = String(payload.coverUrl || images[0] || '').trim()
  const created = await apiRequest<Record<string, any>>({
    url: '/api/goods',
    method: 'POST',
    data: {
      title: payload.title,
      subtitle: payload.subtitle || '',
      priceFen: yuanToFen(payload.priceYuan),
      originalPriceFen: yuanToFen(payload.originalPriceYuan ?? payload.priceYuan),
      stock: Number(payload.stock || 0),
      platformCategoryId: payload.platformCategoryId ?? undefined,
      platformCategoryPath: payload.platformCategoryPath || '',
      libraryCategoryId: payload.libraryCategoryId ?? undefined,
      status: payload.status ?? 1,
      coverUrl,
      cover_url: coverUrl,
      images,
      images_json: images,
    },
  })
  return mapGoodsRow(created)
}

export async function updateGoodsApi(
  id: string | number,
  payload: {
    title?: string
    subtitle?: string
    priceYuan?: number
    stock?: number
    platformCategoryId?: number | null
    platformCategoryPath?: string
    libraryCategoryId?: number | null
    status?: number
    coverUrl?: string
    images?: string[]
  },
) {
  const images = payload.images !== undefined
    ? payload.images.map((item) => String(item || '').trim()).filter(Boolean)
    : undefined
  const coverUrl = payload.coverUrl !== undefined
    ? String(payload.coverUrl || '').trim()
    : images
      ? String(images[0] || '').trim()
      : undefined
  const updated = await apiRequest<Record<string, any>>({
    url: `/api/goods/${id}`,
    method: 'PUT',
    data: {
      title: payload.title,
      subtitle: payload.subtitle,
      priceFen: payload.priceYuan !== undefined ? yuanToFen(payload.priceYuan) : undefined,
      stock: payload.stock,
      platformCategoryId: payload.platformCategoryId ?? undefined,
      platformCategoryPath: payload.platformCategoryPath,
      libraryCategoryId: payload.libraryCategoryId ?? undefined,
      status: payload.status,
      coverUrl,
      cover_url: coverUrl,
      images,
      images_json: images,
    },
  })
  return mapGoodsRow(updated)
}

export async function deleteGoodsApi(id: string | number) {
  return apiRequest<{ id: number; deleted: boolean }>({ url: `/api/goods/${id}`, method: 'DELETE' })
}

export async function fetchLibraryCategories(): Promise<Array<{ id: number; name: string }>> {
  const result = await apiRequest<{ category_name_list: Array<{ category_id: number; category_name: string }> }>({
    url: '/api/ktt_group/goods_library/category/query',
    method: 'GET',
  })
  return (result.category_name_list || []).map((c) => ({ id: Number(c.category_id), name: String(c.category_name) }))
}

export async function fetchCategoryTree(source: 'pc' | 'supplier' = 'pc') {
  return apiRequest<{ source: string; total: number; tree: any[] }>({
    url: '/api/categories/tree',
    method: 'GET',
    params: { source },
  })
}

export async function fetchFirstLevelCategories() {
  return apiRequest<{ category_list: any[] }>({
    url: '/api/ktt_group/group_query/category/query_goods_first_level_category_list',
    method: 'POST',
    data: {},
  })
}

export async function fetchSubCategories(parentId: number) {
  return apiRequest<{ category_list: any[] }>({
    url: '/api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id',
    method: 'POST',
    data: { parent_id: parentId },
  })
}

export async function fetchRecentCategories() {
  return apiRequest<{ category_list: any[] }>({
    url: '/api/ktt_group/group_query/category/query_recent_goods_category',
    method: 'POST',
    data: {},
  })
}

export async function searchCategories(keyword: string) {
  return apiRequest<{ cat_info_v2_lists: any[] }>({
    url: '/api/ktt_group/group_query/category/query_goods_category_search',
    method: 'POST',
    data: { keyword },
  })
}

export async function fetchCategoryPropertyTemplate(catId: number) {
  return apiRequest<{ category_id: number; goods_property_list: any[] }>({
    url: '/api/ktt_group/group_query/category/query_category_property_template',
    method: 'POST',
    data: { cat_id: catId },
  })
}

export async function fetchSupplierCategories() {
  return apiRequest<{ category_list: any[] }>({
    url: '/api/purchase/goods/library/supplier/query_cat_list',
    method: 'POST',
    data: {},
  })
}

export async function fetchActivitiesPage(params: Record<string, unknown> = {}) {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/activities',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
  const list = pickList(result)
  const mapped: DttGroupActivity[] = []
  for (const row of list) {
    let goodsIds: string[] = []
    try {
      const detail = await apiRequest<Record<string, any>>({ url: `/api/activities/${row.id}`, method: 'GET' })
      goodsIds = (detail.goods || []).map((g: any) => String(g.goods_id || g.goodsId))
    } catch {
      goodsIds = []
    }
    mapped.push(mapActivityRow(row, goodsIds))
  }
  return { ...result, list: mapped }
}

export async function fetchActivityDetail(id: string | number) {
  const row = await apiRequest<Record<string, any>>({ url: `/api/activities/${id}`, method: 'GET' })
  const goodsIds = (row.goods || []).map((g: any) => String(g.goods_id || g.goodsId))
  return { activity: mapActivityRow(row, goodsIds), raw: row }
}

export async function createActivityApi(payload: {
  title: string
  description?: string
  endTime?: string
  status?: number
  goods?: Array<{ goodsId: number; priceFen: number; stock?: number }>
}) {
  const created = await apiRequest<Record<string, any>>({
    url: '/api/activities',
    method: 'POST',
    data: payload,
  })
  const goodsIds = (created.goods || []).map((g: any) => String(g.goods_id || g.goodsId))
  return mapActivityRow(created, goodsIds)
}

export async function updateActivityApi(id: string | number, payload: Record<string, unknown>) {
  return apiRequest<Record<string, any>>({
    url: `/api/activities/${id}`,
    method: 'PUT',
    data: payload,
  })
}

export async function updateActivityStatusApi(id: string | number, status: number) {
  const updated = await apiRequest<Record<string, any>>({
    url: `/api/activities/${id}/status`,
    method: 'PUT',
    data: { status },
  })
  return mapActivityRow(updated)
}

export async function fetchOrdersPage(params: Record<string, unknown> = {}) {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/orders',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
  const mapped: OrderRecord[] = []
  for (const row of pickList(result)) {
    const items = Array.isArray(row.items) ? row.items : []
    if (items.length) {
      mapped.push(mapOrderRow(row, items))
      continue
    }
    try {
      const detail = await apiRequest<Record<string, any>>({ url: `/api/orders/${row.id}`, method: 'GET' })
      mapped.push(mapOrderRow({ ...row, ...detail }, detail.items || []))
    } catch {
      mapped.push(mapOrderRow(row, items))
    }
  }
  return { ...result, list: mapped }
}

export async function fetchAllGroupOrders(params: Record<string, unknown> = {}) {
  const rows: OrderRecord[] = []
  let page = 1
  while (page <= 50) {
    const result = await fetchOrdersPage({ ...params, page, pageSize: 100 })
    rows.push(...result.list)
    const total = Number(result.total ?? rows.length)
    if (!result.list.length || rows.length >= total || result.list.length < 100) break
    page += 1
  }
  return rows
}

export async function updateOrderRemarkApi(
  id: string | number,
  payload: { remark?: string; privateRemark?: string },
) {
  return apiRequest<Record<string, any>>({
    url: `/api/orders/${id}/remark`,
    method: 'PUT',
    data: payload,
  })
}

export async function updateOrderLogisticsApi(
  id: string | number,
  payload: { expressCompany: string; expressNo: string; markShipped?: boolean },
) {
  return apiRequest<Record<string, any>>({
    url: `/api/orders/${id}/logistics`,
    method: 'PUT',
    data: payload,
  })
}

export async function cancelOrderApi(id: string | number, reason?: string) {
  return apiRequest<Record<string, any>>({
    url: `/api/orders/${id}/cancel`,
    method: 'POST',
    data: { reason },
  })
}

export async function verifyCaptainOrderApi(id: string | number, quantity: number) {
  return apiRequest<Record<string, any>>({
    url: `/api/orders/${id}/verify`,
    method: 'POST',
    data: { quantity },
  })
}

export async function refundCaptainOrderApi(
  id: string | number,
  payload: { amountFen: number; reason?: string; mode?: 'only' | 'cancel_goods' },
) {
  return apiRequest<Record<string, any>>({
    url: `/api/orders/${id}/refund`,
    method: 'POST',
    data: {
      amountFen: payload.amountFen,
      reason: payload.reason,
      mode: payload.mode === 'cancel_goods' ? 'cancel_and_refund' : 'refund_only',
    },
  })
}

export async function fetchOrderDetail(id: string | number) {
  const row = await apiRequest<Record<string, any>>({ url: `/api/orders/${id}`, method: 'GET' })
  return mapOrderRow(row, row.items || [])
}

export async function createOrderApi(payload: {
  activityId?: number
  receiverName?: string
  receiverPhone?: string
  receiverAddress?: string
  remark?: string
  items: Array<{ goodsId: number; skuId?: number; quantity: number }>
}) {
  return apiRequest<Record<string, any>>({ url: '/api/orders', method: 'POST', data: payload })
}

export async function updateOrderStatusApi(
  id: string | number,
  payload: { status: number; expressCompany?: string; expressNo?: string },
) {
  return apiRequest<Record<string, any>>({
    url: `/api/orders/${id}/status`,
    method: 'PUT',
    data: payload,
  })
}

export async function batchShipOrdersApi(payload: {
  items?: Array<{ orderId?: number; orderSn?: string; expressCompany?: string; expressNo?: string }>
  orderIds?: number[]
  expressCompany?: string
  expressNoPrefix?: string
}) {
  return apiRequest<{
    total: number
    succeededCount: number
    failedCount: number
    succeeded: any[]
    failed: any[]
  }>({
    url: '/api/orders/batch-ship',
    method: 'POST',
    data: payload,
  })
}

export async function fetchMembersPage(params: Record<string, unknown> = {}) {
  return apiRequest<PageResult<Record<string, any>>>({
    url: '/api/members',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
}

export async function fetchMemberDetail(id: string | number) {
  return apiRequest<Record<string, any>>({ url: `/api/members/${id}`, method: 'GET' })
}

export async function fetchAfterSalesPage(params: Record<string, unknown> = {}) {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/after-sales',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
  return { ...result, list: pickList(result).map(mapAftersaleRow), rawList: pickList(result) }
}

export async function createAfterSaleApi(payload: { orderId: number; type?: number; reason: string; amountFen?: number }) {
  return apiRequest<Record<string, any>>({ url: '/api/after-sales', method: 'POST', data: payload })
}

export async function reviewAfterSaleApi(id: string | number, action: 'approve' | 'reject', remark?: string) {
  return apiRequest<Record<string, any>>({
    url: `/api/after-sales/${id}/review`,
    method: 'PUT',
    data: { action, remark },
  })
}

export async function fetchFinanceSummary() {
  return apiRequest<Record<string, any>>({ url: '/api/finance/summary', method: 'GET' })
}

export async function fetchFinanceLedgers(params: Record<string, unknown> = {}) {
  return apiRequest<PageResult<Record<string, any>>>({
    url: '/api/finance/ledgers',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
}

export async function fetchFinanceWithdraws(params: Record<string, unknown> = {}) {
  return apiRequest<PageResult<Record<string, any>>>({
    url: '/api/finance/withdraws',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
}

export async function applyFinanceWithdraw(amountYuan: number, accountName?: string, channel = 'wechat_change') {
  const amountFen = yuanToFen(amountYuan)
  if (!Number.isFinite(amountFen) || amountFen <= 0) {
    throw new Error('提现金额必须大于 0')
  }
  try {
    return await apiRequest<Record<string, any>>({
      url: '/api/finance/withdraw',
      method: 'POST',
      data: { amountFen, amount_fen: amountFen, accountName, channel },
    })
  } catch (err: any) {
    if (err?.error_code === 40018 || err?.status === 400 && String(err?.message || '').includes('余额不足')) {
      throw new Error('可提现余额不足')
    }
    throw err
  }
}

export function pickUploadedImageUrl(payload: unknown): string {
  const visit = (value: unknown, depth = 0): string => {
    if (!value || depth > 4) return ''
    if (typeof value === 'string') return value.trim()
    if (typeof value !== 'object') return ''
    const rec = value as Record<string, any>
    const direct = rec.url || rec.fullUrl || rec.imageUrl || rec.image_url || rec.coverUrl || rec.cover_url
    if (typeof direct === 'string' && direct.trim()) return direct.trim()
    return visit(rec.result, depth + 1) || visit(rec.data, depth + 1)
  }
  return visit(payload)
}

export async function uploadImageFile(file: File): Promise<string> {
  const form = new FormData()
  form.append('file', file)
  const result = await apiRequest<Record<string, any>>({
    url: '/api/upload/image',
    method: 'POST',
    data: form,
  })
  const url = pickUploadedImageUrl(result)
  if (!url) throw new Error('上传成功但未返回图片地址')
  return url
}

export interface PickupPointPayload {
  name: string
  contactName?: string
  contactPhone?: string
  province?: string
  city?: string
  district?: string
  address: string
  businessHours?: string
  status?: number | string
}

export function splitPickupLocation(location: string): { province: string; city: string; district: string } {
  const parts = String(location || '')
    .split('/')
    .map((item) => item.trim())
    .filter(Boolean)
  return {
    province: parts[0] || '',
    city: parts[1] || '',
    district: parts[2] || '',
  }
}

export function joinPickupLocation(row: Record<string, any>): string {
  return [row.province, row.city, row.district].map((item) => String(item || '').trim()).filter(Boolean).join('/')
}

export async function fetchPickupPointsPage(params: Record<string, unknown> = {}) {
  const result = await apiRequest<{ captainId?: number; total?: number; list?: Record<string, any>[] }>({
    url: '/api/pickup-points',
    method: 'GET',
    params,
  })
  const list = pickList(result)
  return {
    page: 1,
    pageSize: list.length,
    total: Number(result.total || list.length),
    list,
  }
}

export async function createPickupPointApi(payload: PickupPointPayload) {
  return apiRequest<Record<string, any>>({
    url: '/api/pickup-points',
    method: 'POST',
    data: payload,
  })
}

export async function updatePickupPointApi(id: string | number, payload: Partial<PickupPointPayload>) {
  return apiRequest<Record<string, any>>({
    url: `/api/pickup-points/${id}`,
    method: 'PUT',
    data: payload,
  })
}

export async function deletePickupPointApi(id: string | number) {
  return apiRequest<{ id: number; deleted: boolean; status: number }>({
    url: `/api/pickup-points/${id}`,
    method: 'DELETE',
  })
}

export async function fetchStatsOverview(params: { startDate?: string; endDate?: string } = {}) {
  return apiRequest<Record<string, any>>({
    url: '/api/stats/overview',
    method: 'GET',
    params,
  })
}

export async function fetchSupplierGoodsPage(params: Record<string, unknown> = {}) {
  return apiRequest<PageResult<Record<string, any>>>({
    url: '/api/supplier/goods',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
}

export async function fetchSupplierGoodsDetail(id: string | number) {
  return apiRequest<Record<string, any>>({ url: `/api/supplier/goods/${id}`, method: 'GET' })
}

export async function createSupplierGoodsApi(payload: {
  categoryId: number
  title: string
  coverUrl?: string
  supplyPriceYuan: number
  retailPriceYuan?: number
  stock?: number
  properties?: unknown[]
}) {
  return apiRequest<Record<string, any>>({
    url: '/api/supplier/goods',
    method: 'POST',
    data: {
      categoryId: payload.categoryId,
      title: payload.title,
      coverUrl: payload.coverUrl || '',
      supplyPriceFen: yuanToFen(payload.supplyPriceYuan),
      retailPriceFen: yuanToFen(payload.retailPriceYuan ?? payload.supplyPriceYuan),
      stock: Number(payload.stock || 0),
      properties: payload.properties || [],
    },
  })
}

export async function updateSupplierGoodsApi(
  id: string | number,
  payload: {
    categoryId?: number
    title?: string
    coverUrl?: string
    supplyPriceYuan?: number
    retailPriceYuan?: number
    stock?: number
    properties?: unknown[]
    auditStatus?: number
  },
) {
  return apiRequest<Record<string, any>>({
    url: `/api/supplier/goods/${id}`,
    method: 'PUT',
    data: {
      categoryId: payload.categoryId,
      title: payload.title,
      coverUrl: payload.coverUrl,
      supplyPriceFen: payload.supplyPriceYuan !== undefined ? yuanToFen(payload.supplyPriceYuan) : undefined,
      retailPriceFen: payload.retailPriceYuan !== undefined ? yuanToFen(payload.retailPriceYuan) : undefined,
      stock: payload.stock,
      properties: payload.properties,
      auditStatus: payload.auditStatus,
    },
  })
}

export async function fetchSupplierSettlements(params: Record<string, unknown> = {}) {
  return apiRequest<PageResult<Record<string, any>> & { summary: Record<string, number> }>({
    url: '/api/supplier/settlements',
    method: 'GET',
    params: { page: 1, pageSize: 100, ...params },
  })
}

export async function createSupplierSettlementApi(payload: {
  periodStart: string
  periodEnd: string
  orderCount?: number
  amountFen?: number
}) {
  return apiRequest<Record<string, any>>({
    url: '/api/supplier/settlements',
    method: 'POST',
    data: payload,
  })
}

export async function settleSupplierSettlementApi(id: string | number) {
  return apiRequest<Record<string, any>>({
    url: `/api/supplier/settlements/${id}/settle`,
    method: 'PUT',
    data: {},
  })
}

export { asRecord }
