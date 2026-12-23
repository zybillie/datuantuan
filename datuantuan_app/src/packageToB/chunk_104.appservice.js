$gwx7_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_7 || [];
        function gz$gwx7_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '短信购买']);
                Z([[7], [3, 'inited']]);
                Z([3, 'iE']);
                Z([[7], [3, 'smsBalanceInfo']]);
                Z([[7], [3, 'tracking']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_7 = true;
        var x = ['./packageToB/pages/smsRecharge/smsRecharge.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_7_1();
            var lEN = _n('r');
            _rz(z, lEN, 'style', 0, e, s, gg);
            var tGN = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lEN, tGN);
            var aFN = _v();
            _(lEN, aFN);
            if (_oz(z, 2, e, s, gg)) {
                aFN.wxVkey = 1;
                var eHN = _mz(z, 't1', ['isSmsRechargePage', -1, 'bind:confirm', 3, 'smsBalanceInfo', 1, 'tracking', 2], [], e, s, gg);
                _(aFN, eHN);
            }
            var bIN = _n('an');
            _rz(z, bIN, 'id', 6, e, s, gg);
            _(lEN, bIN);
            aFN.wxXCkey = 1;
            aFN.wxXCkey = 3;
            _(r, lEN);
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
                g = '$gwx7_XC_7';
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
    $gwx7_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/smsRecharge/smsRecharge.wxml'] = [$gwx7_XC_7, './packageToB/pages/smsRecharge/smsRecharge.wxml'];
} else {
    __wxAppCode__['packageToB/pages/smsRecharge/smsRecharge.wxml'] = $gwx7_XC_7('./packageToB/pages/smsRecharge/smsRecharge.wxml');
}
__wxRoute = 'packageToB/pages/smsRecharge/smsRecharge';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/smsRecharge/smsRecharge.js';
define(
    'packageToB/pages/smsRecharge/smsRecharge.js',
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
        var t = require('../../../c');
        var n = require('../../c');
        require('../../../n/bh/a');
        (0, t.f_)({
            pageProperties: n.ec,
            noNeedProxy: true,
            withTicket: true,
            behaviors: [
                (0, t.b$)({
                    d: {
                        smsBalanceInfo: {
                            estimateSign: '',
                            balanceSmsCnt: 0,
                            expectSmsCnt: 0,
                            rechargeSmsCnt: 0,
                            smsUnitPrize: 0,
                            fmtSmsUnitPrize: ''
                        }
                    },
                    initProperties: {
                        smsAccountCreated: false
                    },
                    m: {
                        createSmsAccount: function () {
                            var that = this;
                            return (0, t.A)(n.ab, function (t) {
                                that.smsAccountCreated = !!(null == t ? void 0 : t.success);
                            });
                        },
                        iy: (0, t._)(function () {
                            var i = false;
                            var that = this;
                            var { templateId: r, expectSendNum: s } = that;
                            var c = {
                                templateId: r,
                                expectSendUserNum: s
                            };
                            that.$showLoading({
                                mask: true
                            });
                            return (0, t.d)(
                                function () {
                                    if (!that.smsAccountCreated) {
                                        return (0, t.f)(that.createSmsAccount(), function () {
                                            that.smsAccountCreated || (that.$hideLoading(), (i = true));
                                        });
                                    }
                                },
                                function (t) {
                                    return i
                                        ? t
                                        : that
                                              .$baseRequest(
                                                  e(
                                                      e({}, n.aS),
                                                      {},
                                                      {
                                                          data: c
                                                      }
                                                  )
                                              )
                                              .then((e) => {
                                                  var {
                                                      showAccountBalance: t = false,
                                                      estimateSign: n = '',
                                                      balanceSmsCnt: i = 0,
                                                      expectSmsCnt: r = 0,
                                                      rechargeSmsCnt: s = 0,
                                                      smsUnitPrize: c = 0,
                                                      fmtSmsUnitPrize: m = ''
                                                  } = (null == e ? void 0 : e.result) || {};
                                                  that.$hideLoading();
                                                  if (t) {
                                                      var o = {
                                                          estimateSign: n,
                                                          balanceSmsCnt: i,
                                                          expectSmsCnt: r,
                                                          rechargeSmsCnt: Math.max(1, s),
                                                          smsUnitPrize: c,
                                                          fmtSmsUnitPrize: m
                                                      };
                                                      that.s({
                                                          inited: true,
                                                          smsBalanceInfo: o
                                                      });
                                                  } else {
                                                      that.$showToast({
                                                          title: '当前有短信正在发送中，请稍后再试'
                                                      });
                                                  }
                                              })
                                              .catch(() => {
                                                  that.$hideLoading();
                                              });
                                }
                            );
                        }),
                        iE: (0, t._)(function (e) {
                            var that = this;
                            var { buyNum: a } = (0, t.g)(e);
                            var { smsBalanceInfo: r, templateId: s } = that;
                            return (0, t.G)(
                                (0, t.o)(function () {
                                    return (0, t.f)(
                                        n.aT.call(that, {
                                            estimateSign: r.estimateSign,
                                            templateId: s,
                                            expectRechargeNum: a,
                                            rechargeScene: n.aU.ORDER_NOTICE
                                        }),
                                        function () {
                                            that.$showToast({
                                                title: '充值成功'
                                            });
                                            setTimeout(() => {
                                                that.iy();
                                            }, 500);
                                        }
                                    );
                                }, t.q)
                            );
                        })
                    }
                })
            ],
            data: {
                inited: false,
                templateId: '',
                expectSendNum: '',
                ownerUserNo: '',
                tracking: {
                    confirmBtn: 8633304
                }
            },
            initProperties: {},
            methods: {
                onSign: (0, t._)(function () {
                    var e = false;
                    var that = this;
                    var { owner_user_no: i, template_id: a, expect_send_num: r } = that.$query;
                    return (0, t.d)(
                        function () {
                            if (!i || i !== (0, t.ae)()) {
                                that.$showToast({
                                    title: '非团长本人'
                                });
                                return (0, t.f)((0, t.cP)(1500), function () {
                                    (0, t.bk)({
                                        url: t.L.index
                                    });
                                    e = true;
                                });
                            }
                        },
                        function (s) {
                            return e
                                ? s
                                : (that.s({
                                      templateId: a || '',
                                      expectSendNum: Math.max(Number(r) || 0, 1),
                                      ownerUserNo: i || ''
                                  }),
                                  (0, t.f)(that.iy(), function () {
                                      that.inited ||
                                          (0, t.bk)({
                                              url: t.L.index
                                          });
                                  }));
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/smsRecharge/smsRecharge.js'
    }
);
require('./packageToB/pages/smsRecharge/smsRecharge.js');
