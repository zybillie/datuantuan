$gwx7_XC_44 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_44 || [];
        function gz$gwx7_XC_44_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '退货地址']);
                Z([3, 'gil']);
                Z([3, 'gim']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'returnAddress']],
                    [[6], [[7], [3, 'returnAddress']], [3, 'addressId']]
                ]);
                Z([3, 'chooseAddress']);
                Z([3, 'bml']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activityLastUsedAddrId']],
                    [[6], [[7], [3, 'returnAddress']], [3, 'addressId']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'pagePopupVisible']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_44 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_44 = true;
        var x = ['./packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_44_1();
            var cWUB = _n('r');
            _rz(z, cWUB, 'style', 0, e, s, gg);
            var oXUB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cWUB, oXUB);
            var lYUB = _n('v');
            _rz(z, lYUB, 'class', 2, e, s, gg);
            var t1UB = _n('v');
            _rz(z, t1UB, 'class', 3, e, s, gg);
            var e2UB = _v();
            _(t1UB, e2UB);
            if (_oz(z, 4, e, s, gg)) {
                e2UB.wxVkey = 1;
                var b3UB = _mz(z, 'v', ['catch:tap', 5, 'class', 1], [], e, s, gg);
                var o4UB = _v();
                _(b3UB, o4UB);
                if (_oz(z, 7, e, s, gg)) {
                    o4UB.wxVkey = 1;
                }
                o4UB.wxXCkey = 1;
                _(e2UB, b3UB);
            } else {
                e2UB.wxVkey = 2;
            }
            e2UB.wxXCkey = 1;
            _(lYUB, t1UB);
            var aZUB = _v();
            _(lYUB, aZUB);
            if (_oz(z, 8, e, s, gg)) {
                aZUB.wxVkey = 1;
            }
            var x5UB = _n('t');
            _(lYUB, x5UB);
            aZUB.wxXCkey = 1;
            _(cWUB, lYUB);
            _(r, cWUB);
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
                g = '$gwx7_XC_44';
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
    $gwx7_XC_44();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml'] = [$gwx7_XC_44, './packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml'];
} else {
    __wxAppCode__['packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml'] = $gwx7_XC_44('./packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml');
}
__wxRoute = 'packageToB/pages/agreeReturnGoods/agreeReturnGoods';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/agreeReturnGoods/agreeReturnGoods.js';
define(
    'packageToB/pages/agreeReturnGoods/agreeReturnGoods.js',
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
        var s = require('../../../c');
        require('../../../n/bh/a');
        var t = require('../../$/a5');
        var r = require('../../c');
        (0, t.p)({
            pageProperties: r.U,
            data: {
                orderSn: '',
                returnAddress: {},
                refundDesc: '',
                activityLastUsedAddrId: ''
            },
            hasSubmit: false,
            onSignIn() {
                var { order_sn: e } = this.$query;
                this.setData({
                    orderSn: e
                });
                this.getLastAddress();
            },
            getLastAddress: (0, s._)(function () {
                var that = this;
                return (0, s.G)(
                    (0, s.o)(function () {
                        return (0, s.f)(
                            that.$baseRequest(
                                e(
                                    e({}, r.V),
                                    {},
                                    {
                                        data: {
                                            parentOrderSn: that.orderSn
                                        }
                                    }
                                )
                            ),
                            function (a) {
                                var d = (0, s.k)(a, 'result.addressId');
                                return (0, s.d)(
                                    function () {
                                        if (d) {
                                            return (0, s.f)(
                                                that.$baseRequest(
                                                    e(
                                                        e({}, r.W),
                                                        {},
                                                        {
                                                            data: {
                                                                addressId: d
                                                            }
                                                        }
                                                    )
                                                ),
                                                function (e) {
                                                    if (e && e.result && e.result.addressId) {
                                                        var s = e.result;
                                                        s.addressDetail = s.provinceName + (s.cityName === s.provinceName ? '' : s.cityName) + s.districtName + s.address;
                                                        that.setData({
                                                            returnAddress: s
                                                        });
                                                    }
                                                }
                                            );
                                        }
                                    },
                                    function () {
                                        if (d && 1 === (0, s.k)(a, 'result.source')) {
                                            that.setData({
                                                activityLastUsedAddrId: d
                                            });
                                        }
                                    }
                                );
                            }
                        );
                    }, s.q)
                );
            }),
            chooseAddress() {
                this.$eventChannel.once(244, (e) => {
                    this.setData({
                        returnAddress: e
                    });
                });
                var { returnAddress: e, activityLastUsedAddrId: t } = this;
                var r = e && e.addressId;
                (0, s.O)({
                    url: s.L.addressManage,
                    params: {
                        address_id: r,
                        activity_last_used_addr_id: t
                    }
                });
            },
            handleTextareaInput(e) {
                var t = (0, s.g)(e, 'value') || '';
                this.setData({
                    refundDesc: t
                });
            },
            handleSubmit() {
                var { returnAddress: t, refundDesc: a, orderSn: d } = this;
                var i = t && t.addressId;
                i
                    ? this.hasSubmit ||
                      ((this.hasSubmit = true),
                      this.$baseRequest(
                          e(
                              e({}, r.X),
                              {},
                              {
                                  data: {
                                      parentOrderSn: d,
                                      afterSalesBizSn: d,
                                      addressId: i,
                                      operationDesc: a
                                  }
                              }
                          )
                      )
                          .then((e) => {
                              if (e && e.success) {
                                  this.$showToast({
                                      title: '同意退货成功'
                                  });
                                  setTimeout(() => {
                                      (0, s.dy)();
                                  }, 1000);
                              }
                          })
                          .catch(() => {
                              this.hasSubmit = false;
                          }))
                    : this.$showToast({
                          title: '请选择退货地址'
                      });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/agreeReturnGoods/agreeReturnGoods.js'
    }
);
require('./packageToB/pages/agreeReturnGoods/agreeReturnGoods.js');
