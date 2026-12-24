$gwx3_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_29 || [];
        function gz$gwx3_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'dd']);
                Z([3, 'a7d']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'bizToastData']], [3, 'feed']], [3, 'participantList']], [1, 0]], [3, 'avatar']],
                    [[6], [[7], [3, 'defaultAvatar']], [1, 0]]
                ]);
                Z([3, 'a7e']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'bizToastData']], [3, 'feed']], [3, 'participantList']], [1, 1]], [3, 'avatar']],
                    [[6], [[7], [3, 'defaultAvatar']], [1, 1]]
                ]);
                Z(z[5]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'bizToastData']], [3, 'feed']], [3, 'participantList']], [1, 2]], [3, 'avatar']],
                    [[6], [[7], [3, 'defaultAvatar']], [1, 2]]
                ]);
                Z(z[5]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'bizToastData']], [3, 'order']], [3, 'discountAmount']]
                    ]
                ]);
                Z([[6], [[6], [[7], [3, 'bizToastData']], [3, 'order']], [3, 'expireTime']]);
                Z([3, 'a7w']);
                Z(z[11]);
                Z([3, 'a7v']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[6], [[7], [3, 'bizToastData']], [3, 'order']], [3, 'subOrderList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'a7k a7l']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'bizToastData']], [3, 'order']], [3, 'subOrderList']], [1, 0]], [3, 'thumbUrl']],
                    [[7], [3, 'DEFAULT_GOODS_IMGS']]
                ]);
                Z([3, 'a7t']);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'bizToastData']], [3, 'order']], [3, 'subOrderList']], [1, 0]], [3, 'goodsNumber']]);
                Z([3, 'a7k a7o']);
                Z([3, 'item']);
                Z([[6], [[6], [[7], [3, 'bizToastData']], [3, 'order']], [3, 'subOrderList']]);
                Z([3, 'key']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'thumbUrl']],
                    [[7], [3, 'DEFAULT_GOODS_IMGS']]
                ]);
                Z(z[18]);
                Z([[7], [3, 'total']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_29 = true;
        var x = ['./mainAsy/a/bm.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_29_1();
            var hEJ = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var oFJ = _n('v');
            _rz(z, oFJ, 'class', 2, e, s, gg);
            var lIJ = _n('v');
            _rz(z, lIJ, 'class', 3, e, s, gg);
            var aJJ = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
            _(lIJ, aJJ);
            var tKJ = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
            _(lIJ, tKJ);
            var eLJ = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
            _(lIJ, eLJ);
            _(oFJ, lIJ);
            var cGJ = _v();
            _(oFJ, cGJ);
            if (_oz(z, 10, e, s, gg)) {
                cGJ.wxVkey = 1;
                var bMJ = _mz(z, 'cx', ['endTime', 11, 'externalClass', 1], [], e, s, gg);
                _(cGJ, bMJ);
            } else {
                cGJ.wxVkey = 2;
                var oNJ = _mz(z, 'cx', ['endTime', 13, 'externalClass', 1], [], e, s, gg);
                _(cGJ, oNJ);
            }
            var oHJ = _v();
            _(oFJ, oHJ);
            if (_oz(z, 15, e, s, gg)) {
                oHJ.wxVkey = 1;
                var xOJ = _n('v');
                _rz(z, xOJ, 'class', 16, e, s, gg);
                var fQJ = _mz(z, 'a', ['src', 17, 'vClass', 1], [], e, s, gg);
                _(xOJ, fQJ);
                var oPJ = _v();
                _(xOJ, oPJ);
                if (_oz(z, 19, e, s, gg)) {
                    oPJ.wxVkey = 1;
                }
                oPJ.wxXCkey = 1;
                _(oHJ, xOJ);
            } else {
                oHJ.wxVkey = 2;
                var cRJ = _n('v');
                _rz(z, cRJ, 'class', 20, e, s, gg);
                var oTJ = _v();
                _(cRJ, oTJ);
                var cUJ = function (lWJ, oVJ, aXJ, gg) {
                    var eZJ = _mz(z, 'a', ['src', 24, 'vClass', 1], [], lWJ, oVJ, gg);
                    _(aXJ, eZJ);
                    return aXJ;
                };
                oTJ.wxXCkey = 4;
                _2z(z, 22, cUJ, e, s, gg, oTJ, 'item', 'index', 'key');
                var hSJ = _v();
                _(cRJ, hSJ);
                if (_oz(z, 26, e, s, gg)) {
                    hSJ.wxVkey = 1;
                }
                hSJ.wxXCkey = 1;
                _(oHJ, cRJ);
            }
            cGJ.wxXCkey = 1;
            cGJ.wxXCkey = 3;
            cGJ.wxXCkey = 3;
            oHJ.wxXCkey = 1;
            oHJ.wxXCkey = 3;
            oHJ.wxXCkey = 3;
            _(hEJ, oFJ);
            _(r, hEJ);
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
                g = '$gwx3_XC_29';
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
    $gwx3_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bm.wxml'] = [$gwx3_XC_29, './mainAsy/a/bm.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bm.wxml'] = $gwx3_XC_29('./mainAsy/a/bm.wxml');
}
__wxRoute = 'mainAsy/a/bm';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bm.js';
define(
    'mainAsy/a/bm.js',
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

        var r = require('../../c');
        (0, r.p)({
            d: {
                DEFAULT_GOODS_IMGS: r.ar
            },
            p: {
                bizToastData: [
                    3,
                    {},
                    function (r) {
                        var a;
                        var t;
                        if ((null === (t = null === (a = null == r ? void 0 : r.order) || void 0 === a ? void 0 : a.subOrderList) || void 0 === t ? void 0 : t.length) > 0) {
                            var e = r.order.subOrderList.reduce((r, a) => r + a.goodsNumber, 0);
                            this.s({
                                total: e
                            });
                        }
                    }
                ]
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                    for (var a = new Set(); a.size < 3 && a.size < r.fb.length; ) {
                        var t = Math.floor(Math.random() * r.fb.length);
                        a.add(r.fb[t]);
                    }
                    this.s({
                        defaultAvatar: [...a]
                    });
                }
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                goToOrderDetail() {
                    var a;
                    var t;
                    this.handleClose();
                    if (null === (t = null === (a = this.bizToastData) || void 0 === a ? void 0 : a.order) || void 0 === t ? void 0 : t.parentOrderSn) {
                        var e = {
                            order_sn: this.bizToastData.order.parentOrderSn
                        };
                        (0, r.O)({
                            url: r.L.toPayOrderDetail,
                            params: e
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bm.js'
    }
);
require('./mainAsy/a/bm.js');
