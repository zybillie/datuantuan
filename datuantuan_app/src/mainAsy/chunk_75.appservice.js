$gwx3_XC_75 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_75 || [];
        function gz$gwx3_XC_75_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_75_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_75_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_75_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[6], [[7], [3, 'starResourceList']], [3, 'length']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isShow']],
                    [1, 'hfl'],
                    [1, 'ekw']
                ]);
                Z([[7], [3, 'isShow']]);
                Z([3, 'vS']);
                Z([3, 'dmw']);
                Z([[6], [[7], [3, 'collectionInfo']], [3, 'bannerUrl']]);
                Z([[7], [3, 'starResourceList']]);
                Z([3, 'index']);
                Z([3, 'handleToDetail']);
                Z([3, 'e2r']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'log']]);
                Z([3, 'e2s']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/9187.png.slim.png']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/9648.png.slim.png']);
                Z([3, 'e2v']);
                Z(z[15]);
                Z(z[15]);
                Z([3, 'aspectFill']);
                Z([1, 192]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'goodsPicInfo']], [3, 'picUrl']],
                    [[7], [3, 'DEFAULT_GOODS_IMGS']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'goodsPicInfo']], [3, 'type']],
                        [1, 1]
                    ],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'goodsPicInfo']], [3, 'picUrl']]
                ]);
                Z([3, 'ea']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/2845']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_75_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_75_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_75 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_75 = true;
        var x = ['./mainAsy/a/cv/d/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_75_1();
            var fSV = _v();
            _(r, fSV);
            if (_oz(z, 0, e, s, gg)) {
                fSV.wxVkey = 1;
                var cTV = _n('v');
                _rz(z, cTV, 'class', 1, e, s, gg);
                var hUV = _v();
                _(cTV, hUV);
                if (_oz(z, 2, e, s, gg)) {
                    hUV.wxVkey = 1;
                    var oVV = _mz(z, 'g', ['bindtap', 3, 'externalClass', 1, 'src', 2], [], e, s, gg);
                    _(hUV, oVV);
                }
                var cWV = _v();
                _(cTV, cWV);
                var oXV = function (aZV, lYV, t1V, gg) {
                    var b3V = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'data-index', 2, 'data-log', 3], [], aZV, lYV, gg);
                    var o4V = _n('v');
                    _rz(z, o4V, 'class', 12, aZV, lYV, gg);
                    var x5V = _n('g');
                    _rz(z, x5V, 'src', 13, aZV, lYV, gg);
                    _(o4V, x5V);
                    var o6V = _n('g');
                    _rz(z, o6V, 'src', 14, aZV, lYV, gg);
                    _(o4V, o6V);
                    _(b3V, o4V);
                    var f7V = _n('v');
                    _rz(z, f7V, 'class', 15, aZV, lYV, gg);
                    var h9V = _n('j');
                    _rz(z, h9V, 'externalClass', 16, aZV, lYV, gg);
                    var o0V = _mz(z, 'g', ['externalClass', 17, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], aZV, lYV, gg);
                    _(h9V, o0V);
                    _(f7V, h9V);
                    var c8V = _v();
                    _(f7V, c8V);
                    if (_oz(z, 21, aZV, lYV, gg)) {
                        c8V.wxVkey = 1;
                        var cAW = _mz(z, 'g', ['externalClass', 22, 'src', 1], [], aZV, lYV, gg);
                        _(c8V, cAW);
                    }
                    c8V.wxXCkey = 1;
                    c8V.wxXCkey = 3;
                    _(b3V, f7V);
                    _(t1V, b3V);
                    return t1V;
                };
                cWV.wxXCkey = 4;
                _2z(z, 6, oXV, e, s, gg, cWV, 'item', 'index', 'index');
                hUV.wxXCkey = 1;
                hUV.wxXCkey = 3;
                _(fSV, cTV);
            }
            fSV.wxXCkey = 1;
            fSV.wxXCkey = 3;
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
                g = '$gwx3_XC_75';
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
    $gwx3_XC_75();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cv/d/a.wxml'] = [$gwx3_XC_75, './mainAsy/a/cv/d/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cv/d/a.wxml'] = $gwx3_XC_75('./mainAsy/a/cv/d/a.wxml');
}
__wxRoute = 'mainAsy/a/cv/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cv/d/a.js';
define(
    'mainAsy/a/cv/d/a.js',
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

        var o = require('../../../../c');
        (0, o.p)({
            options: {
                styleIsolation: 'apply-shared'
            },
            p: {
                starResourceList: [4, []]
            },
            d: {
                DEFAULT_GOODS_IMGS: o.ar,
                collectionInfo: {
                    collectionSn: '',
                    bgUrl: '',
                    bgColor: '',
                    bannerUrl: ''
                },
                isShow: false
            },
            lifetimes: {
                attached() {
                    this.vR();
                }
            },
            m: {
                handleToDetail(t) {
                    var { index: l } = (0, o.g)(t);
                    var { resourceType: e } = this.starResourceList[l];
                    (0, o.O)({
                        url: o.L.starActivityZone,
                        params: {
                            reward_type: e
                        }
                    });
                },
                vR() {
                    this.$baseRequest({
                        url: '/api/ktt_gameplay/star_leader/help_sell/query/star/month/task/activity/tab',
                        $c: true,
                        data: {
                            type: 1
                        }
                    }).then((o) => {
                        var {
                            result: { collectionSn: t, bgColor: l, bgUrl: e, bannerUrl: r, isShow: a }
                        } = o;
                        if (a) {
                            this.s({
                                collectionInfo: {
                                    collectionSn: t,
                                    bgColor: l,
                                    bgUrl: e,
                                    bannerUrl: r
                                },
                                isShow: a
                            });
                        }
                    });
                },
                vS() {
                    var t;
                    var l;
                    var e;
                    (0, o.O)({
                        url: o.L.recommendStarActivity,
                        params: {
                            collection_sn: null === (t = this.collectionInfo) || void 0 === t ? void 0 : t.collectionSn,
                            bg: null === (l = this.collectionInfo) || void 0 === l ? void 0 : l.bgUrl,
                            color: null === (e = this.collectionInfo) || void 0 === e ? void 0 : e.bgColor
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cv/d/a.js'
    }
);
require('./mainAsy/a/cv/d/a.js');
