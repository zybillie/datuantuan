$gwx8_XC_23 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_23 || [];
        function gz$gwx8_XC_23_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cG']);
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '适用团购']);
                Z([3, 'aw2']);
                Z([3, 'body']);
                Z([3, 'handleToDetail']);
                Z([3, 'eh']);
                Z([[6], [[7], [3, 'activityInfo']], [3, 'collectionActivityNo']]);
                Z([[7], [3, 'activityInfo']]);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_23 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_23 = true;
        var x = ['./packageCenter/b/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_23_1();
            var eRJB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'data-event-name', 1, 'show', 1, 'title', 2], [], e, s, gg);
            var bSJB = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
            var oTJB = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
            var xUJB = _mz(z, 'hz', ['activityNo', 8, 'item', 1, 'showEditControl', 2], [], e, s, gg);
            _(oTJB, xUJB);
            _(bSJB, oTJB);
            var oVJB = _n('t');
            _(bSJB, oVJB);
            _(eRJB, bSJB);
            _(r, eRJB);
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
                g = '$gwx8_XC_23';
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
    $gwx8_XC_23();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/b/a/a.wxml'] = [$gwx8_XC_23, './packageCenter/b/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/b/a/a.wxml'] = $gwx8_XC_23('./packageCenter/b/a/a.wxml');
}
__wxRoute = 'packageCenter/b/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/b/a/a.js';
define(
    'packageCenter/b/a/a.js',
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

        var i = require('../../../c');
        (0, i.p)({
            b: [i.dM],
            p: {
                show: [2, false],
                activityInfo: [3, {}]
            },
            d: {},
            m: {
                handleToDetail() {
                    (0, i.O)({
                        url: i.L.chainDetail,
                        params: {
                            collection_activity_no: this.activityInfo.activityNo
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/b/a/a.js'
    }
);
require('./packageCenter/b/a/a.js');
