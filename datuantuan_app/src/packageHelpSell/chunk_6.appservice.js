$gwx19_XC_56 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_56 || [];
        function gz$gwx19_XC_56_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_56_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_56_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_56_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_56_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_56_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_56 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_56 = true;
        var x = ['./packageHelpSell/$/de.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_56_1();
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
                g = '$gwx19_XC_56';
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
    $gwx19_XC_56();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/de.wxml'] = [$gwx19_XC_56, './packageHelpSell/$/de.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/de.wxml'] = $gwx19_XC_56('./packageHelpSell/$/de.wxml');
}
__wxRoute = 'packageHelpSell/$/de';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/$/de.js';
define(
    'packageHelpSell/$/de.js',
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
        require('../../n/bh/a');
        (0, t.p)({
            externalClasses: ['inputarea-class'],
            p: {
                inputType: [0, 'input'],
                switchType: [0, 'typing'],
                externalStyle: [0, ''],
                extTyping: [2, false],
                customInput: [2, false],
                initValue: [0, ''],
                inputValue: [
                    0,
                    '',
                    function (t) {
                        var e = !t;
                        if (e !== this.emptyInputValue) {
                            this.s({
                                emptyInputValue: e
                            });
                        }
                    }
                ],
                placeholder: [0, ''],
                placeholderStyle: [0, ''],
                autoHeight: [2, false],
                cursorSpacing: [1, 0],
                maxlength: [1, 140],
                focus: [2, false],
                autoFocus: [2, false],
                adjustPosition: [2, true],
                type: [0, 'text'],
                disableDefaultPadding: [2, false],
                alwaysEmbed: [2, false],
                disabled: [2, false]
            },
            d: {
                typing: false,
                innerFocus: false,
                emptyInputValue: false
            },
            m: {
                handleType() {
                    var { focus: t, autoFocus: e, disabled: a } = this;
                    this.t('onTap', {
                        disabled: a
                    });
                    a ||
                        this.s({
                            typing: true,
                            innerFocus: e || t
                        });
                },
                input(t) {
                    var e = t.detail.value;
                    this.s({
                        inputValue: e,
                        emptyInputValue: !e
                    });
                    this.t('input', {
                        value: e
                    });
                },
                blur(e) {
                    var a = (0, t.dX)(e.detail.value);
                    this.s({
                        typing: false,
                        innerFocus: false
                    });
                    this.t('blur', {
                        value: a
                    });
                },
                confirm(e) {
                    var a = (0, t.dX)(e.detail.value);
                    this.s({
                        typing: false,
                        innerFocus: false
                    });
                    this.t('confirm', {
                        value: a
                    });
                },
                focus(e) {
                    var { type: a } = (0, t.g)(e);
                    if ('typing' === a) {
                        this.s({
                            typing: true
                        });
                    }
                },
                pY(e) {
                    (0, t.az)({
                        name: 'textarea_rendererror',
                        error: e,
                        errorCode: 17799998
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/$/de.js'
    }
);
require('./packageHelpSell/$/de.js');
