$gwx_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
        function gz$gwx_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showMask']]);
                Z([[7], [3, 'innerShow']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'disableScroll']],
                    [1, 'move'],
                    [1, '']
                ]);
                Z(z[2]);
                Z([
                    a,
                    [3, 'afo body-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'innerVisible']],
                        [1, 'h4'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'slow']],
                        [1, 'afp'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'hasTabBar']],
                        [1, 'afq'],
                        [1, '']
                    ]
                ]);
                Z([[12], [[6], [[7], [3, 'calcIndex']], [3, 'getBodyIndex']], [[5], [[7], [3, 'customIndex']]]]);
                Z([[7], [3, 'title']]);
                Z([
                    a,
                    [3, 'h- title-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showGrayBottomLine']],
                        [1, 'afr'],
                        [1, '']
                    ]
                ]);
                Z([3, 'sup-title']);
                Z([[7], [3, 'showClose']]);
                Z([3, 'body']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_2 = true;
        var x = ['./e/b7/c.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_2_1();
            var oLE = _v();
            _(r, oLE);
            if (_oz(z, 0, e, s, gg)) {
                oLE.wxVkey = 1;
            }
            var xME = _v();
            _(r, xME);
            if (_oz(z, 1, e, s, gg)) {
                xME.wxVkey = 1;
                var oNE = _mz(z, 'v', ['catchtap', 2, 'catchtouchmove', 1, 'class', 2, 'style', 3], [], e, s, gg);
                var fOE = _v();
                _(oNE, fOE);
                if (_oz(z, 6, e, s, gg)) {
                    fOE.wxVkey = 1;
                    var cPE = _n('v');
                    _rz(z, cPE, 'class', 7, e, s, gg);
                    var oRE = _n('slot');
                    _rz(z, oRE, 'name', 8, e, s, gg);
                    _(cPE, oRE);
                    var hQE = _v();
                    _(cPE, hQE);
                    if (_oz(z, 9, e, s, gg)) {
                        hQE.wxVkey = 1;
                    }
                    hQE.wxXCkey = 1;
                    _(fOE, cPE);
                }
                var cSE = _n('slot');
                _rz(z, cSE, 'name', 10, e, s, gg);
                _(oNE, cSE);
                fOE.wxXCkey = 1;
                _(xME, oNE);
            }
            oLE.wxXCkey = 1;
            xME.wxXCkey = 1;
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
                g = '$gwx_XC_2';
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
    $gwx_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b7/c.wxml'] = [$gwx_XC_2, './e/b7/c.wxml'];
} else {
    __wxAppCode__['e/b7/c.wxml'] = $gwx_XC_2('./e/b7/c.wxml');
}
__wxRoute = 'e/b7/c';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b7/c.js';
define(
    'e/b7/c.js',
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

        var s = require('../../c');
        (0, s.p)({
            externalClasses: ['body-class', 'title-class'],
            options: {
                multipleSlots: true
            },
            p: {
                show: [
                    2,
                    false,
                    function (s) {
                        if (s && !this.innerVisible) {
                            this.showPanel();
                        } else {
                            if (!s && this.innerShow) {
                                this.hidePanel(false);
                            }
                        }
                    }
                ],
                slow: [2, false],
                overHeader: [2, false],
                maskBgColor: [0, 'rgba(0, 0, 0, .5)'],
                customIndex: [3],
                title: [0, ''],
                showGrayBottomLine: [2, true],
                useCustomClose: [2, false],
                showClose: [2, true],
                disableScroll: [2, true]
            },
            d: {
                showMask: false,
                innerShow: false,
                innerVisible: false
            },
            lifetimes: {
                attached() {
                    this.s({
                        hasTabBar: (0, s.cZ)()
                    });
                }
            },
            m: {
                showPanel() {
                    if (this.timer) {
                        clearTimeout(this.timer);
                    }
                    this.s(
                        {
                            innerShow: true,
                            showMask: true
                        },
                        () => {
                            this.s({
                                innerVisible: true
                            });
                        }
                    );
                },
                hidePanel(s) {
                    if (void 0 === s) {
                        s = true;
                    }
                    var { slow: e } = this;
                    if (this.timer) {
                        clearTimeout(this.timer);
                    }
                    this.s(
                        {
                            innerVisible: false,
                            showMask: false
                        },
                        () => {
                            this.timer = setTimeout(
                                () => {
                                    this.s({
                                        innerShow: false
                                    });
                                    if (s) {
                                        this.t('close');
                                    }
                                },
                                e ? 420 : 220
                            );
                        }
                    );
                },
                close(e) {
                    var { useCustomClose: i } = this;
                    var t = (0, s.g)(e, 'closeType');
                    i
                        ? this.t('close', {
                              closeType: t
                          })
                        : (this.t('beforeClose'), this.hidePanel());
                },
                move() {}
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b7/c.js'
    }
);
require('./e/b7/c.js');
