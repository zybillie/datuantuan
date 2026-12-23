$gwx15_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_14 || [];
        function gz$gwx15_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hwh']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'chatItem']], [3, 'avatar']]);
                Z([3, 'f6']);
                Z([3, 'a4t']);
                Z([[7], [3, 'keyword']]);
                Z([[6], [[7], [3, 'chatItem']], [3, 'nickname']]);
                Z([[7], [3, 'hasRightArrow']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_14 = true;
        var x = ['./packageOther/pages/chatSearch/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_14_1();
            var t7P = _n('v');
            _rz(z, t7P, 'class', 0, e, s, gg);
            var e8P = _mz(z, 'j', ['externalClass', 1, 'src', 1], [], e, s, gg);
            _(t7P, e8P);
            var b9P = _n('v');
            _rz(z, b9P, 'class', 3, e, s, gg);
            var xAQ = _mz(z, 'wt', ['exClsHighlight', 4, 'keyword', 1, 'text', 2], [], e, s, gg);
            _(b9P, xAQ);
            var o0P = _v();
            _(b9P, o0P);
            if (_oz(z, 7, e, s, gg)) {
                o0P.wxVkey = 1;
            }
            o0P.wxXCkey = 1;
            _(t7P, b9P);
            _(r, t7P);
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
                g = '$gwx15_XC_14';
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
    $gwx15_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatSearch/a/a.wxml'] = [$gwx15_XC_14, './packageOther/pages/chatSearch/a/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatSearch/a/a.wxml'] = $gwx15_XC_14('./packageOther/pages/chatSearch/a/a.wxml');
}
__wxRoute = 'packageOther/pages/chatSearch/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatSearch/a/a.js';
define(
    'packageOther/pages/chatSearch/a/a.js',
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

        (0, require('../../../../c').p)({
            p: {
                chatItem: [3, {}],
                keyword: [0, ''],
                hasRightArrow: [2, false]
            },
            d: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/pages/chatSearch/a/a.js'
    }
);
require('./packageOther/pages/chatSearch/a/a.js');
