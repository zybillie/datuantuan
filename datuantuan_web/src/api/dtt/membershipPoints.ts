import { apiRequest } from './request'
import { fenToYuanText } from './money'
import { formatChinaDateTime } from '@/utils/dttFormat'

export interface PageResult<T> {
  page: number
  pageSize: number
  total: number
  list: T[]
}

export interface MembershipLevel {
  id: number
  captainId: number
  levelNo: number
  name: string
  minGrowth: number
  pointsRate: number
  discountRate: number
  benefitsDesc: string
  status: number
  createdAt: string
  updatedAt: string
}

export interface MembershipLevelPayload {
  name: string
  levelNo?: number
  minGrowth: number
  pointsRate?: number
  discountRate?: number
  benefitsDesc?: string
  status?: number
}

export interface MembershipMember {
  userId: number
  captainId: number
  nickname: string
  avatarUrl: string
  phone: string
  realName: string
  levelId: number
  levelName: string
  growthValue: number
  pointsBalance: number
  totalPointsEarned: number
  totalPointsSpent: number
  orderCount: number
  totalSpentFen: number
  updatedAt: string
}

export interface MembershipMemberQuery {
  page?: number
  pageSize?: number
  keyword?: string
  levelId?: number | ''
}

export interface PointsAdjustPayload {
  delta: number
  growthDelta?: number
  remark?: string
}

export interface PointsAdjustResult {
  account: {
    captainId: number
    userId: number
    levelId: number
    levelName: string
    growthValue: number
    pointsBalance: number
    totalPointsEarned: number
    totalPointsSpent: number
    updatedAt: string
  }
  ledger: {
    id: number
    captainId: number
    userId: number
    changePoints: number
    balanceAfter: number
    changeGrowth: number
    growthAfter: number
    bizType: string
    bizId: string
    remark: string
    operatorId: number
    createdAt: string
  }
}

export type PointsGoodsFulfillType = 'express' | 'verify'

export interface PointsGoods {
  id: number
  captainId: number
  title: string
  coverUrl: string
  description: string
  pointsPrice: number
  marketPriceFen: number
  stock: number
  redeemedCount: number
  limitPerUser: number
  fulfillType: PointsGoodsFulfillType
  status: number
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface PointsGoodsPayload {
  title: string
  coverUrl?: string
  description?: string
  pointsPrice: number
  marketPriceFen?: number
  stock: number
  limitPerUser?: number
  fulfillType?: PointsGoodsFulfillType
  status?: number
  sortOrder?: number
}

export interface PointsGoodsQuery {
  page?: number
  pageSize?: number
  status?: number | ''
  keyword?: string
}

export type PointsOrderStatus = 'pending_ship' | 'shipped' | 'verified' | 'cancelled'

export interface PointsOrder {
  id: number
  orderSn: string
  captainId: number
  userId: number
  buyerNickname: string
  buyerPhone: string
  goodsId: number
  goodsTitle: string
  goodsCover: string
  quantity: number
  unitPoints: number
  totalPoints: number
  fulfillType: PointsGoodsFulfillType
  status: PointsOrderStatus
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  expressCompany: string
  expressNo: string
  verifyCode: string
  remark: string
  shippedAt: string
  verifiedAt: string
  cancelledAt: string
  cancelReason: string
  createdAt: string
  updatedAt: string
}

export interface PointsOrderQuery {
  page?: number
  pageSize?: number
  status?: PointsOrderStatus | ''
  keyword?: string
}

export interface PointsOrderCancelResult {
  order: PointsOrder
  refundedPoints: number
  pointsBalanceAfter: number
}

function asRecord(value: unknown): Record<string, any> {
  return value && typeof value === 'object' ? (value as Record<string, any>) : {}
}

function pickList(result: unknown): any[] {
  if (Array.isArray(result)) return result
  const rec = asRecord(result)
  if (Array.isArray(rec.list)) return rec.list
  return []
}

function num(value: unknown, fallback = 0): number {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function str(value: unknown): string {
  return String(value ?? '').trim()
}

/** Parse backend timestamps (SQLite UTC naive or ISO) and render in UTC+8. */
export function formatApiDateTime(raw: unknown): string {
  const text = str(raw)
  if (!text) return '--'
  let date: Date
  if (/[zZ]|[+-]\d{2}:?\d{2}$/.test(text)) {
    date = new Date(text)
  } else {
    const iso = text.includes('T') ? text : text.replace(' ', 'T')
    date = new Date(`${iso}Z`)
  }
  if (Number.isNaN(date.getTime())) return text
  return formatChinaDateTime(date)
}

export function formatFenYuan(fen: unknown): string {
  return `¥${fenToYuanText(fen)}`
}

export function formatDiscountLabel(rate: unknown): string {
  const n = Number(rate)
  if (!Number.isFinite(n) || n <= 0) return '--'
  if (n >= 1) return '不打折'
  const zhe = Math.round(n * 1000) / 100
  return `${zhe}折`
}

export function fulfillTypeLabel(type: unknown): string {
  return str(type) === 'verify' ? '到店核销' : '快递发货'
}

export function pointsOrderStatusLabel(status: unknown): string {
  const key = str(status)
  if (key === 'pending_ship') return '待发货'
  if (key === 'shipped') return '已发货'
  if (key === 'verified') return '已核销'
  if (key === 'cancelled') return '已取消'
  return key || '--'
}

function mapLevel(row: Record<string, any>): MembershipLevel {
  return {
    id: num(row.id),
    captainId: num(row.captain_id ?? row.captainId),
    levelNo: num(row.level_no ?? row.levelNo),
    name: str(row.name),
    minGrowth: num(row.min_growth ?? row.minGrowth),
    pointsRate: num(row.points_rate ?? row.pointsRate, 1),
    discountRate: num(row.discount_rate ?? row.discountRate, 1),
    benefitsDesc: str(row.benefits_desc ?? row.benefitsDesc),
    status: num(row.status, 1),
    createdAt: str(row.created_at ?? row.createdAt),
    updatedAt: str(row.updated_at ?? row.updatedAt),
  }
}

function mapMember(row: Record<string, any>): MembershipMember {
  return {
    userId: num(row.user_id ?? row.userId),
    captainId: num(row.captain_id ?? row.captainId),
    nickname: str(row.nickname),
    avatarUrl: str(row.avatar_url ?? row.avatarUrl),
    phone: str(row.phone),
    realName: str(row.real_name ?? row.realName),
    levelId: num(row.level_id ?? row.levelId),
    levelName: str(row.level_name ?? row.levelName),
    growthValue: num(row.growth_value ?? row.growthValue),
    pointsBalance: num(row.points_balance ?? row.pointsBalance),
    totalPointsEarned: num(row.total_points_earned ?? row.totalPointsEarned),
    totalPointsSpent: num(row.total_points_spent ?? row.totalPointsSpent),
    orderCount: num(row.order_count ?? row.orderCount),
    totalSpentFen: num(row.total_spent_fen ?? row.totalSpentFen),
    updatedAt: str(row.updated_at ?? row.updatedAt),
  }
}

function mapGoods(row: Record<string, any>): PointsGoods {
  const fulfill = str(row.fulfill_type ?? row.fulfillType)
  return {
    id: num(row.id),
    captainId: num(row.captain_id ?? row.captainId),
    title: str(row.title),
    coverUrl: str(row.cover_url ?? row.coverUrl),
    description: str(row.description),
    pointsPrice: num(row.points_price ?? row.pointsPrice),
    marketPriceFen: num(row.market_price_fen ?? row.marketPriceFen),
    stock: num(row.stock),
    redeemedCount: num(row.redeemed_count ?? row.redeemedCount),
    limitPerUser: num(row.limit_per_user ?? row.limitPerUser),
    fulfillType: fulfill === 'verify' ? 'verify' : 'express',
    status: num(row.status, 1),
    sortOrder: num(row.sort_order ?? row.sortOrder),
    createdAt: str(row.created_at ?? row.createdAt),
    updatedAt: str(row.updated_at ?? row.updatedAt),
  }
}

function mapOrder(row: Record<string, any>): PointsOrder {
  const fulfill = str(row.fulfill_type ?? row.fulfillType)
  const status = str(row.status) as PointsOrderStatus
  return {
    id: num(row.id),
    orderSn: str(row.order_sn ?? row.orderSn),
    captainId: num(row.captain_id ?? row.captainId),
    userId: num(row.user_id ?? row.userId),
    buyerNickname: str(row.buyer_nickname ?? row.buyerNickname),
    buyerPhone: str(row.buyer_phone ?? row.buyerPhone),
    goodsId: num(row.goods_id ?? row.goodsId),
    goodsTitle: str(row.goods_title ?? row.goodsTitle),
    goodsCover: str(row.goods_cover ?? row.goodsCover),
    quantity: num(row.quantity, 1),
    unitPoints: num(row.unit_points ?? row.unitPoints),
    totalPoints: num(row.total_points ?? row.totalPoints),
    fulfillType: fulfill === 'verify' ? 'verify' : 'express',
    status: (['pending_ship', 'shipped', 'verified', 'cancelled'] as PointsOrderStatus[]).includes(status)
      ? status
      : 'pending_ship',
    receiverName: str(row.receiver_name ?? row.receiverName),
    receiverPhone: str(row.receiver_phone ?? row.receiverPhone),
    receiverAddress: str(row.receiver_address ?? row.receiverAddress),
    expressCompany: str(row.express_company ?? row.expressCompany),
    expressNo: str(row.express_no ?? row.expressNo),
    verifyCode: str(row.verify_code ?? row.verifyCode),
    remark: str(row.remark),
    shippedAt: str(row.shipped_at ?? row.shippedAt),
    verifiedAt: str(row.verified_at ?? row.verifiedAt),
    cancelledAt: str(row.cancelled_at ?? row.cancelledAt),
    cancelReason: str(row.cancel_reason ?? row.cancelReason),
    createdAt: str(row.created_at ?? row.createdAt),
    updatedAt: str(row.updated_at ?? row.updatedAt),
  }
}

function mapPage<T>(result: unknown, mapper: (row: Record<string, any>) => T, fallbackPage = 1, fallbackSize = 20): PageResult<T> {
  const rec = asRecord(result)
  const list = pickList(result).map((item) => mapper(asRecord(item)))
  return {
    page: num(rec.page, fallbackPage) || fallbackPage,
    pageSize: num(rec.pageSize ?? rec.page_size, fallbackSize) || fallbackSize,
    total: num(rec.total, list.length),
    list,
  }
}

function assertListPayload(result: unknown, label: string): Record<string, any> {
  if (Array.isArray(result)) return { list: result, total: result.length }
  const rec = asRecord(result)
  if (!Array.isArray(rec.list)) {
    throw new Error(`${label}接口返回异常`)
  }
  return rec
}

export async function fetchMembershipLevels(): Promise<{ total: number; list: MembershipLevel[] }> {
  const result = await apiRequest<Record<string, any>>({ url: '/api/membership/levels', method: 'GET' })
  const rec = assertListPayload(result, '会员等级')
  const list = rec.list.map((item: unknown) => mapLevel(asRecord(item)))
  return { total: num(rec.total, list.length), list }
}

export async function createMembershipLevel(payload: MembershipLevelPayload): Promise<MembershipLevel> {
  const result = await apiRequest<Record<string, any>>({
    url: '/api/membership/levels',
    method: 'POST',
    data: payload,
  })
  return mapLevel(asRecord(result))
}

export async function updateMembershipLevel(id: number, payload: MembershipLevelPayload): Promise<MembershipLevel> {
  const result = await apiRequest<Record<string, any>>({
    url: `/api/membership/levels/${id}`,
    method: 'PUT',
    data: payload,
  })
  return mapLevel(asRecord(result))
}

export async function deleteMembershipLevel(id: number): Promise<void> {
  await apiRequest({ url: `/api/membership/levels/${id}`, method: 'DELETE' })
}

export async function fetchMembershipMembers(query: MembershipMemberQuery = {}): Promise<PageResult<MembershipMember>> {
  const params: Record<string, unknown> = {
    page: query.page || 1,
    pageSize: query.pageSize || 20,
  }
  if (query.keyword) params.keyword = query.keyword
  if (query.levelId !== undefined && query.levelId !== '' && Number(query.levelId) > 0) {
    params.levelId = Number(query.levelId)
  }
  const result = await apiRequest<Record<string, any>>({
    url: '/api/membership/members',
    method: 'GET',
    params,
  })
  const rec = assertListPayload(result, '会员列表')
  return mapPage(rec, mapMember, Number(params.page), Number(params.pageSize))
}

export async function fetchAllMembershipMembers(
  query: Omit<MembershipMemberQuery, 'page' | 'pageSize'> = {},
): Promise<MembershipMember[]> {
  const pageSize = 100
  const members: MembershipMember[] = []
  let page = 1
  let total = Number.POSITIVE_INFINITY
  while (members.length < total) {
    const result = await fetchMembershipMembers({ ...query, page, pageSize })
    members.push(...result.list)
    total = result.total
    if (!result.list.length) break
    page += 1
    if (page > 100) break
  }
  return members
}

export async function adjustMemberPoints(userId: number, payload: PointsAdjustPayload): Promise<PointsAdjustResult> {
  const result = await apiRequest<Record<string, any>>({
    url: `/api/membership/members/${userId}/points`,
    method: 'POST',
    data: payload,
  })
  const rec = asRecord(result)
  const account = asRecord(rec.account)
  const ledger = asRecord(rec.ledger)
  return {
    account: {
      captainId: num(account.captain_id ?? account.captainId),
      userId: num(account.user_id ?? account.userId),
      levelId: num(account.level_id ?? account.levelId),
      levelName: str(account.level_name ?? account.levelName),
      growthValue: num(account.growth_value ?? account.growthValue),
      pointsBalance: num(account.points_balance ?? account.pointsBalance),
      totalPointsEarned: num(account.total_points_earned ?? account.totalPointsEarned),
      totalPointsSpent: num(account.total_points_spent ?? account.totalPointsSpent),
      updatedAt: str(account.updated_at ?? account.updatedAt),
    },
    ledger: {
      id: num(ledger.id),
      captainId: num(ledger.captain_id ?? ledger.captainId),
      userId: num(ledger.user_id ?? ledger.userId),
      changePoints: num(ledger.change_points ?? ledger.changePoints),
      balanceAfter: num(ledger.balance_after ?? ledger.balanceAfter),
      changeGrowth: num(ledger.change_growth ?? ledger.changeGrowth),
      growthAfter: num(ledger.growth_after ?? ledger.growthAfter),
      bizType: str(ledger.biz_type ?? ledger.bizType),
      bizId: str(ledger.biz_id ?? ledger.bizId),
      remark: str(ledger.remark),
      operatorId: num(ledger.operator_id ?? ledger.operatorId),
      createdAt: str(ledger.created_at ?? ledger.createdAt),
    },
  }
}

export async function fetchPointsGoods(query: PointsGoodsQuery = {}): Promise<PageResult<PointsGoods>> {
  const params: Record<string, unknown> = {
    page: query.page || 1,
    pageSize: query.pageSize || 20,
  }
  if (query.keyword) params.keyword = query.keyword
  if (query.status !== undefined && query.status !== '') params.status = Number(query.status)
  const result = await apiRequest<Record<string, any>>({
    url: '/api/points-mall/goods',
    method: 'GET',
    params,
  })
  return mapPage(result, mapGoods, Number(params.page), Number(params.pageSize))
}

export async function createPointsGoods(payload: PointsGoodsPayload): Promise<PointsGoods> {
  const result = await apiRequest<Record<string, any>>({
    url: '/api/points-mall/goods',
    method: 'POST',
    data: payload,
  })
  return mapGoods(asRecord(result))
}

export async function updatePointsGoods(id: number, payload: Partial<PointsGoodsPayload>): Promise<PointsGoods> {
  const result = await apiRequest<Record<string, any>>({
    url: `/api/points-mall/goods/${id}`,
    method: 'PUT',
    data: payload,
  })
  return mapGoods(asRecord(result))
}

export async function deletePointsGoods(id: number): Promise<void> {
  await apiRequest({ url: `/api/points-mall/goods/${id}`, method: 'DELETE' })
}

export async function fetchPointsOrders(query: PointsOrderQuery = {}): Promise<PageResult<PointsOrder>> {
  const params: Record<string, unknown> = {
    page: query.page || 1,
    pageSize: query.pageSize || 20,
  }
  if (query.keyword) params.keyword = query.keyword
  if (query.status) params.status = query.status
  const result = await apiRequest<Record<string, any>>({
    url: '/api/points-mall/orders',
    method: 'GET',
    params,
  })
  return mapPage(result, mapOrder, Number(params.page), Number(params.pageSize))
}

/** 拉取当前团长全部积分商城订单，供本页按原图筛选项做前端过滤。后端单页上限 100。 */
export async function fetchAllPointsOrders(): Promise<PointsOrder[]> {
  const pageSize = 100
  const all: PointsOrder[] = []
  let page = 1
  let total = Infinity
  while (all.length < total && page <= 50) {
    const result = await fetchPointsOrders({ page, pageSize })
    all.push(...result.list)
    total = result.total
    if (!result.list.length) break
    page += 1
  }
  return all
}

export async function shipPointsOrder(id: number, payload: { expressCompany?: string; expressNo?: string }): Promise<PointsOrder> {
  const result = await apiRequest<Record<string, any>>({
    url: `/api/points-mall/orders/${id}/ship`,
    method: 'PUT',
    data: payload,
  })
  return mapOrder(asRecord(result))
}

export async function verifyPointsOrder(id: number, payload: { verifyCode?: string } = {}): Promise<PointsOrder> {
  const result = await apiRequest<Record<string, any>>({
    url: `/api/points-mall/orders/${id}/verify`,
    method: 'PUT',
    data: payload,
  })
  return mapOrder(asRecord(result))
}

export async function cancelPointsOrder(id: number, payload: { reason?: string } = {}): Promise<PointsOrderCancelResult> {
  const result = await apiRequest<Record<string, any>>({
    url: `/api/points-mall/orders/${id}/cancel`,
    method: 'POST',
    data: payload,
  })
  const rec = asRecord(result)
  return {
    order: mapOrder(asRecord(rec.order)),
    refundedPoints: num(rec.refunded_points ?? rec.refundedPoints),
    pointsBalanceAfter: num(rec.points_balance_after ?? rec.pointsBalanceAfter),
  }
}
