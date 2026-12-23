$gwx8_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_10 || [];
        function gz$gwx8_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'w_']);
                Z([3, 'tab-item']);
                Z([3, 'handleTabSelect']);
                Z([
                    a,
                    [3, 'a97 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'TAB']], [3, 'collection']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'TAB']], [3, 'collection']]);
                Z([3, '我的收藏']);
                Z(z[2]);
                Z(z[3]);
                Z([
                    a,
                    z[4][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'TAB']], [3, 'history']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'TAB']], [3, 'history']]);
                Z([3, '历史浏览']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [[6], [[7], [3, 'TAB']], [3, 'collection']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'collectionData']], [3, 'searchValue']],
                        [[6], [[6], [[7], [3, 'collectionData']], [3, 'listData']], [3, 'length']]
                    ],
                    [[6], [[7], [3, 'collectionData']], [3, 'hasMore']]
                ]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'searchBtn']]);
                Z([3, 'background-color: #ffffff;']);
                Z([3, 'E8']);
                Z([3, 'dic a9d']);
                Z([3, '搜索收藏的团购名称']);
                Z([3, 'color: #9c9c9c']);
                Z([[6], [[7], [3, 'collectionData']], [3, 'searchValue']]);
                Z([[6], [[6], [[7], [3, 'collectionData']], [3, 'listData']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[6], [[7], [3, 'collectionData']], [3, 'hasMore']]);
                Z([[6], [[7], [3, 'collectionData']], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '仅保留最近2000条收藏记录']);
                Z([1, 300]);
                Z([[6], [[7], [3, 'collectionData']], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'handleItemClick']);
                Z([3, 'E7']);
                Z([3, 'handleShare']);
                Z([3, 'ci']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'index']]);
                Z([3, 'collectionData.listData']);
                Z(z[35]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'REC_UNIVERSAL_SRC']], [1, 'view-history-collection']]);
                Z([[6], [[7], [3, 'collectionData']], [3, 'trackingData']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'collectionData']], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'collectionData']], [3, 'loading']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'collectionData']], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂无收藏']
                ]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'collectionData']], [3, 'searchValue']],
                    [1, 'search'],
                    [1, 'order']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [[6], [[7], [3, 'TAB']], [3, 'history']]
                ]);
                Z([[6], [[6], [[7], [3, 'historyData']], [3, 'listData']], [3, 'length']]);
                Z([3, 'dh8']);
                Z([
                    a,
                    [3, 'top: '],
                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                    [3, 'rpx; border-bottom: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showBarBorder']],
                        [1, '1px solid rgba(0,0,0,0.03)'],
                        [1, 'none']
                    ],
                    [3, ';']
                ]);
                Z([3, 't']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'managing']],
                        [1, '请选择要删除的记录'],
                        [1, '来逛逛足迹里的宝贝']
                    ]
                ]);
                Z([3, 'z']);
                Z([
                    [2, '!'],
                    [[7], [3, 'managing']]
                ]);
                Z([3, 'handleClear']);
                Z([3, 'btn']);
                Z([[6], [[7], [3, 'trackingData']], [3, 'clearBtn']]);
                Z([3, '清空']);
                Z([3, 'E5']);
                Z(z[54]);
                Z([[7], [3, 'managing']]);
                Z([3, '完成']);
                Z([[6], [[7], [3, 'trackingData']], [3, 'manageBtn']]);
                Z([3, '管理']);
                Z(z[22]);
                Z([[6], [[7], [3, 'historyData']], [3, 'hasMore']]);
                Z([[6], [[7], [3, 'historyData']], [3, 'loading']]);
                Z(z[25]);
                Z([3, '为您保留30天内的团浏览记录']);
                Z(z[27]);
                Z([[6], [[7], [3, 'historyData']], [3, 'listData']]);
                Z(z[29]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [[6], [[7], [3, 'dateMap']], [[6], [[7], [3, 'item']], [3, 'logDateStr']]]
                ]);
                Z([3, 'dh9']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'logDateStr']]]);
                Z([3, 'handleSelect']);
                Z([3, 'dh_']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z(z[59]);
                Z([3, 'r8']);
                Z([3, 'dh- a9d']);
                Z([[6], [[7], [3, 'selectActivityNoMap']], [[6], [[7], [3, 'item']], [3, 'activityNo']]]);
                Z(z[30]);
                Z(z[32]);
                Z(z[33]);
                Z(z[34]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'managing']],
                    [1, 'dib'],
                    [1, 'dia']
                ]);
                Z([3, 'historyData.listData']);
                Z([3, 'item']);
                Z([[7], [3, 'followTemplateData']]);
                Z([3, 'item-goods-pic']);
                Z([3, 'item-goods-list']);
                Z(z[38]);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([[7], [3, 'lockSubStatus']]);
                Z([[7], [3, 'lockSubStatusInited']]);
                Z([[7], [3, 'lockSubStatusVal']]);
                Z([[6], [[7], [3, 'REC_UNIVERSAL_SRC']], [3, 'view_history']]);
                Z([[6], [[7], [3, 'historyData']], [3, 'trackingData']]);
                Z(z[59]);
                Z([3, '138']);
                Z([3, 'did']);
                Z([3, 'ha']);
                Z([3, 'lj']);
                Z([3, '已选 ']);
                Z([a, [[7], [3, 'selectedNum']]]);
                Z([3, ' 个']);
                Z([3, 'E6']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [[7], [3, 'selectedNum']],
                        [1, ''],
                        [1, 'b']
                    ]
                ]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'deleteBtn']]);
                Z([3, '删除']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'historyData']], [3, 'hasMore']]
                ]);
                Z(z[42]);
                Z([3, '去首页逛逛吧~']);
                Z([3, '暂无历史浏览记录']);
                Z([3, 'order']);
                Z([3, '_wxModal']);
                Z([3, 'hideShare']);
                Z([[7], [3, 'showExternalLink']]);
                Z([[7], [3, 'shareRelateInfo']]);
                Z([[7], [3, 'shareInfo']]);
                Z([[7], [3, 'sharePanelShareTrackingInfo']]);
                Z([[7], [3, 'showShare']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_10 = true;
        var x = ['./packageCenter/pages/viewHistory/viewHistory.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_10_1();
            var lC2C = _n('r');
            _rz(z, lC2C, 'style', 0, e, s, gg);
            var tE2C = _n('el');
            tE2C.attr['usePlace'] = true;
            var eF2C = _n('v');
            _rz(z, eF2C, 'class', 1, e, s, gg);
            var bG2C = _n('v');
            _rz(z, bG2C, 'class', 2, e, s, gg);
            var oH2C = _mz(z, 'v', ['bind:tap', 3, 'class', 1, 'data-tab', 2], [], e, s, gg);
            var xI2C = _oz(z, 6, e, s, gg);
            _(oH2C, xI2C);
            _(bG2C, oH2C);
            _(eF2C, bG2C);
            var oJ2C = _n('v');
            _rz(z, oJ2C, 'class', 7, e, s, gg);
            var fK2C = _mz(z, 'v', ['bind:tap', 8, 'class', 1, 'data-tab', 2], [], e, s, gg);
            var cL2C = _oz(z, 11, e, s, gg);
            _(fK2C, cL2C);
            _(oJ2C, fK2C);
            _(eF2C, oJ2C);
            _(tE2C, eF2C);
            _(lC2C, tE2C);
            var aD2C = _v();
            _(lC2C, aD2C);
            if (_oz(z, 12, e, s, gg)) {
                aD2C.wxVkey = 1;
                var hM2C = _v();
                _(aD2C, hM2C);
                if (_oz(z, 13, e, s, gg)) {
                    hM2C.wxVkey = 1;
                    var cO2C = _mz(z, 'e', ['useNew', -1, 'log', 14], [], e, s, gg);
                    var oP2C = _mz(z, 'cq', ['backStyle', 15, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                    _(cO2C, oP2C);
                    _(hM2C, cO2C);
                }
                var oN2C = _v();
                _(aD2C, oN2C);
                if (_oz(z, 21, e, s, gg)) {
                    oN2C.wxVkey = 1;
                    var lQ2C = _mz(z, 's', ['bindloadMore', 22, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var aR2C = _v();
                    _(lQ2C, aR2C);
                    var tS2C = function (bU2C, eT2C, oV2C, gg) {
                        var oX2C = _mz(
                            z,
                            'h0',
                            [
                                'showVipTag',
                                -1,
                                'showHelpSellSelfGroup',
                                -1,
                                'showCollectBtn',
                                -1,
                                'noFollowerList',
                                -1,
                                'hadPromiseTag',
                                -1,
                                'enableFeedsHpV1G2',
                                -1,
                                'bind:onClick',
                                30,
                                'bind:onCollect',
                                1,
                                'bind:onShare',
                                2,
                                'bind:updateFeedsItemEvent',
                                3,
                                'canCreateModifyGroup',
                                4,
                                'data-index',
                                5,
                                'data-list-name',
                                6,
                                'index',
                                7,
                                'item',
                                8,
                                'recUniversalSrc',
                                9,
                                'trackingInfo',
                                10
                            ],
                            [],
                            bU2C,
                            eT2C,
                            gg
                        );
                        _(oV2C, oX2C);
                        return oV2C;
                    };
                    aR2C.wxXCkey = 4;
                    _2z(z, 28, tS2C, e, s, gg, aR2C, 'item', 'index', 'index');
                    _(oN2C, lQ2C);
                } else if (_oz(z, 41, e, s, gg)) {
                    oN2C.wxVkey = 2;
                    var fY2C = _n('v');
                    _rz(z, fY2C, 'class', 42, e, s, gg);
                    var cZ2C = _mz(z, 'bw', ['hintText', 43, 'type', 1], [], e, s, gg);
                    _(fY2C, cZ2C);
                    _(oN2C, fY2C);
                }
                hM2C.wxXCkey = 1;
                hM2C.wxXCkey = 3;
                oN2C.wxXCkey = 1;
                oN2C.wxXCkey = 3;
                oN2C.wxXCkey = 3;
            } else if (_oz(z, 45, e, s, gg)) {
                aD2C.wxVkey = 2;
                var h12C = _v();
                _(aD2C, h12C);
                if (_oz(z, 46, e, s, gg)) {
                    h12C.wxVkey = 1;
                    var c32C = _mz(z, 'v', ['class', 47, 'style', 1], [], e, s, gg);
                    var o42C = _n('v');
                    _rz(z, o42C, 'class', 49, e, s, gg);
                    var l52C = _oz(z, 50, e, s, gg);
                    _(o42C, l52C);
                    _(c32C, o42C);
                    var a62C = _n('v');
                    _rz(z, a62C, 'class', 51, e, s, gg);
                    var t72C = _v();
                    _(a62C, t72C);
                    if (_oz(z, 52, e, s, gg)) {
                        t72C.wxVkey = 1;
                        var e82C = _mz(z, 'v', ['bind:tap', 53, 'class', 1], [], e, s, gg);
                        var b92C = _mz(z, 'e', ['useNew', -1, 'log', 55], [], e, s, gg);
                        var o02C = _oz(z, 56, e, s, gg);
                        _(b92C, o02C);
                        _(e82C, b92C);
                        _(t72C, e82C);
                    }
                    var xA3C = _mz(z, 'v', ['bind:tap', 57, 'class', 1], [], e, s, gg);
                    var oB3C = _v();
                    _(xA3C, oB3C);
                    if (_oz(z, 59, e, s, gg)) {
                        oB3C.wxVkey = 1;
                        var fC3C = _n('text');
                        var cD3C = _oz(z, 60, e, s, gg);
                        _(fC3C, cD3C);
                        _(oB3C, fC3C);
                    } else {
                        oB3C.wxVkey = 2;
                        var hE3C = _mz(z, 'e', ['useNew', -1, 'log', 61], [], e, s, gg);
                        var oF3C = _oz(z, 62, e, s, gg);
                        _(hE3C, oF3C);
                        _(oB3C, hE3C);
                    }
                    oB3C.wxXCkey = 1;
                    oB3C.wxXCkey = 3;
                    _(a62C, xA3C);
                    t72C.wxXCkey = 1;
                    t72C.wxXCkey = 3;
                    _(c32C, a62C);
                    _(h12C, c32C);
                    var cG3C = _mz(z, 's', ['bindloadMore', 63, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var oH3C = _v();
                    _(cG3C, oH3C);
                    var lI3C = function (tK3C, aJ3C, eL3C, gg) {
                        var oN3C = _v();
                        _(eL3C, oN3C);
                        if (_oz(z, 71, tK3C, aJ3C, gg)) {
                            oN3C.wxVkey = 1;
                            var xO3C = _n('v');
                            _rz(z, xO3C, 'class', 72, tK3C, aJ3C, gg);
                            var oP3C = _oz(z, 73, tK3C, aJ3C, gg);
                            _(xO3C, oP3C);
                            _(oN3C, xO3C);
                        }
                        var fQ3C = _mz(z, 'v', ['bind:tap', 74, 'class', 1, 'data-activity-no', 2], [], tK3C, aJ3C, gg);
                        var cR3C = _v();
                        _(fQ3C, cR3C);
                        if (_oz(z, 77, tK3C, aJ3C, gg)) {
                            cR3C.wxVkey = 1;
                            var hS3C = _mz(z, 'm', ['class', 78, 'exClsUnselectedIconClass', 1, 'select', 2], [], tK3C, aJ3C, gg);
                            _(cR3C, hS3C);
                        }
                        var oT3C = _mz(
                            z,
                            'h0',
                            [
                                'showVipTag',
                                -1,
                                'showSubscribe',
                                -1,
                                'showHelpSellSelfGroup',
                                -1,
                                'noFollowerList',
                                -1,
                                'enableFeedsHpV1G2',
                                -1,
                                'hadPromiseTag',
                                -1,
                                'bind:onClick',
                                81,
                                'bind:onShare',
                                1,
                                'bind:updateFeedsItemEvent',
                                2,
                                'canCreateModifyGroup',
                                3,
                                'class',
                                4,
                                'data-list-name',
                                5,
                                'externalClass',
                                6,
                                'followTemplateData',
                                7,
                                'goodsItemClass',
                                8,
                                'goodsListClass',
                                9,
                                'item',
                                10,
                                'locationSubscribeMessage',
                                11,
                                'lockSubStatus',
                                12,
                                'lockSubStatusInited',
                                13,
                                'lockSubStatusVal',
                                14,
                                'recUniversalSrc',
                                15,
                                'trackingInfo',
                                16
                            ],
                            [],
                            tK3C,
                            aJ3C,
                            gg
                        );
                        _(fQ3C, oT3C);
                        cR3C.wxXCkey = 1;
                        cR3C.wxXCkey = 3;
                        _(eL3C, fQ3C);
                        oN3C.wxXCkey = 1;
                        return eL3C;
                    };
                    oH3C.wxXCkey = 4;
                    _2z(z, 69, lI3C, e, s, gg, oH3C, 'item', 'index', 'index');
                    _(h12C, cG3C);
                    var o22C = _v();
                    _(h12C, o22C);
                    if (_oz(z, 98, e, s, gg)) {
                        o22C.wxVkey = 1;
                        var cU3C = _n('t');
                        _rz(z, cU3C, 'deltaHeight', 99, e, s, gg);
                        _(o22C, cU3C);
                        var oV3C = _n('v');
                        _rz(z, oV3C, 'class', 100, e, s, gg);
                        var lW3C = _n('v');
                        _rz(z, lW3C, 'class', 101, e, s, gg);
                        var aX3C = _n('v');
                        _rz(z, aX3C, 'class', 102, e, s, gg);
                        var tY3C = _oz(z, 103, e, s, gg);
                        _(aX3C, tY3C);
                        var eZ3C = _n('text');
                        var b13C = _oz(z, 104, e, s, gg);
                        _(eZ3C, b13C);
                        _(aX3C, eZ3C);
                        var o23C = _oz(z, 105, e, s, gg);
                        _(aX3C, o23C);
                        _(lW3C, aX3C);
                        var x33C = _mz(z, 'v', ['bind:tap', 106, 'class', 1], [], e, s, gg);
                        var o43C = _mz(z, 'e', ['useNew', -1, 'log', 108], [], e, s, gg);
                        var f53C = _oz(z, 109, e, s, gg);
                        _(o43C, f53C);
                        _(x33C, o43C);
                        _(lW3C, x33C);
                        _(oV3C, lW3C);
                        var c63C = _n('t');
                        _(oV3C, c63C);
                        _(o22C, oV3C);
                    }
                    o22C.wxXCkey = 1;
                    o22C.wxXCkey = 3;
                } else if (_oz(z, 110, e, s, gg)) {
                    h12C.wxVkey = 2;
                    var h73C = _n('v');
                    _rz(z, h73C, 'class', 111, e, s, gg);
                    var o83C = _mz(z, 'bw', ['content', 112, 'title', 1, 'type', 2], [], e, s, gg);
                    _(h73C, o83C);
                    _(h12C, h73C);
                }
                h12C.wxXCkey = 1;
                h12C.wxXCkey = 3;
                h12C.wxXCkey = 3;
            }
            var c93C = _n('an');
            _rz(z, c93C, 'id', 115, e, s, gg);
            _(lC2C, c93C);
            var o03C = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'bind:close', 116, 'externalLink', 1, 'relateInfo', 2, 'shareInfo', 3, 'shareTrackingInfo', 4, 'show', 5],
                [],
                e,
                s,
                gg
            );
            _(lC2C, o03C);
            aD2C.wxXCkey = 1;
            aD2C.wxXCkey = 3;
            aD2C.wxXCkey = 3;
            _(r, lC2C);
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
                g = '$gwx8_XC_10';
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
    $gwx8_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/viewHistory/viewHistory.wxml'] = [$gwx8_XC_10, './packageCenter/pages/viewHistory/viewHistory.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/viewHistory/viewHistory.wxml'] = $gwx8_XC_10('./packageCenter/pages/viewHistory/viewHistory.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/viewHistory/viewHistory.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'w_{display:flex;left:50%;position:absolute;transform:translateX(-50%)}\n.',
            [1],
            'w_ .',
            [1],
            'tab-item{flex:1}\n.',
            [1],
            'w_ .',
            [1],
            'a97{color:#58595b;display:flex;flex-direction:column;font-size:',
            [0, 32],
            ';height:',
            [0, 78],
            ';justify-content:center;line-height:',
            [0, 64],
            ';margin:0 ',
            [0, 20],
            '}\n.',
            [1],
            'w_ .',
            [1],
            'a97::after{content:"";height:',
            [0, 4],
            ';margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'w_ .',
            [1],
            'a97.',
            [1],
            'lz{color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            'w_ .',
            [1],
            'a97.',
            [1],
            'lz::after{background-color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'dh8{align-items:center;background-color:#fff;display:flex;height:',
            [0, 96],
            ';justify-content:space-between;line-height:1;padding:0 ',
            [0, 24],
            ';position:-webkit-sticky;position:sticky;width:100%;z-index:10}\n.',
            [1],
            'dh8 .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'dh8 .',
            [1],
            'z{display:flex}\n.',
            [1],
            'dh8 .',
            [1],
            'z .',
            [1],
            'btn{margin-left:',
            [0, 40],
            '}\n.',
            [1],
            'dh8 .',
            [1],
            'z .',
            [1],
            'btn:first-child{margin-left:0}\n.',
            [1],
            'dh8 .',
            [1],
            'z .',
            [1],
            'btn{color:#58595b;font-size:',
            [0, 28],
            ';position:relative}\n.',
            [1],
            'dh8 .',
            [1],
            'z .',
            [1],
            'btn::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 20],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'dh9{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' ',
            [0, 16],
            '}\n.',
            [1],
            'dh_{display:flex}\n.',
            [1],
            'dh_ .',
            [1],
            'r8{flex-shrink:0;padding:',
            [0, 54],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'dh_ .',
            [1],
            'dh-.',
            [1],
            'a9d{background-color:initial}\n.',
            [1],
            'dh_ .',
            [1],
            'dia{flex-grow:1}\n.',
            [1],
            'dh_ .',
            [1],
            'dia .',
            [1],
            'item{margin:0 auto}\n.',
            [1],
            'dh_ .',
            [1],
            'dib .',
            [1],
            'item{margin:0;width:',
            [0, 642],
            '}\n.',
            [1],
            'dh_ + .',
            [1],
            'dh_{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'dic.',
            [1],
            'a9d{margin:',
            [0, 16],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'did{background-color:#fff;bottom:0;left:0;position:fixed;width:100%;z-index:10}\n.',
            [1],
            'ha{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 24],
            '}\n.',
            [1],
            'ha .',
            [1],
            'lj{color:#58595b;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'ha .',
            [1],
            'lj wx-text{color:#07c160}\n.',
            [1],
            'ha .',
            [1],
            'btn{background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 456],
            '}\n.',
            [1],
            'ha .',
            [1],
            'btn.',
            [1],
            'b{opacity:.3}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/viewHistory/viewHistory.wxss:1:1643)',
        {
            path: './packageCenter/pages/viewHistory/viewHistory.wxss'
        }
    );
}
