import { apiRequest } from '@/api/dtt/request'
import {
  fetchAuthMe,
  fetchGoodsDetail,
  fetchSupplierGoodsPage,
  type AuthUserInfo,
  type PageResult,
} from '@/api/dtt/realApi'
import { fetchSupplierPurchaseOrders } from '@/api/dtt/remainingOps'
import { fenToYuanText } from '@/api/dtt/money'

export interface SupplierMaterialAccount {
  id: number
  role: string
  shopName: string
  nickname: string
}

export interface SupplierMaterialGoods {
  id: string
  title: string
  coverUrl: string
  retailPriceText: string
  stock: number
  categoryId: number
  goodsCode: string
  auditStatus: number
}

export interface SupplierMaterialGroupBuy {
  id: string
  title: string
  description: string
  statusText: string
  captainId: number
  publishTime: string
}

function pickList(result: unknown): Record<string, any>[] {
  if (Array.isArray(result)) return result as Record<string, any>[]
  if (result && typeof result === 'object' && Array.isArray((result as PageResult<Record<string, any>>).list)) {
    return (result as PageResult<Record<string, any>>).list
  }
  return []
}

function activityStatusText(status: unknown): string {
  const n = Number(status)
  if (n === 2) return '已结束'
  if (n === 3 || n === 0) return '未开始'
  return '进行中'
}

export function shopNameFromAuth(me: AuthUserInfo | null | undefined): string {
  const shop = String(me?.shopName || '').trim()
  const nick = String(me?.nickname || '').trim()
  return shop || nick
}

export async function loadCurrentSupplierAccount(): Promise<SupplierMaterialAccount> {
  const me = await fetchAuthMe()
  return {
    id: Number(me.id || 0),
    role: String(me.role || ''),
    shopName: shopNameFromAuth(me),
    nickname: String(me.nickname || ''),
  }
}

function mapLibraryGoods(row: Record<string, any>): SupplierMaterialGoods {
  return {
    id: String(row.id),
    title: String(row.title || ''),
    coverUrl: String(row.cover_url || row.coverUrl || ''),
    retailPriceText: fenToYuanText(row.retail_price_fen ?? row.retailPriceFen),
    stock: Number(row.stock || 0),
    categoryId: Number(row.category_id ?? row.categoryId ?? 0),
    goodsCode: String(row.id),
    auditStatus: Number(row.audit_status ?? row.auditStatus ?? 0),
  }
}

async function mergePurchaseOrderGoods(
  goodsMap: Map<string, SupplierMaterialGoods>,
): Promise<void> {
  const orders = await fetchSupplierPurchaseOrders({ page: 1, pageSize: 100 })
  for (const order of orders.list || []) {
    for (const item of order.items || []) {
      const id = String(item.goodsId || '')
      if (!id || goodsMap.has(id)) continue
      let title = String(item.goodsTitle || '')
      let coverUrl = ''
      let stock = 0
      let retailPriceText = fenToYuanText(item.priceFen)
      try {
        const detail = await fetchGoodsDetail(id)
        title = String(detail.title || title)
        coverUrl = String(detail.image || '')
        stock = Number(detail.stock || 0)
        if (detail.price) retailPriceText = Number(detail.price).toFixed(2)
      } catch {
        // 采购单里能读到的商品仍展示，详情接口读不到时保留订单字段
      }
      goodsMap.set(id, {
        id,
        title,
        coverUrl,
        retailPriceText,
        stock,
        categoryId: 0,
        goodsCode: id,
        auditStatus: 0,
      })
    }
  }
}

export async function loadSupplierMaterialGoods(
  account?: SupplierMaterialAccount,
  params: Record<string, unknown> = {},
): Promise<{
  total: number
  list: SupplierMaterialGoods[]
}> {
  const page = await fetchSupplierGoodsPage({ page: 1, pageSize: 200, ...params })
  const goodsMap = new Map<string, SupplierMaterialGoods>()
  for (const row of page.list || []) {
    const mapped = mapLibraryGoods(row)
    goodsMap.set(mapped.id, mapped)
  }
  if (!account || account.role === 'supplier') {
    try {
      await mergePurchaseOrderGoods(goodsMap)
    } catch {
      // 非供应商账号读采购单会失败，保留商品库结果
    }
  }
  const list = [...goodsMap.values()]
  return {
    total: list.length,
    list,
  }
}

async function loadActivityRows(): Promise<Record<string, any>[]> {
  const result = await apiRequest<PageResult<Record<string, any>>>({
    url: '/api/activities',
    method: 'GET',
    params: { page: 1, pageSize: 100 },
  })
  return pickList(result)
}

function mapGroupBuy(row: Record<string, any>): SupplierMaterialGroupBuy {
  return {
    id: String(row.id),
    title: String(row.title || ''),
    description: String(row.description || ''),
    statusText: activityStatusText(row.status),
    captainId: Number(row.captain_id || row.captainId || 0),
    publishTime: String(row.start_time || row.created_at || ''),
  }
}

async function activityContainsSupplierGoods(activityId: string, goodsIds: Set<string>): Promise<boolean> {
  if (!goodsIds.size) return false
  try {
    const detail = await apiRequest<Record<string, any>>({
      url: `/api/activities/${activityId}`,
      method: 'GET',
    })
    const goods = Array.isArray(detail.goods) ? detail.goods : []
    return goods.some((item: Record<string, any>) => goodsIds.has(String(item.goods_id || item.goodsId || '')))
  } catch {
    return false
  }
}

export async function loadReadableGroupBuys(account: SupplierMaterialAccount): Promise<SupplierMaterialGroupBuy[]> {
  const rows = await loadActivityRows()
  if (account.role === 'captain') {
    return rows
      .filter((row) => Number(row.captain_id || row.captainId || 0) === account.id)
      .map(mapGroupBuy)
  }
  if (account.role !== 'supplier') {
    return rows.map(mapGroupBuy)
  }

  const goods = await loadSupplierMaterialGoods(account)
  const goodsIds = new Set(goods.list.map((item) => item.id))
  const matched: SupplierMaterialGroupBuy[] = []
  for (const row of rows) {
    const mapped = mapGroupBuy(row)
    if (await activityContainsSupplierGoods(mapped.id, goodsIds)) {
      matched.push(mapped)
    }
  }
  return matched
}

export async function loadGroupBuyDetail(id: string): Promise<SupplierMaterialGroupBuy | null> {
  const row = await apiRequest<Record<string, any>>({
    url: `/api/activities/${id}`,
    method: 'GET',
  })
  if (!row || row.id == null) return null
  return mapGroupBuy(row)
}
