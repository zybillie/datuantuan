$gwx15_XC_33 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_33 || [];
        function gz$gwx15_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '注销账号需处理订单']);
                Z([
                    [2, '==='],
                    [[7], [3, 'hasDataStatus']],
                    [1, 0]
                ]);
                Z([3, 'dd']);
                Z([3, 'aspectFit']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/9948.png.slim.png']);
                Z([3, '$onPageViewTouchEnd']);
                Z([
                    [2, '==='],
                    [[7], [3, 'hasDataStatus']],
                    [1, 1]
                ]);
                Z([3, 'loadMoreOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'list']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'list']]);
                Z([3, 'parentOrderSn']);
                Z([3, 'updateListItem']);
                Z([3, 'updateListItemWithData']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, 'item-wrap']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'list']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, '暂无相关订单~']);
                Z([3, 'order']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_33 = true;
        var x = ['./packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_33_1();
            var fM2 = _n('r');
            _rz(z, fM2, 'style', 0, e, s, gg);
            var hO2 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fM2, hO2);
            var cN2 = _v();
            _(fM2, cN2);
            if (_oz(z, 2, e, s, gg)) {
                cN2.wxVkey = 1;
                var oP2 = _mz(z, 'g', ['externalClass', 3, 'mode', 1, 'src', 2], [], e, s, gg);
                _(cN2, oP2);
            } else {
                cN2.wxVkey = 2;
                var cQ2 = _n('v');
                _rz(z, cQ2, 'bind:touchend', 6, e, s, gg);
                var oR2 = _v();
                _(cQ2, oR2);
                if (_oz(z, 7, e, s, gg)) {
                    oR2.wxVkey = 1;
                }
                var aT2 = _mz(z, 's', ['bind:loadMore', 8, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var tU2 = _v();
                _(aT2, tU2);
                var eV2 = function (oX2, bW2, xY2, gg) {
                    var f12 = _mz(z, 'b2', ['bind:updateListItem', 16, 'bind:updateListItemWithData', 1, 'index', 2, 'item', 3, 'itemWrapClass', 4], [], oX2, bW2, gg);
                    _(xY2, f12);
                    return xY2;
                };
                tU2.wxXCkey = 4;
                _2z(z, 14, eV2, e, s, gg, tU2, 'item', 'index', 'parentOrderSn');
                _(cQ2, aT2);
                var lS2 = _v();
                _(cQ2, lS2);
                if (_oz(z, 21, e, s, gg)) {
                    lS2.wxVkey = 1;
                    var c22 = _mz(z, 'bw', ['hintText', 22, 'type', 1], [], e, s, gg);
                    _(lS2, c22);
                }
                oR2.wxXCkey = 1;
                lS2.wxXCkey = 1;
                lS2.wxXCkey = 3;
                _(cN2, cQ2);
            }
            var h32 = _n('t');
            _(fM2, h32);
            var o42 = _n('an');
            _rz(z, o42, 'id', 24, e, s, gg);
            _(fM2, o42);
            cN2.wxXCkey = 1;
            cN2.wxXCkey = 3;
            cN2.wxXCkey = 3;
            _(r, fM2);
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
                g = '$gwx15_XC_33';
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
    $gwx15_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml'] = [$gwx15_XC_33, './packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml'];
} else {
    __wxAppCode__['packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml'] = $gwx15_XC_33('./packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml');
}
__wxRoute = 'packageOther/pages/mallLogoutOrder/mallLogoutOrder';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/mallLogoutOrder/mallLogoutOrder.js';
define(
    'packageOther/pages/mallLogoutOrder/mallLogoutOrder.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../@babel/runtime/a');
        var r = require('../../../c');
        var a = require('../../$/a5');
        var i = require('../../c');
        class s extends r.B {
            constructor() {
                super({
                    requestConfig: {
                        url: '/api/ktt_order/business/query/quit_mall_order_list',
                        $c: true,
                        $s: true
                    },
                    key: 'parentOrderSn',
                    name: 'QuitMallOrderListModel',
                    useListId: true,
                    listIdKey: 'identifier'
                });
            }
            formatData(t) {
                var e;
                var a;
                this.hasMore = null === (e = t.result) || void 0 === e ? void 0 : e.hasNext;
                this.listId = null === (a = t.result) || void 0 === a ? void 0 : a.identifier;
                return (t.result.list || []).map(r.cM);
            }
        }
        var n = [
            {
                type: 1,
                content: '全部'
            },
            {
                type: 2,
                content: '售后中订单'
            },
            {
                type: 3,
                content: '待履约订单'
            }
        ];
        (0, a.p)({
            pageProperties: i.aX,
            behaviors: [r.cc, r.Z],
            listModel: null,
            data: {
                list: [],
                hasMore: true,
                isLoading: false,
                listLoadMoreError: false,
                hasDataStatus: -1,
                TAB_LIST: n,
                currentTab: n[0]
            },
            onLoad() {
                this.loadMoreOrderList();
            },
            getListModel() {
                this.listModel || (this.listModel = new s());
                return this.listModel;
            },
            loadMoreOrderList() {
                if (!this.isLoading) {
                    this.setData({
                        listLoadMoreError: false,
                        isLoading: true
                    });
                    var { currentTab: t } = this;
                    var e = {
                        type: t.type
                    };
                    this.getListModel()
                        .getNextPage({
                            data: e
                        })
                        .then((e) => {
                            var { abort: r, list: a, hasMore: i, isFirstPage: s } = e;
                            if (!r) {
                                var n = s ? a : this.list.concat(a || []);
                                this.setData({
                                    list: n,
                                    hasMore: i,
                                    isLoading: false,
                                    hasDataStatus: 1 === t.type && 0 === n.length ? 0 : 1
                                });
                            }
                        })
                        .catch(() => {
                            this.setData({
                                isLoading: false,
                                hasMore: false,
                                listLoadMoreError: true
                            });
                        });
                }
            },
            handleTapTab(t) {
                var { currentTab: e } = this;
                var { tab: a } = (0, r.g)(t);
                if (e.type !== a.type) {
                    this.setData({
                        currentTab: a,
                        list: [],
                        hasMore: true,
                        isLoading: false,
                        listLoadMoreError: false
                    });
                    this.getListModel().reset();
                    this.loadMoreOrderList();
                }
            },
            fetchSingleOrderItem: (0, r._)(function (t) {
                var e = false;
                var that = this;
                var { parentOrderSn: i } = t;
                return (0, r.n)(
                    (0, r.o)(function () {
                        return (0, r.f)(
                            that.$baseRequest({
                                url: '/api/ktt_order/business/query/order_detail',
                                $c: true,
                                $s: true,
                                data: {
                                    parentOrderSn: i
                                }
                            }),
                            function (t) {
                                var a = null == t ? void 0 : t.result;
                                if (a) {
                                    var i = (0, r.cM)(a);
                                    e = true;
                                    return i;
                                }
                            }
                        );
                    }, r.q),
                    function (t) {
                        return e ? t : {};
                    }
                );
            }),
            updateListItem: (0, r._)(function (t) {
                var a;
                var that = this;
                var { index: s } = t.detail;
                var { list: n } = that;
                var o = n[s];
                if (o) {
                    return (0, r.f)((0, r.cP)(1000), function () {
                        return (0, r.f)(that.fetchSingleOrderItem(o).catch(r.e), function (t) {
                            if ((null == t ? void 0 : t.parentOrderSn) && t.parentOrderSn === (null === (a = n[s]) || void 0 === a ? void 0 : a.parentOrderSn)) {
                                that.setData(e({}, 'list[' + s + ']', t));
                            }
                        });
                    });
                }
            }),
            updateListItemWithData(a) {
                var { index: i, updateInfo: s } = (0, r.g)(a);
                var { list: n } = this;
                var o = n[i];
                if (o) {
                    this.setData(e({}, 'list[' + i + ']', t(t({}, o), s)));
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/mallLogoutOrder/mallLogoutOrder.js'
    }
);
require('./packageOther/pages/mallLogoutOrder/mallLogoutOrder.js');
