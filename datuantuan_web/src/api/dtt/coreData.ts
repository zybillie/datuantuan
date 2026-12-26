import { loadMockData, saveMockData } from './mockStore'
import { USE_MOCK } from './request'
import {
  createActivityApi,
  createGoodsApi,
  deleteGoodsApi,
  fetchActivitiesPage,
  fetchActivityDetail,
  fetchGoodsDetail,
  fetchGoodsPage,
  fetchLibraryCategories,
  updateLibraryCategoryApi,
  updateActivityApi,
  updateActivityStatusApi,
  updateGoodsApi,
  activityStatusToCode,
} from './realApi'

export interface DttGoodsItem {
  id: string
  goodsId: string
  title: string
  description: string
  price: number
  originalPrice: number
  spec: string
  category: string
  libraryCategoryId?: number | null
  stock: number
  status: '销售中' | '已下架'
  isTop?: boolean
  seckillPrice?: number | null
  seckillTime?: string
  costPrice?: number | null
  goodsCode?: string
  tags?: string[]
  shippingTemplate?: string
  inMall: boolean
  image?: string
  images?: string[]
  updatedAt: string
}

export interface DttGroupActivity {
  id: string
  title: string
  type: '普通团购' | '预售团购' | '报名活动' | '卡券团购' | '帮卖团购' | '秒杀团购' | '报名接龙'
  category: string
  status: '进行中' | '未开始' | '已结束' | '回收站' | '待审核' | '隐藏' | '草稿'
  publishTime: string
  endTime: string
  goodsIds: string[]
  orderCount: number
  gmv: number
  viewCount: number
}

export interface DttViolationItem {
  id: string
  violationNo: string
  targetType: '商品' | '团购' | '店铺'
  groupName: string
  goodsName: string
  goodsId: string
  punishContent: string
  violationType: string
  suggestion: string
  limitStartTime: string
  limitEndTime: string
  status: '待申诉' | '待完善资料' | '处理中' | '申诉成功' | '申诉失败' | '确认违规' | '超时未申诉' | '生效中'
  appealReason?: string
}

export interface DttShopInfo {
  shopName: string
  logistics: string
  notice: string
  shareDesc?: string
  deliveryScope?: string
  pickupName?: string
  orderTip?: string
  shopNo: string
}

function svgDataUri(svg: string): string {
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.trim())
}

export const SHOP_AVATAR_SVG = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <rect width="80" height="80" rx="12" fill="#FFF7ED"/>
  <path d="M12 36 L40 14 L68 36" fill="none" stroke="#F97316" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="20" y="34" width="40" height="32" rx="6" fill="#FDE68A" stroke="#F97316" stroke-width="3"/>
  <path d="M40 58 C33 52 29 48 29 44 A5 5 0 0 1 39 42 L40 43 L41 42 A5 5 0 0 1 51 44 C51 48 47 52 40 58 Z" fill="#FB923C"/>
  <circle cx="28" cy="49" r="5" fill="#10B981" opacity="0.85"/>
</svg>
`)

export const MINI_QR_SVG = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <rect width="200" height="200" rx="12" fill="#FFFFFF"/>
  <g fill="#111827">
    <circle cx="100" cy="100" r="82" fill="none" stroke="#111827" stroke-width="5" stroke-dasharray="6 4 10 4 4 6"/>
    <circle cx="100" cy="100" r="70" fill="none" stroke="#111827" stroke-width="5" stroke-dasharray="4 6 12 4 8 5"/>
    <circle cx="100" cy="100" r="58" fill="none" stroke="#111827" stroke-width="5" stroke-dasharray="8 4 5 5 10 4"/>
    <circle cx="100" cy="100" r="46" fill="none" stroke="#111827" stroke-width="4" stroke-dasharray="5 5 9 4"/>
    <circle cx="52" cy="52" r="10" fill="none" stroke="#111827" stroke-width="4"/>
    <circle cx="52" cy="52" r="4"/>
    <circle cx="148" cy="52" r="10" fill="none" stroke="#111827" stroke-width="4"/>
    <circle cx="148" cy="52" r="4"/>
    <circle cx="52" cy="148" r="10" fill="none" stroke="#111827" stroke-width="4"/>
    <circle cx="52" cy="148" r="4"/>
  </g>
  <circle cx="100" cy="100" r="32" fill="#FFFFFF"/>
  <circle cx="100" cy="100" r="28" fill="#E02E24"/>
  <text x="100" y="109" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="700" font-family="sans-serif">团</text>
  <circle cx="152" cy="152" r="16" fill="#FFFFFF"/>
  <circle cx="152" cy="152" r="13" fill="#07C160"/>
  <path d="M148 156 C144 156 144 149 149 149 C153 149 152 155 156 155 C159 155 159 148 155 148" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
</svg>
`)

const GOODS_THUMB_MAP: Record<string, string> = {
  '1045387456836': svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="6" fill="#F5EFE6"/>
      <g fill="#E8DCC8" stroke="#D4C2A5" stroke-width="1">
        <ellipse cx="22" cy="24" rx="5" ry="2.5" transform="rotate(-20 22 24)"/>
        <ellipse cx="38" cy="20" rx="5" ry="2.5" transform="rotate(15 38 20)"/>
        <ellipse cx="55" cy="26" rx="5" ry="2.5" transform="rotate(-10 55 26)"/>
        <ellipse cx="28" cy="40" rx="5" ry="2.5" transform="rotate(25 28 40)"/>
        <ellipse cx="46" cy="38" rx="5" ry="2.5" transform="rotate(-18 46 38)"/>
        <ellipse cx="60" cy="46" rx="5" ry="2.5" transform="rotate(12 60 46)"/>
        <ellipse cx="22" cy="56" rx="5" ry="2.5" transform="rotate(-15 22 56)"/>
        <ellipse cx="40" cy="58" rx="5" ry="2.5" transform="rotate(20 40 58)"/>
        <ellipse cx="56" cy="60" rx="5" ry="2.5" transform="rotate(-22 56 60)"/>
      </g>
      <path d="M18 66 Q40 48 62 66" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
    </svg>
  `),
  '1045386732524': svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="6" fill="#1F2937"/>
      <circle cx="40" cy="42" r="28" fill="#374151"/>
      <ellipse cx="30" cy="34" rx="9" ry="11" fill="#F3C69F"/>
      <ellipse cx="48" cy="32" rx="9" ry="11" fill="#E8B284"/>
      <ellipse cx="38" cy="48" rx="9" ry="11" fill="#F6D1AE"/>
      <ellipse cx="52" cy="48" rx="9" ry="11" fill="#E4A977"/>
    </svg>
  `),
  '1045387290071': svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="6" fill="#E5E7EB"/>
      <rect x="14" y="28" width="52" height="36" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <path d="M26 28 Q40 10 54 28" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <rect x="24" y="40" width="32" height="10" rx="3" fill="#2563EB" opacity="0.85"/>
    </svg>
  `),
  '1045387444993': svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="6" fill="#F0FDF4"/>
      <circle cx="32" cy="48" r="16" fill="#FB923C"/>
      <circle cx="50" cy="44" r="16" fill="#F97316"/>
      <path d="M40 28 Q48 16 58 22 Q50 32 40 28 Z" fill="#16A34A"/>
      <path d="M32 32 Q24 20 16 26 Q24 34 32 32 Z" fill="#22C55E"/>
    </svg>
  `),
  '1045386767900': svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="6" fill="#FEF2F2"/>
      <path d="M26 30 C16 30 14 52 26 60 C38 52 36 30 26 30 Z" fill="#EF4444"/>
      <path d="M52 28 C40 28 38 54 52 64 C66 54 64 28 52 28 Z" fill="#DC2626"/>
      <path d="M21 30 L26 24 L31 30 Z" fill="#16A34A"/>
      <path d="M46 28 L52 21 L58 28 Z" fill="#16A34A"/>
      <g fill="#FEE2E2">
        <circle cx="24" cy="40" r="1.3"/><circle cx="28" cy="46" r="1.3"/><circle cx="25" cy="52" r="1.3"/>
        <circle cx="48" cy="39" r="1.4"/><circle cx="55" cy="42" r="1.4"/><circle cx="50" cy="50" r="1.4"/><circle cx="54" cy="55" r="1.4"/>
      </g>
    </svg>
  `)
}

export function getGoodsThumb(goodsId?: string, _title?: string): string {
  if (goodsId && GOODS_THUMB_MAP[goodsId]) return GOODS_THUMB_MAP[goodsId]
  return GOODS_THUMB_MAP['1045387444993']
}

const DEFAULT_CATEGORIES = ['时令鲜果', '肉禽蛋奶', '休闲零食', '粮油日用', '未分类']

const DEFAULT_GOODS: DttGoodsItem[] = [
  {
    id: 'g_1',
    goodsId: '1045387456836',
    title: '黑龙江五常稻花香2号当季新米 10斤真空装',
    description: '2026年当季五常核心产区稻花香2号新米，执行标准GB/T 19266，米粒细长清香，煮饭油亮软糯回甘，剩饭不回生。',
    price: 49.9,
    originalPrice: 68.0,
    spec: '',
    category: '粮油日用',
    stock: 90,
    status: '销售中',
    isTop: false,
    seckillPrice: null,
    inMall: true,
    updatedAt: '2026-12-22 18:20:00'
  },
  {
    id: 'g_2',
    goodsId: '1045386732524',
    title: '苏北农家散养初生草鸡蛋 30枚防震装',
    description: '江苏苏北林间散养草鸡所产新鲜土鸡蛋，吃五谷杂粮和虫草，蛋黄橙红紧实无腥味，每日现捡泡沫托防震包装，破损包赔。',
    price: 36.8,
    originalPrice: 49.9,
    spec: '',
    category: '肉禽蛋奶',
    stock: 120,
    status: '销售中',
    isTop: false,
    seckillPrice: null,
    inMall: true,
    updatedAt: '2026-12-22 18:15:00'
  },
  {
    id: 'g_3',
    goodsId: '1045387290071',
    title: '维达超韧4层加厚抽纸 24包整箱装',
    description: '100%原生木浆，4层加厚湿水不易破，无荧光增白剂，每包100抽共24包整箱实惠装，家庭日常囤货刚需。',
    price: 34.9,
    originalPrice: 49.9,
    spec: '',
    category: '粮油日用',
    stock: 200,
    status: '销售中',
    isTop: false,
    seckillPrice: null,
    inMall: true,
    updatedAt: '2026-12-22 18:10:00'
  },
  {
    id: 'g_4',
    goodsId: '1045387444993',
    title: '四川眉山爱媛38号果冻橙 5斤装',
    description: '四川眉山核心产区爱媛38号果冻橙，果径75-85mm，皮薄如纸无籽少渣，汁水饱满像果冻一样可直接插吸管喝，居家老人小孩都爱吃。',
    price: 29.9,
    originalPrice: 42.9,
    spec: '',
    category: '时令鲜果',
    stock: 150,
    status: '销售中',
    isTop: false,
    seckillPrice: null,
    inMall: true,
    updatedAt: '2026-12-22 18:05:00'
  },
  {
    id: 'g_5',
    goodsId: '1045386767900',
    title: '丹东99红颜草莓 现摘大果 2斤礼盒装',
    description: '辽宁丹东东港产地直发，自然成熟红颜99奶油草莓，单果25-35g，果香浓郁甜度高，泡沫箱加网套防压包装，南通崇川次日达。',
    price: 58.9,
    originalPrice: 79.9,
    spec: '',
    category: '时令鲜果',
    stock: 80,
    status: '销售中',
    isTop: false,
    seckillPrice: null,
    inMall: true,
    updatedAt: '2026-12-22 18:00:00'
  }
]

const DEFAULT_GROUPS: DttGroupActivity[] = [
  {
    id: 'act_1',
    title: '周末社区生鲜直供专场｜丹东99红颜草莓 & 眉山爱媛果冻橙',
    type: '普通团购',
    category: '时令鲜果',
    status: '进行中',
    publishTime: '2026-12-22 09:00:00',
    endTime: '2026-12-26 23:59:59',
    goodsIds: ['1045386767900', '1045387444993'],
    orderCount: 46,
    gmv: 2386.4,
    viewCount: 318
  },
  {
    id: 'act_2',
    title: '年终囤货粮油日用特惠团｜五常稻花香新米 + 维达抽纸整箱',
    type: '帮卖团购',
    category: '粮油日用',
    status: '进行中',
    publishTime: '2026-12-21 10:30:00',
    endTime: '2026-12-28 22:00:00',
    goodsIds: ['1045387456836', '1045387290071'],
    orderCount: 28,
    gmv: 1219.2,
    viewCount: 205
  }
]

const DEFAULT_SHOP_INFO: DttShopInfo = {
  shopName: '',
  logistics: '快递',
  notice: '',
  shareDesc: '',
  deliveryScope: '',
  pickupName: '',
  orderTip: '',
  shopNo: ''
}

let categoriesCache: string[] | null = null
let categoryRecordsCache: Array<{ id: number; name: string }> | null = null
let goodsCache: DttGoodsItem[] | null = null
let groupsCache: DttGroupActivity[] | null = null
let shopCache: DttShopInfo | null = null

export function getCategories(): string[] {
  return categoriesCache ?? (USE_MOCK ? loadMockData<string[]>('core_categories_v2', DEFAULT_CATEGORIES) : [])
}
export function getCategoryRecords(): Array<{ id: number; name: string }> {
  return categoryRecordsCache ?? []
}
export function setCategories(list: string[]): void {
  categoriesCache = list
  saveMockData('core_categories_v2', list)
}

export async function loadCategories(): Promise<string[]> {
  if (USE_MOCK) {
    categoriesCache = loadMockData<string[]>('core_categories_v2', DEFAULT_CATEGORIES)
    categoryRecordsCache = categoriesCache.map((name, idx) => ({ id: idx + 1, name }))
    return categoriesCache
  }
  try {
    const list = await fetchLibraryCategories()
    categoryRecordsCache = list
    categoriesCache = list.map((c) => c.name)
    return categoriesCache
  } catch (err) {
    categoriesCache = []
    categoryRecordsCache = []
    throw err
  }
}

export async function renameLibraryCategoryRemote(id: number, name: string) {
  if (USE_MOCK) return null
  return updateLibraryCategoryApi(id, name)
}

export async function updateGoodsLibraryCategoryRemote(goodsId: string, libraryCategoryId: number) {
  if (USE_MOCK) return null
  return updateGoodsApi(goodsId, { libraryCategoryId })
}

export function getGoodsList(): DttGoodsItem[] {
  return goodsCache ?? (USE_MOCK ? loadMockData<DttGoodsItem[]>('core_goods_v3', DEFAULT_GOODS) : [])
}
export function setGoodsList(list: DttGoodsItem[]): void {
  goodsCache = list
  saveMockData('core_goods_v3', list)
}

export async function loadGoodsList(): Promise<DttGoodsItem[]> {
  if (USE_MOCK) {
    goodsCache = loadMockData<DttGoodsItem[]>('core_goods_v3', DEFAULT_GOODS)
    return goodsCache
  }
  try {
    const page = await fetchGoodsPage({ page: 1, pageSize: 100 })
    const nameById = new Map((categoryRecordsCache || []).map((c) => [c.id, c.name]))
    goodsCache = page.list.map((item) => {
      const libId = item.libraryCategoryId
      const libName = libId != null ? nameById.get(Number(libId)) : ''
      return libName ? { ...item, category: libName } : item
    })
    return goodsCache
  } catch (err) {
    goodsCache = []
    throw err
  }
}

export async function saveGoodsRemote(
  item: Partial<DttGoodsItem> & { title: string; price: number; platformCategoryId?: number | null },
  editingId?: string | null,
) {
  if (USE_MOCK) return null
  const images = (item.images || (item.image ? [item.image] : [])).map((url) => String(url || '').trim()).filter(Boolean)
  const coverUrl = String(item.image || images[0] || '').trim()
  if (editingId) {
    return updateGoodsApi(editingId, {
      title: item.title,
      subtitle: item.description,
      priceYuan: item.price,
      stock: item.stock,
      platformCategoryPath: item.category,
      platformCategoryId: item.platformCategoryId,
      status: item.status === '已下架' ? 2 : 1,
      coverUrl,
      images,
    })
  }
  return createGoodsApi({
    title: item.title,
    subtitle: item.description,
    priceYuan: item.price,
    originalPriceYuan: item.originalPrice,
    stock: item.stock,
    platformCategoryPath: item.category,
    platformCategoryId: item.platformCategoryId,
    coverUrl,
    images,
  })
}

export async function loadGoodsDetail(id: string) {
  if (USE_MOCK) {
    return getGoodsList().find((g) => g.id === id || g.goodsId === id) || null
  }
  const detail = await fetchGoodsDetail(id)
  return detail
}

export async function deleteGoodsRemote(ids: string[]) {
  if (USE_MOCK) return
  for (const id of ids) {
    await deleteGoodsApi(id)
  }
}

export function getGroupList(): DttGroupActivity[] {
  return groupsCache ?? (USE_MOCK ? loadMockData<DttGroupActivity[]>('core_groups', DEFAULT_GROUPS) : [])
}
export function setGroupList(list: DttGroupActivity[]): void {
  groupsCache = list
  saveMockData('core_groups', list)
}

export async function loadGroupList(): Promise<DttGroupActivity[]> {
  if (USE_MOCK) {
    groupsCache = loadMockData<DttGroupActivity[]>('core_groups', DEFAULT_GROUPS)
    return groupsCache
  }
  try {
    const page = await fetchActivitiesPage({ page: 1, pageSize: 100 })
    groupsCache = page.list
    return groupsCache
  } catch (err) {
    groupsCache = []
    throw err
  }
}

export async function loadGroupDetail(id: string): Promise<DttGroupActivity | null> {
  if (USE_MOCK) {
    return getGroupList().find((g) => g.id === id) || null
  }
  const detail = await fetchActivityDetail(id)
  return detail.activity
}

export async function saveGroupRemote(form: {
  title: string
  category: string
  status: DttGroupActivity['status']
  endTime: string
  goodsIds: string[]
}, editingId?: string | null) {
  if (USE_MOCK) return null
  if (editingId) {
    await updateActivityApi(editingId, {
      title: form.title,
      description: form.category,
      endTime: form.endTime,
      status: activityStatusToCode(form.status),
    })
    return loadGroupDetail(editingId)
  }
  const goods = form.goodsIds
    .map((id) => Number(id))
    .filter((id) => Number.isFinite(id) && id > 0)
    .map((goodsId) => ({ goodsId, priceFen: 0, stock: 0 }))
  return createActivityApi({
    title: form.title,
    description: form.category,
    endTime: form.endTime,
    status: activityStatusToCode(form.status),
    goods,
  })
}

export async function updateGroupStatusRemote(id: string, status: DttGroupActivity['status']) {
  if (USE_MOCK) return
  await updateActivityStatusApi(id, activityStatusToCode(status))
}

export async function getViolationList(): Promise<DttViolationItem[]> {
  const { fetchViolationsPage } = await import('./remainingOps')
  const page = await fetchViolationsPage({ page: 1, pageSize: 100 })
  return page.list
}

export function getShopInfo(): DttShopInfo {
  return shopCache ?? DEFAULT_SHOP_INFO
}
export function setShopInfo(info: DttShopInfo): void {
  shopCache = info
}

export async function loadShopInfo(): Promise<DttShopInfo> {
  const { fetchShopProfile, mapShopProfileToInfo } = await import('./remainingOps')
  const profile = await fetchShopProfile()
  shopCache = mapShopProfileToInfo(profile, shopCache ?? DEFAULT_SHOP_INFO)
  return shopCache
}

export async function saveShopInfoRemote(info: DttShopInfo): Promise<DttShopInfo> {
  const { updateShopProfileApi, mapShopProfileToInfo } = await import('./remainingOps')
  const profile = await updateShopProfileApi({
    shopName: info.shopName,
    intro: info.notice,
  })
  shopCache = mapShopProfileToInfo(profile, info)
  return shopCache
}
