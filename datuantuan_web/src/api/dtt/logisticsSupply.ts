export interface PrintOrderItem {
    id: string
    orderNo: string
    activityTitle: string
    groupInfo: string
    receiverName: string
    receiverPhone: string
    province: string
    address: string
    nickname: string
    goodsName: string
    skuName: string
    quantity: number
    amount: number
    orderTime: string
    printStatus: '未打印' | '已打印'
    shipStatus: '未发货' | '已发货'
    orderType: '普通订单' | '帮卖订单'
    orderStatus: '未取消' | '已取消'
    aftersaleStatus: '未售后' | '售后中' | '已退款'
    expressNo: string
    remark: string
    mergeable: boolean
}

export interface PackageRecord {
    id: string
    direction: '发货包裹' | '退货包裹'
    activityType: '我发布的' | '我帮卖的'
    shipTime: string
    orderNo: string
    receiverName: string
    receiverPhone: string
    address: string
    goodsName: string
    skuName: string
    quantity: number
    activityTitle: string
    expressCompany: string
    expressNo: string
    packageStatus: '待揽收' | '已揽收' | '运输中' | '派送中' | '已签收'
    abnormalType: '' | '揽收超时' | '物流停滞' | '派签异常'
    abnormalDuration: string
    refundStatus: '未退款' | '已退款'
    handleStatus: '已处理' | '未处理'
    cancelStatus: '未取消' | '已取消'
}

export interface ModifyAddressRecord {
    id: string
    orderNo: string
    activityTitle: string
    ownerName: string
    followNo: string
    nickname: string
    goodsName: string
    quantity: number
    orderTime: string
    beforeInfo: string
    afterInfo: string
    remark: string
    orderStatus: string
    auditStatus: '待审核' | '已通过' | '已驳回'
}

export interface SupplyGoodsItem {
    id: string
    skuCode: string
    name: string
    category: string
    supplierName: string
    supplyPrice: number
    suggestPrice: number
    commissionRate: number
    stock: number
    sales: number
    status: '供货中' | '已下架'
}

export interface SupplyPurchaseOrder {
    id: string
    purchaseNo: string
    activityTitle: string
    goodsName: string
    supplierName: string
    followNo: string
    nickname: string
    receiverName: string
    receiverPhone: string
    address: string
    quantity: number
    purchaseAmount: number
    orderStatus: '待发货' | '已发货'
    aftersaleStatus: string
    orderTime: string
}

export interface LocalLifeGoodsItem {
    id: string
    goodsCode: string
    name: string
    category: '餐饮美食' | '游玩住宿' | '休闲娱乐' | '丽人美发' | '生活服务'
    groupPrice: number
    originPrice: number
    commissionRate: number
    sales: number
    stock: number | null
    saleEndTime: string
    status: '在售中' | '审核中' | '已驳回' | '已下架'
    storeNames: string[]
    groupName: string
    singleItemName: string
    singleItemCount: number
    singleItemPrice: number
    rules: string
}

export interface LocalLifeStoreItem {
    id: string
    name: string
    region: string
    address: string
    phone: string
    verifyOrderCount: number
    verifyAmount: number
    month: string
}

export function exportCsvRows(filename: string, headers: string[], rows: (string | number)[][]) {
    const escape = (v: string | number) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const csv = '\uFEFF' + [headers.map(escape).join(','), ...rows.map(r => r.map(escape).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}

export const defaultPrintOrders: PrintOrderItem[] = [
    {
        id: 'PO-1001',
        orderNo: 'DTT202612230011',
        activityTitle: '（店铺）我的好货',
        groupInfo: '#108 周小敏',
        receiverName: '周小敏',
        receiverPhone: '138****6612',
        province: '江苏省',
        address: '江苏省南通市崇川区工农路88号',
        nickname: '周小敏',
        goodsName: '云南高山蓝莓 125g×4盒',
        skuName: '特大果18mm+',
        quantity: 2,
        amount: 79.8,
        orderTime: '2026-12-23 09:12:08',
        printStatus: '未打印',
        shipStatus: '未发货',
        orderType: '普通订单',
        orderStatus: '未取消',
        aftersaleStatus: '未售后',
        expressNo: '',
        remark: '放驿站',
        mergeable: true
    },
    {
        id: 'PO-1002',
        orderNo: 'DTT202612230012',
        activityTitle: '（店铺）我的好货',
        groupInfo: '#109 周小敏',
        receiverName: '周小敏',
        receiverPhone: '138****6612',
        province: '江苏省',
        address: '江苏省南通市崇川区工农路88号',
        nickname: '周小敏',
        goodsName: '手工现烤蛋黄酥 6枚礼盒',
        skuName: '雪媚娘红豆味',
        quantity: 1,
        amount: 32.5,
        orderTime: '2026-12-23 09:15:40',
        printStatus: '未打印',
        shipStatus: '未发货',
        orderType: '普通订单',
        orderStatus: '未取消',
        aftersaleStatus: '未售后',
        expressNo: '',
        remark: '',
        mergeable: true
    },
    {
        id: 'PO-1003',
        orderNo: 'DTT202612220089',
        activityTitle: '冬季生鲜产地直发团',
        groupInfo: '#066 林嘉豪',
        receiverName: '林嘉豪',
        receiverPhone: '139****4210',
        province: '浙江省',
        address: '浙江省杭州市西湖区文三路199号',
        nickname: '林嘉豪',
        goodsName: '丹东99红颜草莓 3斤礼盒',
        skuName: '精选大果',
        quantity: 1,
        amount: 98.0,
        orderTime: '2026-12-22 19:40:11',
        printStatus: '已打印',
        shipStatus: '已发货',
        orderType: '帮卖订单',
        orderStatus: '未取消',
        aftersaleStatus: '未售后',
        expressNo: 'SF1628890123456',
        remark: '冷链保鲜',
        mergeable: false
    }
]

export const defaultPackages: PackageRecord[] = [
    {
        id: 'PKG-2001',
        direction: '发货包裹',
        activityType: '我发布的',
        shipTime: '2026-12-22 16:20:00',
        orderNo: 'DTT202612220089',
        receiverName: '林嘉豪',
        receiverPhone: '139****4210',
        address: '浙江省杭州市西湖区文三路199号',
        goodsName: '丹东99红颜草莓 3斤礼盒',
        skuName: '精选大果',
        quantity: 1,
        activityTitle: '（店铺）我的好货',
        expressCompany: '顺丰速运',
        expressNo: 'SF1628890123456',
        packageStatus: '运输中',
        abnormalType: '物流停滞',
        abnormalDuration: '26小时',
        refundStatus: '未退款',
        handleStatus: '未处理',
        cancelStatus: '未取消'
    },
    {
        id: 'PKG-2002',
        direction: '发货包裹',
        activityType: '我帮卖的',
        shipTime: '2026-12-21 11:05:18',
        orderNo: 'DTT202612210042',
        receiverName: '陈静',
        receiverPhone: '137****9081',
        address: '上海市浦东新区张杨路500号',
        goodsName: '宁夏盐池滩羊羊排 2斤装',
        skuName: '切块冷链装',
        quantity: 2,
        activityTitle: '冬季生鲜产地直发团',
        expressCompany: '中通快递',
        expressNo: 'ZT7882319901122',
        packageStatus: '待揽收',
        abnormalType: '揽收超时',
        abnormalDuration: '18小时',
        refundStatus: '未退款',
        handleStatus: '未处理',
        cancelStatus: '未取消'
    },
    {
        id: 'PKG-2003',
        direction: '退货包裹',
        activityType: '我发布的',
        shipTime: '2026-12-20 14:32:09',
        orderNo: 'DTT202612190015',
        receiverName: '王磊',
        receiverPhone: '136****5532',
        address: '江苏省苏州市工业园区星湖街88号',
        goodsName: '手工现烤蛋黄酥 6枚礼盒',
        skuName: '雪媚娘红豆味',
        quantity: 1,
        activityTitle: '（店铺）我的好货',
        expressCompany: '圆通速递',
        expressNo: 'YT9011234455667',
        packageStatus: '已签收',
        abnormalType: '',
        abnormalDuration: '--',
        refundStatus: '已退款',
        handleStatus: '已处理',
        cancelStatus: '未取消'
    }
]

export const defaultModifyAddresses: ModifyAddressRecord[] = [
    {
        id: 'MA-3001',
        orderNo: 'DTT202612230011',
        activityTitle: '（店铺）我的好货',
        ownerName: '赢在运气',
        followNo: '#108',
        nickname: '周小敏',
        goodsName: '云南高山蓝莓 125g×4盒',
        quantity: 2,
        orderTime: '2026-12-23 09:12:08',
        beforeInfo: '周小敏 138****6612 江苏省南通市崇川区工农路88号',
        afterInfo: '周小敏 138****6612 江苏省南通市崇川区人民中路126号',
        remark: '白天在公司，麻烦改寄公司地址',
        orderStatus: '已支付，待发货',
        auditStatus: '待审核'
    },
    {
        id: 'MA-3002',
        orderNo: 'DTT202612220077',
        activityTitle: '冬季生鲜产地直发团',
        ownerName: '赢在运气',
        followNo: '#054',
        nickname: '吴佳妮',
        goodsName: '丹东99红颜草莓 3斤礼盒',
        quantity: 1,
        orderTime: '2026-12-22 15:20:30',
        beforeInfo: '吴佳妮 135****3321 江苏省南通市开发区星湖大道18号',
        afterInfo: '吴佳妮 135****3321 江苏省南通市开发区新开北路66号',
        remark: '填错楼栋',
        orderStatus: '已发货，待收货',
        auditStatus: '已通过'
    }
]

export const defaultSupplyGoods: SupplyGoodsItem[] = [
    {
        id: 'SG-4001',
        skuCode: 'SUP-BM-001',
        name: '云南高山蓝莓 125g×4盒 产地直供',
        category: '水果生鲜',
        supplierName: '云果源官方供应链',
        supplyPrice: 28.5,
        suggestPrice: 39.9,
        commissionRate: 15,
        stock: 860,
        sales: 2430,
        status: '供货中'
    },
    {
        id: 'SG-4002',
        skuCode: 'SUP-CM-002',
        name: '丹东99红颜草莓 3斤精品礼盒',
        category: '水果生鲜',
        supplierName: '东北鲜果直采仓',
        supplyPrice: 68.0,
        suggestPrice: 98.0,
        commissionRate: 18,
        stock: 320,
        sales: 1185,
        status: '供货中'
    },
    {
        id: 'SG-4003',
        skuCode: 'SUP-DH-003',
        name: '手工现烤蛋黄酥 6枚礼盒装',
        category: '食品保健',
        supplierName: '味之源烘焙工坊',
        supplyPrice: 19.8,
        suggestPrice: 32.5,
        commissionRate: 20,
        stock: 1500,
        sales: 3610,
        status: '供货中'
    }
]

export const defaultSupplyOrders: SupplyPurchaseOrder[] = [
    {
        id: 'SO-5001',
        purchaseNo: 'SUP202612230001',
        activityTitle: '（店铺）我的好货',
        goodsName: '云南高山蓝莓 125g×4盒 产地直供',
        supplierName: '云果源官方供应链',
        followNo: '#108',
        nickname: '周小敏',
        receiverName: '周小敏',
        receiverPhone: '138****6612',
        address: '江苏省南通市崇川区工农路88号',
        quantity: 2,
        purchaseAmount: 57.0,
        orderStatus: '待发货',
        aftersaleStatus: '未发起售后',
        orderTime: '2026-12-23 09:15:00'
    },
    {
        id: 'SO-5002',
        purchaseNo: 'SUP202612220018',
        activityTitle: '（店铺）我的好货',
        goodsName: '丹东99红颜草莓 3斤精品礼盒',
        supplierName: '东北鲜果直采仓',
        followNo: '#066',
        nickname: '林嘉豪',
        receiverName: '林嘉豪',
        receiverPhone: '139****4210',
        address: '浙江省杭州市西湖区文三路199号',
        quantity: 1,
        purchaseAmount: 68.0,
        orderStatus: '已发货',
        aftersaleStatus: '待(团长)处理',
        orderTime: '2026-12-22 18:40:12'
    }
]

export const defaultLocalLifeGoods: LocalLifeGoodsItem[] = [
    {
        id: 'LLG-6001',
        goodsCode: 'LL-CY-001',
        name: '【周末通用】海鲜自助双人午晚通兑券',
        category: '餐饮美食',
        groupPrice: 198.0,
        originPrice: 298.0,
        commissionRate: 12,
        sales: 326,
        stock: 500,
        saleEndTime: '2027-03-31 23:59:59',
        status: '在售中',
        storeNames: ['万象城旗舰店', '中南城购物中心店'],
        groupName: '双人套餐',
        singleItemName: '海鲜自助餐券',
        singleItemCount: 2,
        singleItemPrice: 149,
        rules: '无需预约，高峰期需等位\n有效期至2027-03-31'
    },
    {
        id: 'LLG-6002',
        goodsCode: 'LL-XX-002',
        name: '亲子室内萌宠乐园一大一小全天畅玩票',
        category: '休闲娱乐',
        groupPrice: 69.9,
        originPrice: 128.0,
        commissionRate: 15,
        sales: 142,
        stock: null,
        saleEndTime: '长期有效',
        status: '审核中',
        storeNames: ['圆融广场店'],
        groupName: '亲子门票',
        singleItemName: '一大一小畅玩票',
        singleItemCount: 1,
        singleItemPrice: 128,
        rules: '儿童限1.4米以下'
    }
]

export const defaultLocalLifeStores: LocalLifeStoreItem[] = [
    {
        id: 'ST-7001',
        name: '万象城旗舰店',
        region: '江苏省/南通市/崇川区',
        address: '北大街111号万象城4层L408',
        phone: '0513-88012345',
        verifyOrderCount: 186,
        verifyAmount: 36828.0,
        month: '2026-12'
    },
    {
        id: 'ST-7002',
        name: '中南城购物中心店',
        region: '江苏省/南通市/崇川区',
        address: '桃园路12号中南城3层305',
        phone: '0513-88054321',
        verifyOrderCount: 140,
        verifyAmount: 27720.0,
        month: '2026-12'
    },
    {
        id: 'ST-7003',
        name: '圆融广场店',
        region: '江苏省/南通市/崇川区',
        address: '工农路57号圆融广场2层218',
        phone: '0513-88098765',
        verifyOrderCount: 95,
        verifyAmount: 6640.5,
        month: '2026-12'
    }
]
