import { apiRequest, USE_MOCK } from './request'
import { escapeCsvCell } from '@/utils/dttFormat'
import { loadMockData, saveMockData } from './mockStore'
import {
  batchShipOrdersApi,
  cancelOrderApi,
  createAfterSaleApi,
  fetchAfterSalesPage,
  fetchAllGroupOrders,
  fetchOrdersPage,
  fetchPickupPointsPage,
  refundCaptainOrderApi,
  reviewAfterSaleApi,
  updateOrderLogisticsApi,
  updateOrderRemarkApi,
  updateOrderStatusApi,
  verifyCaptainOrderApi,
} from './realApi'
import { fenToYuan, yuanToFen } from './money'

export type OrderChannel = 'group' | 'mall' | 'integral' | 'local_life'

export interface OrderRecord {
    id: string
    orderNo: string
    channel: OrderChannel
    activityTitle: string
    shopName: string
    ownerName: string
    supplyOwner: string
    followNo: string
    nickname: string
    receiverName: string
    receiverPhone: string
    virtualPhone: string
    virtualPhoneStatus: '未申请' | '已申请' | '已过期'
    address: string
    siteName: string
    goodsName: string
    skuName: string
    quantity: number
    verifiedQty: number
    amount: number
    refundAmount: number
    points?: number
    logisticsType: '快递物流' | '团长自提' | '同城配送' | '到店核销'
    expressCompany?: string
    expressNo?: string
    remark: string
    privateRemark?: string
    activityNo?: string
    orderTime: string
    orderStatus: '待发货' | '已发货' | '待提货' | '部分提货' | '已提货' | '已完成' | '已取消'
    aftersaleStatus: '无售后' | '待退款' | '已退款' | '已拒绝退款' | '待团长收货' | '待团员处理' | '售后已撤销'
    shipUrgency: '正常' | '超过72小时未发货' | '即将逾期发货' | '已逾期发货'
    orderType: '普通团购' | '帮卖团购' | '秒杀团购' | '积分兑换' | '本地生活'
}

export interface AftersaleRecord {
    id: string
    orderNo: string
    goodsName: string
    skuName: string
    quantity: number
    amount: number
    aftersaleStatus: '退款待处理' | '待团长收货' | '待团员处理' | '已完成' | '已拒绝'
    handlerRole: '待我处理' | '待帮卖团长处理'
    aftersaleType: '仅退款' | '退货退款'
    applyTime: string
    applyReason: string
    orderStatus: string
    returnLogistics: string
    remark: string
    activityTitle: string
    followNo: string
    nickname: string
    supplyOwner: string
    helpOwner: string
}

export interface BatchRefundTask {
    id: string
    createTime: string
    count: number
    totalAmount: number
    reason: string
    status: '已完成' | '处理中'
    operator: string
}

export interface GroupOrderRecord {
    id: string
    groupOrderNo: string
    helpOwner: string
    activityTitle: string
    siteName: string
    orderCount: number
    tradeAmount: number
    status: '待发货' | '已发货'
    createTime: string
    expressInfo?: string
    orderIds?: string[]
    pendingOrderIds?: string[]
}

export interface VerificationLog {
    id: string
    orderNo: string
    activityTitle: string
    followNo: string
    nickname: string
    goodsName: string
    skuName: string
    verifyQty: number
    verifyTime: string
    operator: string
    way: '后台核销' | '核销并打印' | '批量核销' | '扫码核销'
}

export interface PickupSiteRecord {
    id: string
    name: string
    region: string
    address: string
    salesAmount: number
    orderCount: number
    contactName: string
    contactPhone: string
    ownerName: string
    category: string
    status: '启用' | '已作废'
    createTime: string
    imageUrl?: string
}

export interface DistributionRouteRecord {
    id: string
    routeName: string
    siteIds: string[]
    siteNames: string[]
    driverName: string
    driverPhone: string
    remark: string
    createTime: string
}

const DEFAULT_ORDERS: OrderRecord[] = [
    {
        id: 'ORD-1001',
        orderNo: 'DTT202612230001',
        channel: 'group',
        activityTitle: '崇川新鲜草莓产地直发第12期',
        shopName: '大团团生鲜旗舰店',
        ownerName: '陈团长',
        supplyOwner: '鲜果源头仓',
        followNo: '#108',
        nickname: '小鱼儿',
        receiverName: '张敏',
        receiverPhone: '138****2109',
        virtualPhone: '170****8821',
        virtualPhoneStatus: '已申请',
        address: '江苏省南通市崇川区崇川路88号星光耀广场西门',
        siteName: '星光耀广场西门邻里提货点',
        goodsName: '丹东红颜奶油草莓',
        skuName: '精选大果 2斤礼盒装',
        quantity: 2,
        verifiedQty: 0,
        amount: 118.0,
        refundAmount: 0,
        logisticsType: '团长自提',
        remark: '麻烦挑红一点的',
        orderTime: '2026-12-23 09:12:34',
        orderStatus: '待提货',
        aftersaleStatus: '无售后',
        shipUrgency: '正常',
        orderType: '普通团购'
    },
    {
        id: 'ORD-1002',
        orderNo: 'DTT202612230002',
        channel: 'group',
        activityTitle: '冬日暖心羊肉卷火锅专场',
        shopName: '大团团生鲜旗舰店',
        ownerName: '陈团长',
        supplyOwner: '草原牧场直供',
        followNo: '#109',
        nickname: '南通阿杰',
        receiverName: '李杰',
        receiverPhone: '139****6632',
        virtualPhone: '',
        virtualPhoneStatus: '未申请',
        address: '江苏省南通市崇川区工农南路155号印象城南门',
        siteName: '印象城南门生鲜驿站',
        goodsName: '内蒙锡盟羔羊肉卷',
        skuName: '500g*2袋装',
        quantity: 1,
        verifiedQty: 0,
        amount: 89.9,
        refundAmount: 0,
        logisticsType: '快递物流',
        remark: '多加冰袋',
        orderTime: '2026-12-20 08:25:10',
        orderStatus: '待发货',
        aftersaleStatus: '无售后',
        shipUrgency: '超过72小时未发货',
        orderType: '帮卖团购'
    },
    {
        id: 'ORD-1003',
        orderNo: 'DTT202612230003',
        channel: 'group',
        activityTitle: '崇川新鲜草莓产地直发第12期',
        shopName: '大团团生鲜旗舰店',
        ownerName: '王帮卖',
        supplyOwner: '鲜果源头仓',
        followNo: '#110',
        nickname: '晴天妈妈',
        receiverName: '王丽',
        receiverPhone: '158****4410',
        virtualPhone: '',
        virtualPhoneStatus: '未申请',
        address: '江苏省南通市崇川区桃园路中南世纪城东门',
        siteName: '中南世纪城东门便民自提点',
        goodsName: '丹东红颜奶油草莓',
        skuName: '家庭实惠装 3斤',
        quantity: 3,
        verifiedQty: 1,
        amount: 165.0,
        refundAmount: 0,
        logisticsType: '团长自提',
        remark: '',
        orderTime: '2026-12-22 14:40:12',
        orderStatus: '部分提货',
        aftersaleStatus: '待退款',
        shipUrgency: '即将逾期发货',
        orderType: '普通团购'
    },
    {
        id: 'ORD-1004',
        orderNo: 'DTT202612230004',
        channel: 'group',
        activityTitle: '年货坚果礼盒提前囤',
        shopName: '大团团生鲜旗舰店',
        ownerName: '陈团长',
        supplyOwner: '三只松鼠批发货源',
        followNo: '#111',
        nickname: '周先生',
        receiverName: '周明',
        receiverPhone: '136****9012',
        virtualPhone: '',
        virtualPhoneStatus: '已过期',
        address: '江苏省南通市崇川区濠西路28号',
        siteName: '星光耀广场西门邻里提货点',
        goodsName: '年货坚果大礼包',
        skuName: '1588g/箱',
        quantity: 1,
        verifiedQty: 1,
        amount: 128.0,
        refundAmount: 128.0,
        logisticsType: '快递物流',
        expressCompany: '顺丰速运',
        expressNo: 'SF1628391042',
        remark: '客户协商退全款',
        orderTime: '2026-12-19 11:08:00',
        orderStatus: '已取消',
        aftersaleStatus: '已退款',
        shipUrgency: '已逾期发货',
        orderType: '普通团购'
    },
    {
        id: 'ORD-2001',
        orderNo: 'MALL20261223001',
        channel: 'mall',
        activityTitle: '大团团自营生鲜店',
        shopName: '大团团自营生鲜店',
        ownerName: '陈团长',
        supplyOwner: '自营仓',
        followNo: '#M01',
        nickname: '苏苏',
        receiverName: '苏婷',
        receiverPhone: '137****3301',
        virtualPhone: '170****9901',
        virtualPhoneStatus: '已申请',
        address: '江苏省南通市崇川区青年东路66号',
        siteName: '星光耀广场西门邻里提货点',
        goodsName: '智利车厘子JJJ级',
        skuName: '2.5斤原箱',
        quantity: 1,
        verifiedQty: 0,
        amount: 199.0,
        refundAmount: 0,
        logisticsType: '快递物流',
        remark: '周六送达',
        orderTime: '2026-12-23 08:30:00',
        orderStatus: '待发货',
        aftersaleStatus: '无售后',
        shipUrgency: '即将逾期发货',
        orderType: '普通团购'
    },
    {
        id: 'ORD-2002',
        orderNo: 'MALL20261223002',
        channel: 'mall',
        activityTitle: '大团团自营生鲜店',
        shopName: '大团团自营生鲜店',
        ownerName: '陈团长',
        supplyOwner: '自营仓',
        followNo: '#M02',
        nickname: '老刘',
        receiverName: '刘强',
        receiverPhone: '150****7821',
        virtualPhone: '',
        virtualPhoneStatus: '未申请',
        address: '江苏省南通市崇川区工农南路155号印象城南门',
        siteName: '印象城南门生鲜驿站',
        goodsName: '五常稻花香大米',
        skuName: '10kg真空装',
        quantity: 2,
        verifiedQty: 2,
        amount: 156.0,
        refundAmount: 0,
        logisticsType: '团长自提',
        remark: '',
        orderTime: '2026-12-22 18:15:22',
        orderStatus: '已提货',
        aftersaleStatus: '无售后',
        shipUrgency: '正常',
        orderType: '普通团购'
    },
    {
        id: 'ORD-3001',
        orderNo: 'INT202612230001',
        channel: 'integral',
        activityTitle: '12月会员积分好礼兑换',
        shopName: '大团团积分商城',
        ownerName: '陈团长',
        supplyOwner: '积分权益仓',
        followNo: '#JF01',
        nickname: '团购达人',
        receiverName: '赵雪',
        receiverPhone: '188****1245',
        virtualPhone: '',
        virtualPhoneStatus: '未申请',
        address: '江苏省南通市崇川区崇川路88号',
        siteName: '星光耀广场西门邻里提货点',
        goodsName: '定制保温随行杯',
        skuName: '象牙白 450ml',
        quantity: 1,
        verifiedQty: 0,
        amount: 9.9,
        refundAmount: 0,
        points: 800,
        logisticsType: '快递物流',
        remark: '800积分+9.9元兑换',
        orderTime: '2026-12-22 20:05:11',
        orderStatus: '待发货',
        aftersaleStatus: '无售后',
        shipUrgency: '正常',
        orderType: '积分兑换'
    },
    {
        id: 'ORD-4001',
        orderNo: 'LOC202612230001',
        channel: 'local_life',
        activityTitle: '南通温泉双人周末券',
        shopName: '南通本地生活馆',
        ownerName: '陈团长',
        supplyOwner: '本地生活直签',
        followNo: '#BD01',
        nickname: '周末去哪儿',
        receiverName: '孙伟',
        receiverPhone: '135****5560',
        virtualPhone: '',
        virtualPhoneStatus: '未申请',
        address: '南通市崇川区狼山风景区温泉馆',
        siteName: '到店核销',
        goodsName: '狼山温泉双人门票+自助餐',
        skuName: '周末通用电子券',
        quantity: 1,
        verifiedQty: 0,
        amount: 268.0,
        refundAmount: 0,
        logisticsType: '到店核销',
        remark: '预约本周六下午',
        orderTime: '2026-12-23 09:00:00',
        orderStatus: '待提货',
        aftersaleStatus: '无售后',
        shipUrgency: '正常',
        orderType: '本地生活'
    },
    {
        id: 'ORD-4002',
        orderNo: 'LOC202612230002',
        channel: 'local_life',
        activityTitle: '崇川亲子乐园畅玩通票',
        shopName: '南通本地生活馆',
        ownerName: '陈团长',
        supplyOwner: '本地生活直签',
        followNo: '#BD02',
        nickname: '暖暖妈',
        receiverName: '钱静',
        receiverPhone: '189****7734',
        virtualPhone: '',
        virtualPhoneStatus: '未申请',
        address: '印象城3楼亲子乐园',
        siteName: '到店核销',
        goodsName: '两大一小全天畅玩票',
        skuName: '节假日可用',
        quantity: 2,
        verifiedQty: 0,
        amount: 196.0,
        refundAmount: 0,
        logisticsType: '到店核销',
        remark: '',
        orderTime: '2026-12-21 15:22:09',
        orderStatus: '已完成',
        aftersaleStatus: '待退款',
        shipUrgency: '正常',
        orderType: '本地生活'
    }
]

const DEFAULT_AFTERSALES: AftersaleRecord[] = [
    {
        id: 'AS-101',
        orderNo: 'DTT202612230003',
        goodsName: '丹东红颜奶油草莓',
        skuName: '家庭实惠装 3斤',
        quantity: 1,
        amount: 55.0,
        aftersaleStatus: '退款待处理',
        handlerRole: '待我处理',
        aftersaleType: '仅退款',
        applyTime: '2026-12-23 08:45:10',
        applyReason: '部分果子有磕碰，协商退1盒',
        orderStatus: '部分提货',
        returnLogistics: '--',
        remark: '团员已发照片核实',
        activityTitle: '崇川新鲜草莓产地直发第12期',
        followNo: '#110',
        nickname: '晴天妈妈',
        supplyOwner: '鲜果源头仓',
        helpOwner: '王帮卖'
    },
    {
        id: 'AS-102',
        orderNo: 'MALL20261223001',
        goodsName: '智利车厘子JJJ级',
        skuName: '2.5斤原箱',
        quantity: 1,
        amount: 199.0,
        aftersaleStatus: '待团长收货',
        handlerRole: '待帮卖团长处理',
        aftersaleType: '退货退款',
        applyTime: '2026-12-22 19:20:33',
        applyReason: '买错规格需要退回重拍',
        orderStatus: '待发货',
        returnLogistics: '中通快递 ZT789120341',
        remark: '',
        activityTitle: '大团团自营生鲜店',
        followNo: '#M01',
        nickname: '苏苏',
        supplyOwner: '自营仓',
        helpOwner: '李帮卖'
    }
]

const DEFAULT_REFUND_TASKS: BatchRefundTask[] = [
    {
        id: 'BRT-20261222-01',
        createTime: '2026-12-22 17:30:00',
        count: 3,
        totalAmount: 246.5,
        reason: '供应商缺货批量退款',
        status: '已完成',
        operator: '管理员'
    }
]

const DEFAULT_GROUP_ORDERS: GroupOrderRecord[] = [
    {
        id: 'GO-001',
        groupOrderNo: 'TD2026122301',
        helpOwner: '王帮卖',
        activityTitle: '崇川新鲜草莓产地直发第12期',
        siteName: '星光耀广场西门邻里提货点',
        orderCount: 18,
        tradeAmount: 1986.0,
        status: '待发货',
        createTime: '2026-12-23 08:10:00'
    },
    {
        id: 'GO-002',
        groupOrderNo: 'TD2026122302',
        helpOwner: '李帮卖',
        activityTitle: '冬日暖心羊肉卷火锅专场',
        siteName: '印象城南门生鲜驿站',
        orderCount: 12,
        tradeAmount: 1078.8,
        status: '已发货',
        createTime: '2026-12-22 16:00:00',
        expressInfo: '冷链专车 苏F·88312'
    },
    {
        id: 'GO-003',
        groupOrderNo: 'TD2026122303',
        helpOwner: '周帮卖',
        activityTitle: '年货坚果礼盒提前囤',
        siteName: '中南世纪城东门便民自提点',
        orderCount: 9,
        tradeAmount: 1152.0,
        status: '待发货',
        createTime: '2026-12-23 09:05:00'
    }
]

const DEFAULT_VERIFY_LOGS: VerificationLog[] = [
    {
        id: 'VL-01',
        orderNo: 'DTT202612230003',
        activityTitle: '崇川新鲜草莓产地直发第12期',
        followNo: '#110',
        nickname: '晴天妈妈',
        goodsName: '丹东红颜奶油草莓',
        skuName: '家庭实惠装 3斤',
        verifyQty: 1,
        verifyTime: '2026-12-22 17:12:08',
        operator: '陈团长',
        way: '后台核销'
    }
]

const DEFAULT_SITES: PickupSiteRecord[] = [
    {
        id: 'SITE-01',
        name: '星光耀广场西门邻里提货点',
        region: '江苏省/南通市/崇川区',
        address: '江苏省/南通市/崇川区/崇川路88号星光耀广场西门便利店',
        salesAmount: 1286.0,
        orderCount: 14,
        contactName: '林芳',
        contactPhone: '138****0000',
        ownerName: '陈团长',
        category: '未分类',
        status: '启用',
        createTime: '2026-12-10 10:00:00'
    },
    {
        id: 'SITE-02',
        name: '印象城南门生鲜驿站',
        region: '江苏省/南通市/崇川区',
        address: '江苏省/南通市/崇川区/工农南路155号印象城南门底商12号',
        salesAmount: 960.5,
        orderCount: 9,
        contactName: '周志强',
        contactPhone: '138****0000',
        ownerName: '李帮卖',
        category: '生鲜主力点',
        status: '启用',
        createTime: '2026-12-12 14:20:00'
    },
    {
        id: 'SITE-03',
        name: '中南世纪城东门便民自提点',
        region: '江苏省/南通市/崇川区',
        address: '江苏省/南通市/崇川区/桃园路中南世纪城东门菜鸟驿站旁105号',
        salesAmount: 642.0,
        orderCount: 7,
        contactName: '陈晓梅',
        contactPhone: '138****0000',
        ownerName: '--',
        category: '未分类',
        status: '启用',
        createTime: '2026-12-15 09:30:00'
    }
]

const DEFAULT_SITE_CATEGORIES: string[] = ['未分类', '生鲜主力点', '社区便利店', '商圈自提点']

const DEFAULT_ROUTES: DistributionRouteRecord[] = [
    {
        id: 'RT-01',
        routeName: '崇川南片区早配线',
        siteIds: ['SITE-01', 'SITE-02'],
        siteNames: ['星光耀广场西门邻里提货点', '印象城南门生鲜驿站'],
        driverName: '赵师傅',
        driverPhone: '139****5521',
        remark: '每日 07:30 从冷链仓发车',
        createTime: '2026-12-20 11:00:00'
    }
]

export function exportCsv(filename: string, headers: string[], rows: (string | number)[][]) {
    const csv = '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...rows.map(r => r.map(escapeCsvCell).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}

export async function fetchOrders(channel?: OrderChannel) {
    const mock = () => {
        const all = loadMockData<OrderRecord[]>('orders_list', DEFAULT_ORDERS)
        return channel ? all.filter(o => o.channel === channel) : all
    }
    if (USE_MOCK) {
        return { code: 0, msg: 'ok', data: mock() }
    }
    if (channel && channel !== 'group') {
        try {
            const page = await fetchOrdersPage({ page: 1, pageSize: 100, channel })
            const list = channel ? page.list.filter((item) => item.channel === channel) : page.list
            return { code: 0, msg: 'ok', data: list }
        } catch {
            return { code: 0, msg: 'ok', data: [] }
        }
    }
    try {
        const page = await fetchOrdersPage({ page: 1, pageSize: 100 })
        return { code: 0, msg: 'ok', data: page.list }
    } catch {
        return { code: 0, msg: 'ok', data: [] }
    }
}

export async function fetchGroupCaptainOrders() {
    if (USE_MOCK) {
        const all = loadMockData<OrderRecord[]>('orders_list', DEFAULT_ORDERS)
        return { code: 0, msg: 'ok', data: all.filter(o => o.channel === 'group') }
    }
    const list = await fetchAllGroupOrders()
    return { code: 0, msg: 'ok', data: list }
}

export async function remarkGroupOrders(ids: string[], remark: string, privateRemark = '') {
    if (USE_MOCK) {
        return updateOrdersStore(all =>
            all.map(item => (ids.includes(item.id) ? { ...item, remark, privateRemark } : item)),
        )
    }
    const failed: string[] = []
    for (const id of ids) {
        try {
            await updateOrderRemarkApi(id, { remark, privateRemark })
        } catch (err: any) {
            failed.push(err?.message || `订单 ${id} 备注失败`)
        }
    }
    if (failed.length === ids.length) {
        throw new Error(failed[0] || '备注保存失败')
    }
    if (failed.length) {
        throw new Error(`备注部分失败：成功 ${ids.length - failed.length} 笔，失败 ${failed.length} 笔`)
    }
}

export async function cancelGroupOrder(id: string) {
    if (USE_MOCK) {
        return updateOrdersStore(all => all.map(o => (o.id === id ? { ...o, orderStatus: '已取消' } : o)))
    }
    await cancelOrderApi(id)
}

export async function refundGroupOrder(id: string, amountYuan: number, reason: string, mode: 'only' | 'cancel_goods') {
    if (USE_MOCK) {
        return updateOrdersStore(all =>
            all.map(o => (o.id === id ? { ...o, refundAmount: amountYuan, aftersaleStatus: '已退款' } : o)),
        )
    }
    await refundCaptainOrderApi(id, { amountFen: yuanToFen(amountYuan), reason, mode })
}

export async function verifyGroupOrder(id: string, quantity: number) {
    if (USE_MOCK) {
        return updateOrdersStore(all =>
            all.map(o => {
                if (o.id !== id) return o
                const nextV = Math.min(o.quantity, o.verifiedQty + quantity)
                return { ...o, verifiedQty: nextV, orderStatus: nextV >= o.quantity ? '已提货' : '部分提货' }
            }),
        )
    }
    await verifyCaptainOrderApi(id, quantity)
}

export async function addGroupOrderLogistics(id: string, expressCompany: string, expressNo: string) {
    if (USE_MOCK) {
        return updateOrdersStore(all =>
            all.map(o =>
                o.id === id
                    ? { ...o, expressCompany, expressNo, orderStatus: o.orderStatus === '待发货' ? '已发货' : o.orderStatus }
                    : o,
            ),
        )
    }
    await updateOrderLogisticsApi(id, { expressCompany, expressNo, markShipped: true })
}

export async function shipGroupOrders(ids: string[], expressCompany: string, expressNo: string) {
    if (USE_MOCK) return { succeededCount: ids.length, failedCount: 0, failed: [] as Array<{ reason: string }> }
    const result = await batchShipOrdersApi({
        items: ids.map((id) => ({
            orderId: Number(id),
            expressCompany,
            expressNo: ids.length === 1 ? expressNo : `${expressNo}-${id}`,
        })),
    })
    return result
}

export async function updateOrdersStore(updater: (list: OrderRecord[]) => OrderRecord[]) {
    const current = USE_MOCK
        ? loadMockData<OrderRecord[]>('orders_list', DEFAULT_ORDERS)
        : (await fetchOrders('group')).data
    const next = updater(current)
    saveMockData('orders_list', next)
    return next
}

export async function shipOrdersRemote(ids: string[], expressCompany: string, expressNo: string) {
    if (USE_MOCK) return { succeededCount: ids.length, failedCount: 0 }
    if (ids.length === 1) {
        await updateOrderStatusApi(ids[0], { status: 30, expressCompany, expressNo })
        return { succeededCount: 1, failedCount: 0 }
    }
    return batchShipOrdersApi({
        items: ids.map((id) => ({
            orderId: Number(id),
            expressCompany,
            expressNo: `${expressNo}-${id}`,
        })),
    })
}

export async function fetchAftersales() {
    if (USE_MOCK) {
        return { code: 0, msg: 'ok', data: loadMockData<AftersaleRecord[]>('orders_aftersales', DEFAULT_AFTERSALES) }
    }
    const page = await fetchAfterSalesPage({ page: 1, pageSize: 100 })
    return { code: 0, msg: 'ok', data: page.list }
}

export async function applyAftersaleRemote(orderId: string, amountYuan: number, reason: string, type: 1 | 2 = 1) {
    const { yuanToFen } = await import('./money')
    return createAfterSaleApi({
        orderId: Number(orderId),
        type,
        reason: reason || '团长发起退款',
        amountFen: yuanToFen(amountYuan),
    })
}

export async function reviewAftersaleRemote(id: string, action: 'approve' | 'reject', remark?: string) {
    return reviewAfterSaleApi(id, action, remark)
}

export async function saveAftersales(list: AftersaleRecord[]) {
    saveMockData('orders_aftersales', list)
}

export async function fetchBatchRefundTasks() {
    const { fetchBatchRefundTasksPage, mapBatchRefundTaskToView } = await import('./remainingOps')
    const page = await fetchBatchRefundTasksPage({ page: 1, pageSize: 100 })
    return { code: 0, msg: 'ok', data: page.list.map(mapBatchRefundTaskToView) }
}

export async function saveBatchRefundTasks(_list: BatchRefundTask[]) {
    // 批量退款任务由 POST /api/orders/batch-refund-tasks 落库，前端不再写本地 mock
}

function pickApiList(result: unknown): Record<string, any>[] {
    if (Array.isArray(result)) return result as Record<string, any>[]
    if (result && typeof result === 'object' && Array.isArray((result as { list?: unknown }).list)) {
        return (result as { list: Record<string, any>[] }).list
    }
    return []
}

async function fetchAllPagedRows(url: string, extra: Record<string, unknown> = {}) {
    const rows: Record<string, any>[] = []
    let page = 1
    while (page <= 50) {
        const result = await apiRequest<Record<string, any>>({
            url,
            method: 'GET',
            params: { page, pageSize: 100, ...extra },
        })
        const list = pickApiList(result)
        rows.push(...list)
        const total = Number(result?.total ?? rows.length)
        if (!list.length || rows.length >= total || list.length < 100) break
        page += 1
    }
    return rows
}

function isPendingShipStatus(status: number) {
    return status === 10 || status === 20
}

function isCancelledStatus(status: number) {
    return status === 50 || status === 60
}

export async function fetchGroupOrders() {
    if (USE_MOCK) {
        return { code: 0, msg: 'ok', data: loadMockData<GroupOrderRecord[]>('orders_group_orders', DEFAULT_GROUP_ORDERS) }
    }
    const [orders, activities, pickupPage] = await Promise.all([
        fetchAllPagedRows('/api/orders'),
        fetchAllPagedRows('/api/activities'),
        fetchPickupPointsPage({ page: 1, pageSize: 100 }).catch(() => ({ list: [] as Record<string, any>[] })),
    ])
    const activityTitleById = new Map<string, string>()
    for (const activity of activities) {
        activityTitleById.set(String(activity.id), String(activity.title || `团购活动 #${activity.id}`))
    }
    const siteNameById = new Map<string, string>()
    for (const site of pickupPage.list || []) {
        siteNameById.set(String(site.id), String(site.name || ''))
    }

    const grouped = new Map<string, GroupOrderRecord>()
    for (const row of orders) {
        const status = Number(row.status)
        if (isCancelledStatus(status)) continue
        const activityId = String(row.activity_id || row.activityId || '0')
        const resellId = Number(row.resell_captain_id || row.resellCaptainId || 0)
        const pickupId = String(row.pickup_point_id || row.pickupPointId || '')
        const siteName =
            String(row.pickup_point_name || row.pickupPointName || '').trim() ||
            siteNameById.get(pickupId) ||
            String(row.receiver_address || row.receiverAddress || '').trim() ||
            '未指定提货点'
        const helpOwner = resellId > 0 ? `帮卖团长 #${resellId}` : '本团'
        const key = `${activityId}|${resellId}|${siteName}`
        const orderId = String(row.id)
        const amount = fenToYuan(row.paid_amount_fen ?? row.paidAmountFen ?? row.total_amount_fen ?? row.totalAmountFen)
        const createdAt = String(row.created_at || row.createdAt || row.paid_at || '')
        const existing = grouped.get(key)
        if (!existing) {
            grouped.set(key, {
                id: key,
                groupOrderNo: `TD${activityId}-${resellId || '0'}-${pickupId || 'NA'}`,
                helpOwner,
                activityTitle: activityTitleById.get(activityId) || (activityId !== '0' ? `团购活动 #${activityId}` : '团购订单'),
                siteName,
                orderCount: 1,
                tradeAmount: amount,
                status: isPendingShipStatus(status) ? '待发货' : '已发货',
                createTime: createdAt,
                expressInfo: [row.express_company, row.express_no].filter(Boolean).join(' ') || undefined,
                orderIds: [orderId],
                pendingOrderIds: isPendingShipStatus(status) ? [orderId] : [],
            })
            continue
        }
        existing.orderCount += 1
        existing.tradeAmount = Number((existing.tradeAmount + amount).toFixed(2))
        existing.orderIds = [...(existing.orderIds || []), orderId]
        if (isPendingShipStatus(status)) {
            existing.status = '待发货'
            existing.pendingOrderIds = [...(existing.pendingOrderIds || []), orderId]
        }
        if (createdAt && (!existing.createTime || createdAt < existing.createTime)) {
            existing.createTime = createdAt
        }
    }
    return { code: 0, msg: 'ok', data: Array.from(grouped.values()) }
}

export async function saveGroupOrders(list: GroupOrderRecord[]) {
    saveMockData('orders_group_orders', list)
}

export async function fetchVerifyLogs() {
    const { fetchVerificationsPage, mapVerificationToLog } = await import('./remainingOps')
    const page = await fetchVerificationsPage({ page: 1, pageSize: 100, status: 1 })
    return { code: 0, msg: 'ok', data: page.list.map((row) => mapVerificationToLog(row)) }
}

export async function saveVerifyLogs(_list: VerificationLog[]) {
    // 核销结果由 POST /api/verifications/:id/verify 落库，前端不再写本地 mock
}

function mapPickupSiteRow(row: Record<string, any>): PickupSiteRecord {
    const statusNum = Number(row.status)
    const invalid = statusNum === 0 || row.statusText === '作废自提点' || row.status === '已作废'
    return {
        id: String(row.id),
        name: String(row.name || ''),
        region: [row.province, row.city, row.district].map((item) => String(item || '').trim()).filter(Boolean).join('/') || String(row.location || row.region || ''),
        address: String(row.address || ''),
        salesAmount: Number(row.salesAmount ?? ((Number(row.sales_fen ?? row.salesFen) || 0) / 100)),
        orderCount: Number(row.orderCount ?? row.order_count ?? 0),
        contactName: String(row.contactName || row.contact_name || ''),
        contactPhone: String(row.contactPhone || row.contact_phone || ''),
        ownerName: String(row.leaderName || row.leader_name || row.ownerName || ''),
        category: String(row.category || '未分类'),
        status: invalid ? '已作废' : '启用',
        createTime: String(row.created_at || row.createTime || ''),
        imageUrl: String(row.imageUrl || row.image_url || ''),
    }
}

export async function fetchPickupSites() {
    if (USE_MOCK) {
        return { code: 0, msg: 'ok', data: loadMockData<PickupSiteRecord[]>('pickup_sites', DEFAULT_SITES) }
    }
    const { fetchPickupPointsPage } = await import('./realApi')
    const page = await fetchPickupPointsPage({ page: 1, pageSize: 100 })
    return { code: 0, msg: 'ok', data: page.list.map(mapPickupSiteRow) }
}

export async function savePickupSites(list: PickupSiteRecord[]) {
    saveMockData('pickup_sites', list)
}

export async function fetchSiteCategories() {
    if (USE_MOCK) {
        return { code: 0, msg: 'ok', data: loadMockData<string[]>('pickup_site_categories', DEFAULT_SITE_CATEGORIES) }
    }
    try {
        const sites = await fetchPickupSites()
        const cats = new Set<string>(['未分类'])
        for (const site of sites.data || []) {
            const name = String(site.category || '').trim()
            if (name) cats.add(name)
        }
        return { code: 0, msg: 'ok', data: Array.from(cats) }
    } catch {
        return { code: 0, msg: 'ok', data: ['未分类'] }
    }
}

export async function saveSiteCategories(list: string[]) {
    saveMockData('pickup_site_categories', list)
}

export async function fetchDistributionRoutes() {
    const { fetchDistributionRoutes: fetchRemoteRoutes } = await import('./remainingOps')
    const page = await fetchRemoteRoutes()
    return {
        code: 0,
        msg: 'ok',
        data: page.list.map((row) => ({
            id: row.id,
            routeName: row.name,
            siteIds: row.pickupPointIds.map(String),
            siteNames: row.sites,
            driverName: row.driver,
            driverPhone: row.phone,
            remark: row.remark,
            createTime: '',
        })),
    }
}

export async function saveDistributionRoutes(_list: DistributionRouteRecord[]) {
    // 配送路线由 /api/distribution-routes CRUD 落库，前端不再写本地 mock
}
