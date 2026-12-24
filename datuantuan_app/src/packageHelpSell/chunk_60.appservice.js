$gwx19_XC_57 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_57 || [];
        function gz$gwx19_XC_57_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'crowdName']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'navToDetail']);
                Z([3, 'ctl']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'isSubscribed']]);
                Z([3, 'goToChat']);
                Z(z[12]);
                Z([3, 'wx/8a51']);
                Z([3, 'a13']);
                Z([1, false]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, '暂无数据']);
                Z([3, 'handleToCreate']);
                Z([3, '创建运营计划']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_57 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_57 = true;
        var x = ['./packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_57_1();
            var oRTB = _n('r');
            _rz(z, oRTB, 'style', 0, e, s, gg);
            var tUTB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oRTB, tUTB);
            var lSTB = _v();
            _(oRTB, lSTB);
            if (_oz(z, 2, e, s, gg)) {
                lSTB.wxVkey = 1;
                var eVTB = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var bWTB = _v();
                _(eVTB, bWTB);
                var oXTB = function (oZTB, xYTB, f1TB, gg) {
                    var h3TB = _mz(z, 'v', ['catchtap', 10, 'class', 1, 'data-user-no', 2], [], oZTB, xYTB, gg);
                    var c5TB = _mz(z, 'j', ['externalClass', 13, 'src', 1], [], oZTB, xYTB, gg);
                    _(h3TB, c5TB);
                    var o4TB = _v();
                    _(h3TB, o4TB);
                    if (_oz(z, 15, oZTB, xYTB, gg)) {
                        o4TB.wxVkey = 1;
                    }
                    var o6TB = _mz(z, 'a', ['catchtap', 16, 'data-user-no', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], oZTB, xYTB, gg);
                    _(h3TB, o6TB);
                    o4TB.wxXCkey = 1;
                    _(f1TB, h3TB);
                    return f1TB;
                };
                bWTB.wxXCkey = 4;
                _2z(z, 8, oXTB, e, s, gg, bWTB, 'item', 'index', 'index');
                _(lSTB, eVTB);
            }
            var aTTB = _v();
            _(oRTB, aTTB);
            if (_oz(z, 21, e, s, gg)) {
                aTTB.wxVkey = 1;
                var l7TB = _n('bw');
                _rz(z, l7TB, 'hintText', 22, e, s, gg);
                _(aTTB, l7TB);
            }
            var a8TB = _mz(z, 'hw', ['bind:confirm', 23, 'okText', 1], [], e, s, gg);
            _(oRTB, a8TB);
            lSTB.wxXCkey = 1;
            lSTB.wxXCkey = 3;
            aTTB.wxXCkey = 1;
            aTTB.wxXCkey = 3;
            _(r, oRTB);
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
                g = '$gwx19_XC_57';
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
    $gwx19_XC_57();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'] = [
        $gwx19_XC_57,
        './packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'] = $gwx19_XC_57(
        './packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.js';
define(
    'packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var a = require('../../c');
        function r(a) {
            var { commissionIn: r, helpSellOrderAmt: s, helpSellRefundAmt: i, userBaseInfoVo: o } = a;
            return e(
                e(e({}, a), o),
                {},
                {
                    commissionIn: t.N.price(r, 100),
                    helpSellOrderAmt: t.N.price(s, 100),
                    helpSellRefundAmt: t.N.price(i, 100)
                }
            );
        }
        class s extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gateway/business/statistics/help_sell/layer/detail',
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    pageSizeKey: 'page_size',
                    pageSize: 20,
                    pageNumberKey: 'page_number',
                    key: 'userNo',
                    name: 'LayerListModel'
                });
            }
            formatData(e) {
                var { helpSellLayerDetailStatVolist: t = [] } = e.result;
                return t.map(r);
            }
        }
        (0, t.f_)({
            pageProperties: a.b8,
            behaviors: [],
            initProperties: {
                layerModel: null
            },
            data: {
                listData: [],
                hasMore: false,
                isLoading: true,
                crowdId: '',
                crowdName: '',
                crowdCnt: '',
                crowdDesc: ''
            },
            methods: {
                onLoad() {
                    this.$eventChannel.on(342, (e) => {
                        var { crowdId: t, crowdName: a, crowdCnt: r, desc: s } = e;
                        this.s({
                            crowdId: t,
                            crowdName: a,
                            crowdCnt: r,
                            crowdDesc: s
                        });
                        this.JF().updateRequestParams({
                            data: {
                                type: t
                            }
                        });
                        this.loadMoreList();
                    });
                },
                JF() {
                    this.layerModel || (this.layerModel = new s());
                    return this.layerModel;
                },
                loadMoreList() {
                    this.s({
                        isLoading: true
                    });
                    this.JF()
                        .getNextPage()
                        .then((e) => {
                            var { abort: t, list: a = [], originList: r = [], pageNumber: s } = e;
                            t ||
                                this.s({
                                    hasMore: r.length > 0,
                                    listData: 1 === s ? a : this.listData.concat(a),
                                    isLoading: false
                                });
                        })
                        .catch(() => {
                            this.s({
                                hasMore: false,
                                isLoading: false
                            });
                        });
                },
                goToChat(e) {
                    var { userNo: a } = (0, t.g)(e);
                    (0, t.Y)({
                        toUserNo: a
                    });
                },
                handleToCreate: (0, t.bM)(
                    (0, t._)(function () {
                        var that = this;
                        var { crowdId: a } = that;
                        return (0, t.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/crm/query/create/limit',
                                    $c: true,
                                    data: {
                                        user_pkg_sn: a,
                                        operation_type: 3
                                    }
                                })
                                .catch(t.e),
                            function (a) {
                                (0, t.k)(a, 'result.hasLimit')
                                    ? that.$showToast({
                                          title: '您今日已发送过召回了，请明日再来~'
                                      })
                                    : (0, t.O)({
                                          url: t.L.createOperationPlan
                                      });
                            }
                        );
                    })
                ),
                navToDetail(e) {
                    var { userNo: a } = (0, t.g)(e);
                    (0, t.O)({
                        url: t.L.helpSellDetail,
                        params: {
                            help_sell_user_no: a
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.js'
    }
);
require('./packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.js');
