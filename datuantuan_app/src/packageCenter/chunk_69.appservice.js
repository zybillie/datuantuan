$gwx8_XC_76 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_76 || [];
        function gz$gwx8_XC_76_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '库存不足的团']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadActivityData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'activityNo']);
                Z([3, 'handleClick']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([[7], [3, 'index']]);
                Z(z[12]);
                Z([3, 'd5']);
                Z([[7], [3, 'item']]);
                Z(z[13]);
                Z(z[16]);
                Z([1, false]);
                Z([[7], [3, 'viewGroupbalance']]);
                Z([[7], [3, 'viewSupplyInfo']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, '暂无库存不足的团']);
                Z([3, 'closeChooseMask']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'groupOptDisabledMap']]);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'chooseMaskVisible']]);
                Z(z[19]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_76 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_76 = true;
        var x = ['./packageCenter/pages/manageStockActivity/manageStockActivity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_76_1();
            var oTHC = _n('r');
            _rz(z, oTHC, 'style', 0, e, s, gg);
            var oVHC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oTHC, oVHC);
            var cUHC = _v();
            _(oTHC, cUHC);
            if (_oz(z, 2, e, s, gg)) {
                cUHC.wxVkey = 1;
                var lWHC = _n('v');
                var aXHC = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var tYHC = _v();
                _(aXHC, tYHC);
                var eZHC = function (o2HC, b1HC, x3HC, gg) {
                    var f5HC = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-activity-no', 2, 'data-index', 3], [], o2HC, b1HC, gg);
                    var c6HC = _mz(
                        z,
                        'hz',
                        ['activityNo', 14, 'bind:moreOperate', 1, 'data-item', 2, 'index', 3, 'item', 4, 'showShare', 5, 'viewGroupbalance', 6, 'viewSupplyInfo', 7],
                        [],
                        o2HC,
                        b1HC,
                        gg
                    );
                    _(f5HC, c6HC);
                    _(x3HC, f5HC);
                    return x3HC;
                };
                tYHC.wxXCkey = 4;
                _2z(z, 8, eZHC, e, s, gg, tYHC, 'item', 'index', 'activityNo');
                _(lWHC, aXHC);
                var h7HC = _n('t');
                _(lWHC, h7HC);
                _(cUHC, lWHC);
            } else if (_oz(z, 22, e, s, gg)) {
                cUHC.wxVkey = 2;
                var o8HC = _n('bw');
                _rz(z, o8HC, 'hintText', 23, e, s, gg);
                _(cUHC, o8HC);
            }
            var c9HC = _mz(z, 'fe', ['bind:cancel', 24, 'bind:chooseChange', 1, 'disabledMap', 2, 'options', 3, 'show', 4, 'showBottomArea', 5], [], e, s, gg);
            _(oTHC, c9HC);
            var o0HC = _n('an');
            _rz(z, o0HC, 'id', 30, e, s, gg);
            _(oTHC, o0HC);
            cUHC.wxXCkey = 1;
            cUHC.wxXCkey = 3;
            cUHC.wxXCkey = 3;
            _(r, oTHC);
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
                g = '$gwx8_XC_76';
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
    $gwx8_XC_76();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/manageStockActivity/manageStockActivity.wxml'] = [$gwx8_XC_76, './packageCenter/pages/manageStockActivity/manageStockActivity.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/manageStockActivity/manageStockActivity.wxml'] = $gwx8_XC_76('./packageCenter/pages/manageStockActivity/manageStockActivity.wxml');
}
__wxRoute = 'packageCenter/pages/manageStockActivity/manageStockActivity';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/manageStockActivity/manageStockActivity.js';
define(
    'packageCenter/pages/manageStockActivity/manageStockActivity.js',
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
        var i = require('../../../c');
        var a = require('../../c');
        var s = {
            url: '/api/ktt_rec/rec_feeds/query_under_stock_activity_feeds',
            $c: true,
            $s: true
        };
        var r = {
            url: '/api/ktt_rec/rec_feeds/ignore_activity_suggest',
            $c: true,
            $s: true
        };
        class o extends i.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(e({}, s), t),
                    pageNumberKey: 'page_no',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    useListId: true,
                    key: 'activityNo',
                    name: 'StockFeedsModel'
                });
            }
            formatList(t) {
                return (t.activityAndSuggestList || []).map((t) => {
                    var e = (0, i.fV)(t.activityInfo);
                    var { activityTitle: a, goodsPicList: s } = e;
                    e.goodsInfo.displayImageList = s || [];
                    e.title = a;
                    return e;
                });
            }
        }
        (0, i.f_)({
            pageProperties: a.bQ,
            behaviors: [i.g8, i.gM],
            initProperties: {
                feedsModel: null
            },
            data: {
                listData: [],
                isLoading: true,
                hasMore: false
            },
            methods: {
                onSign() {
                    this.loadActivityData();
                    this.updateAdminPermView();
                },
                updateAdminPermView() {
                    this.s({
                        viewGroupbalance: this.checkPerm('view_groupbalance', false),
                        viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false)
                    });
                    this.an();
                },
                getModel() {
                    this.feedsModel || (this.feedsModel = new o());
                    return this.feedsModel;
                },
                loadActivityData() {
                    var t = this.getModel();
                    this.s({
                        isLoading: true
                    });
                    return t
                        .getNextPage()
                        .then((t) => {
                            var { hasMore: e, list: i, pageNumber: a, abort: s } = t;
                            if (!s) {
                                var r = 1 === a ? i : this.listData.concat(i);
                                this.s({
                                    hasMore: e,
                                    listData: r,
                                    isLoading: false
                                });
                            }
                        })
                        .catch(() => {
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                },
                handleClick(e) {
                    var { activityNo: a } = (0, i.g)(e);
                    var { listData: s } = this;
                    (0, i.O)({
                        url: i.L.chainDetail,
                        params: {
                            collection_activity_no: a
                        },
                        events: {
                            acceptDataFromChainDetail: (e) => {
                                var { collectionActivityNo: i, status: a } = e;
                                var r = s.findIndex((t) => t.activityNo === i);
                                if (r >= 0) {
                                    this.s(t({}, 'listData[' + r + '].status', a));
                                }
                            }
                        }
                    });
                },
                ignoreActivityQuantity: (0, i._)(function () {
                    var that = this;
                    var { operateActivityInfo: a = {}, listData: s } = that;
                    var { activityNo: o } = a;
                    return (0, i.f)(
                        that.$showModal({
                            title: '确定忽略该团库存吗?',
                            content: '忽略后该团将不会出现在「管理库存不足团购」中',
                            cancelText: '取消',
                            confirmText: '确定忽略'
                        }),
                        function (a) {
                            if (null == a ? void 0 : a.confirm) {
                                that.$baseRequest(
                                    e(
                                        e({}, r),
                                        {},
                                        {
                                            data: {
                                                activityNo: o,
                                                suggestTypeCode: 5
                                            }
                                        }
                                    )
                                )
                                    .then(() => {
                                        that.$showToast({
                                            title: '已忽略'
                                        });
                                        var e = s.filter((t) => t.activityNo !== o);
                                        that.s({
                                            listData: e
                                        });
                                    })
                                    .catch(i.e);
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/manageStockActivity/manageStockActivity.js'
    }
);
require('./packageCenter/pages/manageStockActivity/manageStockActivity.js');
