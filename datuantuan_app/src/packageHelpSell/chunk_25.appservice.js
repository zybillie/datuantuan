$gwx19_XC_18 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_18 || [];
        function gz$gwx19_XC_18_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_18_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'tabBarList']]);
                Z([3, 'tabKey']);
                Z([3, 'changeTab']);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [
                            [2, '=='],
                            [[6], [[7], [3, 'item']], [3, 'tabKey']],
                            [[7], [3, 'selectTabKey']]
                        ],
                        [1, 'a1g'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'tabKey']]);
                Z([
                    a,
                    [[6], [[7], [3, 'item']], [3, 'style']],
                    [
                        [2, '?:'],
                        [
                            [2, '=='],
                            [[6], [[7], [3, 'item']], [3, 'tabKey']],
                            [[7], [3, 'selectTabKey']]
                        ],
                        [[6], [[7], [3, 'item']], [3, 'activeStyle']],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z([[6], [[7], [3, 'item']], [3, 'iconStyle']]);
                Z(z[7]);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_18_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_1;
        }
        function gz$gwx19_XC_18_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_18_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_18_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_2;
        }
        function gz$gwx19_XC_18_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_18_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hsg']);
                Z([3, 'fj']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'displayImageList']], [1, 0]], [3, 'picUrl']],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'feedGoodsList']], [1, 0]], [3, 'goodsCover']]
                    ],
                    [[7], [3, 'DEFAULT_GOODS_IMGS']]
                ]);
                Z([3, 'right hsi']);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'goodsMinPriceYuan']],
                    [[6], [[7], [3, 'item']], [3, 'goodsMaxPriceYuan']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'noFollow']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'participateCount']]
                ]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'followerList']], [3, 'length']]);
                Z([3, 'followIndex']);
                Z([3, 'followerInfo']);
                Z([[6], [[7], [3, 'item']], [3, 'followerList']]);
                Z([
                    [2, '<'],
                    [[7], [3, 'followIndex']],
                    [1, 3]
                ]);
                Z([3, 'a5o']);
                Z([[6], [[7], [3, 'followerInfo']], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_18_3);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_3;
        }
        function gz$gwx19_XC_18_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_18_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleHome']);
                Z([3, '返回上一页']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isB']],
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '编辑主页'],
                        [1, '创建主页']
                    ],
                    [1, '精选优质供货团长']
                ]);
                Z([3, 'gk']);
                Z([a, [3, 'top: '], [[6], [[6], [[7], [3, '$appData']], [3, 'headerInfo']], [3, 'navBarHeight']], [3, 'px;']]);
                Z([[7], [3, 'isB']]);
                Z([3, '1']);
                Z([[7], [3, 'stepsList']]);
                Z([3, 'handleManageCategory']);
                Z([3, 'bko']);
                Z([3, 'wx/8141.png']);
                Z([3, 'd7e']);
                Z([1, false]);
                Z([3, 'wx/3339.png']);
                Z([3, 'eqv']);
                Z(z[13]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isB']]
                ]);
                Z([3, 'handleSearch']);
                Z([3, 'aea']);
                Z([3, '搜索团长名称']);
                Z([3, 'color: #9C9C9C']);
                Z([[6], [[7], [3, 'filterTabList']], [3, 'length']]);
                Z([
                    [9],
                    [[9], [[8], 'tabBarList', [[7], [3, 'tabBarList']]], [[8], 'selectTabKey', [[7], [3, 'selectTabKey']]]],
                    [
                        [8],
                        'style',
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, 'padding-bottom: '],
                                [
                                    [2, '+'],
                                    [1, 468],
                                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']]
                                ]
                            ],
                            [1, 'rpx']
                        ]
                    ]
                ]);
                Z([3, 'multiTabList']);
                Z([3, 'a61']);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [9],
                                [[8], 'tabGoodsList', [[7], [3, 'tabGoodsList']]],
                                [
                                    [8],
                                    'canSelect',
                                    [
                                        [2, '!'],
                                        [[7], [3, 'b2c']]
                                    ]
                                ]
                            ],
                            [
                                [8],
                                'showSelect',
                                [
                                    [2, '!'],
                                    [[7], [3, 'isB']]
                                ]
                            ]
                        ],
                        [[8], 'selectMap', [[7], [3, 'selectMap']]]
                    ],
                    [[8], 'isB', [[7], [3, 'isB']]]
                ]);
                Z([3, 'multiGoodsList']);
                Z([3, '230']);
                Z([3, 'ha']);
                Z(z[6]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'bh1']);
                Z([3, 'showPreviewDialog']);
                Z([3, 'wx/b945.png']);
                Z([3, 'eqy']);
                Z(z[13]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isB']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'b2c']]
                    ]
                ]);
                Z([3, 'jr']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'isB']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'b2c']]
                        ]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[7], [3, 'showSelectAll']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'selectTabKey']],
                                [[7], [3, 'AllTabKey']]
                            ]
                        ],
                        [
                            [2, '&&'],
                            [
                                [2, '!=='],
                                [[7], [3, 'selectTabKey']],
                                [[7], [3, 'AllTabKey']]
                            ],
                            [
                                [2, '||'],
                                [
                                    [2, '||'],
                                    [[6], [[7], [3, 'tabGoodsList']], [3, 'loading']],
                                    [[6], [[7], [3, 'tabGoodsList']], [3, 'hasMore']]
                                ],
                                [[6], [[7], [3, 'tabGoodsList']], [3, 'loadMoreError']]
                            ]
                        ]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [[7], [3, 'isB']],
                        [[7], [3, 'b2c']]
                    ],
                    [1, ''],
                    [1, 'handleSelectAll']
                ]);
                Z([3, 'c3w']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isB']],
                    [[7], [3, 'b2c']]
                ]);
                Z([[7], [3, 'isSelectAll']]);
                Z([[7], [3, 'showAddCategory']]);
                Z([3, 'handleAddCategory']);
                Z(z[31]);
                Z([3, 'showAddCategory']);
                Z(z[31]);
                Z(z[33]);
                Z([[7], [3, 'showPreviewDialog']]);
                Z([3, '效果预览']);
                Z([3, 'eqa']);
                Z([3, 'body']);
                Z(z[31]);
                Z(z[33]);
                Z([3, '我知道了']);
                Z(z[31]);
                Z([3, 'inviteSuccessPanelInfo.show']);
                Z([[6], [[7], [3, 'inviteSuccessPanelInfo']], [3, 'show']]);
                Z([3, ' ']);
                Z([3, 'eq1']);
                Z([3, 'eq2']);
                Z(z[53]);
                Z([3, 'eq3']);
                Z([[6], [[7], [3, 'hasAcceptActivityList']], [3, 'length']]);
                Z([[7], [3, 'hasAcceptActivityList']]);
                Z([3, 'W']);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'noFollow']]);
                Z([3, '申请审核中，请耐心等待']);
                Z([3, 'order']);
                Z([[7], [3, 'showSupplyLimitModal']]);
                Z([3, 'C']);
                Z([[7], [3, 'cntLimit']]);
                Z([[7], [3, 'supplyCnt']]);
                Z([[7], [3, 'pageSn']]);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'hideAuthSignProtocol']);
                Z([3, 'X']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_18_4);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_18_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_18 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_18 = true;
        var x = [
            './packageHelpSell/c/r/a.wxml',
            './packageHelpSell/pages/helpSellCircleCenter/a/a.wxml',
            './packageHelpSell/pages/helpSellCircleCenter/b/a.wxml',
            './packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.wxml',
            '../../c/m/a.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_18_1();
            var oRT = _v();
            _(r, oRT);
            var xST = function (fUT, oTT, cVT, gg) {
                var oXT = _mz(z, 'v', ['bindtap', 2, 'class', 1, 'data-index', 2, 'data-tab', 3, 'style', 4], [], fUT, oTT, gg);
                var cYT = _v();
                _(oXT, cYT);
                if (_oz(z, 7, fUT, oTT, gg)) {
                    cYT.wxVkey = 1;
                    var oZT = _mz(z, 'a', ['externalStyle', 8, 'src', 1, 'webp', 2], [], fUT, oTT, gg);
                    _(cYT, oZT);
                }
                cYT.wxXCkey = 1;
                cYT.wxXCkey = 3;
                _(cVT, oXT);
                return cVT;
            };
            oRT.wxXCkey = 4;
            _2z(z, 0, xST, e, s, gg, oRT, 'item', 'index', 'tabKey');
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
            var z = gz$gwx19_XC_18_2();
            var a2T = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            _(r, a2T);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_18_3();
            var e4T = _n('v');
            _rz(z, e4T, 'class', 0, e, s, gg);
            var b5T = _mz(z, 'g', ['externalClass', 1, 'mode', 1, 'src', 2], [], e, s, gg);
            _(e4T, b5T);
            var o6T = _n('v');
            _rz(z, o6T, 'class', 4, e, s, gg);
            var x7T = _v();
            _(o6T, x7T);
            if (_oz(z, 5, e, s, gg)) {
                x7T.wxVkey = 1;
            }
            var o8T = _v();
            _(o6T, o8T);
            if (_oz(z, 6, e, s, gg)) {
                o8T.wxVkey = 1;
                var f9T = _v();
                _(o8T, f9T);
                if (_oz(z, 7, e, s, gg)) {
                    f9T.wxVkey = 1;
                    var c0T = _v();
                    _(f9T, c0T);
                    var hAU = function (cCU, oBU, oDU, gg) {
                        var aFU = _v();
                        _(oDU, aFU);
                        if (_oz(z, 11, cCU, oBU, gg)) {
                            aFU.wxVkey = 1;
                            var tGU = _mz(z, 'j', ['externalClass', 12, 'src', 1], [], cCU, oBU, gg);
                            _(aFU, tGU);
                        }
                        aFU.wxXCkey = 1;
                        aFU.wxXCkey = 3;
                        return oDU;
                    };
                    c0T.wxXCkey = 4;
                    _2z(z, 10, hAU, e, s, gg, c0T, 'followerInfo', 'followIndex', '');
                }
                f9T.wxXCkey = 1;
                f9T.wxXCkey = 3;
            }
            x7T.wxXCkey = 1;
            o8T.wxXCkey = 1;
            o8T.wxXCkey = 3;
            _(e4T, o6T);
            _(r, e4T);
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_18_4();
            var bIU = _n('r');
            _rz(z, bIU, 'style', 0, e, s, gg);
            var oJU = e_[x[3]].i;
            _ai(oJU, x[4], e_, x[3], 2, 2);
            var cNU = _mz(z, 'el', ['customHomeHandle', -1, 'usePlace', -1, 'bind:home', 1, 'customHomeText', 1, 'title', 2], [], e, s, gg);
            _(bIU, cNU);
            var hOU = _mz(z, 'v', ['class', 4, 'style', 1], [], e, s, gg);
            var oPU = _v();
            _(hOU, oPU);
            if (_oz(z, 6, e, s, gg)) {
                oPU.wxVkey = 1;
                var lSU = _mz(z, 'n9', ['current', 7, 'list', 1], [], e, s, gg);
                _(oPU, lSU);
                var aTU = _mz(z, 'v', ['bindtap', 9, 'class', 1], [], e, s, gg);
                var tUU = _mz(z, 'a', ['src', 11, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(aTU, tUU);
                var eVU = _mz(z, 'a', ['src', 14, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(aTU, eVU);
                _(oPU, aTU);
            }
            var cQU = _v();
            _(hOU, cQU);
            if (_oz(z, 17, e, s, gg)) {
                cQU.wxVkey = 1;
                var bWU = _mz(z, 'eg', ['bind:onSearch', 18, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
                _(cQU, bWU);
            }
            var oRU = _v();
            _(hOU, oRU);
            if (_oz(z, 22, e, s, gg)) {
                oRU.wxVkey = 1;
            }
            var oXU = _v();
            _(hOU, oXU);
            var xYU = _oz(z, 24, e, s, gg);
            var oZU = _gd(x[3], xYU, e_, d_);
            if (oZU) {
                var f1U = _1z(z, 23, e, s, gg) || {};
                var cur_globalf = gg.f;
                oXU.wxXCkey = 3;
                oZU(f1U, f1U, oXU, gg);
                gg.f = cur_globalf;
            } else {
                _w(xYU, x[3], 4, 802);
            }
            oPU.wxXCkey = 1;
            oPU.wxXCkey = 3;
            cQU.wxXCkey = 1;
            cQU.wxXCkey = 3;
            oRU.wxXCkey = 1;
            _(bIU, hOU);
            var c2U = _n('v');
            _rz(z, c2U, 'class', 25, e, s, gg);
            var h3U = _v();
            _(c2U, h3U);
            var o4U = _oz(z, 27, e, s, gg);
            var c5U = _gd(x[3], o4U, e_, d_);
            if (c5U) {
                var o6U = _1z(z, 26, e, s, gg) || {};
                var cur_globalf = gg.f;
                h3U.wxXCkey = 3;
                c5U(o6U, o6U, h3U, gg);
                gg.f = cur_globalf;
            } else {
                _w(o4U, x[3], 6, 30);
            }
            var l7U = _n('t');
            _rz(z, l7U, 'deltaHeight', 28, e, s, gg);
            _(c2U, l7U);
            _(bIU, c2U);
            var a8U = _n('v');
            _rz(z, a8U, 'class', 29, e, s, gg);
            var t9U = _v();
            _(a8U, t9U);
            if (_oz(z, 30, e, s, gg)) {
                t9U.wxVkey = 1;
                var e0U = _mz(z, 'v', ['bindtap', 31, 'class', 1, 'data-path', 2], [], e, s, gg);
                var bAV = _mz(z, 'a', ['src', 34, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(e0U, bAV);
                _(t9U, e0U);
            } else {
                t9U.wxVkey = 2;
                var oBV = _v();
                _(t9U, oBV);
                if (_oz(z, 37, e, s, gg)) {
                    oBV.wxVkey = 1;
                }
                var xCV = _n('v');
                _rz(z, xCV, 'class', 38, e, s, gg);
                var oDV = _v();
                _(xCV, oDV);
                if (_oz(z, 39, e, s, gg)) {
                    oDV.wxVkey = 1;
                } else {
                    oDV.wxVkey = 2;
                    var fEV = _mz(z, 'v', ['catchtap', 40, 'class', 1], [], e, s, gg);
                    var cFV = _mz(z, 'm', ['disabled', 42, 'select', 1], [], e, s, gg);
                    _(fEV, cFV);
                    _(oDV, fEV);
                }
                oDV.wxXCkey = 1;
                oDV.wxXCkey = 3;
                _(t9U, xCV);
                oBV.wxXCkey = 1;
            }
            var hGV = _n('t');
            _(a8U, hGV);
            t9U.wxXCkey = 1;
            t9U.wxXCkey = 3;
            t9U.wxXCkey = 3;
            _(bIU, a8U);
            var xKU = _v();
            _(bIU, xKU);
            if (_oz(z, 44, e, s, gg)) {
                xKU.wxVkey = 1;
                var oHV = _mz(z, 'la', ['bind:add', 45, 'bind:close', 1, 'data-path', 2], [], e, s, gg);
                _(xKU, oHV);
            }
            var cIV = _mz(z, 'p', ['bind:close', 48, 'data-path', 1, 'show', 2, 'title', 3], [], e, s, gg);
            var oJV = _mz(z, 'v', ['class', 52, 'slot', 1], [], e, s, gg);
            var lKV = _mz(z, 'hw', ['bind:confirm', 54, 'data-path', 1, 'okText', 2], [], e, s, gg);
            _(oJV, lKV);
            _(cIV, oJV);
            _(bIU, cIV);
            var aLV = _mz(z, 'p', ['bind:close', 57, 'data-path', 1, 'show', 2, 'title', 3, 'titleClass', 4], [], e, s, gg);
            var tMV = _mz(z, 'v', ['class', 62, 'slot', 1], [], e, s, gg);
            var eNV = _n('m');
            eNV.attr['select'] = true;
            _(tMV, eNV);
            var bOV = _n('v');
            _rz(z, bOV, 'class', 64, e, s, gg);
            var oPV = _v();
            _(bOV, oPV);
            if (_oz(z, 65, e, s, gg)) {
                oPV.wxVkey = 1;
                var xQV = _v();
                _(oPV, xQV);
                var oRV = function (cTV, fSV, hUV, gg) {
                    var cWV = _mz(z, 'n_', ['bind:onShowAuthSignProtocol', 67, 'item', 1, 'noFollow', 2], [], cTV, fSV, gg);
                    _(hUV, cWV);
                    return hUV;
                };
                xQV.wxXCkey = 4;
                _2z(z, 66, oRV, e, s, gg, xQV, 'item', 'index', '');
            } else {
                oPV.wxVkey = 2;
                var oXV = _mz(z, 'bw', ['hintText', 70, 'type', 1], [], e, s, gg);
                _(oPV, oXV);
            }
            oPV.wxXCkey = 1;
            oPV.wxXCkey = 3;
            oPV.wxXCkey = 3;
            _(tMV, bOV);
            var lYV = _n('t');
            _(tMV, lYV);
            _(aLV, tMV);
            _(bIU, aLV);
            var oLU = _v();
            _(bIU, oLU);
            if (_oz(z, 72, e, s, gg)) {
                oLU.wxVkey = 1;
                var aZV = _mz(z, 'd', ['bind:close', 73, 'cntLimitNum', 1, 'supplyCntNum', 2], [], e, s, gg);
                _(oLU, aZV);
            }
            var t1V = _n('e7');
            _rz(z, t1V, 'pageSn', 76, e, s, gg);
            _(bIU, t1V);
            var fMU = _v();
            _(bIU, fMU);
            if (_oz(z, 77, e, s, gg)) {
                fMU.wxVkey = 1;
                var e2V = _mz(z, 'a1', ['bind:close', 78, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(fMU, e2V);
            }
            xKU.wxXCkey = 1;
            xKU.wxXCkey = 3;
            oLU.wxXCkey = 1;
            oLU.wxXCkey = 3;
            fMU.wxXCkey = 1;
            fMU.wxXCkey = 3;
            oJU.pop();
            _(r, bIU);
            return r;
        };
        e_[x[3]] = {
            f: m3,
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
                g = '$gwx19_XC_18';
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
    $gwx19_XC_18();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/r/a.wxml'] = [$gwx19_XC_18, './packageHelpSell/c/r/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/r/a.wxml'] = $gwx19_XC_18('./packageHelpSell/c/r/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellCircleCenter/a/a.wxml'] = [$gwx19_XC_18, './packageHelpSell/pages/helpSellCircleCenter/a/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellCircleCenter/a/a.wxml'] = $gwx19_XC_18('./packageHelpSell/pages/helpSellCircleCenter/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellCircleCenter/b/a.wxml'] = [$gwx19_XC_18, './packageHelpSell/pages/helpSellCircleCenter/b/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellCircleCenter/b/a.wxml'] = $gwx19_XC_18('./packageHelpSell/pages/helpSellCircleCenter/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.wxml'] = [
        $gwx19_XC_18,
        './packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.wxml'] = $gwx19_XC_18('./packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.wxml');
}
__wxRoute = 'packageHelpSell/c/r/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/r/a.js';
define(
    'packageHelpSell/c/r/a.js',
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

        var a = require('../../../c');
        (0, a.p)({
            p: {
                tabBarList: [4, []],
                selectTabKey: [0, ''],
                style: [0, '']
            },
            m: {
                changeTab(e) {
                    var { tab: t, index: b } = (0, a.g)(e);
                    this.t('onChangeTab', {
                        tab: t,
                        index: b
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/r/a.js'
    }
);
require('./packageHelpSell/c/r/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellCircleCenter/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellCircleCenter/a/a.js';
define(
    'packageHelpSell/pages/helpSellCircleCenter/a/a.js',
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

        var e = require('../../../$/az');
        var a = require('../../../../c');
        require('../../../../n/bh/a');
        (0, a.p)({
            p: {
                categoryName: [0, '']
            },
            d: {
                focus: true
            },
            m: {
                close() {
                    this.t('close');
                },
                changeCategory(a) {
                    for (var t = (a.detail.value || '').trim(); t.length > 10; ) {
                        var r = (0, e.g)(t, 11);
                        t = (0, e.g)(t, r.length - 1).join('');
                    }
                    this.s({
                        categoryName: t
                    });
                },
                addCategory() {
                    var { categoryName: e } = this;
                    if (e) {
                        if (e.length > 10) {
                            (0, a.h)({
                                title: '分组名称不能大于10个字',
                                icon: 'none'
                            });
                        } else {
                            this.t('add', {
                                value: e
                            });
                        }
                    } else {
                        (0, a.h)({
                            title: '请输入分组名称',
                            icon: 'none'
                        });
                    }
                },
                handleInputClear() {
                    this.s({
                        categoryName: '',
                        focus: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellCircleCenter/a/a.js'
    }
);
require('./packageHelpSell/pages/helpSellCircleCenter/a/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellCircleCenter/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellCircleCenter/b/a.js';
define(
    'packageHelpSell/pages/helpSellCircleCenter/b/a.js',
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

        var r = require('../../../../c');
        (0, r.p)({
            b: [r.dQ],
            p: {
                item: [3, {}],
                noFollow: [2, false]
            },
            d: {
                DEFAULT_GOODS_IMGS: r.ar
            },
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellCircleCenter/b/a.js'
    }
);
require('./packageHelpSell/pages/helpSellCircleCenter/b/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.js';
define(
    'packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var s = require('../../$/a5');
        var i = require('../../c');
        var l = require('../../$/ac');
        var r = require('../../$/ld');
        var o = require('../../$/lc');
        class n extends a.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gateway/rec_help_sell/hsell_circle',
                            method: 'POST',
                            $s: true,
                            $c: true,
                            $e: true
                        },
                        t
                    ),
                    useListId: true,
                    key: 'userNo',
                    name: 'HelpSellCircleModel'
                });
                this.alreadyApplyCnt = 0;
                this.applyCntMax = 200;
            }
            formatList(t) {
                this.alreadyApplyCnt = t.alreadyApplyCnt || 0;
                this.applyCntMax = t.applyCntMax || 0;
                return t.hsellCircleVolist.map((t) => (0, i.a2)(t));
            }
        }
        var c = 'default';
        var h = [
            {
                value: '全部',
                tabKey: c
            }
        ];
        var d = {
            data: {
                tabGoodsList: {
                    tabKey: 'default',
                    list: [],
                    hasMore: true,
                    loading: false,
                    loadMoreError: false
                },
                tabBarList: h,
                AllTabKey: c,
                selectTabKey: c,
                selectCount: 0,
                alreadyApplyCnt: 0,
                disableSelect: false,
                canApplyNum: 200,
                isSelectAll: false,
                showSelectAll: false,
                userNoList: [],
                noLimitSelect: false,
                applyCntMax: 0,
                selectMap: {},
                filterTabList: [],
                showHideData: false
            },
            model: void 0,
            mixins: [l.a],
            loadData: (0, a._)(function () {
                var that = this;
                var e = that.getModel();
                that.$showLoading();
                that.setData({
                    'tabGoodsList.hasMore': true,
                    'tabGoodsList.loading': true,
                    'tabGoodsList.loadMoreError': false
                });
                return (0, a.f)(
                    e
                        .getNextPage()
                        .then((a) => {
                            var { abort: s, list: i, isFirstPage: l, hasMore: r } = a;
                            if (!s) {
                                var { tabGoodsList: o } = that;
                                that.setData({
                                    'tabGoodsList.hasMore': r,
                                    'tabGoodsList.loading': false,
                                    'tabGoodsList.list': l ? i : o.list.concat(i),
                                    alreadyApplyCnt: e.alreadyApplyCnt,
                                    applyCntMax: e.applyCntMax,
                                    canApplyNum: e.applyCntMax - e.alreadyApplyCnt
                                });
                            }
                        })
                        .catch(
                            (0, a._)(function (e) {
                                var s = false;
                                var { errorCode: i, errorMsg: l } = e || {};
                                return (0, a.d)(
                                    function () {
                                        if (390003 === i) {
                                            that.$hideLoading();
                                            return (0, a.f)(
                                                (0, a.aj)({
                                                    title: l
                                                }),
                                                function () {
                                                    (0, a.bk)({
                                                        url: a.L.index
                                                    });
                                                    s = true;
                                                }
                                            );
                                        }
                                    },
                                    function (e) {
                                        if (s) {
                                            return e;
                                        }
                                        that.setData({
                                            'tabGoodsList.hasMore': false,
                                            'tabGoodsList.loading': false,
                                            'tabGoodsList.loadMoreError': true
                                        });
                                    }
                                );
                            })
                        ),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            queryAllGroupNo() {
                this.$baseRequest({
                    url: '/api/ktt_gateway/rec_help_sell/hsell_circle/query_apply',
                    method: 'POST',
                    $c: true,
                    data: {
                        ticket: this.$query.ticket_info || '',
                        filter_type_list: this.filterTabList.filter((t) => t.isActive).map((t) => t.type)
                    }
                }).then((t) => {
                    var {
                        result: { userNoList: e }
                    } = t;
                    this.setData({
                        userNoList: e,
                        showSelectAll: true
                    });
                });
            },
            updateTabBarList(t) {
                this.setData({
                    tabBarList: h.concat(t)
                });
                if (this.tabBarList.every((t) => (null == t ? void 0 : t.tabKey) !== this.selectTabKey)) {
                    this._handleChangeTab(c);
                }
            },
            handleSelectAll() {
                var { isSelectAll: t, selectTabKey: e, AllTabKey: a, userNoList: s, tabGoodsList: i } = this;
                var l = !t;
                this.setData({
                    isSelectAll: l
                });
                e === a
                    ? l
                        ? this._selectAll(l, s)
                        : this.reset()
                    : this._selectAll(
                          l,
                          i.list.filter((t) => !t.isHelpSell).map((t) => t.userNo)
                      );
            },
            getModel() {
                this.model ||
                    (this.model = new n({
                        data: {
                            sortType: 0,
                            groupId: 0,
                            ticket: this.$query.ticket_info || '',
                            filterTypeList: [],
                            is_edit: this.showHideData
                        }
                    }));
                return this.model;
            },
            getSelectUserNoList() {
                var { selectMap: t } = this;
                return Object.keys(t).filter((e) => t[e]);
            },
            _selectAll(t, a) {
                var { selectMap: s, canApplyNum: i, canSupplyCnt: l, selectCount: r } = this;
                var o = e({}, s);
                var n = Math.min(i, l);
                var c = Math.max(n - r, 0);
                if (t) {
                    var h = a.filter((t) => !o[t]);
                    var d = h.slice(0, c);
                    if (h.length > c) {
                        this.$showToast({
                            title: '当前最多可申请供货团长' + n + '个'
                        });
                    }
                    d.forEach((t) => {
                        o[t] = true;
                    });
                } else {
                    a.forEach((t) => {
                        if (o[t]) {
                            delete o[t];
                        }
                    });
                }
                this.setData({
                    selectMap: o,
                    selectCount: Object.values(o).filter((t) => !!t).length
                });
            },
            reset() {
                this.setData({
                    selectCount: 0,
                    selectMap: {}
                });
            },
            resetSelectAndUpdate() {
                this.reset();
                this.getModel().reset();
                this.loadData();
            },
            _handleChangeTab: (0, a._)(function (t) {
                var that = this;
                return (0, a.D)(function () {
                    if (that.selectTabKey !== t) {
                        that.setData({
                            selectTabKey: t,
                            'tabGoodsList.list': []
                        });
                        that.getModel()
                            .reset()
                            .updateRequestParams({
                                data: {
                                    groupId: t === c ? '' : t
                                }
                            });
                        return (0, a.f)(that.loadData(), function () {
                            that.checkSelectAll();
                        });
                    }
                });
            }),
            checkSelectAll() {
                var t = this._checkSelectAll();
                if (t !== this.isSelectAll) {
                    this.setData({
                        isSelectAll: t
                    });
                }
            },
            _checkSelectAll() {
                var { selectTabKey: t, canApplyNum: e, selectMap: a, tabGoodsList: s, canSupplyCnt: i, selectCount: l } = this;
                var r = Math.min(e, i) - l;
                return t === c ? !(r > 0) : s.list.every((t) => t.isHelpSell || a[t.userNo]);
            },
            handleChangeTab(t) {
                var { tab: e } = (0, a.g)(t);
                this._handleChangeTab(e);
            },
            handleCardSelect(e) {
                var { index: s, helpSell: i } = (0, a.g)(e);
                var { selectMap: l, tabGoodsList: r, selectCount: o, noLimitSelect: n, canApplyNum: c, canSupplyCnt: h } = this;
                var { userNo: d } = r.list[s];
                var u = !l[r.list[s].userNo];
                var p = Math.min(c, h);
                var y = p - o;
                if (i) {
                    return this.$showToast({
                        title: '已与该团长建立帮卖关系'
                    });
                }
                if (!n && u && y <= 0) {
                    return this.$showToast({
                        title: '当前最多可申请供货团长' + p + '个'
                    });
                }
                var g = o + (u ? 1 : -1);
                this.setData(t(t({}, 'selectMap.' + d, u), 'selectCount', g));
            },
            handleShowHide: (0, a.bM)(
                (0, a._)(function (e) {
                    var that = this;
                    var { index: i } = (0, a.g)(e);
                    var { tabGoodsList: l } = that;
                    var { userNo: r, hide: o } = l.list[i];
                    return (0, a.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/user_target_setting/hide_hsell_circle',
                                data: {
                                    owner_user_no: r,
                                    op: o ? 0 : 1
                                }
                            })
                            .catch(a.e),
                        function (e) {
                            if (null == e ? void 0 : e.success) {
                                that.setData(t({}, 'tabGoodsList.list[' + i + '].hide', !o));
                            }
                        }
                    );
                })
            )
        };
        var u = {
            1: '易通过审核团长',
            2: '帮卖口碑团长'
        };
        (0, s.p)({
            mixins: [d, a.gl, a.gf, a.fZ, a.hu],
            pageProperties: i.a3,
            data: {
                stepsList: ['基本介绍设置', '推荐团长设置'],
                showAddCategory: false,
                isEdit: false,
                showPreviewDialog: false,
                isB: false,
                b2c: false,
                pageSn: i.a3.page_sn,
                sortType: '0',
                hasAcceptActivityList: [],
                inviteSuccessPanelInfo: {
                    show: false,
                    all: 0,
                    accept: 0
                }
            },
            onLoad() {
                var { is_edit: t, is_b: e, b2c: a, group_id: s } = this.$query;
                this.setData({
                    isEdit: !!t,
                    isB: !!e,
                    b2c: !!a,
                    disableSelect: !!a,
                    noLimitSelect: !!e,
                    showHideData: !!e
                });
                if (s) {
                    this._handleChangeTab(s);
                }
                this.queryTab();
                this.isB || this.b2c || this.queryAllGroupNo();
                this.isB || this.loadRelaCntWithLimit();
                this.aC('facePopup');
            },
            onShow() {
                if (this.$hasShow) {
                    this.loadRelaCntWithLimit(false);
                }
            },
            handleHome() {
                (0, a.bk)({
                    url: a.L.helpSellCircleIntro,
                    params: {
                        ticket: this.$query.ticket_info || ''
                    }
                });
            },
            queryTab() {
                return this.$baseRequest({
                    url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_group',
                    method: 'POST',
                    $c: true,
                    data: {
                        ticket: this.$query.ticket_info || ''
                    }
                }).then((t) => {
                    var {
                        result: { recOwnerGroupInfos: a, filterTypeList: s }
                    } = t;
                    this.updateTabBarList(
                        (a || []).map((t) =>
                            e(
                                e({}, t),
                                {},
                                {
                                    value: t.groupName,
                                    tabKey: '' + t.groupId
                                }
                            )
                        )
                    );
                    this.setData({
                        filterTabList: (s || []).map((t) => ({
                            type: t,
                            tabName: u[t],
                            isActive: false
                        }))
                    });
                });
            },
            handleAddCategory: (0, a._)(function (t) {
                var that = this;
                var { value: l } = (0, a.g)(t);
                var r = that.getSelectUserNoList();
                return r.length
                    ? (that.$showLoading(),
                      (0, a.f)(
                          that
                              .$baseRequest(
                                  e(
                                      e({}, i.a4),
                                      {},
                                      {
                                          convertRequestToSnake: true,
                                          data: {
                                              isDefault: false,
                                              groupId: '',
                                              userNoList: r,
                                              groupName: l,
                                              groupDesc: '为你精选以下供货团长，帮卖立赚丰厚佣金'
                                          }
                                      }
                                  )
                              )
                              .then((t) => {
                                  var {
                                      result: { groupId: e }
                                  } = t;
                                  var { tabBarList: a } = that;
                                  var i = '' + e;
                                  a.splice(2, 0, {
                                      value: l,
                                      tabKey: i
                                  });
                                  that.setData({
                                      showAddCategory: false,
                                      tabBarList: a
                                  });
                                  that._handleChangeTab(i);
                                  that.resetSelectAndUpdate();
                              })
                              .catch(a.e),
                          function () {
                              that.$hideLoading();
                          }
                      ))
                    : that.$showToast({
                          title: '请选择供货团长'
                      });
            }),
            handlePreStep() {
                (0, a.dy)();
            },
            handleConfirm() {
                this.$baseRequest({
                    url: '/api/ktt_gateway/rec_owner_group/create_hsell_circle',
                    method: 'POST'
                }).then(() => {
                    (0, r.n)({
                        url: a.L.helpSellCircleIntro,
                        params: {
                            is_edit: 1,
                            is_create_new: this.isEdit ? '' : '1'
                        }
                    });
                });
            },
            handleSendInvite: (0, a._)(function () {
                var that = this;
                var s = that.getSelectUserNoList();
                if (!s.length) {
                    return that.$showToast({
                        title: '请选择供货团长'
                    });
                }
                var { supplyCnt: i, cntLimit: l } = that;
                if (!(l && i >= l)) {
                    var r = {
                        ownerUserNoList: s,
                        ticket: that.$query.ticket_info
                    };
                    that.$showLoading();
                    return (0, a.f)(
                        Promise.all([
                            that.$baseRequest({
                                url: '/api/ktt_gateway/rec_help_sell/hsell_circle/create_apply',
                                method: 'POST',
                                $c: true,
                                $s: true,
                                data: r
                            }),
                            (0, a.cP)(3000)
                        ]).then(
                            (0, a._)(function () {
                                return (0, a.f)(
                                    that
                                        .$baseRequest({
                                            url: '/api/ktt_gateway/rec_help_sell/hsell_circle/apply_result',
                                            method: 'POST',
                                            $c: true,
                                            $s: true,
                                            data: r
                                        })
                                        .then((t) => {
                                            var {
                                                result: { userNoList: e }
                                            } = t;
                                            return e;
                                        })
                                        .catch(a.e),
                                    function (i) {
                                        i = i || [];
                                        return (0, a.d)(
                                            function () {
                                                if (i.length) {
                                                    return (0, a.a8)(
                                                        that
                                                            .$baseRequest({
                                                                url: '/api/ktt_gateway/activity/feeds/help_sell_circle',
                                                                method: 'POST',
                                                                $c: true,
                                                                $s: true,
                                                                data: {
                                                                    ownerUidList: i
                                                                }
                                                            })
                                                            .then((s) => {
                                                                var {
                                                                    result: { list: i }
                                                                } = s;
                                                                that.setData({
                                                                    hasAcceptActivityList: i.map((t) =>
                                                                        e(
                                                                            e({}, (0, a.fX)(t)),
                                                                            {},
                                                                            {
                                                                                goodsMinPriceYuan: a.N.price(t.goodsMinPrice, 100),
                                                                                goodsMaxPriceYuan: a.N.price(t.goodsMaxPrice, 100)
                                                                            }
                                                                        )
                                                                    ),
                                                                    noFollow: false
                                                                });
                                                            })
                                                            .catch(a.e)
                                                    );
                                                }
                                            },
                                            function () {
                                                return (0, a.d)(
                                                    function () {
                                                        if (!that.hasAcceptActivityList.length) {
                                                            return (0, a.a8)(
                                                                new o.a()
                                                                    .getNextPage()
                                                                    .then((s) => {
                                                                        var { abort: i, list: l } = s;
                                                                        i ||
                                                                            that.setData({
                                                                                hasAcceptActivityList:
                                                                                    null == l
                                                                                        ? void 0
                                                                                        : l.slice(0, 3).map((t) =>
                                                                                              e(
                                                                                                  e({}, t),
                                                                                                  {},
                                                                                                  {
                                                                                                      goodsMinPriceYuan: a.N.price(t.goodsMinPrice, 100),
                                                                                                      goodsMaxPriceYuan: a.N.price(t.goodsMaxPrice, 100)
                                                                                                  }
                                                                                              )
                                                                                          ),
                                                                                noFollow: true
                                                                            });
                                                                    })
                                                                    .catch(a.e)
                                                            );
                                                        }
                                                    },
                                                    function () {
                                                        that.setData({
                                                            inviteSuccessPanelInfo: {
                                                                all: s.length,
                                                                show: true,
                                                                accept: i.length
                                                            }
                                                        });
                                                    }
                                                );
                                            }
                                        );
                                    }
                                );
                            })
                        ),
                        function () {
                            that.$hideLoading();
                            that.resetSelectAndUpdate();
                            that.loadRelaCntWithLimit(false);
                        }
                    );
                }
                that.setData({
                    showSupplyLimitModal: true
                });
            }),
            handleSelectAddCategory(t) {
                if (!this.getSelectUserNoList().length) {
                    return this.$showToast({
                        title: '请选择供货团长'
                    });
                }
                this.setDataBooleanChange(t);
            },
            handleChangeSort(t) {
                var { sort: e } = (0, a.g)(t);
                if (e !== this.sortType) {
                    this.setData({
                        sortType: e
                    });
                    this.getModel()
                        .reset()
                        .updateRequestParams({
                            data: {
                                sortType: e
                            }
                        });
                    this.loadData();
                }
            },
            handleManageCategory() {
                var that = this;
                (0, a.O)({
                    url: a.L.groupingManager
                });
                this.$addNextShowCallback(
                    (0, a._)(function () {
                        return (0, a.f)(that.queryTab(), function () {
                            var { selectTabKey: e, tabBarList: a } = that;
                            a.every((t) => (null == t ? void 0 : t.tabKey) !== e) ? a[0] && that._handleChangeTab(a[0].tabKey) : (that.getModel().reset(), that.loadData());
                        });
                    })
                );
            },
            handleToHelpSellActivity() {
                (0, a.O)({
                    url: a.L.helpSellActivity
                });
            },
            handleSearch(t) {
                var { value: e } = (0, a.g)(t);
                this.getModel()
                    .updateRequestParams({
                        data: {
                            keyWord: e
                        }
                    })
                    .reset();
                this.loadData();
            },
            handleFilterTab(t) {
                var { index: e } = (0, a.g)(t);
                var { filterTabList: s, isB: i, b2c: l } = this;
                s[e].isActive = !s[e].isActive;
                this.setData({
                    filterTabList: s,
                    'tabGoodsList.list': []
                });
                this.reset();
                this.getModel()
                    .updateRequestParams({
                        data: {
                            filterTypeList: s.filter((t) => t.isActive).map((t) => t.type)
                        }
                    })
                    .reset();
                i || l || this.queryAllGroupNo();
                this.loadData();
            },
            handleToUserDetail(t) {
                var { user: e } = (0, a.g)(t);
                (0, a.O)({
                    url: a.L.helpSellUserDetailToC,
                    params: {
                        user_no: e
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.js'
    }
);
require('./packageHelpSell/pages/helpSellCircleCenter/helpSellCircleCenter.js');
