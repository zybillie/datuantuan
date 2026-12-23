$gwx3_XC_89 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_89 || [];
        function gz$gwx3_XC_89_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_89_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_89_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_89_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'a4c']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'bizToastData']], [3, 'type']],
                    [1, 1]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'bizToastData']], [3, 'conference']],
                    [1, 2]
                ]);
                Z([3, 'wx/7e48']);
                Z([3, 'a4g']);
                Z([3, 'wx/4b43']);
                Z([3, ' a4g adn']);
                Z(z[4]);
                Z([3, 'wx/c251']);
                Z([3, 'a4g adn']);
                Z([3, 'wx/4215']);
                Z(z[8]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_89_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_89_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_89 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_89 = true;
        var x = ['./mainAsy/a/l.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_89_1();
            var cV1 = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var hW1 = _n('v');
            _rz(z, hW1, 'class', 2, e, s, gg);
            var oX1 = _v();
            _(hW1, oX1);
            if (_oz(z, 3, e, s, gg)) {
                oX1.wxVkey = 1;
                var cY1 = _v();
                _(oX1, cY1);
                if (_oz(z, 4, e, s, gg)) {
                    cY1.wxVkey = 1;
                    var oZ1 = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                    _(cY1, oZ1);
                } else {
                    cY1.wxVkey = 2;
                    var l11 = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                    _(cY1, l11);
                }
                cY1.wxXCkey = 1;
                cY1.wxXCkey = 3;
                cY1.wxXCkey = 3;
            } else {
                oX1.wxVkey = 2;
                var a21 = _v();
                _(oX1, a21);
                if (_oz(z, 9, e, s, gg)) {
                    a21.wxVkey = 1;
                    var t31 = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                    _(a21, t31);
                } else {
                    a21.wxVkey = 2;
                    var e41 = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                    _(a21, e41);
                }
                a21.wxXCkey = 1;
                a21.wxXCkey = 3;
                a21.wxXCkey = 3;
            }
            oX1.wxXCkey = 1;
            oX1.wxXCkey = 3;
            oX1.wxXCkey = 3;
            _(cV1, hW1);
            _(r, cV1);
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
                g = '$gwx3_XC_89';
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
    $gwx3_XC_89();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/l.wxml'] = [$gwx3_XC_89, './mainAsy/a/l.wxml'];
} else {
    __wxAppCode__['mainAsy/a/l.wxml'] = $gwx3_XC_89('./mainAsy/a/l.wxml');
}
__wxRoute = 'mainAsy/a/l';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/l.js';
define(
    'mainAsy/a/l.js',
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
            p: {
                bizToastData: [3, {}]
            },
            d: {
                level: 3
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                tM() {
                    this.handleClose();
                    (0, t.O)({
                        url: t.L.summerRankActivity
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/l.js'
    }
);
require('./mainAsy/a/l.js');
