$gwx3_XC_43 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_43 || [];
        function gz$gwx3_XC_43_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1 = [];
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
                Z([3, 'tV']);
                Z([3, 't0']);
                Z([3, 'agd']);
                Z([a, [3, 'width: '], [[7], [3, 'width']], [3, 'rpx; height: '], [[7], [3, 'height']], [3, 'rpx;']]);
                Z([[7], [3, 'isPressScan']]);
                Z([[7], [3, 'imageUrl']]);
                Z([[7], [3, 'showDownload']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isPressScan']],
                    [
                        [2, '!'],
                        [[7], [3, 'pureImage']]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_43 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_43 = true;
        var x = ['./mainAsy/a/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_43_1();
            var cVM = _mz(z, 'c', ['showClose', 0, 'style', 1], [], e, s, gg);
            var hWM = _n('v');
            _rz(z, hWM, 'class', 2, e, s, gg);
            var oXM = _v();
            _(hWM, oXM);
            if (_oz(z, 3, e, s, gg)) {
                oXM.wxVkey = 1;
            }
            var l1M = _mz(z, 'a', ['bind:imgLoadFinish', 4, 'bind:longpress', 1, 'bindtap', 2, 'externalStyle', 3, 'showMenuByLongpress', 4, 'src', 5], [], e, s, gg);
            _(hWM, l1M);
            var cYM = _v();
            _(hWM, cYM);
            if (_oz(z, 10, e, s, gg)) {
                cYM.wxVkey = 1;
            }
            var oZM = _v();
            _(hWM, oZM);
            if (_oz(z, 11, e, s, gg)) {
                oZM.wxVkey = 1;
            }
            oXM.wxXCkey = 1;
            cYM.wxXCkey = 1;
            oZM.wxXCkey = 1;
            _(cVM, hWM);
            _(r, cVM);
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
                g = '$gwx3_XC_43';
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
    $gwx3_XC_43();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/c/a.wxml'] = [$gwx3_XC_43, './mainAsy/a/c/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/c/a.wxml'] = $gwx3_XC_43('./mainAsy/a/c/a.wxml');
}
__wxRoute = 'mainAsy/a/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/c/a.js';
define(
    'mainAsy/a/c/a.js',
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

        var a = require('../../../c');
        var t = 4631050;
        (0, a.p)({
            p: {
                imageUrl: [0, ''],
                forwardUrl: [0, ''],
                width: [1, 900],
                height: [1, 1200],
                type: [1, 0],
                activityToastId: [0, ''],
                bizToastName: [0, ''],
                showDownload: [2, false],
                showClose: [2, true],
                isPressScan: [2, false],
                pureImage: [2, false]
            },
            d: {
                loaded: false
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                    this.$impr({
                        page_el_sn: 4631045,
                        extParams: this._age()
                    });
                }
            },
            m: {
                close() {
                    this.t('close');
                    this.$click({
                        page_el_sn: 4631073,
                        extParams: this._age()
                    });
                },
                tV(t) {
                    var e = (0, a.k)(t, 'detail.e');
                    var { width: s = 900, height: i = 1200 } = (0, a.g)(e || t);
                    if (s > 960) {
                        i *= 960 / s;
                        s = 960;
                    }
                    if (i > 1500) {
                        s *= 1500 / i;
                        i = 1500;
                    }
                    this.s({
                        loaded: true,
                        width: (s / 3) * 2,
                        height: (i / 3) * 2
                    });
                },
                download() {
                    (0, a.Q)(this.imageUrl)
                        .then(() => {
                            this.t('close');
                            this.$click({
                                page_el_sn: 6686427,
                                extParams: this._age()
                            });
                        })
                        .catch(a.e);
                },
                agd() {
                    if (!this.showDownload && !this.isPressScan) {
                        var { forwardUrl: e } = this;
                        var s = 0 === e.indexOf('https://');
                        if (0 !== e.indexOf('/no_jump_forward') && e) {
                            if (s) {
                                (0, a.eC)({
                                    path: e
                                });
                            } else {
                                if (uni.canIUse('showRedPackage')) {
                                    var i = (0, a.bB)(e).rp_url || '';
                                    if (i) {
                                        return void uni.showRedPackage({
                                            url: i
                                        });
                                    }
                                }
                                (0, a.O)({
                                    url: e
                                });
                            }
                        } else {
                            this.t('onTapCommonToast');
                        }
                        this.t('close');
                        this.$click({
                            page_el_sn: t,
                            extParams: this._age()
                        });
                    }
                },
                _age() {
                    var { type: a, activityToastId: t, bizToastName: e } = this;
                    var s = {
                        type: a
                    };
                    var i = t || e;
                    if (i) {
                        s.pop_id = i;
                    }
                    return s;
                },
                t0() {
                    if (this.isPressScan) {
                        this.$click({
                            page_el_sn: t,
                            extParams: this._age()
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/c/a.js'
    }
);
require('./mainAsy/a/c/a.js');
