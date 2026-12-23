// Sanitized real API mock data extracted from supplier-spec/apis/*.json (Track A)
// Zero cookies, tokens, or unmasked secrets.

export interface SupplierMenuItem {
  id: number
  title: string
  path: string
  iconKey: string
  activePatterns: string[]
  openInNewTab?: boolean
}

export interface GoodsPropertySpec {
  name: string
  values: string[]
  is_required: boolean
  desc?: string
}

export interface GoodsCategorySpec {
  category_id: number
  category_name: string
  goods_property_list: GoodsPropertySpec[]
}

export interface ReturnAddressItem {
  address_id: string
  name: string
  mobile: string
  province_name: string
  city_name: string
  district_name: string
  address: string
  is_default: boolean
}

export const SUPPLIER_SIDEBAR_MENUS: SupplierMenuItem[] = [
  { id: 1300, title: '首页', path: '/supplier/home', iconKey: 'HomeFilled', activePatterns: ['^/supplier/home'] },
  { id: 111, title: '商品库', path: '/supplier/brand_goods/list', iconKey: 'Goods', activePatterns: ['^/supplier/brand_goods'] },
  { id: 112, title: '素材团', path: '/supplier/quick_activity/list', iconKey: 'Picture', activePatterns: ['^/supplier/quick_activity'] },
  { id: 113, title: '结算单', path: '/supplier/purchase_pay_list', iconKey: 'Tickets', activePatterns: ['^/supplier/purchase_pay_list'] },
  { id: 114, title: '采购订单', path: '/supplier/purchase_order_list', iconKey: 'Document', activePatterns: ['^/supplier/purchase_order_list'] },
  { id: 115, title: '打印电子面单', path: '/supplier/print/supplier/pendingOrder', iconKey: 'Printer', activePatterns: ['^/supplier/print'], openInNewTab: true },
  { id: 116, title: '批量退款', path: '/supplier/batch_refund', iconKey: 'RefreshLeft', activePatterns: ['^/supplier/batch_refund'] },
  { id: 117, title: '渠道商品', path: '/supplier/goods_store_list', iconKey: 'ShoppingBag', activePatterns: ['^/supplier/goods_store_list'] },
  { id: 118, title: '我的团长', path: '/supplier/follower', iconKey: 'User', activePatterns: ['^/supplier/follower'] },
  { id: 119, title: '资金中心', path: '/supplier/funds', iconKey: 'Coin', activePatterns: ['^/supplier/funds'] },
  { id: 120, title: '数据中心', path: '/supplier/data_center', iconKey: 'DataLine', activePatterns: ['^/supplier/data_center'] },
  { id: 121, title: '寄样贴纸', path: '/supplier/send_samples_sticker', iconKey: 'Postcard', activePatterns: ['^/supplier/send_samples_sticker'] },
  { id: 122, title: '账号管理', path: '/supplier/identity/base', iconKey: 'Setting', activePatterns: ['^/supplier/identity'] },
  { id: 123, title: '售后设置', path: '/supplier/aftersale_setting', iconKey: 'Service', activePatterns: ['^/supplier/aftersale_setting'] },
]

export const SUPPLIER_ACCOUNT = {
  nickName: "鲜果邻里严选",
  kttNickName: "鲜果邻里严选",
  supplierAuthId: "6049681019010",
  certifiedType: 2,
  certifiedStatus: 2,
  idCardName: "尹*",
  idCardNo: "32**************38",
  phoneNumber: "18762753383",
  wechatNumber: "18762753383",
  hasBrandQualification: false,
  hasBusinessLicense: false,
}

export const HOME_OVERVIEW_DATA = {
  "parent_order_overview_data": {
    "wait_pay_num": 0,
    "wait_ship_count": 0,
    "wait_supplier_handle_close_num": 0,
    "wait_supplier_handle_num": 0
  },
  "purchase_order_overview_data": {},
  "has_brand_qualification": false,
  "has_goods": false,
  "has_quick_activity": false,
  "use_new_qualification_text": true
}

export const HOME_SUPPLY_OVERVIEW = {
  "total": 0,
  "records": [],
  "updated_at": 1797955199999,
  "start_time": 1797868800882,
  "end_time": 1797955199882
}

export const HOME_FAQ_TABS: { name: string; items: string[] }[] = [
  {
    "name": "招商/入驻",
    "items": [
      "供货商平台是什么？",
      "供货商平台对于商家有什么价值？",
      "供货商平台登录网址是什么？",
      "主体实名认证的时候，“新主体管理员”是什么意思？应该填谁的信息？后续是否可以变更？",
      "是否需要法人本人操作企业认证？",
      "如果公司为境外主体可以入驻吗？",
      "企业基本信息中的联系方式要和法人的一致吗？",
      "只有《商标受理通知书》，应该怎么填写“商标注册证明有效期”？",
      "哪些类目商品不支持报名活动呢？",
      "有哪些人可以看到这个平台？",
      "报名活动的商品会怎样展现给团长？",
      "如何入驻供货商平台？",
      "品牌资料提交审核总是不通过，是什么原因？"
    ]
  },
  {
    "name": "经营策略",
    "items": [
      "供货商和团长之间怎么对接？",
      "团长采购需要和供货商签订协议吗？",
      "快团团的经营方式是怎样的？",
      "开单前需要做哪些准备工作？",
      "对我有意向的团长从哪里来？",
      "当意向团长主动联系时，应该怎么做？",
      "团长开团出单后，供货商应该做什么？",
      "如何运营团长，持续出单？",
      "优质商家的四大经营策略？",
      "如何制作好的素材团/团购链接？"
    ]
  },
  {
    "name": "商品管理",
    "items": [
      "商品价格应该怎么设定？",
      "团长要求自由定价，供货商应该如何设置自由定价？",
      "商品编码有什么用？一定要配置吗？",
      "控价控佣是什么意思？应该怎么配置？",
      "如何配置素材团？"
    ]
  },
  {
    "name": "交易管理",
    "items": [
      "供货商和团长之间的结算方式？",
      "采购订单功能介绍",
      "结算单功能介绍",
      "打印电子面单功能介绍",
      "供货商如何导出订单？如何发货？",
      "供货商如何处理售后？",
      "供货商如何批量退款？"
    ]
  },
  {
    "name": "店铺管理",
    "items": [
      "我的团长功能介绍",
      "团长申请采购，产生交易之后，账款流向是怎么样的呢？",
      "供货商如何提现？"
    ]
  }
]

export const BRAND_GOODS_COUNTS = {
  "count": 0,
  "on_sale_count": 0,
  "off_sale_count": 0,
  "rejected_count": 0
}

export const GOODS_CATEGORY_LIST: GoodsCategorySpec[] = [
  {
    "category_id": 1,
    "category_name": "零食糕点",
    "goods_property_list": [
      {
        "name": "净含量",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示克(g)，其值应在 1 到 99999 克之间。"
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "规格",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      },
      {
        "name": "贮藏条件",
        "values": [],
        "is_required": false
      },
      {
        "name": "食品生产许可证编号",
        "values": [],
        "is_required": false
      },
      {
        "name": "包装方式",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 15,
    "category_name": "滋补保健",
    "goods_property_list": [
      {
        "name": "净含量",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示克(g)，其值应在 1 到 99999 克之间。"
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "规格",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      },
      {
        "name": "贮藏条件",
        "values": [],
        "is_required": false
      },
      {
        "name": "包装方式",
        "values": [],
        "is_required": false
      },
      {
        "name": "食品生产许可证编号",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 16,
    "category_name": "乳饮酒水",
    "goods_property_list": [
      {
        "name": "净含量",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示克(g)，其值应在 1 到 99999 克之间。"
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "规格",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      },
      {
        "name": "贮藏条件",
        "values": [],
        "is_required": false
      },
      {
        "name": "包装方式",
        "values": [],
        "is_required": false
      },
      {
        "name": "食品生产许可证编号",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 17,
    "category_name": "粮油速食",
    "goods_property_list": [
      {
        "name": "净含量",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示克(g)，其值应在 1 到 99999 克之间。"
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "规格",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      },
      {
        "name": "贮藏条件",
        "values": [],
        "is_required": false
      },
      {
        "name": "包装方式",
        "values": [],
        "is_required": false
      },
      {
        "name": "食品生产许可证编号",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 18,
    "category_name": "水果生鲜",
    "goods_property_list": [
      {
        "name": "净含量",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示克(g)，其值应在 1 到 99999 克之间。"
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "规格",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      },
      {
        "name": "贮藏条件",
        "values": [],
        "is_required": false
      },
      {
        "name": "包装方式",
        "values": [],
        "is_required": false
      },
      {
        "name": "食品生产许可证编号",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 2,
    "category_name": "母婴",
    "goods_property_list": [
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "成分含量",
        "values": [],
        "is_required": true
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      },
      {
        "name": "面料/材质",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 19,
    "category_name": "童装童鞋",
    "goods_property_list": [
      {
        "name": "适用年龄段",
        "values": [],
        "is_required": true
      },
      {
        "name": "面料/材质",
        "values": [],
        "is_required": true
      },
      {
        "name": "成分含量",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用季节",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 3,
    "category_name": "百货家清",
    "goods_property_list": [
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "原料/材质/成分",
        "values": [],
        "is_required": true
      },
      {
        "name": "含量",
        "values": [],
        "is_required": true
      },
      {
        "name": "规格/尺寸",
        "values": [],
        "is_required": true
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      }
    ]
  },
  {
    "category_id": 4,
    "category_name": "美妆个护",
    "goods_property_list": [
      {
        "name": "适用肤质",
        "values": [],
        "is_required": true
      },
      {
        "name": "规格类型",
        "values": [],
        "is_required": true
      },
      {
        "name": "是否孕妇可用",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      }
    ]
  },
  {
    "category_id": 5,
    "category_name": "女装",
    "goods_property_list": [
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "风格",
        "values": [],
        "is_required": true
      },
      {
        "name": "款式",
        "values": [],
        "is_required": true
      },
      {
        "name": "面料",
        "values": [],
        "is_required": true
      },
      {
        "name": "成分含量",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用年龄",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 6,
    "category_name": "数码家电",
    "goods_property_list": [
      {
        "name": "型号",
        "values": [],
        "is_required": true
      },
      {
        "name": "产品配件",
        "values": [],
        "is_required": true
      },
      {
        "name": "执行标准",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 7,
    "category_name": "内衣",
    "goods_property_list": [
      {
        "name": "面料/材质",
        "values": [],
        "is_required": true
      },
      {
        "name": "成分含量",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用性别",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "腰型",
        "values": [],
        "is_required": false
      },
      {
        "name": "罩杯",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 8,
    "category_name": "运动户外",
    "goods_property_list": [
      {
        "name": "适用人群",
        "values": [],
        "is_required": true
      },
      {
        "name": "材质",
        "values": [],
        "is_required": true
      },
      {
        "name": "成分含量",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "国内外版本",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用运动项目",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 9,
    "category_name": "家居家纺",
    "goods_property_list": [
      {
        "name": "款式",
        "values": [],
        "is_required": true
      },
      {
        "name": "面料/材质",
        "values": [],
        "is_required": true
      },
      {
        "name": "成分含量",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用季节",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 10,
    "category_name": "鞋靴",
    "goods_property_list": [
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "上市时节",
        "values": [],
        "is_required": true
      },
      {
        "name": "码数",
        "values": [],
        "is_required": true
      },
      {
        "name": "鞋面材质",
        "values": [],
        "is_required": false
      },
      {
        "name": "鞋底材质",
        "values": [],
        "is_required": false
      },
      {
        "name": "闭合方式",
        "values": [],
        "is_required": false
      },
      {
        "name": "鞋面内里材质",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 11,
    "category_name": "箱包配饰",
    "goods_property_list": [
      {
        "name": "质地",
        "values": [],
        "is_required": true
      },
      {
        "name": "款式",
        "values": [],
        "is_required": true
      },
      {
        "name": "流行元素",
        "values": [],
        "is_required": true
      },
      {
        "name": "风格",
        "values": [],
        "is_required": true
      },
      {
        "name": "闭合方式",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用年龄",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 12,
    "category_name": "男装",
    "goods_property_list": [
      {
        "name": "风格",
        "values": [],
        "is_required": true
      },
      {
        "name": "款式",
        "values": [],
        "is_required": true
      },
      {
        "name": "面料",
        "values": [],
        "is_required": true
      },
      {
        "name": "成分含量",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用年龄",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 13,
    "category_name": "图书",
    "goods_property_list": [
      {
        "name": "书名",
        "values": [],
        "is_required": true
      },
      {
        "name": "ISBN编码",
        "values": [],
        "is_required": true
      },
      {
        "name": "出版社名称",
        "values": [],
        "is_required": true
      },
      {
        "name": "作者",
        "values": [],
        "is_required": true
      },
      {
        "name": "书籍开本",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 14,
    "category_name": "玩具",
    "goods_property_list": [
      {
        "name": "系列名称",
        "values": [],
        "is_required": true
      },
      {
        "name": "型号",
        "values": [],
        "is_required": true
      },
      {
        "name": "材质",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 20,
    "category_name": "文化办公",
    "goods_property_list": [
      {
        "name": "型号",
        "values": [],
        "is_required": false
      },
      {
        "name": "材质",
        "values": [],
        "is_required": false
      },
      {
        "name": "产品配件",
        "values": [],
        "is_required": false
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 21,
    "category_name": "家具家装",
    "goods_property_list": [
      {
        "name": "主材质",
        "values": [],
        "is_required": true
      },
      {
        "name": "是否支持定制",
        "values": [],
        "is_required": true
      },
      {
        "name": "是否可拆洗",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 22,
    "category_name": "珠宝首饰",
    "goods_property_list": [
      {
        "name": "品牌",
        "values": [],
        "is_required": true
      },
      {
        "name": "材质",
        "values": [],
        "is_required": true
      },
      {
        "name": "金属材质",
        "values": [],
        "is_required": true
      },
      {
        "name": "风格",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用性别",
        "values": [],
        "is_required": true
      },
      {
        "name": "数量",
        "values": [],
        "is_required": true
      },
      {
        "name": "货号",
        "values": [],
        "is_required": true
      },
      {
        "name": "是否现货",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "链长（非必填）",
        "values": [],
        "is_required": false
      }
    ]
  },
  {
    "category_id": 23,
    "category_name": "宠物用品",
    "goods_property_list": [
      {
        "name": "品牌",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "使用对象",
        "values": [],
        "is_required": true
      },
      {
        "name": "包装方式",
        "values": [],
        "is_required": true
      },
      {
        "name": "净含量",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示克(g)，其值应在 1 到 99999 克之间。"
      },
      {
        "name": "生产日期",
        "values": [],
        "is_required": true,
        "desc": "必须按照标准的日期格式（年-月-日）输入，例如 '2022-01-01'。"
      },
      {
        "name": "保质期",
        "values": [],
        "is_required": true,
        "desc": "一个不带小数的数字，表示天数，其值应在 1 到 9999 天之间。"
      }
    ]
  },
  {
    "category_id": 24,
    "category_name": "花卉园艺",
    "goods_property_list": [
      {
        "name": "品牌",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "适用空间",
        "values": [],
        "is_required": true
      },
      {
        "name": "类别",
        "values": [],
        "is_required": true
      },
      {
        "name": "功能",
        "values": [],
        "is_required": true
      }
    ]
  },
  {
    "category_id": 25,
    "category_name": "车品",
    "goods_property_list": [
      {
        "name": "品牌",
        "values": [],
        "is_required": true
      },
      {
        "name": "产地",
        "values": [],
        "is_required": true
      },
      {
        "name": "发货地",
        "values": [],
        "is_required": true
      },
      {
        "name": "产品类型",
        "values": [],
        "is_required": true
      },
      {
        "name": "系列名称",
        "values": [],
        "is_required": true
      },
      {
        "name": "型号",
        "values": [],
        "is_required": true
      }
    ]
  }
]

export const PREDEFINED_SPEC_LIST: { spec_name: string; spec_attrs: string[] }[] = [
  {
    "spec_name": "尺码",
    "spec_attrs": [
      "S",
      "M",
      "L"
    ]
  },
  {
    "spec_name": "重量",
    "spec_attrs": [
      "500g",
      "1kg",
      "2kg"
    ]
  },
  {
    "spec_name": "口味",
    "spec_attrs": [
      "不辣",
      "微辣",
      "中辣",
      "重辣"
    ]
  },
  {
    "spec_name": "鞋码",
    "spec_attrs": [
      "34",
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ]
  }
]

export const RETURN_ADDRESS_LIST: ReturnAddressItem[] = [
  {
    "address_id": "1077650578668568576",
    "name": "陈晓梅",
    "mobile": "13814628890",
    "province_name": "江苏省",
    "city_name": "南通市",
    "district_name": "崇川区",
    "address": "中南世纪城28幢105室鲜果邻里仓",
    "is_default": false,
    "province_id": 16,
    "city_id": 226,
    "district_id": 1902
  }
]

export const FOLLOWER_INITIAL_STATE = {
  isSupplier: true,
  auditSwitch: false,
  total: 0,
  list: [] as Record<string, unknown>[],
}

export const SAMPLE_STICKER_INFO = {
  "personal_wx_qr_code": ""
}

export interface ImportGoodsItem {
  goods_id: number
  goods_name: string
  goods_desc: string
  price: number
  price_in_yuan: string
  goods_cover: string
  quantity: number
  spec_label: string
  external_sku_id: string
}

export interface DraftGoodsItem {
  draft_id: string
  goods_name: string
  goods_thumb_url: string
  goods_desc: string
  detail_gallery: string[]
  external_sku_id: string
  retail_price: string
  total_quantity: number
  sold_quantity: number
  status_text: string
  spec_text: string
  goods_type: 'public' | 'private' | ''
}

export const IMPORT_GOODS_LIST: ImportGoodsItem[] = [
  {
    goods_id: 1045667183823,
    goods_name: '邻里代取快递服务',
    goods_desc: '中南世纪城邻里代取快递服务，当日送达或自提点领取',
    price: 100,
    price_in_yuan: '1',
    goods_cover: 'https://commimg.pddpic.com/activity-image/2026-12-23/485085a8-fc31-496f-8162-ada5f9d482b5.png.suffix.png',
    quantity: 98,
    spec_label: '默认规格',
    external_sku_id: 'SVC-EXPRESS-001',
  },
]

export const INITIAL_DRAFT_LIST: DraftGoodsItem[] = [
  {
    draft_id: '2612236308a7c5e1c4a86d98275208',
    goods_name: '邻里代取快递服务',
    goods_thumb_url: 'https://commimg.pddpic.com/activity-image/2026-12-23/485085a8-fc31-496f-8162-ada5f9d482b5.png.suffix.png',
    goods_desc: '中南世纪城邻里代取快递服务，当日送达或自提点领取',
    detail_gallery: ['https://commimg.pddpic.com/activity-image/2026-12-23/485085a8-fc31-496f-8162-ada5f9d482b5.png.suffix.png'],
    external_sku_id: 'SVC-EXPRESS-001',
    retail_price: '1',
    total_quantity: 98,
    sold_quantity: 0,
    status_text: '编辑中',
    spec_text: '默认规格',
    goods_type: '',
  },
]
