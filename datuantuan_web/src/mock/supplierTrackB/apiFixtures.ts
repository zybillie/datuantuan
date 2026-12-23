// Desensitized real API response fixtures captured from thh.pinduoduo.com (supplier-spec/apis/)
// Zero credentials, tokens, cookies, or secrets.

export const EXTERNAL_WB_LOGISTICS_URL =
    'https://wb.pinduoduo.com/logistics/login?redirect_uri=https%3A%2F%2Fwb.pinduoduo.com%2Flogistics%2Fauth%3Fclient_id%3D7b30e1d7d43942c0814534e45eb3f8a8%26redirect_uri%3Dhttps%3A%2F%2Fktt.pinduoduo.com%2Fprint%2FpendingOrder'

export const EXTERNAL_CASHIER_BILLS_URL =
    'https://cashier.pinduoduo.com/main/bills?tab=4001&__app_code=106'

export const EXTERNAL_OFFICIAL_CS_URL =
    'https://mobile.yangkeduo.com/kttchat_chat_detail.html'

export const SUPPLIER_USER_FIXTURE = {
    nick_name: '鲜果邻里严选',
    avatar: '',
    follower_count: 3,
    available_balance: 198, // 单位：分 (1.98 元)
    withdrawable_amt: 198,  // 单位：分 (1.98 元)
    limited_balance: 0,
    activity_count: 1,
    wb: false
}

export const PURCHASE_ORDER_LIST_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total: 0,
        has_more: false,
        order_list: [] as any[]
    }
}

export const PURCHASE_ORDER_COUNTERS_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        wait_purchase_num: 0,
        purchase_num: 0,
        push_success_num: 0,
        push_fail_num: 0,
        not_deliver_num: 0,
        wait_supplier_handle_num: 0,
        wait_supply_audit_num: 0,
        wait_supplier_handle_close_num: 0,
        paid_not_deliver_num: 0,
        wait_supply_handle_num: 0
    }
}

export const PURCHASE_PAY_LIST_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total: 0,
        list: [] as any[]
    }
}

export const BATCH_REFUND_LIST_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total: 0,
        list: [] as any[]
    }
}

export interface SupplierReturnAddress {
    id: string
    receiver: string
    phone: string
    region: string[]
    detailAddress: string
    fullAddress: string
    isDefault: boolean
    boundGoodsCount: number
}

export const INITIAL_RETURN_ADDRESSES: SupplierReturnAddress[] = [
    {
        id: 'addr-1001',
        receiver: '陈晓梅',
        phone: '13814628890',
        region: ['江苏省', '南通市', '崇川区'],
        detailAddress: '中南世纪城28幢105室鲜果邻里仓',
        fullAddress: '江苏省南通市崇川区中南世纪城28幢105室鲜果邻里仓',
        isDefault: false,
        boundGoodsCount: 0
    }
]

export const CHINA_PROVINCES: string[] = [
    '北京市', '天津市', '河北省', '山西省', '内蒙古自治区',
    '辽宁省', '吉林省', '黑龙江省', '上海市', '江苏省',
    '浙江省', '安徽省', '福建省', '江西省', '山东省',
    '河南省', '湖北省', '湖南省', '广东省', '广西壮族自治区',
    '海南省', '重庆市', '四川省', '贵州省', '云南省',
    '西藏自治区', '陕西省', '甘肃省', '青海省', '宁夏回族自治区',
    '新疆维吾尔自治区', '台湾省', '香港特别行政区', '澳门特别行政区'
]

export const PRINT_USER_INFO_FIXTURE = {
    success: true,
    errorCode: 1000000,
    errorMessage: '成功',
    errorMsg: '成功',
    result: {
        nickname: '鲜果邻里严选',
        avatar: '',
        wb: false
    },
    toast: null
}

export const PRINT_ORDER_LIST_FIXTURE = {
    success: true,
    errorCode: 1000000,
    errorMessage: '成功',
    errorMsg: '成功',
    result: {
        total: 0,
        skuList: [] as any[],
        list: [] as any[]
    },
    toast: null
}

export const PRINT_TEMPLATE_LIST_FIXTURE = {
    success: true,
    errorCode: 1000000,
    errorMessage: '成功',
    errorMsg: '成功',
    result: null as any[] | null,
    toast: null
}

export const FUNDS_OVERVIEW_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total_income_amount: 0,
        total_income_num: 0,
        total_outcome_amount: 0,
        total_outcome_num: 0
    }
}

export const FUNDS_FLOW_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        fund_flow_list: [] as any[],
        total: 0
    }
}

export const FUNDS_WITHDRAW_LIST_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total: 0,
        wx_withdraw_vos: [] as any[]
    }
}

export const DATA_CENTER_UPDATED_DATE = '2026-12-22'

export const DATA_CENTER_OVERVIEW_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total: 0,
        records: [] as any[],
        updated_at: 1797955199999,
        start_time: 1797868800819,
        end_time: 1797955199819
    }
}

export const DATA_CENTER_GOODS_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total: 0,
        records: [] as any[],
        updated_at: 1797955199999
    }
}

export const DATA_CENTER_UNPAY_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total: 0,
        records: [] as any[],
        updated_at: 1797955199999
    }
}

export const DATA_CENTER_AFTERSALES_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        total: 0,
        records: [] as any[],
        total_refund_amount: 0
    }
}

export interface HelpCategoryItem {
    key: string
    label: string
    total: number
    articles: { id: string; title: string }[]
}

export const HELP_CENTER_CATEGORIES: HelpCategoryItem[] = [
    {
        key: 'investmentPromotion',
        label: '招商/入驻',
        total: 13,
        articles: [
            { id: 'hp-1', title: '供货商平台是什么？' },
            { id: 'hp-2', title: '供货商平台对于商家有什么价值？' },
            { id: 'hp-3', title: '供货商平台登录网址是什么？' },
            { id: 'hp-4', title: '主体实名认证的时候，“新主体管理员”是什么意思？应该填谁的信息？后续是否可以变更？' },
            { id: 'hp-5', title: '是否需要法人本人操作企业认证？' },
            { id: 'hp-6', title: '如果公司为境外主体可以入驻吗？' },
            { id: 'hp-7', title: '企业基本信息中的联系方式要和法人的一致吗？' },
            { id: 'hp-8', title: '只有《商标受理通知书》，应该怎么填写“商标注册证明有效期”？' },
            { id: 'hp-9', title: '哪些类目商品不支持报名活动呢？' },
            { id: 'hp-10', title: '有哪些人可以看到这个平台？' },
            { id: 'hp-11', title: '报名活动的商品会怎样展现给团长？' },
            { id: 'hp-12', title: '如何入驻供货商平台？' },
            { id: 'hp-13', title: '品牌资料提交审核总是不通过，是什么原因？' }
        ]
    },
    { key: 'strategy', label: '经营策略', total: 0, articles: [] },
    { key: 'goods', label: '商品管理', total: 0, articles: [] },
    { key: 'trade', label: '交易管理', total: 0, articles: [] },
    { key: 'shop', label: '店铺管理', total: 0, articles: [] }
]

export const CHAT_TRANSFER_PREF_FIXTURE = {
    success: true,
    error_code: 1000000,
    result: {
        server_time: 1798033252,
        transfer_mode: 1, // 1=手动转移 2=自动转移
        transfer_size: 20,
        priority_type: 1,
        in_reception: true
    }
}

export const CHAT_CONV_LIST_FIXTURE = {
    result: {
        data: [] as any[],
        hasMore: false
    },
    success: true,
    errorCode: 1000000
}
