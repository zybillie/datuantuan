$gwx3_XC_65 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_65 || [];
        function gz$gwx3_XC_65_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'topingList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'topingList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'tt']);
                Z([[7], [3, 'topingList']]);
                Z([3, 'index']);
                Z([3, 'clickTopingItem']);
                Z([3, 'bxh']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([a, [3, 'toping-'], z[6]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'oftenSoldSupplyOwnerUerNo']],
                    [[6], [[7], [3, 'item']], [3, 'userNo']]
                ]);
                Z([3, 'wx/59f9']);
                Z([3, 'd']);
                Z([3, 'bxj']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_65 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_65 = true;
        var x = ['./mainAsy/a/cp/b.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_65_1();
            var hQS = _v();
            _(r, hQS);
            if (_oz(z, 0, e, s, gg)) {
                hQS.wxVkey = 1;
                var oRS = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 1], [], e, s, gg);
                var cSS = _v();
                _(oRS, cSS);
                var oTS = function (aVS, lUS, tWS, gg) {
                    var bYS = _mz(z, 'v', ['bind:tap', 4, 'class', 1, 'data-index', 2, 'data-user-no', 3, 'id', 4], [], aVS, lUS, gg);
                    var oZS = _v();
                    _(bYS, oZS);
                    if (_oz(z, 9, aVS, lUS, gg)) {
                        oZS.wxVkey = 1;
                        var x1S = _mz(z, 'a', ['src', 10, 'vClass', 1], [], aVS, lUS, gg);
                        _(oZS, x1S);
                    }
                    var o2S = _mz(z, 'j', ['externalClass', 12, 'src', 1], [], aVS, lUS, gg);
                    _(bYS, o2S);
                    oZS.wxXCkey = 1;
                    oZS.wxXCkey = 3;
                    _(tWS, bYS);
                    return tWS;
                };
                cSS.wxXCkey = 4;
                _2z(z, 2, oTS, e, s, gg, cSS, 'item', 'index', 'index');
                _(hQS, oRS);
            }
            hQS.wxXCkey = 1;
            hQS.wxXCkey = 3;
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
                g = '$gwx3_XC_65';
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
    $gwx3_XC_65();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cp/b.wxml'] = [$gwx3_XC_65, './mainAsy/a/cp/b.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cp/b.wxml'] = $gwx3_XC_65('./mainAsy/a/cp/b.wxml');
}
__wxRoute = 'mainAsy/a/cp/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cp/b.js';
define(
    'mainAsy/a/cp/b.js',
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

        var t = require('../../../c');
        var e = '';
        (0, t.p)({
            externalClasses: ['external-class'],
            p: {
                pageElSn: [0, ''],
                tab: [0, ''],
                pageSectionSn: [0, ''],
                tableName: [
                    0,
                    '',
                    function (t) {
                        if ((this.allTopingList || []).length > 0) {
                            this.vA(t);
                        }
                    }
                ],
                oftenSoldSupplyOwnerUerNo: [0, '']
            },
            allTopingList: [],
            d: {
                topingList: [],
                scrollLeft: 0
            },
            lifetimes: {
                attached() {
                    this.vB();
                }
            },
            m: {
                vA(t) {
                    var e = this.allTopingList || [];
                    var a = [...e];
                    if ([5, 300].includes(Number(t))) {
                        a = e.length > 1 ? e : [];
                    }
                    this.s({
                        topingList: a
                    });
                },
                vB: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/help_sell/query_help_sell_topping',
                                $c: true,
                                $e: true
                            })
                            .catch(t.e),
                        function (a) {
                            var i = (0, t.k)(a, 'result.list') || [];
                            var { pageSectionSn: n, tableName: s } = that;
                            that.allTopingList = i;
                            that.vA(s);
                            var { topingList: l } = that;
                            if (l && l.length > 0) {
                                that.vC(s, n);
                            }
                        }
                    );
                }),
                clickTopingItem(a) {
                    var { userNo: i } = (0, t.g)(a);
                    var { pageElSn: n, tableName: s, tab: l, oftenSoldSupplyOwnerUerNo: r } = this;
                    var o = i;
                    i === r ? (o = '') : e !== o && this.changeTab(a);
                    if (o) {
                        e = o;
                    }
                    var c = {
                        table_name: s
                    };
                    if (l) {
                        c.tab = l;
                    }
                    this.$click({
                        page_el_sn: n,
                        extParams: c
                    });
                    this.t('clickTopingItem', {
                        userNo: o
                    });
                },
                tt() {
                    var { tableName: t, pageSectionSn: e } = this;
                    this.vC(t, e);
                },
                vC(t, e) {
                    var { tab: a, topingList: i = [] } = this;
                    var n = {
                        table_name: t,
                        num: i.length
                    };
                    if (a) {
                        n.tab = a;
                    }
                    this.$impr({
                        page_el_sn: e,
                        extParams: n
                    });
                },
                changeTab(e) {
                    var {
                        dataset: { index: a },
                        offsetLeft: i
                    } = e.currentTarget;
                    var { windowWidth: n } = uni.getSystemInfoSync();
                    var s = uni.createSelectorQuery().in(this);
                    s.select('#toping-' + a).boundingClientRect();
                    s.exec((e) => {
                        if (e[0]) {
                            var { width: a } = e[0];
                            var s = i + a / 2 - n / 2 + (0, t.I)(20);
                            this.s({
                                scrollLeft: s
                            });
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cp/b.js'
    }
);
require('./mainAsy/a/cp/b.js');
