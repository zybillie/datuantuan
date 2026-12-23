$gwx10_XC_13 = (function (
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
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_13 || [];
        function gz$gwx10_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsId']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsMaterialType']],
                        [[6], [[7], [3, 'GOODS_MATERIAL_TYPE']], [3, 'SYNCHRONIZE']]
                    ]
                ]);
                Z([3, 'doq']);
                Z([3, ' (']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsMaterialType']],
                    [[6], [[7], [3, 'GOODS_MATERIAL_TYPE']], [3, 'SYNCHRONIZE']]
                ]);
                Z([3, '本团已售']);
                Z([a, [3, '已'], [[7], [3, 'groupName']]]);
                Z([3, 'll']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'soldQuantity']],
                        [1, 0]
                    ],
                    [3, '件']
                ]);
                Z([3, '， ']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
                Z([3, '支付中']);
                Z(z[6]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'reserveQuantity']],
                        [1, 0]
                    ],
                    z[7][2]
                ]);
                Z([3, '，']);
                Z([3, ' 可售卖数量']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                    [1, 1]
                ]);
                Z(z[6]);
                Z([3, '不限']);
                Z(z[3]);
                Z(z[6]);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']]]);
                Z(z[7][2]);
                Z(z[6]);
                Z([
                    a,
                    [
                        [2, '-'],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'totalQuantity']],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'soldQuantity']]
                        ],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'reserveQuantity']]
                    ]
                ]);
                Z(z[7][2]);
                Z([3, ')\n']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1;
        }
        function gz$gwx10_XC_13_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [3, '添加'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isFromLuckyWheel']],
                        [1, '奖品'],
                        [1, '赠品']
                    ]
                ]);
                Z([3, 'dru']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFromLuckyWheel']]
                ]);
                Z([3, 'rr']);
                Z([3, 't']);
                Z([3, '赠品']);
                Z([3, 'handleGoodsImport']);
                Z([3, 'drw']);
                Z([3, '从商品库导入']);
                Z([3, 'dot']);
                Z([3, 'bfw']);
                Z([3, '名称']);
                Z([3, 'dok']);
                Z([3, '*']);
                Z([3, 'right']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'ash']);
                Z([3, 'next']);
                Z([1, 15]);
                Z([3, 'goodsInfo.goodsName']);
                Z([3, '请输入名称']);
                Z([3, 'c']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]);
                Z([3, 'gw']);
                Z([3, 'changeShowSelectCategoryPanel']);
                Z([[7], [3, 'canPassQualification']]);
                Z([[7], [3, 'qualificationCheckType']]);
                Z([[7], [3, 'missingQualificationAuditing']]);
                Z([[7], [3, 'qualificationMsg']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'showCategoryName']]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '商品编码']);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z([1, 30]);
                Z([3, 'goodsInfo.externalSkuId']);
                Z([3, '用于供应链订单统计和追踪']);
                Z(z[23]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'externalSkuId']]);
                Z([[7], [3, 'isFromLuckyWheel']]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '奖品数量']);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z([
                    a,
                    [3, 'ash '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'prizeModelId']],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'totalQuantity']]
                        ],
                        [1, 'dry'],
                        [1, '']
                    ]
                ]);
                Z(z[19]);
                Z([3, 'goodsInfo.totalQuantity']);
                Z([1, 4]);
                Z([3, '请输入奖品数量']);
                Z(z[23]);
                Z([3, 'digit']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'totalQuantity']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'prizeModelId']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'totalQuantity']]
                ]);
                Z([3, 'gn']);
                Z([
                    a,
                    [3, '(已发'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'wonQuantity']],
                    [3, '件, 可发放'],
                    [
                        [2, '||'],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'totalQuantity']],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'wonQuantity']]
                        ],
                        [1, '0']
                    ],
                    [3, '件)']
                ]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '中奖概率']);
                Z([3, 'drx']);
                Z([3, '(%)']);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z([3, 'goodsInfo.winRate']);
                Z([3, 'price']);
                Z([1, 5]);
                Z([3, '请输入获得概率百分比']);
                Z(z[23]);
                Z(z[60]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'winRate']]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '物流方式']);
                Z(z[13]);
                Z(z[14]);
                Z([3, 'changeLogistics']);
                Z(z[15]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'expressText']],
                        [
                            [2, '!=='],
                            [[7], [3, 'expressText']],
                            [1, '未设置']
                        ]
                    ],
                    [1, 'cx0'],
                    [1, '']
                ]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[7], [3, 'expressText']],
                        [1, '请选择']
                    ]
                ]);
                Z([3, 'drz']);
                Z(z[10]);
                Z(z[11]);
                Z([3, '商品数量']);
                Z([3, 'c2x']);
                Z([3, 'handleQuantityChange']);
                Z(z[98]);
                Z(z[18]);
                Z(z[19]);
                Z([3, '不限']);
                Z(z[23]);
                Z([3, 'number']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                        [1, 1]
                    ],
                    [1, ''],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'totalQuantity']]
                ]);
                Z([[7], [3, 'goodsInfo']]);
                Z([3, '售']);
                Z(z[10]);
                Z(z[11]);
                Z([3, '价格']);
                Z(z[68]);
                Z([3, '(¥)']);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z([3, '500000']);
                Z([3, '市场价最高500000']);
                Z([3, 'goodsInfo.marketPriceYuan']);
                Z(z[78]);
                Z([3, '请输入真实市场价，提升下单转化']);
                Z(z[23]);
                Z(z[60]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'marketPriceYuan']]);
                Z([3, 'dr0']);
                Z(z[11]);
                Z([3, ' 商品图片 ']);
                Z([3, 'dl']);
                Z([3, 'dp9']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsImg']], [3, 'url']],
                        [1, 1],
                        [1, 0]
                    ]
                ]);
                Z([3, '/1']);
                Z([3, 'handleImgChange']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsImg']]);
                Z([1, 212]);
                Z(z[135]);
                Z([[6], [[7], [3, 'goodsPropTemplateList']], [3, 'length']]);
                Z([3, 'drv']);
                Z([3, 'gt']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'categoryInfo']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isDroneRegulatedGoods']]);
                Z([[7], [3, 'goodsPropDataMp']]);
                Z([[7], [3, 'goodsPropTemplateList']]);
                Z([3, 'goods-property-list']);
                Z([3, '152']);
                Z([3, 'submit']);
                Z([3, 'ha']);
                Z([3, 'b4o']);
                Z([3, '保存']);
                Z([3, 'gs']);
                Z([3, 'gq']);
                Z(z[140]);
                Z([[7], [3, 'categoryScene']]);
                Z([[7], [3, 'showSelectCategoryPanel']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_13 = true;
        var x = ['./packageCreate/a/o/a.wxml', './packageCreate/pages/addGiftEdit/addGiftEdit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_13_1();
            var oLEC = _v();
            _(r, oLEC);
            if (_oz(z, 0, e, s, gg)) {
                oLEC.wxVkey = 1;
                var fMEC = _n('v');
                _rz(z, fMEC, 'class', 1, e, s, gg);
                var cQEC = _oz(z, 2, e, s, gg);
                _(fMEC, cQEC);
                var cNEC = _v();
                _(fMEC, cNEC);
                if (_oz(z, 3, e, s, gg)) {
                    cNEC.wxVkey = 1;
                    var oREC = _oz(z, 4, e, s, gg);
                    _(cNEC, oREC);
                } else {
                    cNEC.wxVkey = 2;
                    var lSEC = _oz(z, 5, e, s, gg);
                    _(cNEC, lSEC);
                }
                var aTEC = _n('text');
                _rz(z, aTEC, 'class', 6, e, s, gg);
                var tUEC = _oz(z, 7, e, s, gg);
                _(aTEC, tUEC);
                _(fMEC, aTEC);
                var eVEC = _oz(z, 8, e, s, gg);
                _(fMEC, eVEC);
                var hOEC = _v();
                _(fMEC, hOEC);
                if (_oz(z, 9, e, s, gg)) {
                    hOEC.wxVkey = 1;
                    var bWEC = _n('text');
                    var oXEC = _oz(z, 10, e, s, gg);
                    _(bWEC, oXEC);
                    var xYEC = _n('text');
                    _rz(z, xYEC, 'class', 11, e, s, gg);
                    var oZEC = _oz(z, 12, e, s, gg);
                    _(xYEC, oZEC);
                    _(bWEC, xYEC);
                    var f1EC = _oz(z, 13, e, s, gg);
                    _(bWEC, f1EC);
                    _(hOEC, bWEC);
                }
                var c2EC = _oz(z, 14, e, s, gg);
                _(fMEC, c2EC);
                var oPEC = _v();
                _(fMEC, oPEC);
                if (_oz(z, 15, e, s, gg)) {
                    oPEC.wxVkey = 1;
                    var h3EC = _n('text');
                    _rz(z, h3EC, 'class', 16, e, s, gg);
                    var o4EC = _oz(z, 17, e, s, gg);
                    _(h3EC, o4EC);
                    _(oPEC, h3EC);
                } else if (_oz(z, 18, e, s, gg)) {
                    oPEC.wxVkey = 2;
                    var c5EC = _n('text');
                    _rz(z, c5EC, 'class', 19, e, s, gg);
                    var o6EC = _oz(z, 20, e, s, gg);
                    _(c5EC, o6EC);
                    _(oPEC, c5EC);
                    var l7EC = _oz(z, 21, e, s, gg);
                    _(oPEC, l7EC);
                } else {
                    oPEC.wxVkey = 3;
                    var a8EC = _n('text');
                    _rz(z, a8EC, 'class', 22, e, s, gg);
                    var t9EC = _oz(z, 23, e, s, gg);
                    _(a8EC, t9EC);
                    _(oPEC, a8EC);
                    var e0EC = _oz(z, 24, e, s, gg);
                    _(oPEC, e0EC);
                }
                var bAFC = _oz(z, 25, e, s, gg);
                _(fMEC, bAFC);
                cNEC.wxXCkey = 1;
                hOEC.wxXCkey = 1;
                oPEC.wxXCkey = 1;
                _(oLEC, fMEC);
            }
            oLEC.wxXCkey = 1;
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_13_2();
            var xCFC = _n('r');
            _rz(z, xCFC, 'style', 0, e, s, gg);
            var fEFC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xCFC, fEFC);
            var cFFC = _n('v');
            _rz(z, cFFC, 'class', 2, e, s, gg);
            var hGFC = _v();
            _(cFFC, hGFC);
            if (_oz(z, 3, e, s, gg)) {
                hGFC.wxVkey = 1;
                var cIFC = _n('v');
                _rz(z, cIFC, 'class', 4, e, s, gg);
                var oJFC = _n('v');
                _rz(z, oJFC, 'class', 5, e, s, gg);
                var lKFC = _oz(z, 6, e, s, gg);
                _(oJFC, lKFC);
                _(cIFC, oJFC);
                var aLFC = _mz(z, 'v', ['bindtap', 7, 'class', 1], [], e, s, gg);
                var tMFC = _oz(z, 9, e, s, gg);
                _(aLFC, tMFC);
                _(cIFC, aLFC);
                _(hGFC, cIFC);
            }
            var eNFC = _n('v');
            _rz(z, eNFC, 'class', 10, e, s, gg);
            var bOFC = _n('v');
            _rz(z, bOFC, 'class', 11, e, s, gg);
            var oPFC = _oz(z, 12, e, s, gg);
            _(bOFC, oPFC);
            var xQFC = _n('text');
            _rz(z, xQFC, 'class', 13, e, s, gg);
            var oRFC = _oz(z, 14, e, s, gg);
            _(xQFC, oRFC);
            _(bOFC, xQFC);
            _(eNFC, bOFC);
            var fSFC = _n('v');
            _rz(z, fSFC, 'class', 15, e, s, gg);
            var cTFC = _mz(
                z,
                'input',
                ['bindblur', 16, 'bindinput', 1, 'class', 2, 'confirmType', 3, 'data-maxlength', 4, 'data-path', 5, 'placeholder', 6, 'placeholderClass', 7, 'value', 8],
                [],
                e,
                s,
                gg
            );
            _(fSFC, cTFC);
            _(eNFC, fSFC);
            _(cFFC, eNFC);
            var hUFC = _mz(
                z,
                'li',
                [
                    'bind:handleCheck',
                    25,
                    'bind:select',
                    1,
                    'canPassQualification',
                    2,
                    'checkType',
                    3,
                    'missingQualificationAuditing',
                    4,
                    'qualificationMsg',
                    5,
                    'showCategoryName',
                    6
                ],
                [],
                e,
                s,
                gg
            );
            _(cFFC, hUFC);
            var oVFC = _n('v');
            _rz(z, oVFC, 'class', 32, e, s, gg);
            var cWFC = _n('v');
            _rz(z, cWFC, 'class', 33, e, s, gg);
            var oXFC = _oz(z, 34, e, s, gg);
            _(cWFC, oXFC);
            _(oVFC, cWFC);
            var lYFC = _n('v');
            _rz(z, lYFC, 'class', 35, e, s, gg);
            var aZFC = _mz(
                z,
                'input',
                ['bindblur', 36, 'bindinput', 1, 'class', 2, 'confirmType', 3, 'data-maxlength', 4, 'data-path', 5, 'placeholder', 6, 'placeholderClass', 7, 'value', 8],
                [],
                e,
                s,
                gg
            );
            _(lYFC, aZFC);
            _(oVFC, lYFC);
            _(cFFC, oVFC);
            var oHFC = _v();
            _(cFFC, oHFC);
            if (_oz(z, 45, e, s, gg)) {
                oHFC.wxVkey = 1;
                var t1FC = _n('v');
                _rz(z, t1FC, 'class', 46, e, s, gg);
                var e2FC = _n('v');
                _rz(z, e2FC, 'class', 47, e, s, gg);
                var b3FC = _oz(z, 48, e, s, gg);
                _(e2FC, b3FC);
                var o4FC = _n('text');
                _rz(z, o4FC, 'class', 49, e, s, gg);
                var x5FC = _oz(z, 50, e, s, gg);
                _(o4FC, x5FC);
                _(e2FC, o4FC);
                _(t1FC, e2FC);
                var o6FC = _n('v');
                _rz(z, o6FC, 'class', 51, e, s, gg);
                var c8FC = _mz(
                    z,
                    'input',
                    ['bindblur', 52, 'bindinput', 1, 'class', 2, 'confirmType', 3, 'data-path', 4, 'maxlength', 5, 'placeholder', 6, 'placeholderClass', 7, 'type', 8, 'value', 9],
                    [],
                    e,
                    s,
                    gg
                );
                _(o6FC, c8FC);
                var f7FC = _v();
                _(o6FC, f7FC);
                if (_oz(z, 62, e, s, gg)) {
                    f7FC.wxVkey = 1;
                    var h9FC = _n('text');
                    _rz(z, h9FC, 'class', 63, e, s, gg);
                    var o0FC = _oz(z, 64, e, s, gg);
                    _(h9FC, o0FC);
                    _(f7FC, h9FC);
                }
                f7FC.wxXCkey = 1;
                _(t1FC, o6FC);
                _(oHFC, t1FC);
                var cAGC = _n('v');
                _rz(z, cAGC, 'class', 65, e, s, gg);
                var oBGC = _n('v');
                _rz(z, oBGC, 'class', 66, e, s, gg);
                var lCGC = _oz(z, 67, e, s, gg);
                _(oBGC, lCGC);
                var aDGC = _n('text');
                _rz(z, aDGC, 'class', 68, e, s, gg);
                var tEGC = _oz(z, 69, e, s, gg);
                _(aDGC, tEGC);
                _(oBGC, aDGC);
                var eFGC = _n('text');
                _rz(z, eFGC, 'class', 70, e, s, gg);
                var bGGC = _oz(z, 71, e, s, gg);
                _(eFGC, bGGC);
                _(oBGC, eFGC);
                _(cAGC, oBGC);
                var oHGC = _n('v');
                _rz(z, oHGC, 'class', 72, e, s, gg);
                var xIGC = _mz(
                    z,
                    'input',
                    [
                        'bindblur',
                        73,
                        'bindinput',
                        1,
                        'class',
                        2,
                        'confirmType',
                        3,
                        'data-path',
                        4,
                        'data-type',
                        5,
                        'maxlength',
                        6,
                        'placeholder',
                        7,
                        'placeholderClass',
                        8,
                        'type',
                        9,
                        'value',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(oHGC, xIGC);
                _(cAGC, oHGC);
                _(oHFC, cAGC);
                var oJGC = _n('v');
                _rz(z, oJGC, 'class', 84, e, s, gg);
                var fKGC = _n('v');
                _rz(z, fKGC, 'class', 85, e, s, gg);
                var cLGC = _oz(z, 86, e, s, gg);
                _(fKGC, cLGC);
                var hMGC = _n('text');
                _rz(z, hMGC, 'class', 87, e, s, gg);
                var oNGC = _oz(z, 88, e, s, gg);
                _(hMGC, oNGC);
                _(fKGC, hMGC);
                _(oJGC, fKGC);
                var cOGC = _mz(z, 'v', ['catch:tap', 89, 'class', 1], [], e, s, gg);
                var oPGC = _n('text');
                _rz(z, oPGC, 'class', 91, e, s, gg);
                var lQGC = _oz(z, 92, e, s, gg);
                _(oPGC, lQGC);
                _(cOGC, oPGC);
                var aRGC = _n('v');
                _rz(z, aRGC, 'class', 93, e, s, gg);
                _(cOGC, aRGC);
                _(oJGC, cOGC);
                _(oHFC, oJGC);
            } else {
                oHFC.wxVkey = 2;
                var tSGC = _n('v');
                _rz(z, tSGC, 'class', 94, e, s, gg);
                var eTGC = _n('v');
                _rz(z, eTGC, 'class', 95, e, s, gg);
                var bUGC = _oz(z, 96, e, s, gg);
                _(eTGC, bUGC);
                _(tSGC, eTGC);
                var oVGC = _n('v');
                _rz(z, oVGC, 'class', 97, e, s, gg);
                var xWGC = _mz(
                    z,
                    'input',
                    ['bindblur', 98, 'bindinput', 1, 'class', 2, 'confirmType', 3, 'placeholder', 4, 'placeholderClass', 5, 'type', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(oVGC, xWGC);
                var oXGC = _mz(z, 'lf', ['goodsInfo', 106, 'groupName', 1], [], e, s, gg);
                _(oVGC, oXGC);
                _(tSGC, oVGC);
                _(oHFC, tSGC);
                var fYGC = _n('v');
                _rz(z, fYGC, 'class', 108, e, s, gg);
                var cZGC = _n('v');
                _rz(z, cZGC, 'class', 109, e, s, gg);
                var h1GC = _oz(z, 110, e, s, gg);
                _(cZGC, h1GC);
                var o2GC = _n('text');
                _rz(z, o2GC, 'class', 111, e, s, gg);
                var c3GC = _oz(z, 112, e, s, gg);
                _(o2GC, c3GC);
                _(cZGC, o2GC);
                _(fYGC, cZGC);
                var o4GC = _n('v');
                _rz(z, o4GC, 'class', 113, e, s, gg);
                var l5GC = _mz(
                    z,
                    'input',
                    [
                        'bindblur',
                        114,
                        'bindinput',
                        1,
                        'class',
                        2,
                        'confirmType',
                        3,
                        'data-max',
                        4,
                        'data-maxMessage',
                        5,
                        'data-path',
                        6,
                        'data-type',
                        7,
                        'placeholder',
                        8,
                        'placeholderClass',
                        9,
                        'type',
                        10,
                        'value',
                        11
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(o4GC, l5GC);
                _(fYGC, o4GC);
                _(oHFC, fYGC);
            }
            var a6GC = _n('v');
            _rz(z, a6GC, 'class', 126, e, s, gg);
            var t7GC = _n('v');
            _rz(z, t7GC, 'class', 127, e, s, gg);
            var e8GC = _oz(z, 128, e, s, gg);
            _(t7GC, e8GC);
            var b9GC = _n('text');
            _rz(z, b9GC, 'class', 129, e, s, gg);
            var o0GC = _n('text');
            _rz(z, o0GC, 'class', 130, e, s, gg);
            var xAHC = _oz(z, 131, e, s, gg);
            _(o0GC, xAHC);
            _(b9GC, o0GC);
            var oBHC = _oz(z, 132, e, s, gg);
            _(b9GC, oBHC);
            _(t7GC, b9GC);
            _(a6GC, t7GC);
            var fCHC = _mz(z, 'cr', ['isRect', -1, 'bind:onImgChange', 133, 'data', 1, 'itemHeight', 2, 'itemWidth', 3], [], e, s, gg);
            _(a6GC, fCHC);
            _(cFFC, a6GC);
            hGFC.wxXCkey = 1;
            oHFC.wxXCkey = 1;
            oHFC.wxXCkey = 3;
            _(xCFC, cFFC);
            var oDFC = _v();
            _(xCFC, oDFC);
            if (_oz(z, 137, e, s, gg)) {
                oDFC.wxVkey = 1;
                var cDHC = _n('v');
                _rz(z, cDHC, 'class', 138, e, s, gg);
                var hEHC = _mz(
                    z,
                    'lg',
                    ['bind:changeGoodsPropSelect', 139, 'categoryInfo', 1, 'disabled', 2, 'goodsPropDataMp', 3, 'goodsPropTemplateList', 4, 'id', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(cDHC, hEHC);
                _(oDFC, cDHC);
            }
            var oFHC = _n('t');
            _rz(z, oFHC, 'deltaHeight', 145, e, s, gg);
            _(xCFC, oFHC);
            var cGHC = _mz(z, 'v', ['bindtap', 146, 'class', 1], [], e, s, gg);
            var oHHC = _n('v');
            _rz(z, oHHC, 'class', 148, e, s, gg);
            var lIHC = _oz(z, 149, e, s, gg);
            _(oHHC, lIHC);
            _(cGHC, oHHC);
            var aJHC = _n('t');
            _(cGHC, aJHC);
            _(xCFC, cGHC);
            var tKHC = _mz(z, 'lh', ['bind:close', 150, 'bind:select', 1, 'categoryInfo', 2, 'categoryScene', 3, 'show', 4], [], e, s, gg);
            _(xCFC, tKHC);
            var eLHC = _n('an');
            _rz(z, eLHC, 'id', 155, e, s, gg);
            _(xCFC, eLHC);
            oDFC.wxXCkey = 1;
            oDFC.wxXCkey = 3;
            _(r, xCFC);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx10_XC_13';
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
    $gwx10_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/o/a.wxml'] = [$gwx10_XC_13, './packageCreate/a/o/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/o/a.wxml'] = $gwx10_XC_13('./packageCreate/a/o/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addGiftEdit/addGiftEdit.wxml'] = [$gwx10_XC_13, './packageCreate/pages/addGiftEdit/addGiftEdit.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addGiftEdit/addGiftEdit.wxml'] = $gwx10_XC_13('./packageCreate/pages/addGiftEdit/addGiftEdit.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/a/o/a.wxss'] = setCssToHead(['.', [1], 'doq{color:#58595b;font-size:', [0, 26], '}\n.', [1], 'll{color:#ff6722}\n'], undefined, {
        path: './packageCreate/a/o/a.wxss'
    });
    __wxAppCode__['packageCreate/pages/addGiftEdit/addGiftEdit.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dru{background-color:#fff}\n.',
            [1],
            'drv{background:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'rr{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 112],
            ';justify-content:space-between;line-height:1;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'rr .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'rr .',
            [1],
            'drw{border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 4],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 26],
            ';padding:',
            [0, 10],
            ' ',
            [0, 8],
            '}\n.',
            [1],
            'dot{align-items:flex-start;color:#151516;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:',
            [0, 44],
            ';min-height:',
            [0, 96],
            ';padding:',
            [0, 26],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'dot::after{background-color:rgba(0,0,0,.03);bottom:0;content:"";height:1px;left:0;margin-left:',
            [0, 32],
            ';position:absolute;right:0}\n.',
            [1],
            'dot .',
            [1],
            'bfw{flex-shrink:0;white-space:nowrap;width:',
            [0, 176],
            '}\n.',
            [1],
            'dot .',
            [1],
            'dp9{color:#58595b}\n.',
            [1],
            'dot .',
            [1],
            'drx{font-size:',
            [0, 24],
            ';margin-bottom:-4px;margin-left:',
            [0, 2],
            ';text-align:center}\n.',
            [1],
            'dot .',
            [1],
            'dok{color:#ff6722;font-size:',
            [0, 30],
            ';margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'dot .',
            [1],
            'right{align-items:center;color:#58595b;display:flex;flex-grow:1;justify-content:space-between}\n.',
            [1],
            'dot .',
            [1],
            'right .',
            [1],
            'ash{color:#58595b;width:100%}\n.',
            [1],
            'dot .',
            [1],
            'right .',
            [1],
            'ash.',
            [1],
            'dry{width:',
            [0, 108],
            '}\n.',
            [1],
            'dot .',
            [1],
            'right .',
            [1],
            'cx0{color:#58595b}\n.',
            [1],
            'dot .',
            [1],
            'right .',
            [1],
            'drz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5de2.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'dot .',
            [1],
            'right .',
            [1],
            'gn{color:#9c9c9c;font-size:',
            [0, 24],
            ';font-weight:400}\n.',
            [1],
            'dot .',
            [1],
            'c2x{color:#58595b;flex-grow:1}\n.',
            [1],
            'dr0{color:#151516;font-size:',
            [0, 30],
            ';line-height:1;padding:',
            [0, 34],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'dr0 .',
            [1],
            'bfw{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'dr0 .',
            [1],
            'bfw .',
            [1],
            'dl{color:#9c9c9c;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'dr0 .',
            [1],
            'bfw .',
            [1],
            'dp9{color:#58595b}\n.',
            [1],
            'ha{background:#fff;bottom:0;box-shadow:0 -1px 0 0 rgba(0,0,0,.03);left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:99}\n.',
            [1],
            'ha .',
            [1],
            'b4o{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/addGiftEdit/addGiftEdit.wxss'
        }
    );
}
