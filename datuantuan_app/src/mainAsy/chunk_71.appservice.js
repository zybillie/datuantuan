$gwx3_XC_71 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_71 || [];
        function gz$gwx3_XC_71_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_71_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_71_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_71_1 = [];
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
                Z([
                    [2, '==='],
                    [[7], [3, 'currentPageSn']],
                    [1, 95906]
                ]);
                Z([3, 'bxg']);
                Z([[7], [3, 'topingList']]);
                Z([3, 'index']);
                Z([3, 'clickOftenItem']);
                Z([3, 'bxh']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([a, [3, 'often-toping-'], z[8]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'oftenBuyOwnerUserNo']],
                    [[6], [[7], [3, 'item']], [3, 'userNo']]
                ]);
                Z([3, 'wx/59f9']);
                Z([3, 'd']);
                Z([3, 'bxj']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'hasOrder']]);
                Z([
                    [2, '>='],
                    [[6], [[7], [3, 'topingList']], [3, 'length']],
                    [1, 5]
                ]);
                Z([3, 'vL']);
                Z(z[7]);
                Z(z[14]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/1558.png.slim.png']);
                Z([3, 'wx/08ab']);
                Z(z[13]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_71_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_71_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_71 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_71 = true;
        var x = ['./mainAsy/a/cu/b.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_71_1();
            var lEU = _v();
            _(r, lEU);
            if (_oz(z, 0, e, s, gg)) {
                lEU.wxVkey = 1;
                var aFU = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 1], [], e, s, gg);
                var tGU = _v();
                _(aFU, tGU);
                if (_oz(z, 2, e, s, gg)) {
                    tGU.wxVkey = 1;
                }
                var eHU = _n('v');
                _rz(z, eHU, 'class', 3, e, s, gg);
                var oJU = _v();
                _(eHU, oJU);
                var xKU = function (fMU, oLU, cNU, gg) {
                    var oPU = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-index', 2, 'data-user-no', 3, 'id', 4], [], fMU, oLU, gg);
                    var cQU = _v();
                    _(oPU, cQU);
                    if (_oz(z, 11, fMU, oLU, gg)) {
                        cQU.wxVkey = 1;
                        var lSU = _mz(z, 'a', ['src', 12, 'vClass', 1], [], fMU, oLU, gg);
                        _(cQU, lSU);
                    }
                    var aTU = _mz(z, 'j', ['externalClass', 14, 'src', 1], [], fMU, oLU, gg);
                    _(oPU, aTU);
                    var oRU = _v();
                    _(oPU, oRU);
                    if (_oz(z, 16, fMU, oLU, gg)) {
                        oRU.wxVkey = 1;
                    }
                    cQU.wxXCkey = 1;
                    cQU.wxXCkey = 3;
                    oRU.wxXCkey = 1;
                    _(cNU, oPU);
                    return cNU;
                };
                oJU.wxXCkey = 4;
                _2z(z, 4, xKU, e, s, gg, oJU, 'item', 'index', 'index');
                var bIU = _v();
                _(eHU, bIU);
                if (_oz(z, 17, e, s, gg)) {
                    bIU.wxVkey = 1;
                    var tUU = _mz(z, 'v', ['bind:tap', 18, 'class', 1], [], e, s, gg);
                    var eVU = _mz(z, 'j', ['externalClass', 20, 'src', 1], [], e, s, gg);
                    _(tUU, eVU);
                    var bWU = _mz(z, 'a', ['src', 22, 'vClass', 1], [], e, s, gg);
                    _(tUU, bWU);
                    _(bIU, tUU);
                }
                bIU.wxXCkey = 1;
                bIU.wxXCkey = 3;
                _(aFU, eHU);
                tGU.wxXCkey = 1;
                _(lEU, aFU);
            }
            lEU.wxXCkey = 1;
            lEU.wxXCkey = 3;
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
                g = '$gwx3_XC_71';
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
    $gwx3_XC_71();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cu/b.wxml'] = [$gwx3_XC_71, './mainAsy/a/cu/b.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cu/b.wxml'] = $gwx3_XC_71('./mainAsy/a/cu/b.wxml');
}
__wxRoute = 'mainAsy/a/cu/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cu/b.js';
define(
    'mainAsy/a/cu/b.js',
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
        var t = '';
        (0, e.p)({
            externalClasses: ['external-class'],
            p: {
                pageElSn: [0, ''],
                pageSectionSn: [0, ''],
                oftenBuyOwnerUserNo: [0, '']
            },
            d: {
                topingList: [],
                scrollLeft: 0,
                currentPageSn: 0
            },
            lifetimes: {
                attached() {
                    this.s({
                        currentPageSn: (0, e.k)(this.$currentPage, 'pageProperties.page_sn') || 0
                    });
                    this.vB();
                }
            },
            m: {
                vB: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/activity/query_often_buy_owner_list',
                                $c: true,
                                $e: true
                            })
                            .catch(e.e),
                        function (a) {
                            var n = (0, e.k)(a, 'result.list') || [];
                            var { pageSectionSn: i } = that;
                            that.s({
                                topingList: n.length > 1 ? n : []
                            });
                            if (n && n.length > 0) {
                                that.vC(i);
                            }
                        }
                    );
                }),
                clickOftenItem(a) {
                    var { userNo: n } = (0, e.g)(a);
                    var { pageElSn: i, oftenBuyOwnerUserNo: s, currentPageSn: r } = this;
                    var c = n;
                    n === s ? (c = '') : t !== c && this.changeTab(a);
                    if (c) {
                        t = c;
                    }
                    this.$click({
                        page_el_sn: i
                    });
                    95906 === r
                        ? (0, e.O)({
                              url: e.L.captain,
                              params: {
                                  user_no: n
                              }
                          })
                        : this.t('clickOftenItem', {
                              userNo: c
                          });
                },
                tt() {
                    var { pageSectionSn: e } = this;
                    this.vC(e);
                },
                vC(e) {
                    var { topingList: t = [] } = this;
                    var a = {
                        num: t.length
                    };
                    this.$impr({
                        page_el_sn: e,
                        extParams: a
                    });
                },
                changeTab(t) {
                    var {
                        dataset: { index: a },
                        offsetLeft: n
                    } = t.currentTarget;
                    var { windowWidth: i } = uni.getSystemInfoSync();
                    var s = uni.createSelectorQuery().in(this);
                    s.select('#often-toping-' + a).boundingClientRect();
                    s.exec((t) => {
                        if (t[0]) {
                            var { width: a } = t[0];
                            var s = n + a / 2 - i / 2 + (0, e.I)(20);
                            this.s({
                                scrollLeft: s
                            });
                        }
                    });
                },
                vL() {
                    var { currentPageSn: t } = this;
                    95906 === t
                        ? this.$click({
                              page_el_sn: 9747344
                          })
                        : this.$click({
                              page_el_sn: 9747331
                          });
                    (0, e.O)({
                        url: e.L.myJoinGroup
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cu/b.js'
    }
);
require('./mainAsy/a/cu/b.js');
