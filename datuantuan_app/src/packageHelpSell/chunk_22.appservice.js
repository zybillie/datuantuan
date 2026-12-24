$gwx19_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_15 || [];
        function gz$gwx19_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_15_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'list']]);
                Z([
                    [2, '>='],
                    [[7], [3, 'index']],
                    [1, 1]
                ]);
                Z([
                    a,
                    [3, 'csa '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[7], [3, 'index']],
                            [[7], [3, 'current']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '<'],
                    [[7], [3, 'index']],
                    [[7], [3, 'current']]
                ]);
                Z([3, '32']);
                Z(z[4]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_15 = true;
        var x = ['./packageHelpSell/c/o/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_15_1();
            var aXQ = _v();
            _(r, aXQ);
            var tYQ = function (b1Q, eZQ, o2Q, gg) {
                var o4Q = _v();
                _(o2Q, o4Q);
                if (_oz(z, 1, b1Q, eZQ, gg)) {
                    o4Q.wxVkey = 1;
                }
                var f5Q = _n('v');
                _rz(z, f5Q, 'class', 2, b1Q, eZQ, gg);
                var c6Q = _v();
                _(f5Q, c6Q);
                if (_oz(z, 3, b1Q, eZQ, gg)) {
                    c6Q.wxVkey = 1;
                    var h7Q = _mz(z, 'm', ['select', -1, 'height', 4, 'width', 1], [], b1Q, eZQ, gg);
                    _(c6Q, h7Q);
                } else {
                    c6Q.wxVkey = 2;
                }
                c6Q.wxXCkey = 1;
                c6Q.wxXCkey = 3;
                _(o2Q, f5Q);
                o4Q.wxXCkey = 1;
                return o2Q;
            };
            aXQ.wxXCkey = 4;
            _2z(z, 0, tYQ, e, s, gg, aXQ, 'item', 'index', '');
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
                g = '$gwx19_XC_15';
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
    $gwx19_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/o/a.wxml'] = [$gwx19_XC_15, './packageHelpSell/c/o/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/o/a.wxml'] = $gwx19_XC_15('./packageHelpSell/c/o/a.wxml');
}
__wxRoute = 'packageHelpSell/c/o/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/o/a.js';
define(
    'packageHelpSell/c/o/a.js',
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

        (0, require('../../../c').p)({
            p: {
                current: [1, 0],
                list: [4, []]
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/o/a.js'
    }
);
require('./packageHelpSell/c/o/a.js');
