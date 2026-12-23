$gwx10_XC_21 = (function (
    _,
    _v,
    _n,
    _p,
    _s,
    _wp,
    _wl,
    $gwn,
    $gwl,
    $gwh,
    wh,
    $gstack,
    $gwrt,
    gra,
    grb,
    TestTest,
    wfor,
    _ca,
    _da,
    _r,
    _rz,
    _o,
    _oz,
    _1,
    _1z,
    _2,
    _2z,
    _m,
    _mz,
    nv_getDate,
    nv_getRegExp,
    nv_console,
    nv_parseInt,
    nv_parseFloat,
    nv_isNaN,
    nv_isFinite,
    nv_decodeURI,
    nv_decodeURIComponent,
    nv_encodeURI,
    nv_encodeURIComponent,
    $gdc,
    nv_JSON,
    _af,
    _gv,
    _ai,
    _grp,
    _gd,
    _gapi,
    $ixc,
    _ic,
    _w,
    _ev,
    _tsd
) {
    return function (path, global) {
        if (typeof global === 'undefined') {
            if (typeof __GWX_GLOBAL__ === 'undefined') {
                global = {};
            } else {
                global = __GWX_GLOBAL__;
            }
        }
        if (typeof __WXML_GLOBAL__ === 'undefined') {
            __WXML_GLOBAL__ = {};
        }
        __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
        var e_ = {};
        if (typeof global.entrys === 'undefined') {
            global.entrys = {};
        }
        e_ = global.entrys;
        var d_ = {};
        if (typeof global.defines === 'undefined') {
            global.defines = {};
        }
        d_ = global.defines;
        var f_ = {};
        if (typeof global.modules === 'undefined') {
            global.modules = {};
        }
        f_ = global.modules || {};
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_21 || [];
        function gz$gwx10_XC_21_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'ds0']);
                Z([[7], [3, 'isSupplyChain']]);
                Z([3, 'ds1']);
                Z([3, 'ds2']);
                Z([3, 'dl']);
                Z([3, '团购价设置为进货价的']);
                Z([3, 'ds3']);
                Z([3, 'handlePremiunBlur']);
                Z([3, 'ds4']);
                Z([3, 'digit']);
                Z([[7], [3, 'supplyChainPremiun']]);
                Z([3, ' % ']);
                Z([3, 'm2']);
                Z([3, '\u8FDB\u8D27\u4EF7=\u5E02\u573A\u4EF7x\u6700\u5C0F\u6298\u6263\u529B\u5EA6']);
                Z([3, 'ds5']);
                Z([3, '如需自定义价格，可在下方团购价设置']);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showBatSetPrice']]);
                Z([3, 'ds6']);
                Z(z[6]);
                Z([3, '所有规格统一价格']);
                Z([3, 'biw']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isSamePrice']],
                        [1, '已开启'],
                        [1, '已关闭']
                    ]
                ]);
                Z([3, 'setGoodsPrice']);
                Z([[7], [3, 'isSamePrice']]);
                Z([3, '#07C160']);
                Z([3, 'Price']);
                Z([3, 'scale: 0.88']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'editConfig']], [3, 'showQuantity']],
                    [[6], [[7], [3, 'editConfig']], [3, 'canEditQuantity']]
                ]);
                Z(z[19]);
                Z(z[6]);
                Z([3, '所有规格统一库存']);
                Z(z[22]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isSameQuantity']],
                        [1, '已开启'],
                        [1, '已关闭']
                    ]
                ]);
                Z([3, 'toggleSetSameQuantity']);
                Z([[7], [3, 'isSameQuantity']]);
                Z(z[26]);
                Z(z[28]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'editConfig']], [3, 'showCostPrice']],
                    [[6], [[7], [3, 'editConfig']], [3, 'canEditCostPrice']]
                ]);
                Z(z[19]);
                Z(z[6]);
                Z([3, '所有规格统一供货价']);
                Z(z[22]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isSameCostPrice']],
                        [1, '已开启'],
                        [1, '已关闭']
                    ]
                ]);
                Z(z[24]);
                Z([[7], [3, 'isSameCostPrice']]);
                Z(z[26]);
                Z([3, 'CostPrice']);
                Z(z[28]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showLimitMinPrice']]);
                Z(z[19]);
                Z(z[6]);
                Z([3, '所有规格统一最低团购价']);
                Z(z[22]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isSameLimitMinPrice']],
                        [1, '已开启'],
                        [1, '已关闭']
                    ]
                ]);
                Z(z[24]);
                Z([[7], [3, 'isSameLimitMinPrice']]);
                Z(z[26]);
                Z([3, 'LimitMinPrice']);
                Z(z[28]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'editConfig']], [3, 'showGroupPrice']],
                    [[6], [[7], [3, 'editConfig']], [3, 'canEditGroupPrice']]
                ]);
                Z(z[19]);
                Z(z[6]);
                Z([3, '所有规格统一拼团价格']);
                Z(z[22]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isSameGroupPrice']],
                        [1, '已开启'],
                        [1, '已关闭']
                    ]
                ]);
                Z(z[24]);
                Z([[7], [3, 'isSameGroupPrice']]);
                Z(z[26]);
                Z([3, 'GroupPrice']);
                Z(z[28]);
                Z([
                    a,
                    [3, 'ds7 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSupplyChain']],
                        [1, 'dth'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'specList']]);
                Z([3, 'index']);
                Z([3, 'ds8']);
                Z([3, 'yw']);
                Z([
                    a,
                    [3, '规格'],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ],
                    [3, '/'],
                    [[6], [[7], [3, 'specList']], [3, 'length']]
                ]);
                Z([3, 'specInfo']);
                Z([[6], [[7], [3, 'item']], [3, 'specDetailList']]);
                Z([3, '*this']);
                Z([3, 'ds9 ds_']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'specInfo']], [3, 'parentName']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'specInfo']], [3, 'parentName']],
                        [1, '默认规格']
                    ]
                ]);
                Z([3, 'bfw ds-']);
                Z([a, [[6], [[7], [3, 'specInfo']], [3, 'parentName']]]);
                Z([3, 'gn']);
                Z([a, [[6], [[7], [3, 'specInfo']], [3, 'name']]]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showPrice']]);
                Z(z[3]);
                Z([3, 'ds9']);
                Z([3, 'bfw']);
                Z([3, '团购价(¥)']);
                Z([3, 'item']);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'Price']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'inputclass', [1, 'supply-price']]
                ]);
                Z([3, 'price-input']);
                Z([3, 'a06']);
                Z([a, [3, '进货价：¥'], [[6], [[7], [3, 'item']], [3, 'costPriceHighYuan']]]);
                Z(z[89]);
                Z(z[90]);
                Z([3, '价格']);
                Z(z[92]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'Price']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'editConfig', [[7], [3, 'editConfig']]]
                ]);
                Z(z[94]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showCostPrice']]);
                Z(z[89]);
                Z(z[90]);
                Z([3, '供货价']);
                Z(z[92]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'CostPrice']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'editConfig', [[7], [3, 'editConfig']]]
                ]);
                Z(z[94]);
                Z(z[50]);
                Z(z[89]);
                Z(z[90]);
                Z([3, '最低团购价']);
                Z(z[92]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'LimitMinPrice']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'editConfig', [[7], [3, 'editConfig']]]
                ]);
                Z(z[94]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showGroupPrice']]);
                Z(z[89]);
                Z(z[90]);
                Z([3, '拼团价格']);
                Z(z[92]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'GroupPrice']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'editConfig', [[7], [3, 'editConfig']]]
                ]);
                Z(z[94]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showQuantity']]);
                Z([3, 'ds9 dta']);
                Z(z[90]);
                Z([3, '库存']);
                Z([3, 'dtb']);
                Z([
                    [2, '==='],
                    [[7], [3, 'editingQuantityIndex']],
                    [[7], [3, 'index']]
                ]);
                Z([3, 'onQuantityBlur']);
                Z([3, 'changeQuanity']);
                Z([3, 'ans']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'totalQuantity']]);
                Z([3, '不限']);
                Z([3, 'c']);
                Z([3, 'number']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'quantityType']],
                        [1, 1]
                    ],
                    [1, ''],
                    [[6], [[7], [3, 'item']], [3, 'totalQuantity']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'totalQuantity']],
                            [1, undefined]
                        ],
                        [
                            [2, '>='],
                            [[6], [[7], [3, 'item']], [3, 'totalQuantity']],
                            [[7], [3, 'UNLIMITED_GOODS_QUANTITY']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'quantityType']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'quantityTaped']);
                Z([3, 'ans dtc']);
                Z(z[133]);
                Z([3, ' 不限 ']);
                Z(z[140]);
                Z(z[132]);
                Z(z[133]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'totalQuantity']]]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'soldQuantity']],
                        [[6], [[7], [3, 'item']], [3, 'reserveQuantity']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'goodsActivityType']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'doq']);
                Z([3, '(已团']);
                Z([3, 'll']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'soldQuantity']],
                        [1, 0]
                    ],
                    [3, '件']
                ]);
                Z([3, '，']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
                Z([3, '支付中']);
                Z(z[151]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'reserveQuantity']],
                        [1, 0]
                    ],
                    z[152][2]
                ]);
                Z(z[153]);
                Z([3, '可售卖数量']);
                Z(z[151]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'quantityType']],
                    [1, 1]
                ]);
                Z([3, '不限']);
                Z([
                    a,
                    [
                        [2, '-'],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'item']], [3, 'totalQuantity']],
                            [[6], [[7], [3, 'item']], [3, 'soldQuantity']]
                        ],
                        [[6], [[7], [3, 'item']], [3, 'reserveQuantity']]
                    ],
                    z[152][2]
                ]);
                Z([3, ') ']);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showLimitQuantity']]);
                Z(z[125]);
                Z(z[90]);
                Z([3, '本团可售']);
                Z(z[128]);
                Z([
                    [2, '==='],
                    [[7], [3, 'editingLimitQuantityIndex']],
                    [[7], [3, 'index']]
                ]);
                Z([3, 'onLimitQuantityBlur']);
                Z([3, 'changeLimitQuanity']);
                Z(z[132]);
                Z(z[133]);
                Z(z[135]);
                Z(z[136]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'quantityType']],
                        [1, 1]
                    ],
                    [1, ''],
                    [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'limitQuantity']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'quantityType']],
                    [1, 1]
                ]);
                Z([3, 'limitQuantityTaped']);
                Z(z[141]);
                Z(z[133]);
                Z(z[143]);
                Z(z[179]);
                Z(z[132]);
                Z(z[133]);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'limitQuantity']]]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'soldQuantity']],
                        [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'reserveQuantity']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'goodsActivityType']],
                        [1, 1]
                    ]
                ]);
                Z(z[149]);
                Z([3, ' (已团']);
                Z(z[151]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'soldQuantity']],
                        [1, 0]
                    ],
                    z[152][2]
                ]);
                Z([3, '， ']);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
                Z(z[155]);
                Z(z[151]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'reserveQuantity']],
                        [1, 0]
                    ],
                    z[152][2]
                ]);
                Z(z[192]);
                Z([3, ' 可售卖数量']);
                Z(z[151]);
                Z(z[178]);
                Z(z[162]);
                Z([
                    a,
                    [
                        [2, '-'],
                        [
                            [2, '-'],
                            [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'limitQuantity']],
                            [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'soldQuantity']]
                        ],
                        [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'reserveQuantity']]
                    ],
                    z[152][2]
                ]);
                Z(z[164]);
                Z([[6], [[7], [3, 'item']], [3, 'externalSkuId']]);
                Z([3, 'ds9 d9o']);
                Z(z[90]);
                Z([3, '商品编码']);
                Z(z[92]);
                Z([3, 'dsc']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'externalSkuId']]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'editConfig']], [3, 'showImage']],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'galleryItem']], [3, 'url']],
                        [[6], [[7], [3, 'editConfig']], [3, 'canEditImage']]
                    ]
                ]);
                Z([3, 'ds9 dte']);
                Z(z[90]);
                Z([3, '规格图片']);
                Z([3, 'dtf']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'galleryItem']], [3, 'url']]);
                Z([3, 'aed']);
                Z([3, 'previewGalleries']);
                Z(z[133]);
                Z(z[216]);
                Z([3, 'dtg']);
                Z([[6], [[7], [3, 'editConfig']], [3, 'canEditImage']]);
                Z([3, 'deleteGallery']);
                Z([3, 'bq']);
                Z(z[133]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'galleryItem']], [3, 'showChangeHint']]);
                Z([3, 'changeImgData']);
                Z([3, 'aep']);
                Z(z[133]);
                Z([3, '建议点击替换']);
                Z([3, 'addImgData']);
                Z([3, 'aei']);
                Z(z[133]);
                Z([3, 'u3']);
                Z([3, '添加图片']);
                Z([3, 'ha']);
                Z([3, 'goBack']);
                Z([3, 'dtj czb']);
                Z([3, '返回上一步']);
                Z([3, 'checkBeforeSubmit']);
                Z([3, 'dtj c32']);
                Z([3, '完成']);
                Z(z[94]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'editingIndex']],
                    [[7], [3, 'index']]
                ]);
                Z([3, 'modifyPrice']);
                Z([3, 'changePrice']);
                Z([a, [3, 'ans __'], [[7], [3, 'inputclass']]]);
                Z(z[133]);
                Z([[7], [3, 'key']]);
                Z([a, [3, '请输入'], [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'lab']]]);
                Z(z[136]);
                Z(z[11]);
                Z([[6], [[7], [3, 'item']], [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'itemKey']]]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'itemKey']]],
                        [[7], [3, 'undefine']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'itemKey']]],
                        [1, '']
                    ]
                ]);
                Z([3, 'priceTaped']);
                Z([a, [3, 'ans dtc __'], z[247][2]]);
                Z(z[133]);
                Z(z[249]);
                Z([a, [3, '请输入'], [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'lab']]]);
                Z(z[255]);
                Z([a, z[247][1], z[247][2]]);
                Z(z[133]);
                Z(z[249]);
                Z([a, [[6], [[7], [3, 'item']], [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'itemKey']]]]);
                Z([
                    [2, '&&'],
                    [
                        [6],
                        [[7], [3, 'editConfig']],
                        [
                            [2, '+'],
                            [1, 'canEdit'],
                            [[7], [3, 'key']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'optional']]
                    ]
                ]);
                Z([3, 'dtd']);
                Z([3, '(必填)']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'key']],
                        [1, 'GroupPrice']
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'discountGroupPrice']],
                        [1, undefined]
                    ]
                ]);
                Z([3, 'an2']);
                Z([a, [3, '优惠¥'], [[6], [[7], [3, 'item']], [3, 'discountGroupPrice']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_21 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_21 = true;
        var x = ['./packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['price-input'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_21_1();
            var b = x[0] + ':price-input';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                if (_oz(z, 244, e, s, gg)) {
                    oB.wxVkey = 1;
                    var fE = _mz(
                        z,
                        'input',
                        ['focus', -1, 'bindblur', 245, 'bindinput', 1, 'class', 2, 'data-index', 3, 'data-key', 4, 'placeholder', 5, 'placeholderClass', 6, 'type', 7, 'value', 8],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oB, fE);
                } else if (_oz(z, 254, e, s, gg)) {
                    oB.wxVkey = 2;
                    var cF = _mz(z, 'v', ['bind:tap', 255, 'class', 1, 'data-index', 2, 'data-key', 3], [], e, s, gg);
                    var hG = _oz(z, 259, e, s, gg);
                    _(cF, hG);
                    _(oB, cF);
                } else {
                    oB.wxVkey = 3;
                    var oH = _mz(z, 'v', ['bind:tap', 260, 'class', 1, 'data-index', 2, 'data-key', 3], [], e, s, gg);
                    var cI = _oz(z, 264, e, s, gg);
                    _(oH, cI);
                    _(oB, oH);
                }
                var xC = _v();
                _(r, xC);
                if (_oz(z, 265, e, s, gg)) {
                    xC.wxVkey = 1;
                    var oJ = _n('text');
                    _rz(z, oJ, 'class', 266, e, s, gg);
                    var lK = _oz(z, 267, e, s, gg);
                    _(oJ, lK);
                    _(xC, oJ);
                }
                var oD = _v();
                _(r, oD);
                if (_oz(z, 268, e, s, gg)) {
                    oD.wxVkey = 1;
                    var aL = _n('v');
                    _rz(z, aL, 'class', 269, e, s, gg);
                    var tM = _oz(z, 270, e, s, gg);
                    _(aL, tM);
                    _(oD, aL);
                }
                oB.wxXCkey = 1;
                xC.wxXCkey = 1;
                oD.wxXCkey = 1;
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_21_1();
            var fS8C = _n('r');
            _rz(z, fS8C, 'style', 0, e, s, gg);
            var cT8C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fS8C, cT8C);
            var hU8C = _n('v');
            _rz(z, hU8C, 'class', 2, e, s, gg);
            var oV8C = _v();
            _(hU8C, oV8C);
            if (_oz(z, 3, e, s, gg)) {
                oV8C.wxVkey = 1;
                var e28C = _n('v');
                _rz(z, e28C, 'class', 4, e, s, gg);
                var b38C = _n('v');
                _rz(z, b38C, 'class', 5, e, s, gg);
                var o48C = _n('v');
                _rz(z, o48C, 'class', 6, e, s, gg);
                var x58C = _oz(z, 7, e, s, gg);
                _(o48C, x58C);
                _(b38C, o48C);
                var o68C = _n('v');
                _rz(z, o68C, 'class', 8, e, s, gg);
                var f78C = _mz(z, 'input', ['bindblur', 9, 'class', 1, 'type', 2, 'value', 3], [], e, s, gg);
                _(o68C, f78C);
                var c88C = _oz(z, 13, e, s, gg);
                _(o68C, c88C);
                _(b38C, o68C);
                _(e28C, b38C);
                var h98C = _n('v');
                _rz(z, h98C, 'class', 14, e, s, gg);
                var o08C = _oz(z, 15, e, s, gg);
                _(h98C, o08C);
                _(e28C, h98C);
                var cA9C = _n('v');
                _rz(z, cA9C, 'class', 16, e, s, gg);
                var oB9C = _oz(z, 17, e, s, gg);
                _(cA9C, oB9C);
                _(e28C, cA9C);
                _(oV8C, e28C);
            }
            var cW8C = _v();
            _(hU8C, cW8C);
            if (_oz(z, 18, e, s, gg)) {
                cW8C.wxVkey = 1;
                var lC9C = _n('v');
                _rz(z, lC9C, 'class', 19, e, s, gg);
                var aD9C = _n('v');
                _rz(z, aD9C, 'class', 20, e, s, gg);
                var tE9C = _oz(z, 21, e, s, gg);
                _(aD9C, tE9C);
                _(lC9C, aD9C);
                var eF9C = _n('v');
                _rz(z, eF9C, 'class', 22, e, s, gg);
                var bG9C = _n('text');
                var oH9C = _oz(z, 23, e, s, gg);
                _(bG9C, oH9C);
                _(eF9C, bG9C);
                var xI9C = _mz(z, 'switch', ['bindchange', 24, 'checked', 1, 'color', 2, 'data-key', 3, 'style', 4], [], e, s, gg);
                _(eF9C, xI9C);
                _(lC9C, eF9C);
                _(cW8C, lC9C);
            }
            var oX8C = _v();
            _(hU8C, oX8C);
            if (_oz(z, 29, e, s, gg)) {
                oX8C.wxVkey = 1;
                var oJ9C = _n('v');
                _rz(z, oJ9C, 'class', 30, e, s, gg);
                var fK9C = _n('v');
                _rz(z, fK9C, 'class', 31, e, s, gg);
                var cL9C = _oz(z, 32, e, s, gg);
                _(fK9C, cL9C);
                _(oJ9C, fK9C);
                var hM9C = _n('v');
                _rz(z, hM9C, 'class', 33, e, s, gg);
                var oN9C = _n('text');
                var cO9C = _oz(z, 34, e, s, gg);
                _(oN9C, cO9C);
                _(hM9C, oN9C);
                var oP9C = _mz(z, 'switch', ['bindchange', 35, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
                _(hM9C, oP9C);
                _(oJ9C, hM9C);
                _(oX8C, oJ9C);
            }
            var lY8C = _v();
            _(hU8C, lY8C);
            if (_oz(z, 39, e, s, gg)) {
                lY8C.wxVkey = 1;
                var lQ9C = _n('v');
                _rz(z, lQ9C, 'class', 40, e, s, gg);
                var aR9C = _n('v');
                _rz(z, aR9C, 'class', 41, e, s, gg);
                var tS9C = _oz(z, 42, e, s, gg);
                _(aR9C, tS9C);
                _(lQ9C, aR9C);
                var eT9C = _n('v');
                _rz(z, eT9C, 'class', 43, e, s, gg);
                var bU9C = _n('text');
                var oV9C = _oz(z, 44, e, s, gg);
                _(bU9C, oV9C);
                _(eT9C, bU9C);
                var xW9C = _mz(z, 'switch', ['bindchange', 45, 'checked', 1, 'color', 2, 'data-key', 3, 'style', 4], [], e, s, gg);
                _(eT9C, xW9C);
                _(lQ9C, eT9C);
                _(lY8C, lQ9C);
            }
            var aZ8C = _v();
            _(hU8C, aZ8C);
            if (_oz(z, 50, e, s, gg)) {
                aZ8C.wxVkey = 1;
                var oX9C = _n('v');
                _rz(z, oX9C, 'class', 51, e, s, gg);
                var fY9C = _n('v');
                _rz(z, fY9C, 'class', 52, e, s, gg);
                var cZ9C = _oz(z, 53, e, s, gg);
                _(fY9C, cZ9C);
                _(oX9C, fY9C);
                var h19C = _n('v');
                _rz(z, h19C, 'class', 54, e, s, gg);
                var o29C = _n('text');
                var c39C = _oz(z, 55, e, s, gg);
                _(o29C, c39C);
                _(h19C, o29C);
                var o49C = _mz(z, 'switch', ['bindchange', 56, 'checked', 1, 'color', 2, 'data-key', 3, 'style', 4], [], e, s, gg);
                _(h19C, o49C);
                _(oX9C, h19C);
                _(aZ8C, oX9C);
            }
            var t18C = _v();
            _(hU8C, t18C);
            if (_oz(z, 61, e, s, gg)) {
                t18C.wxVkey = 1;
                var l59C = _n('v');
                _rz(z, l59C, 'class', 62, e, s, gg);
                var a69C = _n('v');
                _rz(z, a69C, 'class', 63, e, s, gg);
                var t79C = _oz(z, 64, e, s, gg);
                _(a69C, t79C);
                _(l59C, a69C);
                var e89C = _n('v');
                _rz(z, e89C, 'class', 65, e, s, gg);
                var b99C = _n('text');
                var o09C = _oz(z, 66, e, s, gg);
                _(b99C, o09C);
                _(e89C, b99C);
                var xA0C = _mz(z, 'switch', ['bindchange', 67, 'checked', 1, 'color', 2, 'data-key', 3, 'style', 4], [], e, s, gg);
                _(e89C, xA0C);
                _(l59C, e89C);
                _(t18C, l59C);
            }
            var oB0C = _n('v');
            _rz(z, oB0C, 'class', 72, e, s, gg);
            var fC0C = _v();
            _(oB0C, fC0C);
            var cD0C = function (oF0C, hE0C, cG0C, gg) {
                var lI0C = _n('v');
                _rz(z, lI0C, 'class', 75, oF0C, hE0C, gg);
                var cR0C = _n('v');
                _rz(z, cR0C, 'class', 76, oF0C, hE0C, gg);
                var hS0C = _oz(z, 77, oF0C, hE0C, gg);
                _(cR0C, hS0C);
                _(lI0C, cR0C);
                var oT0C = _v();
                _(lI0C, oT0C);
                var cU0C = function (lW0C, oV0C, aX0C, gg) {
                    var eZ0C = _n('v');
                    _rz(z, eZ0C, 'class', 81, lW0C, oV0C, gg);
                    var b10C = _v();
                    _(eZ0C, b10C);
                    if (_oz(z, 82, lW0C, oV0C, gg)) {
                        b10C.wxVkey = 1;
                        var o20C = _n('text');
                        _rz(z, o20C, 'class', 83, lW0C, oV0C, gg);
                        var x30C = _oz(z, 84, lW0C, oV0C, gg);
                        _(o20C, x30C);
                        _(b10C, o20C);
                    }
                    var o40C = _n('v');
                    _rz(z, o40C, 'class', 85, lW0C, oV0C, gg);
                    var f50C = _oz(z, 86, lW0C, oV0C, gg);
                    _(o40C, f50C);
                    _(eZ0C, o40C);
                    b10C.wxXCkey = 1;
                    _(aX0C, eZ0C);
                    return aX0C;
                };
                oT0C.wxXCkey = 2;
                _2z(z, 79, cU0C, oF0C, hE0C, gg, oT0C, 'specInfo', 'index', '*this');
                var aJ0C = _v();
                _(lI0C, aJ0C);
                if (_oz(z, 87, oF0C, hE0C, gg)) {
                    aJ0C.wxVkey = 1;
                    var c60C = _v();
                    _(aJ0C, c60C);
                    if (_oz(z, 88, oF0C, hE0C, gg)) {
                        c60C.wxVkey = 1;
                        var h70C = _n('v');
                        _rz(z, h70C, 'class', 89, oF0C, hE0C, gg);
                        var o80C = _n('text');
                        _rz(z, o80C, 'class', 90, oF0C, hE0C, gg);
                        var c90C = _oz(z, 91, oF0C, hE0C, gg);
                        _(o80C, c90C);
                        _(h70C, o80C);
                        var o00C = _n('v');
                        _rz(z, o00C, 'class', 92, oF0C, hE0C, gg);
                        var lAAD = _v();
                        _(o00C, lAAD);
                        var aBAD = _oz(z, 94, oF0C, hE0C, gg);
                        var tCAD = _gd(x[0], aBAD, e_, d_);
                        if (tCAD) {
                            var eDAD = _1z(z, 93, oF0C, hE0C, gg) || {};
                            var cur_globalf = gg.f;
                            lAAD.wxXCkey = 3;
                            tCAD(eDAD, eDAD, lAAD, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(aBAD, x[0], 3, 2605);
                        }
                        var bEAD = _n('v');
                        _rz(z, bEAD, 'class', 95, oF0C, hE0C, gg);
                        var oFAD = _oz(z, 96, oF0C, hE0C, gg);
                        _(bEAD, oFAD);
                        _(o00C, bEAD);
                        _(h70C, o00C);
                        _(c60C, h70C);
                    } else {
                        c60C.wxVkey = 2;
                        var xGAD = _n('v');
                        _rz(z, xGAD, 'class', 97, oF0C, hE0C, gg);
                        var oHAD = _n('text');
                        _rz(z, oHAD, 'class', 98, oF0C, hE0C, gg);
                        var fIAD = _oz(z, 99, oF0C, hE0C, gg);
                        _(oHAD, fIAD);
                        _(xGAD, oHAD);
                        var cJAD = _n('v');
                        _rz(z, cJAD, 'class', 100, oF0C, hE0C, gg);
                        var hKAD = _v();
                        _(cJAD, hKAD);
                        var oLAD = _oz(z, 102, oF0C, hE0C, gg);
                        var cMAD = _gd(x[0], oLAD, e_, d_);
                        if (cMAD) {
                            var oNAD = _1z(z, 101, oF0C, hE0C, gg) || {};
                            var cur_globalf = gg.f;
                            hKAD.wxXCkey = 3;
                            cMAD(oNAD, oNAD, hKAD, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(oLAD, x[0], 3, 2858);
                        }
                        _(xGAD, cJAD);
                        _(c60C, xGAD);
                    }
                    c60C.wxXCkey = 1;
                }
                var tK0C = _v();
                _(lI0C, tK0C);
                if (_oz(z, 103, oF0C, hE0C, gg)) {
                    tK0C.wxVkey = 1;
                    var lOAD = _n('v');
                    _rz(z, lOAD, 'class', 104, oF0C, hE0C, gg);
                    var aPAD = _n('text');
                    _rz(z, aPAD, 'class', 105, oF0C, hE0C, gg);
                    var tQAD = _oz(z, 106, oF0C, hE0C, gg);
                    _(aPAD, tQAD);
                    _(lOAD, aPAD);
                    var eRAD = _n('v');
                    _rz(z, eRAD, 'class', 107, oF0C, hE0C, gg);
                    var bSAD = _v();
                    _(eRAD, bSAD);
                    var oTAD = _oz(z, 109, oF0C, hE0C, gg);
                    var xUAD = _gd(x[0], oTAD, e_, d_);
                    if (xUAD) {
                        var oVAD = _1z(z, 108, oF0C, hE0C, gg) || {};
                        var cur_globalf = gg.f;
                        bSAD.wxXCkey = 3;
                        xUAD(oVAD, oVAD, bSAD, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oTAD, x[0], 3, 3082);
                    }
                    _(lOAD, eRAD);
                    _(tK0C, lOAD);
                }
                var eL0C = _v();
                _(lI0C, eL0C);
                if (_oz(z, 110, oF0C, hE0C, gg)) {
                    eL0C.wxVkey = 1;
                    var fWAD = _n('v');
                    _rz(z, fWAD, 'class', 111, oF0C, hE0C, gg);
                    var cXAD = _n('text');
                    _rz(z, cXAD, 'class', 112, oF0C, hE0C, gg);
                    var hYAD = _oz(z, 113, oF0C, hE0C, gg);
                    _(cXAD, hYAD);
                    _(fWAD, cXAD);
                    var oZAD = _n('v');
                    _rz(z, oZAD, 'class', 114, oF0C, hE0C, gg);
                    var c1AD = _v();
                    _(oZAD, c1AD);
                    var o2AD = _oz(z, 116, oF0C, hE0C, gg);
                    var l3AD = _gd(x[0], o2AD, e_, d_);
                    if (l3AD) {
                        var a4AD = _1z(z, 115, oF0C, hE0C, gg) || {};
                        var cur_globalf = gg.f;
                        c1AD.wxXCkey = 3;
                        l3AD(a4AD, a4AD, c1AD, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(o2AD, x[0], 3, 3320);
                    }
                    _(fWAD, oZAD);
                    _(eL0C, fWAD);
                }
                var bM0C = _v();
                _(lI0C, bM0C);
                if (_oz(z, 117, oF0C, hE0C, gg)) {
                    bM0C.wxVkey = 1;
                    var t5AD = _n('v');
                    _rz(z, t5AD, 'class', 118, oF0C, hE0C, gg);
                    var e6AD = _n('text');
                    _rz(z, e6AD, 'class', 119, oF0C, hE0C, gg);
                    var b7AD = _oz(z, 120, oF0C, hE0C, gg);
                    _(e6AD, b7AD);
                    _(t5AD, e6AD);
                    var o8AD = _n('v');
                    _rz(z, o8AD, 'class', 121, oF0C, hE0C, gg);
                    var x9AD = _v();
                    _(o8AD, x9AD);
                    var o0AD = _oz(z, 123, oF0C, hE0C, gg);
                    var fABD = _gd(x[0], o0AD, e_, d_);
                    if (fABD) {
                        var cBBD = _1z(z, 122, oF0C, hE0C, gg) || {};
                        var cur_globalf = gg.f;
                        x9AD.wxXCkey = 3;
                        fABD(cBBD, cBBD, x9AD, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(o0AD, x[0], 3, 3556);
                    }
                    _(t5AD, o8AD);
                    _(bM0C, t5AD);
                }
                var oN0C = _v();
                _(lI0C, oN0C);
                if (_oz(z, 124, oF0C, hE0C, gg)) {
                    oN0C.wxVkey = 1;
                    var hCBD = _n('v');
                    _rz(z, hCBD, 'class', 125, oF0C, hE0C, gg);
                    var oDBD = _n('text');
                    _rz(z, oDBD, 'class', 126, oF0C, hE0C, gg);
                    var cEBD = _oz(z, 127, oF0C, hE0C, gg);
                    _(oDBD, cEBD);
                    _(hCBD, oDBD);
                    var oFBD = _n('v');
                    _rz(z, oFBD, 'class', 128, oF0C, hE0C, gg);
                    var lGBD = _v();
                    _(oFBD, lGBD);
                    if (_oz(z, 129, oF0C, hE0C, gg)) {
                        lGBD.wxVkey = 1;
                        var tIBD = _mz(
                            z,
                            'input',
                            [
                                'focus',
                                -1,
                                'bindblur',
                                130,
                                'bindinput',
                                1,
                                'class',
                                2,
                                'data-index',
                                3,
                                'data-quantity-value',
                                4,
                                'placeholder',
                                5,
                                'placeholderClass',
                                6,
                                'type',
                                7,
                                'value',
                                8
                            ],
                            [],
                            oF0C,
                            hE0C,
                            gg
                        );
                        _(lGBD, tIBD);
                    } else if (_oz(z, 139, oF0C, hE0C, gg)) {
                        lGBD.wxVkey = 2;
                        var eJBD = _mz(z, 'v', ['bind:tap', 140, 'class', 1, 'data-index', 2], [], oF0C, hE0C, gg);
                        var bKBD = _oz(z, 143, oF0C, hE0C, gg);
                        _(eJBD, bKBD);
                        _(lGBD, eJBD);
                    } else {
                        lGBD.wxVkey = 3;
                        var oLBD = _mz(z, 'v', ['bind:tap', 144, 'class', 1, 'data-index', 2], [], oF0C, hE0C, gg);
                        var xMBD = _oz(z, 147, oF0C, hE0C, gg);
                        _(oLBD, xMBD);
                        _(lGBD, oLBD);
                    }
                    var aHBD = _v();
                    _(oFBD, aHBD);
                    if (_oz(z, 148, oF0C, hE0C, gg)) {
                        aHBD.wxVkey = 1;
                        var oNBD = _n('v');
                        _rz(z, oNBD, 'class', 149, oF0C, hE0C, gg);
                        var cPBD = _oz(z, 150, oF0C, hE0C, gg);
                        _(oNBD, cPBD);
                        var hQBD = _n('text');
                        _rz(z, hQBD, 'class', 151, oF0C, hE0C, gg);
                        var oRBD = _oz(z, 152, oF0C, hE0C, gg);
                        _(hQBD, oRBD);
                        _(oNBD, hQBD);
                        var cSBD = _oz(z, 153, oF0C, hE0C, gg);
                        _(oNBD, cSBD);
                        var fOBD = _v();
                        _(oNBD, fOBD);
                        if (_oz(z, 154, oF0C, hE0C, gg)) {
                            fOBD.wxVkey = 1;
                            var oTBD = _n('text');
                            var lUBD = _oz(z, 155, oF0C, hE0C, gg);
                            _(oTBD, lUBD);
                            var aVBD = _n('text');
                            _rz(z, aVBD, 'class', 156, oF0C, hE0C, gg);
                            var tWBD = _oz(z, 157, oF0C, hE0C, gg);
                            _(aVBD, tWBD);
                            _(oTBD, aVBD);
                            var eXBD = _oz(z, 158, oF0C, hE0C, gg);
                            _(oTBD, eXBD);
                            _(fOBD, oTBD);
                        }
                        var bYBD = _oz(z, 159, oF0C, hE0C, gg);
                        _(oNBD, bYBD);
                        var oZBD = _n('text');
                        _rz(z, oZBD, 'class', 160, oF0C, hE0C, gg);
                        var x1BD = _v();
                        _(oZBD, x1BD);
                        if (_oz(z, 161, oF0C, hE0C, gg)) {
                            x1BD.wxVkey = 1;
                            var o2BD = _n('text');
                            var f3BD = _oz(z, 162, oF0C, hE0C, gg);
                            _(o2BD, f3BD);
                            _(x1BD, o2BD);
                        } else {
                            x1BD.wxVkey = 2;
                            var c4BD = _n('text');
                            var h5BD = _oz(z, 163, oF0C, hE0C, gg);
                            _(c4BD, h5BD);
                            _(x1BD, c4BD);
                        }
                        x1BD.wxXCkey = 1;
                        _(oNBD, oZBD);
                        var o6BD = _oz(z, 164, oF0C, hE0C, gg);
                        _(oNBD, o6BD);
                        fOBD.wxXCkey = 1;
                        _(aHBD, oNBD);
                    }
                    lGBD.wxXCkey = 1;
                    aHBD.wxXCkey = 1;
                    _(hCBD, oFBD);
                    _(oN0C, hCBD);
                }
                var xO0C = _v();
                _(lI0C, xO0C);
                if (_oz(z, 165, oF0C, hE0C, gg)) {
                    xO0C.wxVkey = 1;
                    var c7BD = _n('v');
                    _rz(z, c7BD, 'class', 166, oF0C, hE0C, gg);
                    var o8BD = _n('text');
                    _rz(z, o8BD, 'class', 167, oF0C, hE0C, gg);
                    var l9BD = _oz(z, 168, oF0C, hE0C, gg);
                    _(o8BD, l9BD);
                    _(c7BD, o8BD);
                    var a0BD = _n('v');
                    _rz(z, a0BD, 'class', 169, oF0C, hE0C, gg);
                    var tACD = _v();
                    _(a0BD, tACD);
                    if (_oz(z, 170, oF0C, hE0C, gg)) {
                        tACD.wxVkey = 1;
                        var bCCD = _mz(
                            z,
                            'input',
                            ['focus', -1, 'bindblur', 171, 'bindinput', 1, 'class', 2, 'data-index', 3, 'placeholder', 4, 'placeholderClass', 5, 'value', 6],
                            [],
                            oF0C,
                            hE0C,
                            gg
                        );
                        _(tACD, bCCD);
                    } else if (_oz(z, 178, oF0C, hE0C, gg)) {
                        tACD.wxVkey = 2;
                        var oDCD = _mz(z, 'v', ['bind:tap', 179, 'class', 1, 'data-index', 2], [], oF0C, hE0C, gg);
                        var xECD = _oz(z, 182, oF0C, hE0C, gg);
                        _(oDCD, xECD);
                        _(tACD, oDCD);
                    } else {
                        tACD.wxVkey = 3;
                        var oFCD = _mz(z, 'v', ['bind:tap', 183, 'class', 1, 'data-index', 2], [], oF0C, hE0C, gg);
                        var fGCD = _oz(z, 186, oF0C, hE0C, gg);
                        _(oFCD, fGCD);
                        _(tACD, oFCD);
                    }
                    var eBCD = _v();
                    _(a0BD, eBCD);
                    if (_oz(z, 187, oF0C, hE0C, gg)) {
                        eBCD.wxVkey = 1;
                        var cHCD = _n('v');
                        _rz(z, cHCD, 'class', 188, oF0C, hE0C, gg);
                        var oJCD = _oz(z, 189, oF0C, hE0C, gg);
                        _(cHCD, oJCD);
                        var cKCD = _n('text');
                        _rz(z, cKCD, 'class', 190, oF0C, hE0C, gg);
                        var oLCD = _oz(z, 191, oF0C, hE0C, gg);
                        _(cKCD, oLCD);
                        _(cHCD, cKCD);
                        var lMCD = _oz(z, 192, oF0C, hE0C, gg);
                        _(cHCD, lMCD);
                        var hICD = _v();
                        _(cHCD, hICD);
                        if (_oz(z, 193, oF0C, hE0C, gg)) {
                            hICD.wxVkey = 1;
                            var aNCD = _oz(z, 194, oF0C, hE0C, gg);
                            _(hICD, aNCD);
                            var tOCD = _n('text');
                            _rz(z, tOCD, 'class', 195, oF0C, hE0C, gg);
                            var ePCD = _oz(z, 196, oF0C, hE0C, gg);
                            _(tOCD, ePCD);
                            _(hICD, tOCD);
                            var bQCD = _oz(z, 197, oF0C, hE0C, gg);
                            _(hICD, bQCD);
                        }
                        var oRCD = _oz(z, 198, oF0C, hE0C, gg);
                        _(cHCD, oRCD);
                        var xSCD = _n('text');
                        _rz(z, xSCD, 'class', 199, oF0C, hE0C, gg);
                        var oTCD = _v();
                        _(xSCD, oTCD);
                        if (_oz(z, 200, oF0C, hE0C, gg)) {
                            oTCD.wxVkey = 1;
                            var fUCD = _oz(z, 201, oF0C, hE0C, gg);
                            _(oTCD, fUCD);
                        } else {
                            oTCD.wxVkey = 2;
                            var cVCD = _oz(z, 202, oF0C, hE0C, gg);
                            _(oTCD, cVCD);
                        }
                        oTCD.wxXCkey = 1;
                        _(cHCD, xSCD);
                        var hWCD = _oz(z, 203, oF0C, hE0C, gg);
                        _(cHCD, hWCD);
                        hICD.wxXCkey = 1;
                        _(eBCD, cHCD);
                    }
                    tACD.wxXCkey = 1;
                    eBCD.wxXCkey = 1;
                    _(c7BD, a0BD);
                    _(xO0C, c7BD);
                }
                var oP0C = _v();
                _(lI0C, oP0C);
                if (_oz(z, 204, oF0C, hE0C, gg)) {
                    oP0C.wxVkey = 1;
                    var oXCD = _n('v');
                    _rz(z, oXCD, 'class', 205, oF0C, hE0C, gg);
                    var cYCD = _n('text');
                    _rz(z, cYCD, 'class', 206, oF0C, hE0C, gg);
                    var oZCD = _oz(z, 207, oF0C, hE0C, gg);
                    _(cYCD, oZCD);
                    _(oXCD, cYCD);
                    var l1CD = _n('v');
                    _rz(z, l1CD, 'class', 208, oF0C, hE0C, gg);
                    var a2CD = _n('text');
                    _rz(z, a2CD, 'class', 209, oF0C, hE0C, gg);
                    var t3CD = _oz(z, 210, oF0C, hE0C, gg);
                    _(a2CD, t3CD);
                    _(l1CD, a2CD);
                    _(oXCD, l1CD);
                    _(oP0C, oXCD);
                }
                var fQ0C = _v();
                _(lI0C, fQ0C);
                if (_oz(z, 211, oF0C, hE0C, gg)) {
                    fQ0C.wxVkey = 1;
                    var e4CD = _n('v');
                    _rz(z, e4CD, 'class', 212, oF0C, hE0C, gg);
                    var b5CD = _n('text');
                    _rz(z, b5CD, 'class', 213, oF0C, hE0C, gg);
                    var o6CD = _oz(z, 214, oF0C, hE0C, gg);
                    _(b5CD, o6CD);
                    _(e4CD, b5CD);
                    var x7CD = _n('v');
                    _rz(z, x7CD, 'class', 215, oF0C, hE0C, gg);
                    var o8CD = _v();
                    _(x7CD, o8CD);
                    if (_oz(z, 216, oF0C, hE0C, gg)) {
                        o8CD.wxVkey = 1;
                        var f9CD = _n('v');
                        _rz(z, f9CD, 'class', 217, oF0C, hE0C, gg);
                        var hADD = _mz(z, 'a', ['bindtap', 218, 'data-index', 1, 'src', 2, 'vClass', 3], [], oF0C, hE0C, gg);
                        _(f9CD, hADD);
                        var c0CD = _v();
                        _(f9CD, c0CD);
                        if (_oz(z, 222, oF0C, hE0C, gg)) {
                            c0CD.wxVkey = 1;
                            var cCDD = _mz(z, 'v', ['bindtap', 223, 'class', 1, 'data-index', 2], [], oF0C, hE0C, gg);
                            _(c0CD, cCDD);
                            var oBDD = _v();
                            _(c0CD, oBDD);
                            if (_oz(z, 226, oF0C, hE0C, gg)) {
                                oBDD.wxVkey = 1;
                                var oDDD = _mz(z, 'v', ['bindtap', 227, 'class', 1, 'data-index', 2], [], oF0C, hE0C, gg);
                                var lEDD = _oz(z, 230, oF0C, hE0C, gg);
                                _(oDDD, lEDD);
                                _(oBDD, oDDD);
                            }
                            oBDD.wxXCkey = 1;
                        }
                        c0CD.wxXCkey = 1;
                        _(o8CD, f9CD);
                    } else {
                        o8CD.wxVkey = 2;
                        var aFDD = _mz(z, 'v', ['bindtap', 231, 'class', 1, 'data-index', 2], [], oF0C, hE0C, gg);
                        var tGDD = _n('v');
                        _rz(z, tGDD, 'class', 234, oF0C, hE0C, gg);
                        _(aFDD, tGDD);
                        var eHDD = _n('v');
                        var bIDD = _oz(z, 235, oF0C, hE0C, gg);
                        _(eHDD, bIDD);
                        _(aFDD, eHDD);
                        _(o8CD, aFDD);
                    }
                    o8CD.wxXCkey = 1;
                    o8CD.wxXCkey = 3;
                    _(e4CD, x7CD);
                    _(fQ0C, e4CD);
                }
                aJ0C.wxXCkey = 1;
                tK0C.wxXCkey = 1;
                eL0C.wxXCkey = 1;
                bM0C.wxXCkey = 1;
                oN0C.wxXCkey = 1;
                xO0C.wxXCkey = 1;
                oP0C.wxXCkey = 1;
                fQ0C.wxXCkey = 1;
                fQ0C.wxXCkey = 3;
                _(cG0C, lI0C);
                return cG0C;
            };
            fC0C.wxXCkey = 4;
            _2z(z, 73, cD0C, e, s, gg, fC0C, 'item', 'index', 'index');
            _(hU8C, oB0C);
            var oJDD = _n('v');
            _rz(z, oJDD, 'class', 236, e, s, gg);
            var xKDD = _mz(z, 'v', ['bindtap', 237, 'class', 1], [], e, s, gg);
            var oLDD = _oz(z, 239, e, s, gg);
            _(xKDD, oLDD);
            _(oJDD, xKDD);
            var fMDD = _mz(z, 'v', ['bindtap', 240, 'class', 1], [], e, s, gg);
            var cNDD = _oz(z, 242, e, s, gg);
            _(fMDD, cNDD);
            _(oJDD, fMDD);
            _(hU8C, oJDD);
            oV8C.wxXCkey = 1;
            cW8C.wxXCkey = 1;
            oX8C.wxXCkey = 1;
            lY8C.wxXCkey = 1;
            aZ8C.wxXCkey = 1;
            t18C.wxXCkey = 1;
            _(fS8C, hU8C);
            _(r, fS8C);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_21';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
                } catch (err) {
                    console.log('CatchClause', err);
                    console.log('CatchClause', err);
                    console.log(err);
                }
                g = '';
                return root;
            };
        }
    };
})(
    __g.a,
    __g.b,
    __g.c,
    __g.d,
    __g.e,
    __g.f,
    __g.g,
    __g.h,
    __g.i,
    __g.j,
    __g.k,
    __g.l,
    __g.m,
    __g.n,
    __g.o,
    __g.p,
    __g.q,
    __g.r,
    __g.s,
    __g.t,
    __g.u,
    __g.v,
    __g.w,
    __g.x,
    __g.y,
    __g.z,
    __g.A,
    __g.B,
    __g.C,
    __g.D,
    __g.E,
    __g.F,
    __g.G,
    __g.H,
    __g.I,
    __g.J,
    __g.K,
    __g.L,
    __g.M,
    __g.N,
    __g.O,
    __g.P,
    __g.Q,
    __g.R,
    __g.S,
    __g.T,
    __g.U,
    __g.V,
    __g.W,
    __g.X,
    __g.Y,
    __g.Z,
    __g.aa
);
if (__vd_version_info__.delayedGwx || false) {
    $gwx10_XC_21();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'] = [$gwx10_XC_21, './packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'] = $gwx10_XC_21('./packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ds0{padding-bottom:calc(',
            [0, 162],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'ds0 .',
            [1],
            'ds1{background:#fff;padding:',
            [0, 32],
            ' 0 ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds1 .',
            [1],
            'ds2,.',
            [1],
            'ds0 .',
            [1],
            'ds1 .',
            [1],
            'ds2 .',
            [1],
            'ds3{align-items:center;display:flex}\n.',
            [1],
            'ds0 .',
            [1],
            'ds1 .',
            [1],
            'ds2 .',
            [1],
            'ds3{border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 32],
            ';height:',
            [0, 68],
            ';line-height:',
            [0, 68],
            ';margin-left:',
            [0, 24],
            ';padding:0 ',
            [0, 24],
            ';width:',
            [0, 208],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds1 .',
            [1],
            'ds2 .',
            [1],
            'ds3 .',
            [1],
            'ds4{color:#151516;font-weight:700}\n.',
            [1],
            'ds0 .',
            [1],
            'ds1 .',
            [1],
            'm2{color:#ff7300;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds1 .',
            [1],
            'ds5{color:#9c9c9c;font-size:',
            [0, 22],
            ';line-height:1;margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds6{align-items:center;background:#fff;display:flex;height:',
            [0, 108],
            ';justify-content:space-between;padding:0 ',
            [0, 40],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds6:not(:last-child){border-bottom:',
            [0, 2],
            ' solid #f4f4f4}\n.',
            [1],
            'ds0 .',
            [1],
            'ds6 .',
            [1],
            'dl{color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds6 .',
            [1],
            'biw{align-items:center;display:flex}\n.',
            [1],
            'ds0 .',
            [1],
            'ds6 .',
            [1],
            'biw wx-text{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-right:',
            [0, 20],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8{background:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'yw{background:var(--theme-color-green,#07c160);border-radius:0 0 ',
            [0, 8],
            ' 0;color:#fff;display:inline-block;font-size:',
            [0, 24],
            ';font-weight:400;height:',
            [0, 48],
            ';line-height:',
            [0, 48],
            ';padding:0 ',
            [0, 12],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9{align-items:center;display:flex;min-height:',
            [0, 100],
            ';padding-left:',
            [0, 40],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9:not(:last-child){border-bottom:',
            [0, 2],
            ' solid #f4f4f4}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9.',
            [1],
            'ds_{min-height:',
            [0, 90],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9.',
            [1],
            'ds_ .',
            [1],
            'ds-{overflow:hidden;padding-right:',
            [0, 10],
            ';text-overflow:ellipsis;white-space:nowrap;word-break:break-all}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9.',
            [1],
            'dta{align-items:flex-start}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9.',
            [1],
            'dta .',
            [1],
            'dtb{display:flex;flex-direction:column;width:',
            [0, 526],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9.',
            [1],
            'dta .',
            [1],
            'dtb .',
            [1],
            'doq{color:#58505b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 44],
            ';margin-right:',
            [0, 20],
            ';padding:0}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9.',
            [1],
            'dta .',
            [1],
            'dtb .',
            [1],
            'doq .',
            [1],
            'll{color:#ff6722}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'bfw{align-items:center;display:flex;height:',
            [0, 100],
            ';width:',
            [0, 184],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'bfw,.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'gn{color:#151516;font-size:',
            [0, 30],
            ';font-weight:400;overflow:hidden}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'gn{height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';text-overflow:ellipsis;white-space:nowrap;word-break:break-all}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'ans{width:',
            [0, 406],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'ans,.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'dsc{color:#151516;font-size:',
            [0, 30],
            ';font-weight:400;height:',
            [0, 100],
            ';line-height:',
            [0, 100],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'dsc{width:',
            [0, 506],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'dtc{color:#9c9c9c}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'item{display:flex;width:',
            [0, 526],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'item .',
            [1],
            'dtd{color:#ff6722;font-size:',
            [0, 30],
            ';font-weight:400;height:',
            [0, 100],
            ';line-height:',
            [0, 100],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'item .',
            [1],
            'c{color:#9c9c9c}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'item .',
            [1],
            'an2{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 100],
            ';position:absolute;right:',
            [0, 130],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte{align-items:flex-start;display:flex;padding-left:',
            [0, 40],
            ';padding-top:',
            [0, 36],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'bfw{color:#151516;font-size:',
            [0, 30],
            ';font-weight:400;height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';overflow:hidden;width:',
            [0, 184],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'dtf .',
            [1],
            'aed{border-radius:',
            [0, 4],
            ';display:inline-block;height:',
            [0, 200],
            ';margin-right:',
            [0, 14],
            ';position:relative;width:',
            [0, 200],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'dtf .',
            [1],
            'aed .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/86b2.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';position:absolute;right:',
            [0, -12],
            ';top:',
            [0, -12],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'dtf .',
            [1],
            'aed .',
            [1],
            'aep{background-color:rgba(0,0,0,.5);border-radius:0 0 ',
            [0, 4],
            ' ',
            [0, 4],
            ';bottom:0;color:#fff;font-size:',
            [0, 24],
            ';height:',
            [0, 44],
            ';left:0;line-height:',
            [0, 44],
            ';position:absolute;text-align:center;width:100%}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'dtf .',
            [1],
            'aed .',
            [1],
            'dtg{height:',
            [0, 200],
            ';width:',
            [0, 200],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'dtf .',
            [1],
            'aei{border:',
            [0, 2],
            ' dashed #e6e6e6;border-radius:',
            [0, 4],
            ';display:inline-block;height:',
            [0, 118],
            ';vertical-align:top;width:',
            [0, 118],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'dtf .',
            [1],
            'aei .',
            [1],
            'u3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0df1.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 42],
            ';margin:',
            [0, 20],
            ' auto auto;width:',
            [0, 44],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'dtf .',
            [1],
            'aei > wx-v:last-child,.',
            [1],
            'ds0 .',
            [1],
            'ds7 .',
            [1],
            'ds8 .',
            [1],
            'dte .',
            [1],
            'dtf .',
            [1],
            'aei > wx-view:last-child{color:#bfbfbf;font-size:',
            [0, 24],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 14],
            ';text-align:center;width:',
            [0, 118],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8{border-radius:',
            [0, 16],
            ';line-height:1;margin:',
            [0, 24],
            ';overflow:hidden}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8 .',
            [1],
            'ds9{border-bottom:',
            [0, 0],
            '!important;margin-top:',
            [0, 32],
            ';min-height:unset;padding:0 0 0 ',
            [0, 32],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8 .',
            [1],
            'ds9.',
            [1],
            'ds_{min-height:unset}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'bfw{color:#58595b;height:unset}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'item{align-items:center;border:none;display:flex}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'ans{height:unset;line-height:1}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            '__supply-price{align-items:center;border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';box-sizing:border-box;color:#ff7300;display:flex;height:',
            [0, 68],
            ';justify-content:center;text-align:center;width:',
            [0, 160],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8 .',
            [1],
            'ds9 .',
            [1],
            'dtb{border:none}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'ds8 .',
            [1],
            'dte{margin-top:',
            [0, 32],
            ';padding:0 0 0 ',
            [0, 32],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ds7.',
            [1],
            'dth .',
            [1],
            'a06{color:#9c9c9c;flex-shrink:0;font-size:',
            [0, 26],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ha{align-items:center;background-color:#fff;bottom:0;display:flex;justify-content:space-between;left:0;padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' calc(',
            [0, 24],
            ' + env(safe-area-inset-bottom));position:fixed;width:100%;z-index:99}\n.',
            [1],
            'ds0 .',
            [1],
            'ha .',
            [1],
            'dtj{border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 340],
            '}\n.',
            [1],
            'ds0 .',
            [1],
            'ha .',
            [1],
            'dtj.',
            [1],
            'c32{background:var(--theme-color-green,#07c160);color:#fff}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxss:1:3995)',
        {
            path: './packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxss'
        }
    );
}
