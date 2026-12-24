$gwx_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
        function gz$gwx_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_4 = true;
        var x = ['./e/bv/e.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_4_1();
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
                g = '$gwx_XC_4';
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
    $gwx_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/bv/e.wxml'] = [$gwx_XC_4, './e/bv/e.wxml'];
} else {
    __wxAppCode__['e/bv/e.wxml'] = $gwx_XC_4('./e/bv/e.wxml');
}
__wxRoute = 'e/bv/e';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/bv/e.js';
define(
    'e/bv/e.js',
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

        var r = require('../../@babel/runtime/w');
        var t = require('../../c');
        function i(r) {
            if (void 0 === r) {
                r = '';
            }
            var t = ('' + (r || '')).trim();
            return t.startsWith('wxfile://') || t.startsWith('file://') || t.startsWith('http://tmp/');
        }
        require('../../n/bh/a');
        var e = {
            'commimg.pddpic.com': ['commimg-1.pddpic.com', 'commimg-2.pddpic.com'],
            'funimg.pddpic.com': ['funimg-1.pddpic.com', 'funimg-2.pddpic.com'],
            'avatar3.pddpic.com': ['avatar3-1.pddpic.com', 'avatar3-2.pddpic.com'],
            't16img.yangkeduo.com': ['commimg-1.pddpic.com', 'commimg-2.pddpic.com'],
            'video3.pddpic.com': ['video3.yangkeduo.com'],
            'promotion.pddpic.com': ['promotion-1.pddpic.com', 'promotion-2.pddpic.com', 'promotion-3.pddpic.com']
        };
        var o = ['49.234.253.16', '212.129.222.100'];
        class a {
            constructor(r) {
                this.domainQueue = [];
                this.ipQueue = [];
                this.currentSrc = r;
                var t = this._parseUrl(r);
                this.protocol = t.protocol;
                this.host = t.host;
                this.path = t.path;
                if (this.host && e[this.host]) {
                    this.domainQueue = [...e[this.host]];
                }
                if (o && o.length > 0) {
                    this.ipQueue = [...o];
                }
            }
            _parseUrl(r) {
                var t = r.match(/^(https?:)\/\/([^\/]+)(\/.*)?$/);
                return t
                    ? {
                          protocol: t[1],
                          host: t[2],
                          path: t[3] || ''
                      }
                    : {
                          protocol: '',
                          host: '',
                          path: ''
                      };
            }
            getNextUrl() {
                var r = this.domainQueue.shift();
                if (r) {
                    this.currentSrc = this.protocol + '//' + r + this.path;
                    console.log('[Img] 切换备用域名: ' + r);
                    return this.currentSrc;
                }
                var t = this.ipQueue.shift();
                return t ? ((this.currentSrc = this._buildUrlWithHostParam(t)), console.log('[Img] 切换备用IP: ' + t + ' (with host param)'), this.currentSrc) : null;
            }
            _buildUrlWithHostParam(r) {
                var t = this.protocol + '//' + r + this.path;
                var i = 'host=' + encodeURIComponent(this.host);
                this.path.includes('?') ? (t += '&' + i) : (t += '?' + i);
                return t;
            }
        }
        (0, t.p)({
            retryManager: null,
            externalClasses: ['v-class'],
            options: {
                virtualHost: true
            },
            p: {
                externalStyle: [0, ''],
                noProcessUrl: [2, false],
                src: [
                    0,
                    '',
                    function (r, t) {
                        var i = this.pR(r);
                        this.s(i);
                        this.pS(i.url);
                        if (r !== t) {
                            this.s({
                                loaded: false
                            });
                        }
                    }
                ],
                lazyLoad: [2, false],
                quality: [1, 80],
                mode: [0, 'scaleToFill'],
                resizeWidth: [1, 0],
                resizeMaxWidth: [1, 0],
                webp: [2, true],
                watermark: [3, {}],
                showImgLoading: [2, false],
                showMenuByLongpress: [2, false]
            },
            d: {
                url: '',
                webpEnable: false,
                loaded: false
            },
            m: {
                pR(r) {
                    return (function (r, e) {
                        if (void 0 === e) {
                            e = {};
                        }
                        var o = (function (r) {
                            if (void 0 === r) {
                                r = '';
                            }
                            var e = ('' + (r || '')).trim();
                            if (!e) {
                                return '';
                            }
                            if (i(e)) {
                                return e;
                            }
                            if (e.startsWith('//')) {
                                return 'https:' + e;
                            }
                            var o = e.replace(/^\/+|\/+$/g, '');
                            return o
                                ? (0, t.u)(o, {
                                      extfix: '.png.slim.png'
                                  })
                                : '';
                        })(r);
                        var { quality: a, resizeWidth: s, resizeMaxWidth: n, webp: p, watermark: h, noProcessUrl: d } = e;
                        var c = (0, t.dR)();
                        var l = o.split(/[?#|]/)[0];
                        var u = /\.webp$/i.test(l);
                        if (i(o)) {
                            return {
                                url: o,
                                webpEnable: u
                            };
                        }
                        if (d) {
                            return {
                                url: o,
                                webpEnable: u
                            };
                        }
                        if (/\.gif$/i.test(l)) {
                            return (function (r) {
                                if (void 0 === r) {
                                    r = '';
                                }
                                var i = (function () {
                                    var { platform: r, system: i = '' } = (0, t.b4)() || {};
                                    var e = 'ios' === r;
                                    var o = i.split(' ')[1] || '';
                                    return !e || (e && parseFloat(o) >= 15);
                                })();
                                var e = (0, t.dT)(r);
                                if (i) {
                                    var o = 'imageMogr2/format/webp/ignore-error/2';
                                    return {
                                        webpEnable: true,
                                        url: e + (e.indexOf('?') > 0 ? '|' + o : '?' + o)
                                    };
                                }
                                return {
                                    webpEnable: false,
                                    url: e
                                };
                            })(o);
                        }
                        var m = !(!c || !p);
                        return {
                            url: (0, t.dS)(o, {
                                resizeWidth: s,
                                resizeMaxWidth: n,
                                webpEnable: m,
                                quality: a,
                                watermark: h
                            }),
                            webpEnable: u || m
                        };
                    })(r, this);
                },
                pS(r) {
                    r && !i(r) ? (this.retryManager = new a(r)) : (this.retryManager = null);
                },
                imgLoadFinish(r) {
                    var { showImgLoading: t } = this;
                    if (t) {
                        this.s({
                            loaded: true
                        });
                    }
                    this.t('imgLoadFinish', {
                        e: r
                    });
                },
                handleError(r) {
                    var e;
                    var { url: o } = this;
                    var a = (null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$originUrl) || '';
                    if (i(o)) {
                        this.pT(o, '', a, r, '');
                        return void this.t('onError', {
                            error: r
                        });
                    }
                    var s = (0, t.dU)(o);
                    t.dV.getOrProbePeerIp(s).then((t) => {
                        this.pT(o, s, a, r, t);
                    });
                    if (this.retryManager) {
                        var n = this.retryManager.getNextUrl();
                        n
                            ? this.s({
                                  url: n
                              })
                            : (console.error('[Img] 所有重试方案均失败'),
                              this.t('onError', {
                                  error: r
                              }));
                    } else {
                        this.t('onError', {
                            error: r
                        });
                    }
                },
                pT(i, e, o, a, s) {
                    (0, t.ba)({
                        name: 'errLoadImage',
                        errorCode: 17723210,
                        error: e,
                        staticUrl: i,
                        pageUrl: o,
                        module: t.aD.RESOURCE,
                        data: r(
                            r(
                                {
                                    domain: e ? 'https://' + e : '',
                                    imgsrc: i
                                },
                                s
                                    ? {
                                          peerIp: s
                                      }
                                    : {}
                            ),
                            {},
                            {
                                errMsg: (0, t.k)(a, 'detail.errMsg')
                            }
                        )
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/bv/e.js'
    }
);
require('./e/bv/e.js');
