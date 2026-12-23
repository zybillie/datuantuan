import { loadMockData, saveMockData } from './mockStore'

export interface DttGoodsItem {
  id: string
  goodsId: string
  title: string
  description: string
  price: number
  originalPrice: number
  spec: string
  category: string
  stock: number
  status: '销售中' | '已下架'
  isTop?: boolean
  seckillPrice?: number | null
  inMall: boolean
  image?: string
  updatedAt: string
}

export interface DttGroupActivity {
  id: string
  title: string
  type: '普通团购' | '预售团购' | '报名活动' | '卡券团购' | '帮卖团购' | '秒杀团购' | '报名接龙'
  category: string
  status: '进行中' | '未开始' | '已结束' | '回收站'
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
  shopNo: string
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
    spec: '10斤真空装',
    category: '粮油日用',
    stock: 90,
    status: '销售中',
    isTop: true,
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
    spec: '30枚防震装',
    category: '肉禽蛋奶',
    stock: 120,
    status: '已下架',
    isTop: false,
    seckillPrice: null,
    inMall: false,
    updatedAt: '2026-12-22 18:15:00'
  },
  {
    id: 'g_3',
    goodsId: '1045387290071',
    title: '维达超韧4层加厚抽纸 24包整箱装',
    description: '100%原生木浆，4层加厚湿水不易破，无荧光增白剂，每包100抽共24包整箱实惠装，家庭日常囤货刚需。',
    price: 34.9,
    originalPrice: 49.9,
    spec: '24包整箱',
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
    spec: '5斤精选果',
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
    spec: '2斤礼盒装',
    category: '时令鲜果',
    stock: 80,
    status: '销售中',
    isTop: false,
    seckillPrice: 54.9,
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

const DEFAULT_VIOLATIONS: DttViolationItem[] = [
  {
    id: 'v_1',
    violationNo: '138****0000',
    targetType: '商品',
    groupName: '我的好货',
    goodsName: '苏北农家散养初生草鸡蛋 30枚防震装',
    goodsId: '1045386732524',
    punishContent: '商品屏蔽',
    violationType: '商品包装标签图存在不符合法律法规或平台规定等信息',
    suggestion: '请更换合规实拍包装图并补充农残/检疫合格证明后提交申诉',
    limitStartTime: '2026/12/22 19:06:09',
    limitEndTime: '--',
    status: '生效中'
  }
]

const DEFAULT_SHOP_INFO: DttShopInfo = {
  shopName: '我的好货',
  logistics: '快递',
  notice: '社区优选好货直发，坏果包赔，每日16:00截单次日达。',
  shopNo: 'DTT-880102'
}

export function getCategories(): string[] {
  return loadMockData<string[]>('core_categories', DEFAULT_CATEGORIES)
}
export function setCategories(list: string[]): void {
  saveMockData('core_categories', list)
}

export function getGoodsList(): DttGoodsItem[] {
  return loadMockData<DttGoodsItem[]>('core_goods', DEFAULT_GOODS)
}
export function setGoodsList(list: DttGoodsItem[]): void {
  saveMockData('core_goods', list)
}

export function getGroupList(): DttGroupActivity[] {
  return loadMockData<DttGroupActivity[]>('core_groups', DEFAULT_GROUPS)
}
export function setGroupList(list: DttGroupActivity[]): void {
  saveMockData('core_groups', list)
}

export function getViolationList(): DttViolationItem[] {
  return loadMockData<DttViolationItem[]>('core_violations', DEFAULT_VIOLATIONS)
}
export function setViolationList(list: DttViolationItem[]): void {
  saveMockData('core_violations', list)
}

export function getShopInfo(): DttShopInfo {
  return loadMockData<DttShopInfo>('core_shop_info', DEFAULT_SHOP_INFO)
}
export function setShopInfo(info: DttShopInfo): void {
  saveMockData('core_shop_info', info)
}