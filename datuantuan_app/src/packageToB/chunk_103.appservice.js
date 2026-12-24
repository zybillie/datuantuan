$gwx7_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_6 || [];
        function gz$gwx7_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
                Z([3, 'div']);
                Z([[7], [3, 'hasGroupOrder']]);
                Z([3, 'parentOrder']);
                Z([[7], [3, 'manageParentOrderList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'parentOrder']], [3, 'avatar']]);
                Z([[7], [3, 'showActivity']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1;
        }
        function gz$gwx7_XC_6_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'filterType']);
                Z([[7], [3, 'filterList']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[7], [3, 'filterType']],
                    [[6], [[7], [3, 'FILTER_TYPE']], [3, 'SITE']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'filterType']],
                    [[6], [[7], [3, 'FILTER_TYPE']], [3, 'TIME']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_2;
        }
        function gz$gwx7_XC_6_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '选择自提点']);
                Z([3, 'br4']);
                Z([3, 'body']);
                Z([3, 'loadList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了']);
                Z([1, 300]);
                Z([[7], [3, 'siteList']]);
                Z([3, 'index']);
                Z([3, 'handleChange']);
                Z([3, 'h7_']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'siteNo']],
                    [[7], [3, 'selectedSiteNo']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_3);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_3;
        }
        function gz$gwx7_XC_6_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'be5']);
                Z([3, '自提点商品核销']);
                Z([3, 'handleSearch']);
                Z([3, 'search-input']);
                Z([3, '搜索收货人姓名/手机号查看订单']);
                Z([3, 'color: #9c9c9c']);
                Z([3, 'aea']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [4],
                    [
                        [5],
                        [[5], [[5], [[6], [[7], [3, 'ORDER_SEARCH_CONDITION']], [3, 'ALL']]], [[6], [[7], [3, 'ORDER_SEARCH_CONDITION']], [3, 'PHONE']]],
                        [[6], [[7], [3, 'ORDER_SEARCH_CONDITION']], [3, 'NAME']]
                    ]
                ]);
                Z(z[9]);
                Z([[7], [3, 'navList']]);
                Z([3, 'index']);
                Z([3, 'handleChangeNav']);
                Z([[6], [[7], [3, 'TAB_BAR_TRACK']], [[7], [3, 'item']]]);
                Z([[7], [3, 'item']]);
                Z(z[15]);
                Z([3, 'gta']);
                Z([3, 'flex: 1;']);
                Z([3, 'showSiteSelectPanel']);
                Z([3, 'showTimePanel']);
                Z([[7], [3, 'changeTimePanelVisible']]);
                Z([[7], [3, 'endDateStr']]);
                Z([[7], [3, 'selectedSite']]);
                Z([[7], [3, 'siteSelectPanelVisible']]);
                Z([[7], [3, 'startDateStr']]);
                Z([[7], [3, 'timeLabel']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstLoaded']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'loadListData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([3, 'list']);
                Z([[7], [3, 'orderList']]);
                Z(z[13]);
                Z([[7], [3, 'list']]);
                Z([3, 'parentOrderSn']);
                Z([3, 'handleOrderInfoChange']);
                Z([3, 'handleSelectChange']);
                Z([[12], [[6], [[7], [3, 'tools']], [3, 'getSelectOrder']], [[5], [[5], [[7], [3, 'selectOrderMap']]], [[6], [[7], [3, 'item']], [3, 'parentOrderSn']]]]);
                Z(z[16]);
                Z(z[16]);
                Z([3, '暂无订单']);
                Z([3, 'order']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'orderList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([1, 164]);
                Z([3, 'ha']);
                Z([3, 'handleShowConfirmDialog']);
                Z([[6], [[7], [3, 'trackingData']], [3, 'submitBtn']]);
                Z(z[49]);
                Z([3, 'aa']);
                Z([3, 'flex:1']);
                Z([[7], [3, 'showConfirmDialog']]);
                Z([3, 'handleCloseConfirmDialog']);
                Z([3, 'handleSubmit']);
                Z([[7], [3, 'hasGroupOrder']]);
                Z([[7], [3, 'manageParentOrderList']]);
                Z([3, 'Yt']);
                Z([3, 'Ys']);
                Z([[6], [[7], [3, 'selectedSite']], [3, 'siteNo']]);
                Z(z[25]);
                Z([3, 'handleChangeTime']);
                Z([3, 'e8']);
                Z([3, 'change-time-panel']);
                Z(z[22]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_4);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_6 = true;
        var x = [
            './packageToB/pages/siteOrderManageBySearch/a/a.wxml',
            './packageToB/pages/siteOrderManageBySearch/b/a.wxml',
            './packageToB/pages/siteOrderManageBySearch/c/a.wxml',
            './packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_6_1();
            var hCL = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oDL = _n('v');
            _rz(z, oDL, 'class', 2, e, s, gg);
            var cEL = _v();
            _(oDL, cEL);
            if (_oz(z, 3, e, s, gg)) {
                cEL.wxVkey = 1;
            }
            var oFL = _v();
            _(oDL, oFL);
            var lGL = function (tIL, aHL, eJL, gg) {
                var oLL = _n('v');
                _rz(z, oLL, 'class', 7, tIL, aHL, gg);
                var oNL = _mz(z, 'j', ['externalClass', 8, 'src', 1], [], tIL, aHL, gg);
                _(oLL, oNL);
                var xML = _v();
                _(oLL, xML);
                if (_oz(z, 10, tIL, aHL, gg)) {
                    xML.wxVkey = 1;
                }
                xML.wxXCkey = 1;
                _(eJL, oLL);
                return eJL;
            };
            oFL.wxXCkey = 4;
            _2z(z, 5, lGL, e, s, gg, oFL, 'parentOrder', 'index', 'index');
            cEL.wxXCkey = 1;
            _(hCL, oDL);
            _(r, hCL);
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
            var z = gz$gwx7_XC_6_2();
            var cPL = _v();
            _(r, cPL);
            var hQL = function (cSL, oRL, oTL, gg) {
                var aVL = _v();
                _(oTL, aVL);
                if (_oz(z, 3, cSL, oRL, gg)) {
                    aVL.wxVkey = 1;
                }
                var tWL = _v();
                _(oTL, tWL);
                if (_oz(z, 4, cSL, oRL, gg)) {
                    tWL.wxVkey = 1;
                }
                aVL.wxXCkey = 1;
                tWL.wxXCkey = 1;
                return oTL;
            };
            cPL.wxXCkey = 2;
            _2z(z, 1, hQL, e, s, gg, cPL, 'filterType', 'index', 'index');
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
            var z = gz$gwx7_XC_6_3();
            var bYL = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var oZL = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var x1L = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var o2L = _v();
            _(x1L, o2L);
            var f3L = function (h5L, c4L, o6L, gg) {
                var o8L = _mz(z, 'v', ['bindtap', 13, 'class', 1, 'data-site-info', 2], [], h5L, c4L, gg);
                var l9L = _v();
                _(o8L, l9L);
                if (_oz(z, 16, h5L, c4L, gg)) {
                    l9L.wxVkey = 1;
                }
                l9L.wxXCkey = 1;
                _(o6L, o8L);
                return o6L;
            };
            o2L.wxXCkey = 2;
            _2z(z, 11, f3L, e, s, gg, o2L, 'item', 'index', 'index');
            _(oZL, x1L);
            var a0L = _n('t');
            _(oZL, a0L);
            _(bYL, oZL);
            _(r, bYL);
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
            var z = gz$gwx7_XC_6_4();
            var eBM = _n('r');
            _rz(z, eBM, 'style', 0, e, s, gg);
            var oDM = _mz(z, 'v', ['bind:touchend', 1, 'class', 1], [], e, s, gg);
            var oFM = _mz(z, 'el', ['usePlace', -1, 'title', 3], [], e, s, gg);
            _(oDM, oFM);
            var fGM = _mz(
                z,
                'by',
                ['autoFocus', -1, 'bind:onSearch', 4, 'inputClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchClass', 4, 'searchValue', 5, 'supportList', 6],
                [],
                e,
                s,
                gg
            );
            _(oDM, fGM);
            var xEM = _v();
            _(oDM, xEM);
            if (_oz(z, 11, e, s, gg)) {
                xEM.wxVkey = 1;
                var oJM = _v();
                _(xEM, oJM);
                var cKM = function (lMM, oLM, aNM, gg) {
                    var ePM = _mz(z, 'e', ['useNew', -1, 'bind:tap', 14, 'data-el-sn', 1, 'data-value', 2, 'log', 3, 'observerClass', 4, 'style', 5], [], lMM, oLM, gg);
                    _(aNM, ePM);
                    return aNM;
                };
                oJM.wxXCkey = 4;
                _2z(z, 12, cKM, e, s, gg, oJM, 'item', 'index', 'index');
                var bQM = _mz(
                    z,
                    'vb',
                    [
                        'bind:showSiteSelectPanel',
                        20,
                        'bind:showTimePanel',
                        1,
                        'changeTimePanelVisible',
                        2,
                        'endDateStr',
                        3,
                        'selectedSite',
                        4,
                        'siteSelectPanelVisible',
                        5,
                        'startDateStr',
                        6,
                        'timeLabel',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(xEM, bQM);
                var cHM = _v();
                _(xEM, cHM);
                if (_oz(z, 28, e, s, gg)) {
                    cHM.wxVkey = 1;
                    var oRM = _mz(z, 's', ['bind:loadMore', 29, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                    var xSM = _v();
                    _(oRM, xSM);
                    var oTM = function (cVM, fUM, hWM, gg) {
                        var cYM = _v();
                        _(hWM, cYM);
                        var oZM = function (a2M, l1M, t3M, gg) {
                            var b5M = _mz(
                                z,
                                'in',
                                ['canForwardActivity', -1, 'isSiteCommission', -1, 'bind:onOrderInfoChange', 38, 'bind:onSelectChange', 1, 'controlInfo', 2, 'info', 3, 'item', 4],
                                [],
                                a2M,
                                l1M,
                                gg
                            );
                            _(t3M, b5M);
                            return t3M;
                        };
                        cYM.wxXCkey = 4;
                        _2z(z, 36, oZM, cVM, fUM, gg, cYM, 'item', 'index', 'parentOrderSn');
                        return hWM;
                    };
                    xSM.wxXCkey = 4;
                    _2z(z, 34, oTM, e, s, gg, xSM, 'list', 'index', 'index');
                    _(cHM, oRM);
                } else {
                    cHM.wxVkey = 2;
                    var o6M = _mz(z, 'bw', ['hintText', 43, 'type', 1], [], e, s, gg);
                    _(cHM, o6M);
                }
                var hIM = _v();
                _(xEM, hIM);
                if (_oz(z, 45, e, s, gg)) {
                    hIM.wxVkey = 1;
                    var x7M = _n('t');
                    _rz(z, x7M, 'deltaHeight', 46, e, s, gg);
                    _(hIM, x7M);
                    var o8M = _n('v');
                    _rz(z, o8M, 'class', 47, e, s, gg);
                    var f9M = _mz(z, 'e', ['useNew', -1, 'bindtap', 48, 'data-el-sn', 1, 'log', 2, 'observerClass', 3, 'style', 4], [], e, s, gg);
                    _(o8M, f9M);
                    var c0M = _n('t');
                    _(o8M, c0M);
                    _(hIM, o8M);
                }
                cHM.wxXCkey = 1;
                cHM.wxXCkey = 3;
                cHM.wxXCkey = 3;
                hIM.wxXCkey = 1;
                hIM.wxXCkey = 3;
            }
            xEM.wxXCkey = 1;
            xEM.wxXCkey = 3;
            _(eBM, oDM);
            var bCM = _v();
            _(eBM, bCM);
            if (_oz(z, 53, e, s, gg)) {
                bCM.wxVkey = 1;
                var hAN = _mz(z, 'io', ['bind:onClose', 54, 'bind:onConfirm', 1, 'hasGroupOrder', 2, 'manageParentOrderList', 3], [], e, s, gg);
                _(bCM, hAN);
            }
            var oBN = _mz(z, 'vc', ['bind:change', 58, 'bind:close', 1, 'selectedSiteNo', 2, 'show', 3], [], e, s, gg);
            _(eBM, oBN);
            var cCN = _mz(z, 'b3', ['bind:changeTime', 62, 'bind:close', 1, 'id', 2, 'show', 3], [], e, s, gg);
            _(eBM, cCN);
            bCM.wxXCkey = 1;
            bCM.wxXCkey = 3;
            _(r, eBM);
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
                g = '$gwx7_XC_6';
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
    $gwx7_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/siteOrderManageBySearch/a/a.wxml'] = [$gwx7_XC_6, './packageToB/pages/siteOrderManageBySearch/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/siteOrderManageBySearch/a/a.wxml'] = $gwx7_XC_6('./packageToB/pages/siteOrderManageBySearch/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/siteOrderManageBySearch/b/a.wxml'] = [$gwx7_XC_6, './packageToB/pages/siteOrderManageBySearch/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/siteOrderManageBySearch/b/a.wxml'] = $gwx7_XC_6('./packageToB/pages/siteOrderManageBySearch/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/siteOrderManageBySearch/c/a.wxml'] = [$gwx7_XC_6, './packageToB/pages/siteOrderManageBySearch/c/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/siteOrderManageBySearch/c/a.wxml'] = $gwx7_XC_6('./packageToB/pages/siteOrderManageBySearch/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.wxml'] = [
        $gwx7_XC_6,
        './packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.wxml'
    ];
} else {
    __wxAppCode__['packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.wxml'] = $gwx7_XC_6('./packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.wxml');
}
__wxRoute = 'packageToB/pages/siteOrderManageBySearch/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/siteOrderManageBySearch/a/a.js';
define(
    'packageToB/pages/siteOrderManageBySearch/a/a.js',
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

        export default {
            data() {
                return {};
            },
            props: {
                manageParentOrderList: {
                    type: Array,
                    default: () => []
                },
                showActivity: {
                    type: Boolean,
                    default: true
                },
                hasGroupOrder: {
                    type: Boolean,
                    default: false
                }
            },
            methods: {
                handleClose() {
                    this.$emit('onClose');
                },
                handleConfirm() {
                    this.$emit('onConfirm');
                },
                move() {}
            },
            created: function () {}
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/siteOrderManageBySearch/a/a.js'
    }
);
require('./packageToB/pages/siteOrderManageBySearch/a/a.js');
__wxRoute = 'packageToB/pages/siteOrderManageBySearch/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/siteOrderManageBySearch/b/a.js';
define(
    'packageToB/pages/siteOrderManageBySearch/b/a.js',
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

        var e = {
            SITE: 'SITE',
            TIME: 'TIME'
        };
        (0, require('../../../../c').p)({
            p: {
                selectedSite: [3, {}],
                siteSelectPanelVisible: [2, false],
                changeTimePanelVisible: [2, false],
                timeLabel: [0, ''],
                startDateStr: [0, ''],
                endDateStr: [0, '']
            },
            d: {
                FILTER_TYPE: e,
                filterList: [e.SITE, e.TIME]
            },
            m: {
                showSiteSelectPanel() {
                    this.t('showSiteSelectPanel');
                },
                showTimePanel() {
                    this.t('showTimePanel');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/siteOrderManageBySearch/b/a.js'
    }
);
require('./packageToB/pages/siteOrderManageBySearch/b/a.js');
__wxRoute = 'packageToB/pages/siteOrderManageBySearch/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/siteOrderManageBySearch/c/a.js';
define(
    'packageToB/pages/siteOrderManageBySearch/c/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var t = require('../../../../c');
        var i = require('../../../c');
        (0, t.p)({
            p: {
                selectedSiteNo: [0, ''],
                show: [2, false]
            },

            d: {
                siteList: []
            },

            pageNumber: 1,
            listHelper: null,

            attached() {
                this.reloadList();
            },

            m: {
                close() {
                    this.t('close');
                },
                handleChange(e) {
                    var { siteInfo: i } = (0, t.g)(e);
                    this.t('change', {
                        siteInfo: i
                    });
                    this.close();
                },
                reloadList() {
                    this.pageNumber = 1;
                    this.loadList();
                },
                loadList: (0, t._)(function () {
                    var that = this;
                    var a = 1 === that.pageNumber;
                    that.s({
                        loading: true
                    });
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, i.bj),
                                    {},
                                    {
                                        data: {
                                            page: that.pageNumber++,
                                            pageSize: 10
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            var { records: t = [] } = (null == e ? void 0 : e.result) || {};
                            var i = that.getListHelper(a).formatListData(t);
                            that.s({
                                loading: false,
                                siteList: (a ? [] : that.siteList).concat(i),
                                hasMore: t.length > 0
                            });
                        }
                    );
                }),
                getListHelper(e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    (this.listHelper && !e) ||
                        (this.listHelper = new t.ap({
                            uniqueKey: 'siteNo'
                        }));
                    return this.listHelper;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/siteOrderManageBySearch/c/a.js'
    }
);
require('./packageToB/pages/siteOrderManageBySearch/c/a.js');
__wxRoute = 'packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.js';
define(
    'packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../c');
        var i = require('../../c');
        var s = require('../../$/hi');
        var a = {
            submitBtn: 8396183,
            tab_end: 8396186,
            tab_part: 8396185,
            tab_waiting: 8396184
        };
        (0, t.f_)({
            behaviors: [i.db],
            pageProperties: i.eb,
            data: {
                trackingData: a,
                TAB_BAR_TRACK: e(e(e({}, s.V.WAITING, a.tab_waiting), s.V.PART, a.tab_part), s.V.END, a.tab_end),
                ORDER_SEARCH_CONDITION: t.cG,
                selectedSite: {
                    siteNo: '',
                    siteName: ''
                },
                siteSelectPanelVisible: false
            },
            methods: {
                onSignIn() {
                    var e;
                    var { site_no: t, site_name: i } = this.$query || {};
                    this.s({
                        ready: true,
                        selectedSite: {
                            siteNo: t,
                            siteName: i
                        }
                    });
                    null === (e = this.e6) || void 0 === e || e.call(this);
                    this.queryMyAdminPerm();
                },
                handleSearch(e) {
                    var { value: i, type: s } = (0, t.g)(e);
                    this.ix(i, s);
                    if (i) {
                        this.reloadList();
                    }
                },
                showSiteSelectPanel() {
                    this.s({
                        siteSelectPanelVisible: true
                    });
                },
                Ys() {
                    this.s({
                        siteSelectPanelVisible: false
                    });
                },
                Yt(e) {
                    var { siteInfo: i } = (0, t.g)(e);
                    this.s({
                        selectedSite: i
                    });
                    this.reloadList();
                },
                handleChangeTime(e) {
                    var t;
                    null === (t = this.onTimeChange) || void 0 === t || t.call(this, e);
                    this.reloadList();
                },
                getExtraListParams() {
                    var e;
                    var { selectedSite: t } = this;
                    return Object.assign(
                        {
                            selfSiteNo: t.siteNo,
                            commissionType: 1
                        },
                        null === (e = this.e7) || void 0 === e ? void 0 : e.call(this)
                    );
                },
                onSubmitSuccess() {
                    setTimeout(() => {
                        this.reloadList(false);
                    }, 1000);
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.js'
    }
);
require('./packageToB/pages/siteOrderManageBySearch/siteOrderManageBySearch.js');
