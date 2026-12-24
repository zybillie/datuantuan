import rawCategories from './goods-categories.json'

export interface GoodsCategoryNode {
  id: number
  name: string
  parentId: number
  level: number
  leaf: boolean
  mainCategoryName?: string
  children: GoodsCategoryNode[]
}

export interface RecentGoodsCategory {
  staple_name: string
  cat_id: number
  cat_name: string
  cat_name1: string
  cat_name2?: string
  cat_name3?: string
  cat_id1: number
  cat_id2?: number
  cat_id3?: number
  cat_id4?: number
  level: number
  leaf: boolean
}

export interface SupplierGoodsProperty {
  name: string
  values: string[]
  is_required: boolean
  desc?: string
}

export interface SupplierGoodsCategoryRaw {
  id: number
  name: string
  parentId: number
  level: number
  leaf: boolean
  children: GoodsCategoryNode[]
  goodsPropertyList: SupplierGoodsProperty[]
}

export interface GoodsCategorySelection {
  id: number
  name: string
  pathNames: string[]
  pathIds: number[]
  pathLabel: string
}

export const GOODS_CATEGORIES_META = {
  version: rawCategories.version,
  source: rawCategories.source,
  stats: rawCategories.stats,
}

export const PC_MAIN_CATEGORIES: string[] = rawCategories.mainCategories as string[]

export const PC_GOODS_CATEGORIES: GoodsCategoryNode[] =
  rawCategories.pcCategories as GoodsCategoryNode[]

export const PC_RECENT_CATEGORIES: RecentGoodsCategory[] =
  rawCategories.recentCategories as RecentGoodsCategory[]

export const SUPPLIER_GOODS_CATEGORIES_RAW: SupplierGoodsCategoryRaw[] =
  rawCategories.supplierCategories as SupplierGoodsCategoryRaw[]

export const SUPPLIER_GOODS_CATEGORIES_SPEC = SUPPLIER_GOODS_CATEGORIES_RAW.map((item) => ({
  category_id: item.id,
  category_name: item.name,
  goods_property_list: item.goodsPropertyList,
}))