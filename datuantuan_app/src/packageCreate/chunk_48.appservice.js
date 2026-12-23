$gwx10_XC_43 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_43 || [];
        function gz$gwx10_XC_43_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isModify']],
                    [1, '编辑商品'],
                    [1, '添加商品']
                ]);
                Z([3, 'd6z']);
                Z([[7], [3, 'disableMsg']]);
                Z([3, 'gw']);
                Z([3, 'changeShowSelectCategoryPanel']);
                Z([[7], [3, 'canPassQualification']]);
                Z([[7], [3, 'qualificationCheckType']]);
                Z([[6], [[7], [3, 'EditKey']], [3, 'categoryInfo']]);
                Z([[7], [3, 'disableEditGoodsMsg']]);
                Z([[7], [3, 'missingQualificationAuditing']]);
                Z([[7], [3, 'qualificationMsg']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'showCategoryName']]);
                Z([3, 'handleEditItemClick']);
                Z([3, 'xe doc']);
                Z([[6], [[7], [3, 'EditKey']], [3, 'picUrlList']]);
                Z(z[9]);
                Z([
                    [6],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsConfig']], [[6], [[7], [3, 'EditKey']], [3, 'imgMarkEntry']]],
                    [[6], [[7], [3, 'EditConfigKey']], [3, 'canEdit']]
                ]);
                Z([3, 'handleGoToImgMarkSet']);
                Z([3, 'don']);
                Z([3, 'GV']);
                Z([3, 'handleAddImage']);
                Z([3, 'handleChangeImage']);
                Z([3, 'handleDeleteGallery']);
                Z([3, 'handleGalleryUrlChange']);
                Z([
                    [2, '&&'],
                    [
                        [6],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsConfig']], [[6], [[7], [3, 'EditKey']], [3, 'picUrlList']]],
                        [[6], [[7], [3, 'EditConfigKey']], [3, 'canEdit']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'disableEditGoodsMsg']]
                    ]
                ]);
                Z([1, 5]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'galleryUrl']]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'dod']);
                Z([1, 6]);
                Z([1, 118]);
                Z(z[32]);
                Z([1, 9]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'imageMark']]);
                Z([3, 'GT']);
                Z([3, 'xe']);
                Z([[6], [[7], [3, 'EditKey']], [3, 'priceInYuan']]);
                Z(z[9]);
                Z([3, 'a-m']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'needGoToMulSku']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isSupplyChain']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hasLimitPriceSku']]
                    ]
                ]);
                Z([[7], [3, 'isSupplyChain']]);
                Z([[6], [[7], [3, 'goodsPropTemplateList']], [3, 'length']]);
                Z([3, 'gt']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'categoryInfo']]);
                Z([
                    [2, '||'],
                    [
                        [6],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsConfig']], [[6], [[7], [3, 'EditKey']], [3, 'categoryInfo']]],
                        [[6], [[7], [3, 'EditConfigKey']], [3, 'disableMessage']]
                    ],
                    [[7], [3, 'disableEditGoodsMsg']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'disableEditGoodsMsg']],
                        [
                            [2, '!'],
                            [
                                [6],
                                [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsConfig']], [[6], [[7], [3, 'EditKey']], [3, 'categoryInfo']]],
                                [[6], [[7], [3, 'EditConfigKey']], [3, 'canEdit']]
                            ]
                        ]
                    ],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'isDroneRegulatedGoods']]
                ]);
                Z([[7], [3, 'goodsPropDataMp']]);
                Z([[7], [3, 'goodsPropTemplateList']]);
                Z([3, 'goods-property-list']);
                Z(z[2]);
                Z(z[13]);
                Z(z[14]);
                Z([[6], [[7], [3, 'EditKey']], [3, 'video']]);
                Z(z[9]);
                Z([
                    [2, '||'],
                    [
                        [6],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsConfig']], [[6], [[7], [3, 'EditKey']], [3, 'video']]],
                        [[6], [[7], [3, 'EditConfigKey']], [3, 'canEdit']]
                    ],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']], [1, 0]]
                ]);
                Z(z[32]);
                Z(z[32]);
                Z([3, 'appendVideoByUnique']);
                Z([3, 'changeMediaInfo']);
                Z([3, 'endedVideoByUnique']);
                Z([3, 'handleDeleteVideo']);
                Z([
                    [2, '&&'],
                    [
                        [6],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsConfig']], [[6], [[7], [3, 'EditKey']], [3, 'video']]],
                        [[6], [[7], [3, 'EditConfigKey']], [3, 'canEdit']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'disableEditGoodsMsg']]
                    ]
                ]);
                Z([[7], [3, 'isPlaying']]);
                Z([[6], [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']], [1, 0]]);
                Z([1, 2]);
                Z(z[36]);
                Z(z[37]);
                Z([[6], [[7], [3, 'EditKey']], [3, 'skuInfoList']]);
                Z(z[9]);
                Z(z[40]);
                Z(z[41]);
                Z([3, 'specItem']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'skuInfoList']]);
                Z([3, 'parentName']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'specItem']], [3, 'parentName']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'specItem']], [3, 'parentName']],
                        [1, '默认规格']
                    ]
                ]);
                Z(z[43]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'disableEditGoodsMsg']]
                        ],
                        [
                            [6],
                            [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsConfig']], [[6], [[7], [3, 'EditKey']], [3, 'canEditMultiSpecs']]],
                            [[6], [[7], [3, 'EditConfigKey']], [3, 'canEdit']]
                        ]
                    ],
                    [
                        [6],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'goodsConfig']], [[6], [[7], [3, 'EditKey']], [3, 'skuInfoList']]],
                        [[6], [[7], [3, 'EditConfigKey']], [3, 'canEdit']]
                    ]
                ]);
                Z(z[36]);
                Z(z[37]);
                Z([[6], [[7], [3, 'EditKey']], [3, 'totalQuantity']]);
                Z([3, 'quantity']);
                Z(z[9]);
                Z(z[40]);
                Z(z[41]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'totalReserveQuantity']],
                    [1, 0]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsId']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsMaterialType']],
                        [[6], [[7], [3, 'GOODS_MATERIAL_TYPE']], [3, 'SYNCHRONIZE']]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuList']], [1, 0]], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
                Z([[7], [3, 'transportChargeByWeight']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'activityType']],
                        [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                    ],
                    [[7], [3, 'useLimitQuantity']]
                ]);
                Z(z[41]);
                Z([3, 'GP']);
                Z(z[37]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuLimitQuantityInfo']], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsId']]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuList']], [1, 0]], [3, 'skuLimitQuantity']], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
                Z(z[13]);
                Z([3, 'dqb']);
                Z([[6], [[7], [3, 'EditKey']], [3, 'goodsActivityType']]);
                Z(z[9]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                    [1, 1]
                ]);
                Z([3, 'dqd']);
                Z([3, 'FX']);
                Z([3, '#58595B']);
                Z([
                    [2, '||'],
                    [[7], [3, 'disableEditGoodsMsg']],
                    [
                        [2, '==='],
                        [[7], [3, 'activityType']],
                        [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                    ]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'showSpikeStartTime']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeStartTimeStr']]);
                Z([3, 'FW']);
                Z(z[105]);
                Z(z[106]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'showSpikeEndTime']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeEndTimeStr']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isSupplyChain']]
                    ],
                    [
                        [2, '!=='],
                        [[7], [3, 'activityType']],
                        [[6], [[7], [3, 'ACTIVITY_TYPE']], [3, 'DISTRIBUTION_HELPER']]
                    ]
                ]);
                Z([3, '138']);
                Z([3, 'closeChangeCategoryModal']);
                Z([3, 'changeCategory']);
                Z([3, 'queryCategory']);
                Z([[7], [3, 'categoryList']]);
                Z([[7], [3, 'goodsInfo']]);
                Z([[7], [3, 'showChangeCategory']]);
                Z([3, 'handleItemCountPanelClose']);
                Z([3, 'handleLimitBuyConfirm']);
                Z([3, 'handleLimitBuyCntChange']);
                Z([3, 'handleMultiLimitBuyOption']);
                Z([[7], [3, 'multiLimitBuyOptions']]);
                Z([[7], [3, 'multiLimitBuyRange']]);
                Z([[7], [3, 'showItemCountPanel']]);
                Z([[7], [3, 'limitBuyValues']]);
                Z([3, 'gs']);
                Z([3, 'gq']);
                Z(z[46]);
                Z([[7], [3, 'categoryScene']]);
                Z([[7], [3, 'showSelectCategoryPanel']]);
                Z([[7], [3, 'subActivityType']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_43 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_43 = true;
        var x = ['./packageCreate/pages/goodsEdit/goodsEdit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_43_1();
            var tM2B = _n('r');
            _rz(z, tM2B, 'style', 0, e, s, gg);
            var bO2B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tM2B, bO2B);
            var oP2B = _n('v');
            _rz(z, oP2B, 'class', 2, e, s, gg);
            var xQ2B = _v();
            _(oP2B, xQ2B);
            if (_oz(z, 3, e, s, gg)) {
                xQ2B.wxVkey = 1;
            }
            var oR2B = _mz(
                z,
                'li',
                [
                    'bind:handleCheck',
                    4,
                    'bind:select',
                    1,
                    'canPassQualification',
                    2,
                    'checkType',
                    3,
                    'data-edit-key',
                    4,
                    'data-message',
                    5,
                    'missingQualificationAuditing',
                    6,
                    'qualificationMsg',
                    7,
                    'showCategoryName',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(oP2B, oR2B);
            var fS2B = _mz(z, 'v', ['bindtap', 13, 'class', 1, 'data-edit-key', 2, 'data-message', 3], [], e, s, gg);
            var cT2B = _v();
            _(fS2B, cT2B);
            if (_oz(z, 17, e, s, gg)) {
                cT2B.wxVkey = 1;
                var hU2B = _mz(z, 'v', ['catchtap', 18, 'class', 1], [], e, s, gg);
                var oV2B = _n('e');
                _rz(z, oV2B, 'bind:onImpr', 20, e, s, gg);
                _(hU2B, oV2B);
                _(cT2B, hU2B);
            }
            var cW2B = _mz(
                z,
                'ee',
                [
                    'bind:addImage',
                    21,
                    'bind:changeImage',
                    1,
                    'bind:deleteGallery',
                    2,
                    'bind:onGalleryUrlChange',
                    3,
                    'canEdit',
                    4,
                    'countOneLine',
                    5,
                    'galleryUrl',
                    6,
                    'grap',
                    7,
                    'imgClass',
                    8,
                    'itemClass',
                    9,
                    'itemBorderRadius',
                    10,
                    'itemHeight',
                    11,
                    'itemWidth',
                    12,
                    'length',
                    13,
                    'markInfo',
                    14
                ],
                [],
                e,
                s,
                gg
            );
            _(fS2B, cW2B);
            cT2B.wxXCkey = 1;
            cT2B.wxXCkey = 3;
            _(oP2B, fS2B);
            var oX2B = _mz(z, 'v', ['bindtap', 36, 'class', 1, 'data-edit-key', 2, 'data-message', 3], [], e, s, gg);
            var lY2B = _n('v');
            _rz(z, lY2B, 'class', 40, e, s, gg);
            var aZ2B = _v();
            _(lY2B, aZ2B);
            if (_oz(z, 41, e, s, gg)) {
                aZ2B.wxVkey = 1;
                var t12B = _v();
                _(aZ2B, t12B);
                if (_oz(z, 42, e, s, gg)) {
                    t12B.wxVkey = 1;
                }
                t12B.wxXCkey = 1;
            } else {
                aZ2B.wxVkey = 2;
                var e22B = _v();
                _(aZ2B, e22B);
                if (_oz(z, 43, e, s, gg)) {
                    e22B.wxVkey = 1;
                }
                e22B.wxXCkey = 1;
            }
            aZ2B.wxXCkey = 1;
            _(oX2B, lY2B);
            _(oP2B, oX2B);
            xQ2B.wxXCkey = 1;
            _(tM2B, oP2B);
            var eN2B = _v();
            _(tM2B, eN2B);
            if (_oz(z, 44, e, s, gg)) {
                eN2B.wxVkey = 1;
                var b32B = _mz(
                    z,
                    'lg',
                    ['bind:changeGoodsPropSelect', 45, 'categoryInfo', 1, 'disableEditGoodsMsg', 2, 'disabled', 3, 'goodsPropDataMp', 4, 'goodsPropTemplateList', 5, 'id', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(eN2B, b32B);
            }
            var o42B = _n('v');
            _rz(z, o42B, 'class', 52, e, s, gg);
            var f72B = _mz(z, 'v', ['bindtap', 53, 'class', 1, 'data-edit-key', 2, 'data-message', 3], [], e, s, gg);
            var c82B = _v();
            _(f72B, c82B);
            if (_oz(z, 57, e, s, gg)) {
                c82B.wxVkey = 1;
                var h92B = _mz(
                    z,
                    'hv',
                    [
                        'addHeight',
                        58,
                        'addWidth',
                        1,
                        'bind:add',
                        2,
                        'bind:changeMediaInfo',
                        3,
                        'bind:ended',
                        4,
                        'bind:onDelete',
                        5,
                        'canEdit',
                        6,
                        'isPlaying',
                        7,
                        'itemContent',
                        8,
                        'videoType',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(c82B, h92B);
            }
            c82B.wxXCkey = 1;
            c82B.wxXCkey = 3;
            _(o42B, f72B);
            var o02B = _mz(z, 'v', ['bindtap', 68, 'class', 1, 'data-edit-key', 2, 'data-message', 3], [], e, s, gg);
            var cA3B = _n('v');
            _rz(z, cA3B, 'class', 72, e, s, gg);
            var oB3B = _v();
            _(cA3B, oB3B);
            if (_oz(z, 73, e, s, gg)) {
                oB3B.wxVkey = 1;
                var lC3B = _v();
                _(oB3B, lC3B);
                var aD3B = function (eF3B, tE3B, bG3B, gg) {
                    var xI3B = _v();
                    _(bG3B, xI3B);
                    if (_oz(z, 77, eF3B, tE3B, gg)) {
                        xI3B.wxVkey = 1;
                    }
                    xI3B.wxXCkey = 1;
                    return bG3B;
                };
                lC3B.wxXCkey = 2;
                _2z(z, 75, aD3B, e, s, gg, lC3B, 'specItem', 'index', 'parentName');
            } else if (_oz(z, 78, e, s, gg)) {
                oB3B.wxVkey = 2;
            } else {
                oB3B.wxVkey = 3;
                var oJ3B = _v();
                _(oB3B, oJ3B);
                if (_oz(z, 79, e, s, gg)) {
                    oJ3B.wxVkey = 1;
                }
                oJ3B.wxXCkey = 1;
            }
            oB3B.wxXCkey = 1;
            _(o02B, cA3B);
            _(o42B, o02B);
            var fK3B = _mz(z, 'v', ['bindtap', 80, 'class', 1, 'data-edit-key', 2, 'data-from', 3, 'data-message', 4], [], e, s, gg);
            var cL3B = _n('v');
            _rz(z, cL3B, 'class', 85, e, s, gg);
            var hM3B = _v();
            _(cL3B, hM3B);
            if (_oz(z, 86, e, s, gg)) {
                hM3B.wxVkey = 1;
                var oN3B = _v();
                _(hM3B, oN3B);
                if (_oz(z, 87, e, s, gg)) {
                    oN3B.wxVkey = 1;
                }
                oN3B.wxXCkey = 1;
            } else {
                hM3B.wxVkey = 2;
                var cO3B = _v();
                _(hM3B, cO3B);
                if (_oz(z, 88, e, s, gg)) {
                    cO3B.wxVkey = 1;
                    var oP3B = _v();
                    _(cO3B, oP3B);
                    if (_oz(z, 89, e, s, gg)) {
                        oP3B.wxVkey = 1;
                    }
                    oP3B.wxXCkey = 1;
                }
                cO3B.wxXCkey = 1;
            }
            hM3B.wxXCkey = 1;
            _(fK3B, cL3B);
            _(o42B, fK3B);
            var x52B = _v();
            _(o42B, x52B);
            if (_oz(z, 90, e, s, gg)) {
                x52B.wxVkey = 1;
            }
            var o62B = _v();
            _(o42B, o62B);
            if (_oz(z, 91, e, s, gg)) {
                o62B.wxVkey = 1;
                var lQ3B = _v();
                _(o62B, lQ3B);
                if (_oz(z, 92, e, s, gg)) {
                    lQ3B.wxVkey = 1;
                    var aR3B = _mz(z, 'v', ['bindtap', 93, 'class', 1], [], e, s, gg);
                    var tS3B = _v();
                    _(aR3B, tS3B);
                    if (_oz(z, 95, e, s, gg)) {
                        tS3B.wxVkey = 1;
                    }
                    tS3B.wxXCkey = 1;
                    _(lQ3B, aR3B);
                } else {
                    lQ3B.wxVkey = 2;
                    var eT3B = _v();
                    _(lQ3B, eT3B);
                    if (_oz(z, 96, e, s, gg)) {
                        eT3B.wxVkey = 1;
                        var bU3B = _v();
                        _(eT3B, bU3B);
                        if (_oz(z, 97, e, s, gg)) {
                            bU3B.wxVkey = 1;
                        }
                        bU3B.wxXCkey = 1;
                    }
                    eT3B.wxXCkey = 1;
                }
                lQ3B.wxXCkey = 1;
            }
            var xW3B = _mz(z, 'v', ['bindtap', 98, 'class', 1, 'data-edit-key', 2, 'data-message', 3], [], e, s, gg);
            var oX3B = _v();
            _(xW3B, oX3B);
            if (_oz(z, 102, e, s, gg)) {
                oX3B.wxVkey = 1;
                var fY3B = _n('v');
                _rz(z, fY3B, 'class', 103, e, s, gg);
                var cZ3B = _mz(z, 'g3', ['bind:change', 104, 'customTextColor', 1, 'disabled', 2, 'showText', 3, 'value', 4], [], e, s, gg);
                _(fY3B, cZ3B);
                var h13B = _mz(z, 'g3', ['bind:change', 109, 'customTextColor', 1, 'disabled', 2, 'showText', 3, 'value', 4], [], e, s, gg);
                _(fY3B, h13B);
                _(oX3B, fY3B);
            }
            oX3B.wxXCkey = 1;
            oX3B.wxXCkey = 3;
            _(o42B, xW3B);
            var oV3B = _v();
            _(o42B, oV3B);
            if (_oz(z, 114, e, s, gg)) {
                oV3B.wxVkey = 1;
            }
            oV3B.wxXCkey = 1;
            x52B.wxXCkey = 1;
            o62B.wxXCkey = 1;
            _(tM2B, o42B);
            var o23B = _n('t');
            _rz(z, o23B, 'deltaHeight', 115, e, s, gg);
            _(tM2B, o23B);
            var c33B = _n('t');
            _(tM2B, c33B);
            var o43B = _mz(z, 'ld', ['bind:close', 116, 'bind:submit', 1, 'bind:update', 2, 'categoryList', 3, 'goods', 4, 'showChangeCategory', 5], [], e, s, gg);
            _(tM2B, o43B);
            var l53B = _mz(
                z,
                'le',
                ['bind:close', 122, 'bind:confirm', 1, 'bind:numChange', 2, 'bind:optChange', 3, 'options', 4, 'range', 5, 'show', 6, 'values', 7],
                [],
                e,
                s,
                gg
            );
            _(tM2B, l53B);
            var a63B = _mz(z, 'lh', ['bind:close', 130, 'bind:select', 1, 'categoryInfo', 2, 'categoryScene', 3, 'show', 4, 'subActivityType', 5], [], e, s, gg);
            _(tM2B, a63B);
            var t73B = _n('an');
            _rz(z, t73B, 'id', 136, e, s, gg);
            _(tM2B, t73B);
            eN2B.wxXCkey = 1;
            eN2B.wxXCkey = 3;
            _(r, tM2B);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_43';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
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
    $gwx10_XC_43();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/goodsEdit/goodsEdit.wxml'] = [$gwx10_XC_43, './packageCreate/pages/goodsEdit/goodsEdit.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/goodsEdit/goodsEdit.wxml'] = $gwx10_XC_43('./packageCreate/pages/goodsEdit/goodsEdit.wxml');
}
__wxRoute = 'packageCreate/pages/goodsEdit/goodsEdit';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/goodsEdit/goodsEdit.js';
define(
    'packageCreate/pages/goodsEdit/goodsEdit.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var i = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var s = require('../../c');
        var o = require('../../$/fl');
        var a = require('../../$/lk');
        var n = require('../../$/kx');
        (0, t.f_)({
            behaviors: [t.s, s.cz, t.a, s.cA],
            pageProperties: s.cB,
            initProperties: {
                cancelGoodsEdit: null,
                cancelSetSkuToCreateActivityV2: null,
                tabsInfo: {},
                useGoodsIdentifier: false,
                staticData: {
                    originFrontSpecIdsMapSku: {}
                },
                isQueryCategory: false,
                hasEditCategory: false,
                canPassFarm: false
            },
            data: {
                limitBuyValues: [0, 0],
                showItemCountPanel: false,
                isModify: false,
                EditKey: s.E,
                EditConfigKey: s.m,
                SOURCE_TYPE: s.S,
                maxSupplyChainPremiun: s.a3,
                LIMIT_BUY_MUTLI_OPTIONS: s.L,
                multiLimitBuyOptions: [s.b, s.L[0]],
                startTime: 0,
                endTime: 0,
                isExpend: false,
                useLimitQuantity: false,
                ACTIVITY_TYPE: t.cm,
                COMMISSION_CONFIG_TYPE: o.C,
                commissionConfigType: o.C.UNSET,
                activityType: t.cm.NORMAL,
                showChangeCategory: false,
                canEditSkuInfo: true,
                categoryList: [],
                GOODS_MATERIAL_TYPE: s.h,
                disableMsg: '',
                isDeleteGoods: false,
                goodsInfo: {
                    goodsName: '',
                    goodsDesc: '',
                    picUrlList: [],
                    videoList: [],
                    itemContent: {},
                    quantityType: 1,
                    goodsActivityType: 0,
                    goodsStatus: s.n.DOING,
                    marketPrice: 0,
                    marketPriceYuan: '',
                    costPriceLowYuan: '0',
                    costPriceHighYuan: '0',
                    totalQuantity: 0,
                    soldQuantity: 0,
                    reserveQuantity: 0,
                    quantity: 0,
                    skuList: [(0, s.cC)()],
                    sourceType: s.S.DEFAULT,
                    weight: 0,
                    galleryUrl: [],
                    reserveQuantitySum: 0,
                    priceInterval: [],
                    specIdsMapSku: {},
                    skuInfoList: [
                        {
                            parentName: '默认规格',
                            specList: [
                                {
                                    name: ''
                                }
                            ]
                        }
                    ],
                    multiLimitBuyIndex: [0, 0],
                    useSupplyChainPremiun: true,
                    supplyChainPremiun: s.a2,
                    spikeStartTimeStr: '',
                    spikeEndTimeStr: '',
                    showSpikeStartTime: '',
                    showSpikeEndTime: '',
                    needGoToMulSku: false,
                    goodsConfig: (0, s.o)(),
                    labels: [],
                    imageMark: null,
                    description: '',
                    isNewSettleChain: false
                },
                goodsPropDataMp: {},
                GOODS_TAGS_PATH: 'goodsInfo.labels',
                subActivityType: t.S.NORMAL,
                SUB_ACTIVITY_TYPE: t.S,
                isSupplyChain: false,
                isNewSettleChain: false,
                PRODUCT_DES: s.P,
                collectionActivityNo: '',
                categoryScene: 1
            },
            methods: {
                onLoad() {
                    var { is_modify: i } = this.$query;
                    var e = !!i;
                    if (e) {
                        this.s({
                            isModify: e
                        });
                    }
                    if (this.cancelGoodsEdit) {
                        this.cancelGoodsEdit();
                    }
                    this.cancelGoodsEdit = t.J.listenOnce(107, (i) => {
                        var {
                            startTime: o,
                            endTime: a,
                            goodsInfo: n,
                            activityType: d,
                            useLimitQuantity: r,
                            commissionConfigType: l,
                            multiLimitBuyRange: u,
                            tabsInfo: c,
                            collectionActivityNo: g,
                            transportChargeByWeight: h,
                            canEditSkuInfo: y = true,
                            originFrontSpecIdsMapSku: I,
                            useGoodsIdentifier: p,
                            disableMsg: m,
                            isDeleteGoods: f,
                            subActivityType: S,
                            isSupplyChain: C,
                            isNewSettleChain: v
                        } = i;
                        this.tabsInfo = c;
                        this.useGoodsIdentifier = p;
                        (0, t.c5)(this, 'staticData.originFrontSpecIdsMapSku', I);
                        var T = (0, s.p)(n, {
                            isModify: e,
                            activityType: d,
                            commissionConfigType: l
                        });
                        this.s({
                            startTime: o,
                            disableMsg: m,
                            isDeleteGoods: f,
                            endTime: a,
                            useLimitQuantity: r,
                            activityType: d,
                            commissionConfigType: l,
                            multiLimitBuyRange: u,
                            goodsInfo: T,
                            collectionActivityNo: g,
                            canEditSkuInfo: y,
                            transportChargeByWeight: h,
                            subActivityType: S,
                            isSupplyChain: C,
                            isNewSettleChain: v,
                            disableEditGoodsMsg: m || n.disableEditGoodsMsg,
                            goodsPropDataMp: (0, t.k)(T, 'goodsPropDataMp') || {}
                        });
                        this.queryCategory();
                        this.gp(null == n ? void 0 : n.categoryInfo);
                    });
                },
                onUnload() {
                    if (this.cancelGoodsEdit) {
                        this.cancelGoodsEdit();
                    }
                    if (this.cancelSetSkuToCreateActivityV2) {
                        this.cancelSetSkuToCreateActivityV2();
                    }
                    t.J.cancel(194);
                    t.J.cancel(196);
                },
                getOriginFrontSpecIdsMapSku() {
                    return (0, t.k)(this, 'staticData.originFrontSpecIdsMapSku');
                },
                handleAddImage: (0, t._)(function () {
                    var that = this;
                    var {
                        goodsInfo: { galleryUrl: e }
                    } = that;
                    return (0, t.a8)(
                        (0, t.bH)(9 - e.length, {
                            anti: true,
                            area: 1048576,
                            gifEnable: true,
                            onSizeChange: (t) => {
                                var s = {
                                    'goodsInfo.galleryUrl': [...e, ...t]
                                };
                                that.s(s);
                            }
                        }).catch(t.e)
                    );
                }),
                handleChangeImage: (0, t._)(function (i) {
                    var that = this;
                    var { index: s } = (0, t.g)(i);
                    var {
                        goodsInfo: { galleryUrl: o }
                    } = that;
                    return (0, t.f)(
                        (0, t.bH)(1, {
                            area: 1048576,
                            anti: true,
                            gifEnable: true
                        }).catch(t.e),
                        function (i) {
                            if ((i = i || []) && i[0]) {
                                o.splice(s, 1, i[0]);
                                that.s({
                                    'goodsInfo.galleryUrl': o
                                });
                            }
                        }
                    );
                }),
                handleDeleteGallery(i) {
                    var { index: e } = (0, t.g)(i);
                    var {
                        goodsInfo: { galleryUrl: s }
                    } = this;
                    var o = [...s];
                    o.splice(e, 1);
                    this.s({
                        'goodsInfo.galleryUrl': o
                    });
                },
                handleGalleryUrlChange(i) {
                    var { galleryUrl: e } = (0, t.g)(i);
                    this.s({
                        'goodsInfo.galleryUrl': e
                    });
                },
                validateGoodsSuccess() {
                    var {
                        goodsInfo: { goodsName: i, goodsDesc: e, marketPriceYuan: o, skuList: a, needGoToMulSku: n, galleryUrl: d, skuInfoList: r, categoryInfo: l },
                        skuPropertyList: u,
                        activityType: c,
                        isSupplyChain: g
                    } = this;
                    var h = new t.bN();
                    h.add('required', i, '请填写商品名称');
                    h.add('maxLength', i, 120, '商品名称最大长度不能超过120个字符');
                    var y = c !== t.cm.DISTRIBUTION_HELPER && !g;
                    if (y) {
                        h.add('required', null == l ? void 0 : l.catId, '请选择商品品类');
                    }
                    h.add('required', d.length, '请上传商品图片');
                    h.add('maxLength', d, 9, '请最多上传9张商品图片');
                    if (null == u ? void 0 : u.length) {
                        h.add('required', null == r ? void 0 : r.length, '请设置商品规格');
                    }
                    if (!n) {
                        var { priceInYuan: I, totalQuantity: p, quantityType: m, costPriceInYuan: f } = a[0] || {};
                        h.add('required', I, '请填写商品价格');
                        h.add('shouldBePrice', I, '请输入正确价格');
                        h.add('maxValue', I, 500000, '价格过高');
                        h.add('minValue', p, 0, '库存需大于等于0');
                        h.add('onlyNumber', p, '库存输入不正确');
                        this.addCostPriceValidator(f, h);
                        if (1 !== m) {
                            h.add('maxValue', p, s._, '库存最大限制' + s._);
                        }
                    }
                    if (y) {
                        this.gv(h);
                    }
                    if (e) {
                        h.add('maxLength', e, s.P, '商品描述最大不能超过' + s.P + '个字符');
                    }
                    if (o) {
                        h.add('shouldBePrice', o, '请输入正确的划线价');
                        h.add('maxValue', o, 500000, '划线价过高');
                    }
                    var S = h.validate();
                    return (
                        !S ||
                        (this.$showToast({
                            title: S
                        }),
                        false)
                    );
                },
                handleConfirm() {
                    if (this.validateGoodsSuccess() && this.validateQualification()) {
                        var { goodsInfo: i } = this;
                        if (this.hasEditCategory) {
                            this.gr();
                        }
                        var e = (0, s.H)(i);
                        var o = this.getSubmitGoodsPropertyList();
                        t.J.triggerOnce(106, {
                            goodsInfo: Object.assign(e, {
                                goodsPropertyList: o
                            }),
                            useGoodsIdentifier: this.useGoodsIdentifier
                        });
                        (0, t.dy)();
                    }
                },
                validateGoodsTimeRange(i, e) {
                    var { startTime: s, endTime: o } = this;
                    var a = new t.bN();
                    a.add('isBeforeReferenceTime', i, s, '秒杀开始时间需晚于团购开始时间');
                    a.add('isBeforeReferenceTime', o, e, '秒杀结束时间需早于团购结束时间');
                    a.add('isBeforeOrEqualReferenceTime', e, i, '秒杀开始时间需早于秒杀结束时间');
                    var n = a.validate();
                    return (
                        !n ||
                        (this.$showToast({
                            title: n
                        }),
                        false)
                    );
                },
                FW(i) {
                    var { value: e } = i.detail || {};
                    var { goodsInfo: t } = this;
                    var { spikeStartTimeStr: s, spikeEndTimeStr: o } = t;
                    var n = (0, a.f)(e);
                    var d = (0, a.f)(s);
                    var r = this.validateGoodsTimeRange(d, n);
                    var l = {};
                    var u = (e || '').replace(/-/g, '.');
                    r ? ((l['goodsInfo.spikeEndTimeStr'] = e), (l['goodsInfo.showSpikeEndTime'] = u)) : (l['goodsInfo.spikeEndTimeStr'] = o);
                    this.s(l);
                },
                FX(i) {
                    var { value: e } = i.detail || {};
                    var { goodsInfo: s } = this;
                    var { spikeEndTimeStr: o } = s;
                    var n = (0, a.f)(e);
                    var d = (0, a.f)(o);
                    var r = {};
                    var l = (e || '').replace(/-/g, '.');
                    if (n > d) {
                        var u = (0, t.hl)(3, n);
                        r['goodsInfo.spikeEndTimeStr'] = u;
                        r['goodsInfo.showSpikeEndTime'] = u.replace(/-/g, '.');
                    }
                    r['goodsInfo.spikeStartTimeStr'] = e;
                    r['goodsInfo.showSpikeStartTime'] = l;
                    this.s(r);
                },
                FV(i) {
                    var { value: e } = (0, t.g)(i);
                    var o = {
                        'goodsInfo.goodsActivityType': e ? 1 : 0
                    };
                    var { goodsInfo: a } = this;
                    if (e) {
                        this.$click({
                            page_el_sn: s.a_.setQuickSellBtnEle
                        });
                        var n = (0, t.hl)(2);
                        var d = (0, t.hl)(5);
                        o['goodsInfo.spikeStartTimeStr'] = n;
                        o['goodsInfo.spikeEndTimeStr'] = d;
                        o['goodsInfo.showSpikeStartTime'] = (n || '').replace(/-/g, '.');
                        o['goodsInfo.showSpikeEndTime'] = (d || '').replace(/-/g, '.');
                    } else {
                        o['goodsInfo.spikeStartTimeStr'] = '';
                        o['goodsInfo.spikeEndTimeStr'] = '';
                        o['goodsInfo.showSpikeStartTime'] = '';
                        o['goodsInfo.showSpikeEndTime'] = '';
                    }
                    Object.keys(a.specIdsMapSku || []).forEach((i) => {
                        o['goodsInfo.specIdsMapSku.' + i + '.goodsActivityType'] = e ? 1 : 0;
                    });
                    this.s(o);
                },
                handleEditItemClick(i) {
                    var { editKey: e, message: o } = (0, t.g)(i);
                    var {
                        goodsInfo: { goodsConfig: a },
                        isDeleteGoods: n
                    } = this;
                    if (o) {
                        this.$showToast({
                            title: o
                        });
                        return false;
                    }
                    var { [s.m.canEdit]: d, [s.m.disableMessage]: r } = a[e] || {};
                    return (
                        !!(d || (e === s.E.skuInfoList && n)) ||
                        (this.$showToast({
                            title: r
                        }),
                        false)
                    );
                },
                GN: (0, t.bV)(function (i) {
                    this.handleTotalQuantityBlur(i);
                }, 300),
                handleTotalQuantityBlur(i) {
                    var { value: e } = (0, t.g)(i);
                    var o = this._N(i);
                    var a = '' === e ? 1 : 0;
                    if (1 !== a && o > s._) {
                        this.$showToast({
                            title: '库存最大限制' + s._
                        });
                        o = s._;
                    }
                    this.s({
                        'goodsInfo.skuList[0].totalQuantity': o,
                        'goodsInfo.skuList[0].quantityType': a,
                        'goodsInfo.quantityType': a
                    });
                },
                _getEditValue(i) {
                    var { editKey: e, value: o } = (0, t.g)(i);
                    var {
                        goodsInfo: { goodsConfig: a }
                    } = this;
                    var { [s.m.type]: n, [s.m.defaultValue]: d } = a[e];
                    var r = o;
                    n === s.cD.price
                        ? (r = '' === r ? (void 0 !== d ? d : '0') : t.N.price(100 * o, 100) || '0')
                        : n === s.cD.int && (r = '' === r ? (void 0 !== d ? d : 0) : parseInt(r, 10) || 0);
                    return r;
                },
                GO(i) {
                    var { goodsInfo: e, activityType: a, commissionConfigType: n } = this;
                    var { value: d } = (0, t.g)(i);
                    if ([t.cm.DISTRIBUTION, t.cm.DISTRIBUTION_HELPER].includes(a) && n === o.C.FREE_PRICING) {
                        var r = (0, s.a7)();
                        var { errMsg: l, value: u } = r.checkPrice(d, e);
                        i.detail.value = u;
                        if (l) {
                            this.$showToast({
                                title: l
                            });
                        }
                    }
                    this.handleStandardBlur(i);
                },
                GP() {
                    this._GQ({
                        deep: 2
                    });
                },
                _GQ(i) {
                    var { deep: a = 1, editKey: n = '', addNew: d = false } = void 0 === i ? {} : i;
                    var {
                        goodsInfo: {
                            skuList: r,
                            useSupplyChainPremiun: l,
                            goodsConfig: u,
                            sourceType: c,
                            disableEditSpecMsg: g,
                            goodsMaterialType: h,
                            foreignGoodsId: y,
                            categoryInfo: I,
                            supplierRestrict: p,
                            supplyChainPremiun: m
                        },
                        maxSupplyChainPremiun: f,
                        activityType: S,
                        commissionConfigType: C,
                        useLimitQuantity: v,
                        isDeleteGoods: T,
                        subActivityType: E,
                        isSupplyChain: k,
                        isNewSettleChain: L
                    } = this;
                    var {
                        goodsInfo: { disableEditQuantityMsg: P }
                    } = this;
                    var G = [s.S.SUPPLY_CHAIN, s.S.OCT_SUPPLY_CHAIN_ACT].indexOf(c) > -1 ? 2 : a;
                    var w = S === t.cm.DISTRIBUTION_HELPER && C === o.C.FREE_PRICING;
                    if (this.cancelSetSkuToCreateActivityV2) {
                        this.cancelSetSkuToCreateActivityV2();
                    }
                    this.cancelSetSkuToCreateActivityV2 = t.J.listen(141, (i) => {
                        var t;
                        var { skuList: o, useGoodsIdentifier: a } = i;
                        var {
                            goodsInfo: l,
                            goodsInfo: { specIdsMapSku: u }
                        } = this;
                        n === s.E.externalSkuId || d || (this.useGoodsIdentifier = a);
                        if (h === s.h.SYNCHRONIZE) {
                            o = (0, s.b7)({
                                newGoodsInfo: e(
                                    e({}, l),
                                    {},
                                    {
                                        skuList: o
                                    }
                                ),
                                preSkuList: r,
                                specIdsMapSku: u
                            });
                        }
                        t = (0, s.D)(o, l);
                        this.s(Object.keys(t).reduce((i, e) => ((i['goodsInfo.' + e] = t[e]), i), {}));
                    });
                    var O = !d && (this.useGoodsIdentifier || n === s.E.externalSkuId);
                    var _ = {
                        canEditPrice: u[s.E.priceInYuan][s.m.canEdit] && !(null == p ? void 0 : p.isPriceRestrict),
                        canEditQuantity: u[s.E.totalQuantity][s.m.canEdit],
                        canEditImage: u[s.E.skuInfoList][s.m.canEdit],
                        showBatSetQuantity: u[s.E.skuInfoList][s.m.canEdit]
                    };
                    k || T
                        ? Object.assign(_, {
                              canEditQuantity: false,
                              canEditImage: false,
                              showBatSetQuantity: false,
                              showBatSetPrice: false,
                              showExternalSkuId: false,
                              showCostPrice: false,
                              showSpecNameCol: true,
                              showEditSkuInfo: false,
                              showEditSkuInfoTitle: false
                          })
                        : L &&
                          Object.assign(_, {
                              canEditQuantity: false,
                              canEditImage: false,
                              showBatSetQuantity: false,
                              showBatSetPrice: u[s.E.priceInYuan][s.m.canEdit],
                              showSpecNameCol: true,
                              showEditSkuInfo: false,
                              showBatSetEntry: u[s.E.priceInYuan][s.m.canEdit],
                              canEditCostPrice: false
                          });
                    if (T) {
                        Object.assign(_, {
                            showBatSetEntry: false
                        });
                    }
                    1 === G
                        ? h !== s.h.SYNCHRONIZE || w || T
                            ? (w &&
                                  h === s.h.SYNCHRONIZE &&
                                  (Object.assign(_, {
                                      showEditSkuInfo: false,
                                      showEditSkuInfoTitle: false,
                                      showCostPrice: false,
                                      canEditImage: false
                                  }),
                                  (P = '帮卖团暂不支持修改')),
                              t.J.trigger(140, {
                                  skuList: (0, t.dB)((0, s.F)(r)),
                                  editConfig: _,
                                  isSupplyChain: k,
                                  disableEditSpecMsg: g,
                                  disableEditQuantityMsg: P,
                                  originFrontSpecIdsMapSku: this.getOriginFrontSpecIdsMapSku(),
                                  useGoodsIdentifier: O,
                                  isCustomDistriHelper: w,
                                  subActivityType: E,
                                  categoryInfo: I,
                                  goodsPropDataMp: this.getGoodsPropertyData() || {}
                              }),
                              (0, t.O)({
                                  url: t.L.multipleSpecSet,
                                  params: {
                                      is_from_edit: '1'
                                  }
                              }))
                            : (0, t.O)({
                                  url: t.L.multipleSpecSet,
                                  params: {
                                      material_id: y,
                                      use_goods_identifier: O ? '1' : ''
                                  }
                              })
                        : (S === t.cm.DISTRIBUTION_HELPER &&
                              (Object.assign(_, {
                                  showLimitQuantity: v
                              }),
                              C === o.C.FREE_PRICING &&
                                  Object.assign(_, {
                                      canEditCostPrice: false,
                                      showCostPrice: true,
                                      showQuantity: false,
                                      showImage: false
                                  })),
                          t.J.trigger(124, {
                              skuList: (0, t.dB)((0, s.F)(r)),
                              isSupplyChain: k,
                              activityType: S,
                              editConfig: _,
                              useSupplyChainPremiun: l,
                              maxSupplyChainPremiun: f,
                              supplyChainPremiun: m,
                              isFrom: true
                          }),
                          (0, t.O)({
                              url: t.L.addGoodsMultiSpec
                          }));
                },
                GR: (0, t._)(function (o) {
                    var that = this;
                    var { value: n } = (0, t.g)(o);
                    var {
                        goodsInfo: { skuList: d, skuInfoList: r, specIdsMapSku: l },
                        isModify: u
                    } = that;
                    var { parentName: c, specList: g } = (r || [])[0] || {};
                    var { specId: h } = (g || [])[0] || {};
                    var y = c && 'undefined' !== c ? c : '默认规格';
                    var I = {};
                    return (0, t.d)(
                        function () {
                            if (n) {
                                return (0, t.f)((0, s.C)(i({}, y, [n])).catch(t.e), function (i) {
                                    I = i || {};
                                });
                            }
                        },
                        function () {
                            var i = I[y] || [];
                            var t = (i[0] || {}).specId || '';
                            if (t !== h) {
                                var o = that.getOriginFrontSpecIdsMapSku();
                                var n = ((l || {})[t] || {}).skuId || '';
                                var r = [
                                    e(
                                        e({}, d[0]),
                                        {},
                                        {
                                            skuId: n,
                                            specList: i,
                                            specIdList: i.slice(0, 1).map((i) => i.specId)
                                        }
                                    )
                                ];
                                if (o && 1 === Object.keys(o).length) {
                                    (0, s.x)(r[0], Object.values(o)[0]);
                                }
                                that.s({
                                    'goodsInfo.skuList': r,
                                    'goodsInfo.skuInfoList': (0, s.cE)(r, {
                                        isModify: u
                                    }).skuInfoList
                                });
                            }
                        }
                    );
                }),
                GS() {
                    var {
                        goodsInfo: i,
                        goodsInfo: { specIdsMapSku: e, foreignGoodsId: o, skuList: a }
                    } = this;
                    t.J.cancel(129);
                    t.J.listen(129, (t) => {
                        var o = (0, s.b7)({
                            newGoodsInfo: t,
                            preSkuList: a,
                            specIdsMapSku: e
                        });
                        var n = (0, s.D)(o, i);
                        this.s(Object.keys(n).reduce((i, e) => ((i['goodsInfo.' + e] = n[e]), i), {}));
                    });
                    (0, t.O)({
                        url: t.L.addGoods,
                        params: {
                            foreign_goods_id: o
                        }
                    });
                },
                GT(i) {
                    var e = this.handleEditItemClick(i);
                    var {
                        goodsInfo: { needGoToMulSku: a, goodsMaterialType: n },
                        activityType: d,
                        isDeleteGoods: r,
                        commissionConfigType: l
                    } = this;
                    var u = d === t.cm.DISTRIBUTION_HELPER && l === o.C.FREE_PRICING;
                    if (e) {
                        var { editKey: c } = (0, t.g)(i);
                        a || r
                            ? this._GQ({
                                  editKey: c
                              })
                            : n !== s.h.SYNCHRONIZE || u || this.GS();
                    }
                },
                GU(i) {
                    if (this.handleEditItemClick(i)) {
                        var { editKey: e, addNew: s } = (0, t.g)(i);
                        this._GQ({
                            editKey: e,
                            addNew: s
                        });
                    }
                },
                appendVideoByUnique(i) {
                    var { url: e, localCover: s, tmpFilePath: o } = (0, t.g)(i);
                    this.s({
                        'goodsInfo.videoList': [
                            {
                                videoUrl: e,
                                localCover: s,
                                tmpFilePath: o
                            }
                        ]
                    });
                },
                handleDeleteVideo() {
                    this.s({
                        'goodsInfo.videoList': [],
                        isPlaying: false
                    });
                },
                queryCategory: (0, t._)(function () {
                    var that = this;
                    if (!that.isQueryCategory) {
                        that.isQueryCategory = true;
                        return (0, t.f)(that.$baseRequest(s.I).catch(t.e), function (t) {
                            that.isQueryCategory = false;
                            if (t && t.result) {
                                var { list: s = [] } = t.result;
                                var o = that.tabsInfo || [];
                                var a = {};
                                var d = (s || []).map((i) => {
                                    var t = i.isSysDefault ? '更多好货' : i.categoryName;
                                    var s = (0, n.t)(t);
                                    a[s] = true;
                                    return e(
                                        e({}, i),
                                        {},
                                        {
                                            categoryName: t
                                        }
                                    );
                                });
                                var r = o.filter((i) => !a[i.categoryKey]);
                                that.s({
                                    categoryList: r.concat(d)
                                });
                            }
                        });
                    }
                }),
                showCategory(i) {
                    if (this.handleEditItemClick(i)) {
                        this.s({
                            showChangeCategory: true
                        });
                    }
                },
                closeChangeCategoryModal() {
                    this.s({
                        showChangeCategory: false
                    });
                },
                changeCategory(i) {
                    this.s({
                        'goodsInfo.displayCategoryName': '',
                        'goodsInfo.categoryName': i.detail.categoryName
                    });
                },
                handleGoToImgMarkSet() {
                    var { galleryUrl: i, imageMark: e, goodsId: s } = this.goodsInfo || {};
                    var { collectionActivityNo: o } = this;
                    this.$click({
                        page_el_sn: 4333837
                    });
                    t.J.cancel(194);
                    t.J.trigger(194, {
                        goodsImg: i && i.length > 0 ? i[0].url : '',
                        imgMark: e,
                        collectionActivityNo: o,
                        goodsId: s
                    });
                    t.J.cancel(196);
                    t.J.listen(196, (i) => {
                        var { markInfo: e } = i;
                        this.s({
                            'goodsInfo.imageMark': e
                        });
                    });
                    (0, t.O)({
                        url: t.L.imgMarkSet
                    });
                },
                GV() {
                    this.$impr({
                        page_el_sn: 4333836
                    });
                },
                handleSelectBarClick(i) {
                    var { goodsInfo: e, EditKey: o, EditConfigKey: a, multiLimitBuyOptions: n } = this;
                    if (e.goodsConfig[o.multiLimitBuyIndex][a.canEdit]) {
                        var { editKey: d } = (0, t.g)(i);
                        this.s({
                            showItemCountPanel: true,
                            limitBuyValues: e[o.multiLimitBuyIndex]
                        });
                        if (-1 === this.goodsInfo[o.multiLimitBuyIndex].findIndex((i) => !!i)) {
                            this.s({
                                multiLimitBuyOptions: (0, s.r)(e, d, n)
                            });
                        }
                    } else {
                        var r = e.goodsConfig[o.multiLimitBuyIndex][a.disableMessage];
                        if (r) {
                            this.$showToast({
                                title: r
                            });
                        }
                    }
                },
                handleLimitBuyPickerColumnChange(i) {
                    var { column: e, value: o } = (0, t.g)(i);
                    var { multiLimitBuyOptions: a } = this;
                    if (0 === e) {
                        this.s({
                            multiLimitBuyOptions: (0, s.s)(a, o)
                        });
                    }
                },
                handleItemCountPanelClose() {
                    this.s({
                        showItemCountPanel: false
                    });
                },
                handleMultiLimitBuyOption(i) {
                    var { value: e, values: o } = (0, t.g)(i);
                    this.s({
                        limitBuyValues: o,
                        multiLimitBuyOptions: (0, s.s)(this.multiLimitBuyOptions, e)
                    });
                },
                handleLimitBuyCntChange(i) {
                    var { values: e } = (0, t.g)(i);
                    this.s({
                        limitBuyValues: e
                    });
                },
                handleLimitBuyConfirm() {
                    this.s(i(i({}, 'goodsInfo.' + s.E.multiLimitBuyIndex, this.limitBuyValues), 'showItemCountPanel', false));
                },
                GW(e) {
                    var { path: s, value: o } = (0, t.g)(e);
                    this.s(i({}, s, o));
                },
                gotoAddLabel(e) {
                    var that = this;
                    var { GOODS_TAGS_PATH: o } = this;
                    if (o) {
                        (this.handleEditItemClick && !this.handleEditItemClick(e)) ||
                            (t.J.cancel(101),
                            t.J.listen(101, function (e) {
                                var { labelList: t } = void 0 === e ? {} : e;
                                that.s(i({}, o, t));
                            }),
                            t.J.trigger(100, {
                                labelList: (0, t.dB)((0, t.k)(this, o) || [])
                            }),
                            (0, t.O)({
                                url: t.L.addLabel
                            }));
                    }
                },
                changeShowSelectCategoryPanel(i) {
                    var e = this.handleEditItemClick(i);
                    var { goodsInfo: t } = this;
                    t.isDroneRegulatedGoods
                        ? this.$showToast({
                              title: '该商品发布后不支持修改品类与基本信息'
                          })
                        : e &&
                          this.s({
                              showSelectCategoryPanel: true
                          });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/goodsEdit/goodsEdit.js'
    }
);
require('./packageCreate/pages/goodsEdit/goodsEdit.js');
