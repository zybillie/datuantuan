$gwx3_XC_69 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_69 || [];
        function gz$gwx3_XC_69_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_69_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_69_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_69_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'loaded']],
                    [1, ''],
                    [1, 'display: none']
                ]);
                Z([3, 'aia']);
                Z([[7], [3, 'showClose']]);
                Z([[7], [3, 'qrCodeContainer']]);
                Z([[7], [3, 'qrCodeContainerUrl']]);
                Z([3, 'a5z']);
                Z([3, 'tV']);
                Z([3, 't0']);
                Z([a, [3, 'width: '], [[7], [3, 'width']], [3, 'rpx; height: '], [[7], [3, 'height']], [3, 'rpx;']]);
                Z([[7], [3, 'isPressScan']]);
                Z([[7], [3, 'qrCodeUrl']]);
                Z([3, 'a50']);
                Z(z[4]);
                Z(z[8]);
                Z(z[10]);
                Z(z[11]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_69_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_69_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_69 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_69 = true;
        var x = ['./mainAsy/a/7.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_69_1();
            var a2T = _mz(z, 'c', ['showClose', 0, 'style', 1], [], e, s, gg);
            var t3T = _n('v');
            _rz(z, t3T, 'class', 2, e, s, gg);
            var e4T = _v();
            _(t3T, e4T);
            if (_oz(z, 3, e, s, gg)) {
                e4T.wxVkey = 1;
            }
            var b5T = _v();
            _(t3T, b5T);
            if (_oz(z, 4, e, s, gg)) {
                b5T.wxVkey = 1;
                var x7T = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                _(b5T, x7T);
            }
            var o8T = _mz(z, 'a', ['bind:imgLoadFinish', 7, 'bind:longpress', 1, 'externalStyle', 2, 'showMenuByLongpress', 3, 'src', 4, 'vClass', 5], [], e, s, gg);
            _(t3T, o8T);
            var o6T = _v();
            _(t3T, o6T);
            if (_oz(z, 13, e, s, gg)) {
                o6T.wxVkey = 1;
                var f9T = _mz(z, 'a', ['bind:longpress', 14, 'showMenuByLongpress', 1, 'src', 2], [], e, s, gg);
                _(o6T, f9T);
            }
            e4T.wxXCkey = 1;
            b5T.wxXCkey = 1;
            b5T.wxXCkey = 3;
            o6T.wxXCkey = 1;
            o6T.wxXCkey = 3;
            _(a2T, t3T);
            _(r, a2T);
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
                g = '$gwx3_XC_69';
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
    $gwx3_XC_69();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/7.wxml'] = [$gwx3_XC_69, './mainAsy/a/7.wxml'];
} else {
    __wxAppCode__['mainAsy/a/7.wxml'] = $gwx3_XC_69('./mainAsy/a/7.wxml');
}
__wxRoute = 'mainAsy/a/7';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/7.js';
define(
    'mainAsy/a/7.js',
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

        (0, require('../../c').p)({
            p: {
                qrCodeUrl: [0, ''],
                width: [1, 900],
                height: [1, 1200],
                type: [1, 0],
                showClose: [2, true],
                isPressScan: [2, false],
                qrCodeContainer: [2, false]
            },
            d: {
                loaded: false,
                qrCodeContainerUrl: 'https://promotion.pddpic.com/promo/ktt/wx/4f5d.png.slim.png'
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                tV() {
                    this.s({
                        loaded: true,
                        width: 262,
                        height: 260
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/7.js'
    }
);
require('./mainAsy/a/7.js');
