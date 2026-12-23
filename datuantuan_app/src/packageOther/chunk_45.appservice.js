$gwx15_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_40 || [];
        function gz$gwx15_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_40_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'src']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_40 = true;
        var x = ['./packageOther/pages/riskH5/riskH5.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_40_1();
            var cV8 = _n('r');
            _rz(z, cV8, 'style', 0, e, s, gg);
            var hW8 = _v();
            _(cV8, hW8);
            if (_oz(z, 1, e, s, gg)) {
                hW8.wxVkey = 1;
            }
            hW8.wxXCkey = 1;
            _(r, cV8);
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
                g = '$gwx15_XC_40';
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
    $gwx15_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/riskH5/riskH5.wxml'] = [$gwx15_XC_40, './packageOther/pages/riskH5/riskH5.wxml'];
} else {
    __wxAppCode__['packageOther/pages/riskH5/riskH5.wxml'] = $gwx15_XC_40('./packageOther/pages/riskH5/riskH5.wxml');
}
__wxRoute = 'packageOther/pages/riskH5/riskH5';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/riskH5/riskH5.js';
define(
    'packageOther/pages/riskH5/riskH5.js',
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

        var e = require('../../../c');
        require('../../../n/bh/a');
        var r = require('../../c');
        (0, e.f_)({
            pageProperties: {
                page_sn: '',
                page_name: 'ktt_risk_h5'
            },
            initProperties: {
                isCompleted: false
            },
            data: {
                src: '',
                errorCode: 0
            },
            methods: {
                onLoad() {
                    var { verifyAuthToken: r, errorCode: i } = this.$query;
                    r ||
                        this.$errorV2({
                            name: 'riskH5 missing verifyAuthToken',
                            data: {
                                errorCode: i
                            },
                            module: e.aD.RISK
                        });
                    var o = (0, e.g_)(
                        (0, e.jj)('/psnl_verification.html', {
                            VerifyAuthToken: r
                        })
                    );
                    this.s({
                        errorCode: Number(i),
                        src: o
                    });
                },
                handleMessage(r) {
                    var i = [...((0, e.k)(r, 'detail.data') || [])].reverse().find((e) => 'risk_verification' === (null == e ? void 0 : e.type));
                    if (i) {
                        this.onComplete(i);
                    }
                },
                handleWebViewError(r) {
                    var i;
                    this.$errorV2({
                        name: 'riskH5 web-view load error',
                        data: {
                            src: this.src,
                            errMsg: null === (i = null == r ? void 0 : r.detail) || void 0 === i ? void 0 : i.errMsg
                        },
                        module: e.aD.RISK
                    });
                    this.$showToast({
                        title: '页面加载失败，请稍后重试'
                    });
                },
                onComplete(i) {
                    var { result: o, code: t, access_token: s } = i;
                    if (!this.isCompleted) {
                        var { errorCode: a } = this;
                        o || 0 === t
                            ? ((this.isCompleted = true),
                              54002 === a
                                  ? ((getApp().globalData.$isLoginRisk54002 = false),
                                    s
                                        ? (0, e.jk)({
                                              access_token: s,
                                              success: () => {
                                                  getApp().globalData.$needRefreshOnShow = true;
                                              },
                                              fail: (r) => {
                                                  this.$errorV2({
                                                      name: 'riskH5 signInAfterRisk fail',
                                                      error: r,
                                                      data: {
                                                          errorCode: a
                                                      },
                                                      module: e.aD.RISK
                                                  });
                                                  getApp().globalData.$needRefreshOnShow = true;
                                              }
                                          })
                                        : (getApp().globalData.$needRefreshOnShow = true))
                                  : (getApp().globalData.$needRefreshOnShow = true))
                            : t !== r.bJ.TryAgain &&
                              ((this.isCompleted = true),
                              this.$errorV2({
                                  name: 'riskH5 verification fail',
                                  data: {
                                      type: i.type,
                                      result: i.result,
                                      code: i.code,
                                      leftover: i.leftover,
                                      errorCode: a
                                  },
                                  module: e.aD.RISK
                              }),
                              (getApp().globalData.$needRefreshOnShow = true));
                    }
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/riskH5/riskH5.js'
    }
);
require('./packageOther/pages/riskH5/riskH5.js');
