$gwx3_XC_61 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_61 || [];
        function gz$gwx3_XC_61_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_61_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_61_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_61_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_61_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_61_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_61 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_61 = true;
        var x = ['./mainAsy/a/cl/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_61_1();
            var a4R = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            _(r, a4R);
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
                g = '$gwx3_XC_61';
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
    $gwx3_XC_61();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cl/a.wxml'] = [$gwx3_XC_61, './mainAsy/a/cl/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cl/a.wxml'] = $gwx3_XC_61('./mainAsy/a/cl/a.wxml');
}
__wxRoute = 'mainAsy/a/cl/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cl/a.js';
define(
    'mainAsy/a/cl/a.js',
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

        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        (0, a.p)({
            p: {
                show: [2, false],
                exportUrl: [0, ''],
                exportParams: [3, {}]
            },
            d: {
                email: ''
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                lC(e) {
                    var { value: r } = (0, a.g)(e);
                    this.s({
                        email: r
                    });
                },
                submitEmail: (0, a._)(function () {
                    var r;
                    var that = this;
                    var { email: s, exportUrl: i, exportParams: o } = that;
                    var l = (s || '').trim().replace(/ /g, '');
                    return (r = l) && r.indexOf('@') > 0
                        ? (that.$showLoading(),
                          (0, a.f)(
                              that
                                  .$baseRequest({
                                      url: i,
                                      convertToCamel: true,
                                      convertRequestToSnake: false,
                                      data: e(
                                          e({}, o),
                                          {},
                                          {
                                              emailAddress: l
                                          }
                                      )
                                  })
                                  .catch(a.e),
                              function (e) {
                                  that.$hideLoading();
                                  if (e && e.success) {
                                      that.$showToast({
                                          title: '导出成功，请到邮箱查看'
                                      });
                                  }
                                  that.handleClose();
                              }
                          ))
                        : (that.$showToast({
                              title: '请输入正确的邮箱～'
                          }),
                          void that.$errorV2({
                              name: 'amountDetail invalid email address',
                              error: {
                                  message: l
                              }
                          }));
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cl/a.js'
    }
);
require('./mainAsy/a/cl/a.js');
