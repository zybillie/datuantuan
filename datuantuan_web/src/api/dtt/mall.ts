import { apiRequest } from './request'
import { fenToYuan } from './money'
import { parseGoodsImages } from './realApi'
import { fetchShopProfile, updateShopProfileApi, type ShopProfile } from './remainingOps'
import type { DttGoodsItem } from './coreData'

export interface MallCategory {
  id: number
  name: string
}

export interface MallShopInfo {
  shopName: string
  logistics: string
  notice: string
  shareDesc: string
  deliveryScope: string
  pickupName: string
  orderTip: string
  shopNo: string
  logoUrl: string
}

export interface MallGoodsItem extends DttGoodsItem {
  libraryCategoryId: number | null
}

function pickList(result: any): any[] {
  if (Array.isArray(result)) return result
  if (Array.isArray(result?.list)) return result.list
  return []
}

export function mallErrorMessage(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : String(err || '')
  if (!raw) return fallback
  if (
    raw.includes('status code 5') ||
    raw.includes('Network Error') ||
    raw.includes('ECONNREFUSED') ||
    raw.includes('timeout')
  ) {
    return fallback
  }
  return raw
}

function mapShopProfile(profile: ShopProfile): MallShopInfo {
  return {
    shopName: String(profile.shopName || '').trim(),
    logistics: '快递',
    notice: String(profile.intro || ''),
    shareDesc: '',
    deliveryScope: '',
    pickupName: '',
    orderTip: '',
    shopNo: profile.captainId ? `DTT-${profile.captainId}` : '',
    logoUrl: String(profile.logoUrl || '').trim(),
  }
}

function mapMallGoodsRow(row: Record<string, any>, categoryNameById: Map<number, string>): MallGoodsItem {
  const statusNum = Number(row.status)
  const images = parseGoodsImages(row)
  const libraryCategoryIdRaw = Number(row.library_category_id ?? row.libraryCategoryId)
  const libraryCategoryId = Number.isFinite(libraryCategoryIdRaw) && libraryCategoryIdRaw > 0 ? libraryCategoryIdRaw : null
  const libraryCategoryName = libraryCategoryId ? categoryNameById.get(libraryCategoryId) : ''
  return {
    id: String(row.id),
    goodsId: String(row.id),
    title: String(row.title || ''),
    description: String(row.subtitle || row.description || ''),
    price: fenToYuan(row.price_fen ?? row.priceFen),
    originalPrice: fenToYuan(row.original_price_fen ?? row.originalPriceFen ?? row.price_fen),
    spec: '',
    category: String(libraryCategoryName || row.platform_category_path || row.category || '未分类'),
    stock: Number(row.stock || 0),
    status: statusNum === 1 ? '销售中' : '已下架',
    inMall: true,
    image: String(row.cover_url || images[0] || ''),
    images,
    updatedAt: String(row.updated_at || row.created_at || ''),
    goodsCode: String(row.id),
    libraryCategoryId,
  }
}

async function fetchAllCaptainGoodsRows(): Promise<Record<string, any>[]> {
  const pageSize = 100
  const rows: Record<string, any>[] = []
  let page = 1
  let total = Number.POSITIVE_INFINITY
  while (rows.length < total) {
    const result = await apiRequest<{ page: number; pageSize: number; total: number; list: Record<string, any>[] }>({
      url: '/api/goods',
      method: 'GET',
      params: { page, pageSize },
    })
    const list = pickList(result)
    total = Number(result?.total ?? list.length)
    rows.push(...list)
    if (!list.length || list.length < pageSize) break
    page += 1
    if (page > 50) break
  }
  return rows
}

export async function loadMallShop(): Promise<MallShopInfo> {
  const profile = await fetchShopProfile()
  return mapShopProfile(profile)
}

export async function saveMallShop(info: MallShopInfo): Promise<MallShopInfo> {
  const shopName = String(info.shopName || '').trim()
  if (!shopName) throw new Error('请输入店铺名称')
  const profile = await updateShopProfileApi({
    shopName,
    intro: String(info.notice || '').trim(),
    logoUrl: String(info.logoUrl || '').trim(),
  })
  return mapShopProfile(profile)
}

export async function loadMallCategories(): Promise<MallCategory[]> {
  const result = await apiRequest<{ category_name_list?: Array<{ category_id: number; category_name: string }> }>({
    url: '/api/ktt_group/goods_library/category/query',
    method: 'GET',
  })
  return (result.category_name_list || []).map((c) => ({
    id: Number(c.category_id),
    name: String(c.category_name || ''),
  })).filter((c) => c.id > 0 && c.name)
}

export async function loadMallGoods(categories?: MallCategory[]): Promise<MallGoodsItem[]> {
  const cats = categories ?? (await loadMallCategories())
  const categoryNameById = new Map(cats.map((c) => [c.id, c.name]))
  const rows = await fetchAllCaptainGoodsRows()
  return rows.map((row) => mapMallGoodsRow(row, categoryNameById))
}

export async function loadMallGoodsDetail(id: string, categories?: MallCategory[]): Promise<MallGoodsItem> {
  const cats = categories ?? (await loadMallCategories())
  const categoryNameById = new Map(cats.map((c) => [c.id, c.name]))
  const row = await apiRequest<Record<string, any>>({ url: `/api/goods/${id}`, method: 'GET' })
  return mapMallGoodsRow(row, categoryNameById)
}

export async function updateMallGoodsStatus(id: string, status: '销售中' | '已下架'): Promise<void> {
  await apiRequest({
    url: `/api/goods/${id}`,
    method: 'PUT',
    data: { status: status === '销售中' ? 1 : 2 },
  })
}

export async function updateMallGoodsCategory(id: string, category: MallCategory): Promise<void> {
  await apiRequest({
    url: `/api/goods/${id}`,
    method: 'PUT',
    data: {
      libraryCategoryId: category.id,
      library_category_id: category.id,
    },
  })
}

export async function deleteMallGoods(ids: string[]): Promise<void> {
  for (const id of ids) {
    await apiRequest({ url: `/api/goods/${id}`, method: 'DELETE' })
  }
}

export async function saveMallGoods(
  item: {
    title: string
    description?: string
    price: number
    originalPrice?: number
    stock?: number
    category?: MallCategory | null
    platformCategoryId?: number | null
    platformCategoryPath?: string
    image?: string
    images?: string[]
    status?: '销售中' | '已下架'
  },
  editingId?: string | null,
): Promise<void> {
  const images = (item.images || (item.image ? [item.image] : [])).map((url) => String(url || '').trim()).filter(Boolean)
  const coverUrl = String(item.image || images[0] || '').trim()
  const payload = {
    title: item.title,
    subtitle: item.description || '',
    priceFen: Math.round(Number(item.price) * 100),
    originalPriceFen: Math.round(Number(item.originalPrice ?? item.price) * 100),
    stock: Number(item.stock || 0),
    platformCategoryId: item.platformCategoryId ?? undefined,
    platformCategoryPath: item.platformCategoryPath || '',
    libraryCategoryId: item.category?.id,
    library_category_id: item.category?.id,
    status: item.status === '已下架' ? 2 : 1,
    coverUrl,
    cover_url: coverUrl,
    images,
    images_json: images,
  }
  if (editingId) {
    await apiRequest({ url: `/api/goods/${editingId}`, method: 'PUT', data: payload })
    return
  }
  await apiRequest({ url: '/api/goods', method: 'POST', data: payload })
}

export async function renameMallCategory(id: number, name: string): Promise<void> {
  await apiRequest({
    url: '/api/ktt_group/goods_library/category/update',
    method: 'POST',
    data: {
      category_id: id,
      categoryId: id,
      category_name: name,
      categoryName: name,
      name,
    },
  })
}
