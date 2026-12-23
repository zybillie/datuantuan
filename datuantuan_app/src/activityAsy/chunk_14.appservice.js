$gwx4_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_6 || [];
        function gz$gwx4_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gm']);
                Z([3, 'imgLoadFinish']);
                Z([3, 'handlePreviewImage']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'url']]);
                Z([[7], [3, 'showMask']]);
                Z(z[2]);
                Z([3, 'wx/d7b5']);
                Z([3, 'k3']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_6 = true;
        var x = ['./activityAsy/a/bb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_6_1();
            var o4C = _n('v');
            _rz(z, o4C, 'class', 0, e, s, gg);
            var c6C = _mz(z, 'a', ['bind:imgLoadFinish', 1, 'bind:tap', 1, 'mode', 2, 'src', 3], [], e, s, gg);
            _(o4C, c6C);
            var f5C = _v();
            _(o4C, f5C);
            if (_oz(z, 5, e, s, gg)) {
                f5C.wxVkey = 1;
                var h7C = _mz(z, 'a', ['bind:tap', 6, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(f5C, h7C);
            }
            f5C.wxXCkey = 1;
            f5C.wxXCkey = 3;
            _(r, o4C);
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
                g = '$gwx4_XC_6';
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
    $gwx4_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/bb.wxml'] = [$gwx4_XC_6, './activityAsy/a/bb.wxml'];
} else {
    __wxAppCode__['activityAsy/a/bb.wxml'] = $gwx4_XC_6('./activityAsy/a/bb.wxml');
}
__wxRoute = 'activityAsy/a/bb';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/bb.js';
define(
    'activityAsy/a/bb.js',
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

        var e = require('../../c');
        require('../../n/bh/a');
        (0, e.p)({
            p: {
                item: [3, {}],
                url: [0, '']
            },
            d: {
                showMask: true
            },
            m: {
                handlePreviewImage() {
                    var { url: r = '', item: i = {} } = this;
                    var { imgUrlList: a = [] } = i;
                    e.w
                        .previewImage({
                            urls: a,
                            current: r
                        })
                        .catch((e) => {});
                },
                imgLoadFinish() {
                    this.s({
                        showMask: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/bb.js'
    }
);
require('./activityAsy/a/bb.js');
