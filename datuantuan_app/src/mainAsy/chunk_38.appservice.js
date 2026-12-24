$gwx3_XC_34 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_34 || [];
        function gz$gwx3_XC_34_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'a8d item-right-class']);
                Z([3, 'a8e item-content-class']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z([3, 'a8f']);
                Z([3, 'm4']);
                Z([3, 'aspectFill']);
                Z([3, '66']);
                Z(z[2]);
                Z([[6], [[7], [3, 'item']], [3, 'couponSubTitle']]);
                Z(z[8]);
                Z([[6], [[7], [3, 'item']], [3, 'couponContent']]);
                Z([[7], [3, 'showCountDown']]);
                Z([[4], [[5], [[8], 'showTime', [1, true]]]]);
                Z([[6], [[7], [3, 'item']], [3, 'effectiveTimeEnd']]);
                Z([3, 'akk']);
                Z([3, 'right']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_34 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_34 = true;
        var x = ['./mainAsy/a/bs.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_34_1();
            var oZK = _n('v');
            _rz(z, oZK, 'class', 0, e, s, gg);
            var c1K = _n('v');
            _rz(z, c1K, 'class', 1, e, s, gg);
            var o2K = _v();
            _(c1K, o2K);
            if (_oz(z, 2, e, s, gg)) {
                o2K.wxVkey = 1;
                var t5K = _n('v');
                _rz(z, t5K, 'class', 3, e, s, gg);
                var b7K = _mz(z, 'g', ['externalClass', 4, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
                _(t5K, b7K);
                var e6K = _v();
                _(t5K, e6K);
                if (_oz(z, 8, e, s, gg)) {
                    e6K.wxVkey = 1;
                }
                e6K.wxXCkey = 1;
                _(o2K, t5K);
            } else if (_oz(z, 9, e, s, gg)) {
                o2K.wxVkey = 2;
            }
            var l3K = _v();
            _(c1K, l3K);
            if (_oz(z, 10, e, s, gg)) {
                l3K.wxVkey = 1;
            }
            var a4K = _v();
            _(c1K, a4K);
            if (_oz(z, 11, e, s, gg)) {
                a4K.wxVkey = 1;
                var o8K = _mz(z, 'cx', ['customTexts', 12, 'endTime', 1, 'externalClass', 2], [], e, s, gg);
                _(a4K, o8K);
            } else {
                a4K.wxVkey = 2;
            }
            o2K.wxXCkey = 1;
            o2K.wxXCkey = 3;
            l3K.wxXCkey = 1;
            a4K.wxXCkey = 1;
            a4K.wxXCkey = 3;
            _(oZK, c1K);
            var x9K = _n('slot');
            _rz(z, x9K, 'name', 15, e, s, gg);
            _(oZK, x9K);
            _(r, oZK);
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
                g = '$gwx3_XC_34';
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
    $gwx3_XC_34();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bs.wxml'] = [$gwx3_XC_34, './mainAsy/a/bs.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bs.wxml'] = $gwx3_XC_34('./mainAsy/a/bs.wxml');
}
__wxRoute = 'mainAsy/a/bs';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bs.js';
define(
    'mainAsy/a/bs.js',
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

        var t = require('../../c');
        (0, t.p)({
            options: {
                multipleSlots: true
            },
            externalClasses: ['item-class', 'item-left-class', 'item-right-class', 'item-content-class'],
            p: {
                item: [
                    3,
                    {},
                    function (t) {
                        var { baseFontSize: e } = this;
                        var s = (t.couponAmountYuan || '').length;
                        var i = Math.max(s - 3, 0);
                        var n = t.effectiveTimeEnd - Date.now() < 86400000;
                        this.s({
                            fontSize: e - 6 * i,
                            subFontSize: Math.ceil(0.53 * e) - 4 * i,
                            showCountDown: n
                        });
                    }
                ],
                baseFontSize: [1, 60],
                style: [0, 'white']
            },
            d: {
                COUPON_STATUS: t.ee,
                fontSize: 60,
                subFontSize: 40,
                showCountDown: false
            },
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bs.js'
    }
);
require('./mainAsy/a/bs.js');
