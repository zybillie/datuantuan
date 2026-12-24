$gwx3_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_8 || [];
        function gz$gwx3_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'a9y']);
                Z([3, 'header-block-acg']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'headerBlockFixed']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'position:fixed;top:'],
                            [
                                [2, '+'],
                                [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']],
                                [[7], [3, 'topTipsHeight']]
                            ]
                        ],
                        [1, 'px;']
                    ],
                    [1, '']
                ]);
                Z([3, 'handleSearch']);
                Z([3, 'search-input']);
                Z([3, 't8']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'nG']);
                Z([3, 't9']);
                Z([
                    [2, '>'],
                    [[7], [3, 'afterSalesTotalCount']],
                    [1, 0]
                ]);
                Z([[7], [3, 'firstLoaded']]);
                Z([3, 'handleTabChange']);
                Z([[7], [3, 'currentTab']]);
                Z([[7], [3, 'orderTabNumMap']]);
                Z([3, 'handleRemarkFilterChange']);
                Z([3, 'showActivityPanel']);
                Z([3, 'showTimePanel']);
                Z([[7], [3, 'changeActivityPanelVisible']]);
                Z([[7], [3, 'changeTimePanelVisible']]);
                Z([[7], [3, 'endDateStr']]);
                Z([[7], [3, 'selectActivity']]);
                Z([[7], [3, 'selectedRemarkFilter']]);
                Z([[7], [3, 'startDateStr']]);
                Z([[7], [3, 'timeLabel']]);
                Z([
                    [6],
                    [
                        [12],
                        [[6], [[7], [3, 'util']], [3, 'tipList']],
                        [
                            [5],
                            [
                                [5],
                                [
                                    [5],
                                    [
                                        [5],
                                        [[5], [[5], [[5], [[7], [3, 'currentTab']]], [[7], [3, 'showPushReceiveTip']]], [[7], [3, 'showOrderConfirmTip']]],
                                        [[7], [3, 'ORDER_TAB_MAP']]
                                    ],
                                    [[7], [3, 'noTips']]
                                ],
                                [[7], [3, 'closedTips']]
                            ],
                            [[7], [3, 'hasFulfillNannerTip']]
                        ]
                    ],
                    [3, 'length']
                ]);
                Z([
                    [12],
                    [[6], [[7], [3, 'util']], [3, 'tipList']],
                    [
                        [5],
                        [
                            [5],
                            [
                                [5],
                                [
                                    [5],
                                    [[5], [[5], [[5], [[7], [3, 'currentTab']]], [[7], [3, 'showPushReceiveTip']]], [[7], [3, 'showOrderConfirmTip']]],
                                    [[7], [3, 'ORDER_TAB_MAP']]
                                ],
                                [[7], [3, 'noTips']]
                            ],
                            [[7], [3, 'closedTips']]
                        ],
                        [[7], [3, 'hasFulfillNannerTip']]
                    ]
                ]);
                Z([[9], [[8], 'trackingData', [[7], [3, 'trackingData']]], [[8], 'showClose', [[6], [[7], [3, 'item']], [3, 'showClose']]]]);
                Z([[6], [[7], [3, 'item']], [3, 'name']]);
                Z([[7], [3, 'headerBlockFixed']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'changeTimePanelVisible']]
                ]);
                Z(z[10]);
                Z([3, 'nC']);
                Z([3, 'firstLoadedImprTime']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'currentTab']], [3, 'id']],
                        [[6], [[7], [3, 'ORDER_TAB_MAP']], [3, 'ACG_UNPAY']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'currentTab']], [3, 'id']],
                        [[6], [[7], [3, 'ORDER_TAB_MAP']], [3, 'ALL']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstLoaded']],
                    [[6], [[7], [3, 'orderIdList']], [3, 'length']]
                ]);
                Z([3, 'loadMoreOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isFetching']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderIdList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'orderIdList']]);
                Z([3, '*this']);
                Z([3, 'updateListItem']);
                Z([3, 'updateListItemWithData']);
                Z([[6], [[7], [3, '$gray']], [3, 'orderListIgnoreEmoji']]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'orderMap']], [[7], [3, 'item']]]);
                Z([3, 'item-wrap']);
                Z([[7], [3, 'trackingData']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'firstLoaded']],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'orderIdList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无相关订单~']);
                Z([3, 'order']);
                Z([3, 'handleChangeTime']);
                Z([3, 'e8']);
                Z([3, 'change-time-panel']);
                Z(z[18]);
                Z([[7], [3, 'selectActivityInited']]);
                Z([3, 'handleChangeActivity']);
                Z([3, 'closeActivityPanel']);
                Z([3, 'activitySelectPanel']);
                Z(z[20]);
                Z(z[17]);
                Z([1, false]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'trackingData']], [3, 'selectActivityPanel']],
                    [1, null]
                ]);
                Z([[7], [3, 'shipGuideVisible']]);
                Z([3, 'ny']);
                Z([[7], [3, 'shipGuideImgList']]);
                Z([3, 'ship-tips']);
                Z([3, 'acg-uppay']);
                Z([3, 'mention-order-confirm-tips']);
                Z([[7], [3, 'orderConfirmDialogVisible']]);
                Z([3, 'nE']);
                Z([[7], [3, 'showTipDialog']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_8 = true;
        var x = ['./mainAsy/a/b2.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['ship-tips'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_8_1();
            var b = x[0] + ':ship-tips';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/b2.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        d_[x[0]]['acg-uppay'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_8_1();
            var b = x[0] + ':acg-uppay';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/b2.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        d_[x[0]]['mention-order-confirm-tips'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_8_1();
            var b = x[0] + ':mention-order-confirm-tips';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/b2.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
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
            var z = gz$gwx3_XC_8_1();
            var xOC = _mz(z, 'v', ['class', 0, 'id', 1, 'style', 1], [], e, s, gg);
            var fQC = _mz(z, 'by', ['bind:onSearch', 3, 'inputClass', 1, 'searchClass', 2, 'searchValue', 3], [], e, s, gg);
            var cRC = _mz(z, 'div', ['bindtap', 7, 'class', 1], [], e, s, gg);
            var hSC = _mz(z, 'b4', ['pureText', -1, 'dot', 9], [], e, s, gg);
            _(cRC, hSC);
            _(fQC, cRC);
            _(xOC, fQC);
            var oPC = _v();
            _(xOC, oPC);
            if (_oz(z, 10, e, s, gg)) {
                oPC.wxVkey = 1;
                var cUC = _mz(z, 'bz', ['bind:onTabChange', 11, 'currentTab', 1, 'orderTabNumMap', 2], [], e, s, gg);
                _(oPC, cUC);
                var oVC = _mz(
                    z,
                    'b1',
                    [
                        'bind:handleRemarkFilterChange',
                        14,
                        'bind:showActivityPanel',
                        1,
                        'bind:showTimePanel',
                        2,
                        'changeActivityPanelVisible',
                        3,
                        'changeTimePanelVisible',
                        4,
                        'endDateStr',
                        5,
                        'selectActivity',
                        6,
                        'selectedRemarkFilter',
                        7,
                        'startDateStr',
                        8,
                        'timeLabel',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(oPC, oVC);
                var oTC = _v();
                _(oPC, oTC);
                if (_oz(z, 24, e, s, gg)) {
                    oTC.wxVkey = 1;
                    var lWC = _v();
                    _(oTC, lWC);
                    var aXC = function (eZC, tYC, b1C, gg) {
                        var x3C = _v();
                        _(b1C, x3C);
                        var o4C = _oz(z, 27, eZC, tYC, gg);
                        var f5C = _gd(x[0], o4C, e_, d_);
                        if (f5C) {
                            var c6C = _1z(z, 26, eZC, tYC, gg) || {};
                            var cur_globalf = gg.f;
                            x3C.wxXCkey = 3;
                            f5C(c6C, c6C, x3C, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(o4C, x[0], 31, 1332);
                        }
                        return b1C;
                    };
                    lWC.wxXCkey = 2;
                    _2z(z, 25, aXC, e, s, gg, lWC, 'item', 'index', '');
                }
                oTC.wxXCkey = 1;
            }
            oPC.wxXCkey = 1;
            oPC.wxXCkey = 3;
            _(r, xOC);
            var cGC = _v();
            _(r, cGC);
            if (_oz(z, 28, e, s, gg)) {
                cGC.wxVkey = 1;
                var h7C = _v();
                _(cGC, h7C);
                if (_oz(z, 29, e, s, gg)) {
                    h7C.wxVkey = 1;
                }
                h7C.wxXCkey = 1;
            }
            var oHC = _v();
            _(r, oHC);
            if (_oz(z, 30, e, s, gg)) {
                oHC.wxVkey = 1;
                var o8C = _mz(z, 'e', ['bind:onImpr', 31, 'data-time-key', 1], [], e, s, gg);
                _(oHC, o8C);
            }
            var lIC = _v();
            _(r, lIC);
            if (_oz(z, 33, e, s, gg)) {
                lIC.wxVkey = 1;
            }
            var aJC = _v();
            _(r, aJC);
            if (_oz(z, 34, e, s, gg)) {
                aJC.wxVkey = 1;
                var c9C = _mz(z, 's', ['bind:loadMore', 35, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var o0C = _v();
                _(c9C, o0C);
                var lAD = function (tCD, aBD, eDD, gg) {
                    var oFD = _mz(
                        z,
                        'b2',
                        ['bind:updateListItem', 43, 'bind:updateListItemWithData', 1, 'ignoreEmoji', 2, 'index', 3, 'item', 4, 'itemWrapClass', 5, 'trackingInfo', 6],
                        [],
                        tCD,
                        aBD,
                        gg
                    );
                    _(eDD, oFD);
                    return eDD;
                };
                o0C.wxXCkey = 4;
                _2z(z, 41, lAD, e, s, gg, o0C, 'item', 'index', '*this');
                _(aJC, c9C);
            }
            var tKC = _v();
            _(r, tKC);
            if (_oz(z, 50, e, s, gg)) {
                tKC.wxVkey = 1;
                var xGD = _mz(z, 'bw', ['hintText', 51, 'type', 1], [], e, s, gg);
                _(tKC, xGD);
            }
            var oHD = _mz(z, 'b3', ['bind:changeTime', 53, 'bind:close', 1, 'id', 2, 'show', 3], [], e, s, gg);
            _(r, oHD);
            var eLC = _v();
            _(r, eLC);
            if (_oz(z, 57, e, s, gg)) {
                eLC.wxVkey = 1;
                var fID = _mz(
                    z,
                    'bx',
                    ['onlyQueryAcgAct', -1, 'bind:changeActivity', 58, 'bind:close', 1, 'id', 2, 'selectActivity', 3, 'show', 4, 'showLocalLifeServerOption', 5, 'trackingData', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(eLC, fID);
            }
            var bMC = _v();
            _(r, bMC);
            if (_oz(z, 65, e, s, gg)) {
                bMC.wxVkey = 1;
                var cJD = _mz(z, 'b0', ['visible', -1, 'bind:end', 66, 'imgList', 1], [], e, s, gg);
                _(bMC, cJD);
            }
            var oNC = _v();
            _(r, oNC);
            if (_oz(z, 71, e, s, gg)) {
                oNC.wxVkey = 1;
                var hKD = _mz(z, 'b7', ['bind:close', 72, 'showTipDialog', 1], [], e, s, gg);
                _(oNC, hKD);
            }
            cGC.wxXCkey = 1;
            oHC.wxXCkey = 1;
            oHC.wxXCkey = 3;
            lIC.wxXCkey = 1;
            aJC.wxXCkey = 1;
            aJC.wxXCkey = 3;
            tKC.wxXCkey = 1;
            tKC.wxXCkey = 3;
            eLC.wxXCkey = 1;
            eLC.wxXCkey = 3;
            bMC.wxXCkey = 1;
            bMC.wxXCkey = 3;
            oNC.wxXCkey = 1;
            oNC.wxXCkey = 3;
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
                g = '$gwx3_XC_8';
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
    $gwx3_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b2.wxml'] = [$gwx3_XC_8, './mainAsy/a/b2.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b2.wxml'] = $gwx3_XC_8('./mainAsy/a/b2.wxml');
}
__wxRoute = 'mainAsy/a/b2';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b2.js';
define(
    'mainAsy/a/b2.js',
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

        var e = require('../../@babel/runtime/a');
        var t = require('../../@babel/runtime/w');
        var i = require('../../c');
        (0, i.p)({
            b: [i.cC, i.Z, i.cD, i.x],
            p: {
                query: [3, {}],
                trackingData: [3, {}],
                noTips: [
                    2,
                    false,
                    function () {
                        if (this.firstLoaded) {
                            this.ns();
                        }
                    }
                ],
                topTipsHeight: [1, 0]
            },
            pageNumber: 1,
            listHelper: null,
            logData: {
                pageId: '',
                pageName: '',
                onLoadTime: 0,
                attachedTime: 0,
                firstLoadedTime: 0,
                firstLoadedImprTime: 0,
                skeletonDestroyTime: 0
            },
            d: {
                DISPLAY_TYPE: i.bG,
                ORDER_TAB_MAP: i.cE,
                headerBlockFixed: false,
                headerBlockHeight: 0,
                pullDownLoadingVisible: true,
                currentTab: {
                    id: i.cE.ALL,
                    subId: i.cE.ALL
                },
                searchValue: '',
                keywordType: i.cG.ALL,
                selectActivityInited: false,
                selectActivity: {},
                changeActivityPanelVisible: false,
                firstLoaded: false,
                isFetching: false,
                orderMap: {},
                orderIdList: [],
                shipGuideImgList: i.fm,
                shipGuideVisible: false,
                showPushReceiveTip: false,
                pushReceiveSharePanel: {
                    show: false,
                    pushTicket: '',
                    pushReceiveShareInfo: null,
                    pushHelpSellShareInfo: null
                },
                showRemarkPopover: false,
                selectedRemarkFilter: i.cI[0],
                REMARK_FILTER_LIST: i.cI,
                showSkeletonImg: true,
                $gray: {
                    orderListIgnoreEmoji: false
                },
                closedTips: [],
                orderConfirmDialogVisible: false,
                afterSalesTotalCount: 0,
                orderTabNumMap: {},
                showOrderConfirmTip: false,
                hasFulfillNannerTip: false,
                showMentionTipQrcode: false
            },
            showActivityPanelLock: false,
            lifetimes: {
                ready() {
                    var { tab: e } = this.query;
                    this.nu();
                    if (1 === parseInt(e, 10)) {
                        this.forwardAfterSaleList();
                    }
                    this.initData();
                    this.nF();
                    this.getCloudStorageData();
                },
                detached() {
                    this.listHelper = null;
                    this.nv();
                }
            },
            m: {
                onPullDownRefresh: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(that.reloadOrderList(), function () {
                        that.nH();
                    });
                }),
                onPageScroll(e) {
                    var t;
                    var { scrollTop: i } = e;
                    if (null === (t = this.$appData) || void 0 === t ? void 0 : t.isIOS) {
                        var a = i <= 1;
                        if (a !== this.headerBlockFixed && this.headerBlockHeight) {
                            this.s({
                                headerBlockFixed: a
                            });
                        }
                    }
                },
                initData: (0, i._)(function () {
                    var e;
                    var t;
                    var that = this;
                    that.nq();
                    that.initTab();
                    return (0, i.f)(null === (e = that.e5) || void 0 === e ? void 0 : e.call(that), function (e) {
                        that.reloadOrderList();
                        that.nz();
                        if (e) {
                            null === (t = that.e6) || void 0 === t || t.call(that, e, () => that.reloadOrderList());
                        }
                        that.nH();
                    });
                }),
                initTab() {
                    var { ship_tab: e } = this.query;
                    var t = parseInt(e, 10);
                    if (!Number.isNaN(t)) {
                        var a = (0, i.fn)(t, 'ship_tab');
                        if (a) {
                            this.s({
                                currentTab: a
                            });
                        }
                    }
                },
                nq() {
                    this.s({
                        selectActivityInited: true,
                        selectActivity: i.cU
                    });
                },
                getListHelper(e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    (this.listHelper && !e) ||
                        (this.listHelper = new i.ap({
                            uniqueKey: 'parentOrderSn'
                        }));
                    return this.listHelper;
                },
                getListParams() {
                    var e;
                    var { currentTab: i, selectActivity: a, searchValue: r, keywordType: s, selectedRemarkFilter: n } = this;
                    return t(
                        t(t(t(t({}, i.fetchParams || {}), a.fetchParams), n.fetchParams), null === (e = this.e7) || void 0 === e ? void 0 : e.call(this)),
                        {},
                        {
                            keyWord: r,
                            keywordType: s,
                            displayMode: 1
                        }
                    );
                },
                reloadOrderList: (0, i._)(function (e, t) {
                    if (void 0 === e) {
                        e = false;
                    }
                    if (void 0 === t) {
                        t = false;
                    }
                    if (t) {
                        i.w.pageScrollTo({
                            scrollTop: 0
                        });
                    }
                    this.pageNumber = 1;
                    return (0, i.a8)(
                        this.loadMoreOrderList({
                            showLoading: e
                        })
                    );
                }),
                loadMoreOrderList: (0, i._)(function (e) {
                    var { showLoading: a = false } = e;
                    var that = this;
                    var { firstLoaded: s, orderTabNumMap: n, currentTab: o } = that;
                    var l = 1 === that.pageNumber;
                    var d = !s;
                    if (l || !that.isFetching) {
                        that.s({
                            isFetching: true,
                            loadMoreError: false
                        });
                        if (a) {
                            that.$showLoading();
                        }
                        return (0, i.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, i.fp),
                                        {},
                                        {
                                            data: t(
                                                t({}, that.getListParams()),
                                                {},
                                                {
                                                    pageNumber: that.pageNumber,
                                                    pageSize: 10
                                                }
                                            )
                                        }
                                    )
                                )
                                .catch(i.e),
                            function (e) {
                                if (!e) {
                                    if (a) {
                                        that.$hideLoading();
                                    }
                                    return that.s(
                                        {
                                            firstLoaded: true,
                                            isFetching: false,
                                            hasMore: false,
                                            loadMoreError: true
                                        },
                                        () => {
                                            if (d) {
                                                that.nr();
                                            }
                                        }
                                    );
                                }
                                if (a) {
                                    that.$hideLoading();
                                }
                                that.pageNumber++;
                                var s = (0, i.k)(e, 'result.list') || [];
                                var h = (0, i.k)(e, 'result.hasNext');
                                var c = (0, i.k)(e, 'result.total');
                                var u = that.getListHelper(l).formatListData(s.map(i.cM));
                                var p = (l && u.length > 3 ? [u.slice(0, 3), u.slice(3)] : [u]).map((e) => ({
                                    idList: e.map((e) => e.parentOrderSn),
                                    orderMapData: e.reduce((e, t) => ((e['orderMap.' + t.parentOrderSn] = t), e), {})
                                }));
                                if (l && o.shippingId) {
                                    n[o.shippingId] = c;
                                }
                                that.s(
                                    t(
                                        t(
                                            {
                                                firstLoaded: true,
                                                isFetching: false,
                                                hasMore: h || s.length > 0,
                                                orderIdList: (l ? [] : that.orderIdList).concat(p[0].idList)
                                            },
                                            p[0].orderMapData
                                        ),
                                        {},
                                        {
                                            orderTabNumMap: n
                                        }
                                    ),
                                    () => {
                                        if (d) {
                                            that.nr();
                                        }
                                        if (p.length > 1) {
                                            that.s(
                                                t(
                                                    {
                                                        orderIdList: that.orderIdList.concat(p[1].idList)
                                                    },
                                                    p[1].orderMapData
                                                )
                                            );
                                        }
                                    }
                                );
                            }
                        );
                    }
                }),
                nr() {
                    var e;
                    var t;
                    if (null === (e = this.trackingData) || void 0 === e ? void 0 : e.tabBar) {
                        this.$impr({
                            page_el_sn: null === (t = this.trackingData) || void 0 === t ? void 0 : t.tabBar
                        });
                    }
                    this.logData = Object.assign(this.logData || {}, {
                        firstLoadedTime: Date.now()
                    });
                    this.nt();
                    this.ns();
                },
                ns() {
                    return new Promise((e) => {
                        var t = uni.createSelectorQuery().in(this);
                        t.select('#header-block-acg').boundingClientRect();
                        t.selectViewport().scrollOffset();
                        t.exec((t) => {
                            var i;
                            var a;
                            var r;
                            var s;
                            if (null === (i = null == t ? void 0 : t[0]) || void 0 === i ? void 0 : i.height) {
                                var n = null === (a = null == t ? void 0 : t[0]) || void 0 === a ? void 0 : a.height;
                                var o =
                                    (null === (r = this.$appData) || void 0 === r ? void 0 : r.isIOS) &&
                                    (null === (s = null == t ? void 0 : t[1]) || void 0 === s ? void 0 : s.scrollTop) <= 0;
                                (n === this.headerBlockHeight && o === this.headerBlockFixed) ||
                                    this.s({
                                        headerBlockHeight: n,
                                        headerBlockFixed: o
                                    });
                            }
                            e({});
                        });
                    });
                },
                nt: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)((0, i.cP)(2000), function () {
                        if (that.showSkeletonImg) {
                            that.hideSkeletonImg();
                        }
                    });
                }),
                nu() {
                    var e;
                    var t;
                    var i;
                    this.logData = Object.assign(this.logData || {}, {
                        pageId: this.$getPageId() || '',
                        pageName: (null === (t = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === t ? void 0 : t.page_name) || '',
                        onLoadTime: (null === (i = this.$currentPage) || void 0 === i ? void 0 : i.$performance.onLoadTime) || 0,
                        attachedTime: Date.now()
                    });
                },
                nv() {
                    var { pageId: e, pageName: t, onLoadTime: a, attachedTime: r, firstLoadedTime: s, firstLoadedImprTime: n, skeletonDestroyTime: o } = this.logData || {};
                    var l = !!e && i.w.getStorageSync('126') !== e;
                    if (l) {
                        i.w.setStorageSync('126', e);
                    }
                    (0, i.K)({
                        type: 'order_first_screen',
                        tags: {
                            orderRole: 'b',
                            orderPageName: t,
                            withPageFirstScreenData: l
                        },
                        longFields: Object.assign(
                            {
                                componentFirstScreenDuration: s - r,
                                componentFirstLoadedImprTime: n - r,
                                componentDestroyTime: Date.now() - r
                            },
                            !this.showSkeletonImg && o
                                ? {
                                      componentSkeletonDestroyTime: o - r
                                  }
                                : {},
                            l
                                ? {
                                      pageFirstScreenDuration: s - a
                                  }
                                : {}
                        )
                    });
                },
                changeTabToShip() {
                    this.handleTabChange({
                        detail: {
                            isFirstTab: true,
                            tab: i.fo
                        }
                    });
                },
                handleTabChange(e) {
                    var that = this;
                    var { tab: a, isFirstTab: r } = e.detail;
                    var { showMentionTipQrcode: s, hasFulfillNannerTip: n } = this;
                    var o = n && s && a.id === i.cE.MENTION && a.subId === i.cE.TO_PICK;
                    var l = {
                        currentTab: a,
                        pullDownLoadingVisible: false
                    };
                    if (o) {
                        this.nI();
                        Object.assign(l, {
                            orderConfirmDialogVisible: o,
                            showMentionTipQrcode: false,
                            showTipDialog: true
                        });
                    }
                    this.s(
                        l,
                        (0, i._)(function () {
                            return (0, i.f)(that.ns(), function () {
                                that.s({
                                    pullDownLoadingVisible: true
                                });
                            });
                        })
                    );
                    this.reloadOrderList(false, true);
                    if (r) {
                        this.nH();
                    }
                },
                handleChangeTime(e) {
                    var t;
                    var i;
                    null === (t = this.onTimeChange) || void 0 === t || t.call(this, e);
                    null === (i = this.nw) || void 0 === i || i.call(this);
                },
                nw() {
                    this.reloadOrderList(true, true);
                },
                showActivityPanel() {
                    this.showActivityPanelLock ||
                        ((this.showActivityPanelLock = true),
                        this.checkAndRetry(i.al.activitySelectPanel, {
                            wxIf: 'selectActivityInited',
                            success: () => {
                                this.s({
                                    changeActivityPanelVisible: true
                                });
                                this.showActivityPanelLock = false;
                            },
                            fail: () => {
                                this.$showToast({
                                    title: '加载失败，请稍后重试',
                                    duration: 3000
                                });
                                this.showActivityPanelLock = false;
                            },
                            showLoading: true
                        }));
                },
                handleChangeActivity(e) {
                    var { activity: t } = (0, i.g)(e);
                    this.s({
                        selectActivity: t
                    });
                    this.reloadOrderList(false, true);
                },
                closeActivityPanel() {
                    this.s({
                        changeActivityPanelVisible: false
                    });
                },
                handleSearch: (0, i.t)(function (e) {
                    var { value: t, type: a } = (0, i.g)(e);
                    this.s({
                        searchValue: t,
                        keywordType: a
                    });
                    this.reloadOrderList(false, true);
                }),
                fetchSingleOrderItem: (0, i._)(function (e) {
                    var a = false;
                    var that = this;
                    var { parentOrderSn: s } = e;
                    return (0, i.n)(
                        (0, i.o)(function () {
                            return (0, i.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, i.fq),
                                        {},
                                        {
                                            data: {
                                                parentOrderSn: s
                                            }
                                        }
                                    )
                                ),
                                function (e) {
                                    var t = null == e ? void 0 : e.result;
                                    if (t) {
                                        var r = (0, i.cM)(t);
                                        a = true;
                                        return r;
                                    }
                                }
                            );
                        }, i.q),
                        function (e) {
                            return a ? e : {};
                        }
                    );
                }),
                updateListItem: (0, i._)(function (t) {
                    var that = this;
                    var { index: r } = t.detail;
                    var { orderIdList: s, orderMap: n } = that;
                    var o = n[s[r]];
                    if (o) {
                        return (0, i.f)(that.fetchSingleOrderItem(o).catch(i.e), function (t) {
                            if (null == t ? void 0 : t.parentOrderSn) {
                                that.s(e({}, 'orderMap.' + t.parentOrderSn, t));
                            }
                        });
                    }
                }),
                updateListItemWithData(a) {
                    var { index: r, updateInfo: s } = (0, i.g)(a);
                    var { orderIdList: n, orderMap: o } = this;
                    var l = o[n[r]];
                    if (l) {
                        this.s(e({}, 'orderMap.' + l.parentOrderSn, t(t({}, l), s)));
                    }
                },
                nx() {
                    var e = (0, i.k)(this.trackingData, 'shipGuide.learnBtn');
                    this.$click({
                        page_el_sn: e
                    });
                    this.s({
                        shipGuideVisible: true
                    });
                },
                ny() {
                    this.s({
                        shipGuideVisible: false
                    });
                },
                handleCopyPcLink() {
                    (0, i.P)({
                        data: 'https://ktt.pinduoduo.com'
                    });
                },
                nz: (0, i._)(function () {
                    var e;
                    var that = this;
                    return (0, i.f)(that.$baseRequest(t({}, i.fr)).catch(i.e), function (t) {
                        var i = !!(null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.enable);
                        that.s({
                            showPushReceiveTip: i
                        });
                    });
                }),
                nA: (0, i._)(function () {
                    var e;
                    var a;
                    var that = this;
                    if (null === (e = that.trackingData) || void 0 === e ? void 0 : e.pushReceiveBtn) {
                        that.$click({
                            page_el_sn: that.trackingData.pushReceiveBtn
                        });
                    }
                    if (!that.pushReceiveSharePanel.pushTicket) {
                        that.$showLoading();
                        return (0, i.f)(that.$baseRequest(t({}, i.cS)).catch(i.e), function (e) {
                            that.$hideLoading();
                            if (null === (a = null == e ? void 0 : e.result) || void 0 === a ? void 0 : a.ticket) {
                                that.s({
                                    pushReceiveSharePanel: {
                                        show: true,
                                        pushTicket: e.result.ticket,
                                        pushReceiveShareInfo: {
                                            title: '收到货品，检查无误记得确认收货哦～',
                                            imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/fe01.png.slim.png',
                                            path: i.L.myToReceiveOrderList,
                                            params: {
                                                push_ticket: e.result.ticket
                                            }
                                        },
                                        pushHelpSellShareInfo: {
                                            title: '你的团员收到货了吗？点击卡片邀请团员确认收货哦~',
                                            imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/21c5.png.slim.png',
                                            path: i.L.helpSellPushReceive,
                                            params: {
                                                supply_user_no: that.$getCurrentUserNo()
                                            }
                                        }
                                    }
                                });
                            }
                        });
                    }
                    that.s({
                        'pushReceiveSharePanel.show': true
                    });
                }),
                nB() {
                    this.s({
                        'pushReceiveSharePanel.show': false
                    });
                },
                handleRemarkFilterChange(e) {
                    var { item: t } = (0, i.g)(e);
                    if (t.title !== this.selectedRemarkFilter.title) {
                        this.s({
                            selectedRemarkFilter: t
                        });
                        this.reloadOrderList(false, true);
                    }
                },
                forwardAfterSaleList() {
                    (0, i.O)({
                        url: i.L.afterSalesList
                    });
                },
                hideSkeletonImg() {
                    this.s({
                        showSkeletonImg: false
                    });
                },
                nC(t) {
                    var { timeKey: a } = (0, i.g)(t);
                    this.logData = Object.assign(this.logData || {}, e({}, a, Date.now()));
                },
                empty() {},
                nD(e) {
                    var { name: t } = (0, i.g)(e);
                    var { closedTips: a } = this;
                    a.includes(t) ||
                        this.s({
                            closedTips: a.concat([t])
                        });
                },
                nE() {
                    this.s({
                        orderConfirmDialogVisible: !this.orderConfirmDialogVisible,
                        showTipDialog: false
                    });
                },
                nF: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, i.cT),
                                    {},
                                    {
                                        noErrorToast: true,
                                        data: {
                                            pageSize: 1,
                                            pageNumber: 1,
                                            onlyRedDot: true,
                                            queryRole: 4,
                                            applyTimeDescend: false
                                        }
                                    }
                                )
                            )
                            .catch(i.e),
                        function (t) {
                            if (null == t ? void 0 : t.result) {
                                that.s({
                                    afterSalesTotalCount: t.result.total || 0
                                });
                            }
                        }
                    );
                }),
                nG() {
                    var e;
                    this.$click({
                        page_el_sn: i.cL[i.cE.AFTER_SALES_LIST]
                    });
                    null === (e = this.$currentPage) ||
                        void 0 === e ||
                        e.$addNextShowCallback(() => {
                            this.nF();
                        });
                    (0, i.O)({
                        url: i.L.afterSalesList
                    });
                },
                nH: (0, i._)(function () {
                    var that = this;
                    var { orderTabNumMap: t } = that;
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_order/business/statistics/query_order_statistics',
                                $c: true
                            })
                            .catch(i.e),
                        function (a) {
                            var { hasWaitPickingUpOrder: r, waitPickupOrderCnt: s, waitShipOrderCnt: n, hasFulfillBanner: o } = (null == a ? void 0 : a.result) || {};
                            t[i.cE.LOGISTICS] = n;
                            t[i.cE.MENTION] = s;
                            that.s({
                                showOrderConfirmTip: !!r,
                                orderTabNumMap: t,
                                hasFulfillNannerTip: !!o
                            });
                        }
                    );
                }),
                getCloudStorageData() {
                    this.getCloudStorage(1010)
                        .then((e) => {
                            var t = null == e ? void 0 : e.time;
                            var i = new Date().getTime() - 259200000;
                            this.s({
                                showMentionTipQrcode: !t || i > t
                            });
                        })
                        .catch(i.e);
                },
                nI() {
                    this.setCloudStorage({
                        scene: 1010,
                        data: {
                            time: new Date().getTime()
                        }
                    });
                },
                handleToCheckOrderPay() {
                    var e;
                    var t;
                    var { selectActivity: a, timeLabel: r, startDate: s, endDate: n, startDateStr: o, endDateStr: l } = this;
                    null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(19);
                    null === (t = this.$currentPage) ||
                        void 0 === t ||
                        t.$eventChannel.emitPromise(19, {
                            selectActivity: a,
                            time: {
                                timeLabel: r,
                                startDate: s,
                                endDate: n,
                                startDateStr: o,
                                endDateStr: l
                            }
                        });
                    (0, i.O)({
                        url: i.L.checkAcgOrderPay
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b2.js'
    }
);
require('./mainAsy/a/b2.js');
