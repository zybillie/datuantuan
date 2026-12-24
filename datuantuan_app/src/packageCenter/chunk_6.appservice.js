$gwx8_XC_66 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_66 || [];
        function gz$gwx8_XC_66_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '==='],
                    [[7], [3, 'bubbleType']],
                    [[6], [[7], [3, 'BUBBLE_TYPE']], [3, 'SCROLL_UP']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_66_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_66 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_66 = true;
        var x = ['./packageCenter/$/ce.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_66_1();
            var cH7B = _v();
            _(r, cH7B);
            if (_oz(z, 0, e, s, gg)) {
                cH7B.wxVkey = 1;
                var hI7B = _n('slot');
                _(cH7B, hI7B);
            } else {
                cH7B.wxVkey = 2;
                var oJ7B = _n('slot');
                _(cH7B, oJ7B);
            }
            cH7B.wxXCkey = 1;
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
                g = '$gwx8_XC_66';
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
    $gwx8_XC_66();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/ce.wxml'] = [$gwx8_XC_66, './packageCenter/$/ce.wxml'];
} else {
    __wxAppCode__['packageCenter/$/ce.wxml'] = $gwx8_XC_66('./packageCenter/$/ce.wxml');
}
__wxRoute = 'packageCenter/$/ce';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/ce.js';
define(
    'packageCenter/$/ce.js',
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
        var t = {
            SCROLL_UP: 'scrollUp',
            DEFAULT: 'default',
            TOP_BG: 'topBg'
        };
        var i = function (e) {
            if (void 0 === e) {
                e = t.DEFAULT;
            }
            return e === t.SCROLL_UP
                ? {
                      showTime: 3000,
                      hideTime: 100
                  }
                : e === t.TOP_BG
                ? {
                      showTime: 5000,
                      hideTime: 7000
                  }
                : {
                      showTime: 5000,
                      hideTime: 1000
                  };
        };
        (0, e.p)({
            externalClasses: ['bubble-class'],
            p: {
                bubbleList: [4, []],
                turnIntervalTime: [1, 0],
                bubbleType: [0, t.DEFAULT]
            },
            d: {
                show: false,
                bubbleIdx: -1,
                BUBBLE_TYPE: t
            },
            timer: null,
            lifetimes: {
                attached() {
                    this.show();
                },
                detached() {
                    if (this.timer) {
                        clearTimeout(this.timer);
                    }
                }
            },
            m: {
                show() {
                    var { bubbleList: e, bubbleType: t } = this;
                    var { bubbleIdx: b } = this;
                    if (e && 0 !== e.length) {
                        var s = (b + 1) % e.length;
                        var h = e[s];
                        this.s(
                            {
                                show: true,
                                bubbleIdx: s
                            },
                            () => {
                                this.timer = setTimeout(() => {
                                    this.hide();
                                }, i(t).showTime);
                            }
                        );
                        this.t('bubbleChange', {
                            bubbleInfo: h
                        });
                    }
                },
                hide() {
                    var { bubbleIdx: e, bubbleList: t, turnIntervalTime: b, bubbleType: s } = this;
                    var h = i(s).hideTime;
                    var l = (e === t.length - 1 ? b : h) || h;
                    this.s(
                        {
                            show: false
                        },
                        () => {
                            this.timer = setTimeout(() => {
                                this.show();
                            }, l);
                        }
                    );
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/ce.js'
    }
);
require('./packageCenter/$/ce.js');
