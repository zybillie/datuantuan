$gwx19_XC_54 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_54 || [];
        function gz$gwx19_XC_54_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择团购']);
                Z([3, 'eu5']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'list']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '暂无可选择的团购']);
                Z([3, 'getNextPage']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 2000]);
                Z([[7], [3, 'list']]);
                Z([[7], [3, 'item']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_54 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_54 = true;
        var x = ['./packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_54_1();
            var a2SB = _n('r');
            _rz(z, a2SB, 'style', 0, e, s, gg);
            var t3SB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a2SB, t3SB);
            var e4SB = _n('v');
            _rz(z, e4SB, 'class', 2, e, s, gg);
            var b5SB = _v();
            _(e4SB, b5SB);
            if (_oz(z, 3, e, s, gg)) {
                b5SB.wxVkey = 1;
                var o6SB = _n('bw');
                _rz(z, o6SB, 'hintText', 4, e, s, gg);
                _(b5SB, o6SB);
            } else {
                b5SB.wxVkey = 2;
                var x7SB = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var o8SB = _v();
                _(x7SB, o8SB);
                var f9SB = function (hATB, c0SB, oBTB, gg) {
                    var oDTB = _n('co');
                    _rz(z, oDTB, 'item', 11, hATB, c0SB, gg);
                    _(oBTB, oDTB);
                    return oBTB;
                };
                o8SB.wxXCkey = 4;
                _2z(z, 10, f9SB, e, s, gg, o8SB, 'item', 'index', '');
                _(b5SB, x7SB);
            }
            b5SB.wxXCkey = 1;
            b5SB.wxXCkey = 3;
            b5SB.wxXCkey = 3;
            _(a2SB, e4SB);
            _(r, a2SB);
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
                g = '$gwx19_XC_54';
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
    $gwx19_XC_54();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'] = [
        $gwx19_XC_54,
        './packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'] = $gwx19_XC_54(
        './packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.js';
define(
    'packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.js',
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
        var a = require('../../$/a5');
        var i = require('../../c');
        class s extends t.B {
            constructor(t) {
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_group/activity_feeds/query_own_supply_feeds',
                            $s: true,
                            $c: true
                        },
                        t
                    ),
                    pageNumberKey: 'pageNumber',
                    pageSizeKey: 'pageSize',
                    pageSize: 20,
                    key: 'activityNo',
                    name: 'QueryOwnSupplyFeeds'
                });
            }
            formatData(e) {
                return e.result.activityFeeds.map(t.dO);
            }
        }
        (0, a.p)({
            pageProperties: i.aZ,
            data: {
                hasMore: true,
                isLoading: false,
                list: []
            },
            onLoad() {
                this.getNextPage();
            },
            getListModel() {
                this.listModel ||
                    (this.listModel = new s({
                        data: {
                            needHelpSellCount: true
                        }
                    }));
                return this.listModel;
            },
            getNextPage() {
                this.setData({
                    isLoading: true
                });
                this.getListModel()
                    .getNextPage()
                    .then((e) => {
                        var { abort: t, list: a, originList: i, pageNumber: s } = e;
                        t ||
                            this.setData({
                                list: 1 === s ? a : this.list.concat(a),
                                hasMore: !!i.length,
                                isLoading: false
                            });
                    })
                    .catch((e) => {
                        this.setData({
                            hasMore: false,
                            isLoading: false
                        });
                    });
            },
            handleSelect(e) {
                var { index: a } = (0, t.g)(e);
                var { list: i } = this;
                this.$click({
                    page_el_sn: 5280741
                });
                this.$eventChannel.emit(33, i[a]);
                (0, t.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.js'
    }
);
require('./packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.js');
