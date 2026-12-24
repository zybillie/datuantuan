$gwx3_XC_63 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_63 || [];
        function gz$gwx3_XC_63_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_63_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_63_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_63_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'fifthGameRank']], [3, 'hasSupplyEntry']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'fifthGameRank']], [3, 'status']],
                        [1, 30]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIndex']],
                    [1, 7992841],
                    [1, 7992889]
                ]);
                Z([3, 'n8']);
                Z([3, 'bw6 bw7 wrap-class']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'fifthGameRank']], [3, 'leaderSalesData']], [3, 'diffGmvYuan']],
                        [[6], [[6], [[7], [3, 'fifthGameRank']], [3, 'leaderSalesData']], [3, 'currBonusYuan']]
                    ],
                    [[6], [[6], [[7], [3, 'fifthGameRank']], [3, 'leaderSalesData']], [3, 'nextStageBonusYuan']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_63_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_63_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_63 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_63 = true;
        var x = ['./mainAsy/a/cn/b.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_63_1();
            var oFS = _v();
            _(r, oFS);
            if (_oz(z, 0, e, s, gg)) {
                oFS.wxVkey = 1;
                var lGS = _mz(z, 'e', ['useNew', -1, 'log', 1], [], e, s, gg);
                var aHS = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
                var tIS = _v();
                _(aHS, tIS);
                if (_oz(z, 4, e, s, gg)) {
                    tIS.wxVkey = 1;
                }
                tIS.wxXCkey = 1;
                _(lGS, aHS);
                _(oFS, lGS);
            }
            oFS.wxXCkey = 1;
            oFS.wxXCkey = 3;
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
                g = '$gwx3_XC_63';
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
    $gwx3_XC_63();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cn/b.wxml'] = [$gwx3_XC_63, './mainAsy/a/cn/b.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cn/b.wxml'] = $gwx3_XC_63('./mainAsy/a/cn/b.wxml');
}
__wxRoute = 'mainAsy/a/cn/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cn/b.js';
define(
    'mainAsy/a/cn/b.js',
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

        var e = require('../../../c');
        (0, e.p)({
            externalClasses: ['wrap-class'],
            pageLifetimes: {
                show() {
                    this.initData();
                }
            },
            b: [
                (0, e.bI)({
                    mapState: {
                        fifthGameRank: e.fK
                    }
                })
            ],
            d: {
                isIndex: false
            },
            m: {
                initData() {
                    var a;
                    var t = (null === (a = this.$currentPage) || void 0 === a ? void 0 : a.pageProperties.page_name) === e.bA.page_name;
                    this.s({
                        isIndex: t
                    });
                    this.$baseRequest({
                        url: '/api/ktt_gameplay/season/sales_rank/entry/query',
                        $c: true,
                        noNeedProxy: !!t
                    }).then((a) => {
                        var {
                            result: {
                                hasSupplyEntry: t,
                                hasEntry: s,
                                conference: n,
                                status: r,
                                hasAdmissionTicket: i,
                                leaderSalesData: { currGmv: u = 0, nextStageGmv: c = 0, currBonus: o, nextStageBonus: p } = {}
                            }
                        } = a;
                        (0, e.b5)(
                            (0, e.fI)({
                                fifthGameRank: {
                                    hasSupplyEntry: s || t,
                                    status: r,
                                    hasAdmissionTicket: i,
                                    conferenceYuan: [0, 10, 15, 50, 50][n || 0],
                                    leaderSalesData: {
                                        diffGmvYuan: (0, e.fJ)((c - u || 0) / 100, true),
                                        currGmvYuan: Math.round(e.N.price(u, 100)),
                                        nextStageGmvYuan: Math.round(e.N.price(c, 100)),
                                        currBonusYuan: Math.round(e.N.price(o, 100)),
                                        nextStageBonusYuan: Math.round(e.N.price(p, 100))
                                    }
                                }
                            })
                        );
                    });
                },
                n8() {
                    var { isIndex: a } = this;
                    this.$click({
                        page_el_sn: a ? 7992841 : 7992889
                    });
                    (0, e.O)({
                        url: e.L.summerRankActivity,
                        params: a
                            ? {
                                  scene_user_no: (0, e.ae)()
                              }
                            : {}
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cn/b.js'
    }
);
require('./mainAsy/a/cn/b.js');
