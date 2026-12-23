$gwx19_XC_76 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_76 || [];
        function gz$gwx19_XC_76_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '推荐佣金支出详情']);
                Z([3, 'e0q']);
                Z([3, 'Kq']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_76 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_76 = true;
        var x = ['./packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_76_1();
            var b57B = _n('r');
            _rz(z, b57B, 'style', 0, e, s, gg);
            var o67B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(b57B, o67B);
            var x77B = _n('v');
            _rz(z, x77B, 'class', 2, e, s, gg);
            var o87B = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
            var f97B = _v();
            _(o87B, f97B);
            var c07B = function (oB8B, hA8B, cC8B, gg) {
                var lE8B = _mz(z, 'j', ['externalClass', 10, 'src', 1], [], oB8B, hA8B, gg);
                _(cC8B, lE8B);
                return cC8B;
            };
            f97B.wxXCkey = 4;
            _2z(z, 8, c07B, e, s, gg, f97B, 'item', 'index', 'index');
            _(x77B, o87B);
            var aF8B = _n('t');
            _(x77B, aF8B);
            _(b57B, x77B);
            _(r, b57B);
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
                g = '$gwx19_XC_76';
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
    $gwx19_XC_76();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml'] = [$gwx19_XC_76, './packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml'] = $gwx19_XC_76('./packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml');
}
__wxRoute = 'packageHelpSell/pages/recoCommDetail/recoCommDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/recoCommDetail/recoCommDetail.js';
define(
    'packageHelpSell/pages/recoCommDetail/recoCommDetail.js',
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
        var r = require('../../../c');
        var a = require('../../c');
        (0, r.f_)({
            pageProperties: a.bD,
            initProperties: {
                pageNumber: 1,
                userNo: ''
            },
            data: {
                listData: [],
                hasMore: true,
                isLoading: false
            },
            methods: {
                onLoad() {
                    var { user_no: e = '' } = this.$query;
                    this.userNo = e;
                    this.Kq();
                },
                Kq: (0, r._)(function () {
                    var that = this;
                    var { listData: s } = that;
                    var i = that.pageNumber;
                    that.s({
                        isLoading: true
                    });
                    return (0, r.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, a.bE),
                                    {},
                                    {
                                        data: {
                                            query_user_no: that.userNo,
                                            page_number: i,
                                            page_size: 20
                                        }
                                    }
                                )
                            )
                            .catch(r.e),
                        function (a) {
                            that.s({
                                isLoading: false
                            });
                            if (a && a.result) {
                                that.pageNumber++;
                                var { beRecommendedUserList: u } = a.result;
                                var n = (u || []).map((a) => {
                                    var { recommendAmt: t, recommendOrderAmt: s } = a;
                                    return e(
                                        e({}, a),
                                        {},
                                        {
                                            recommendAmtYuan: r.N.price(t, 100),
                                            recommendOrderAmtYuan: r.N.price(s, 100)
                                        }
                                    );
                                });
                                that.s({
                                    listData: 1 === i ? n : s.concat(n),
                                    hasMore: n.length > 0
                                });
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
        currentFile: 'packageHelpSell/pages/recoCommDetail/recoCommDetail.js'
    }
);
require('./packageHelpSell/pages/recoCommDetail/recoCommDetail.js');
