$gwx8_XC_88 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_88 || [];
        function gz$gwx8_XC_88_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_88_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_88_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_88_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '仍然创建']);
                Z([3, '去修改']);
                Z([3, 'lt']);
                Z([3, 'oG']);
                Z([3, 'gm']);
                Z([[7], [3, 'noNotice']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_88_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_88_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_88 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_88 = true;
        var x = ['./packageCenter/$/cl.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_88_1();
            var oDQC = _mz(z, 'i', ['overDialog', -1, 'bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3], [], e, s, gg);
            var cEQC = _mz(z, 'v', ['catchtap', 5, 'class', 1], [], e, s, gg);
            var oFQC = _n('m');
            _rz(z, oFQC, 'select', 7, e, s, gg);
            _(cEQC, oFQC);
            _(oDQC, cEQC);
            _(r, oDQC);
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
                g = '$gwx8_XC_88';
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
    $gwx8_XC_88();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/cl.wxml'] = [$gwx8_XC_88, './packageCenter/$/cl.wxml'];
} else {
    __wxAppCode__['packageCenter/$/cl.wxml'] = $gwx8_XC_88('./packageCenter/$/cl.wxml');
}
__wxRoute = 'packageCenter/$/cl';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/cl.js';
define(
    'packageCenter/$/cl.js',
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
            d: {
                noNotice: false
            },
            m: {
                cancel() {
                    this.confirm();
                    this.t('cancel');
                },
                confirm() {
                    this.t('confirm', {
                        noNotice: this.noNotice
                    });
                },
                oG() {
                    this.s({
                        noNotice: !this.noNotice
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/cl.js'
    }
);
require('./packageCenter/$/cl.js');
