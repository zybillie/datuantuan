$gwx7_XC_112 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_112 || [];
        function gz$gwx7_XC_112_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '管理员信息']);
                Z([3, 'be5']);
                Z([3, 'gk']);
                Z([[7], [3, 'needSave']]);
                Z([[7], [3, 'permissionIdList']]);
                Z([3, 'moduleName']);
                Z([3, 'idx']);
                Z([3, 'permCode']);
                Z([[6], [[7], [3, 'item']], [3, 'idList']]);
                Z([3, '*this']);
                Z([
                    [2, '!'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '=='],
                                [[7], [3, 'permCode']],
                                [[6], [[7], [3, 'PermCode']], [3, 'bankWithdraw']]
                            ],
                            [[7], [3, 'isRealNameAuth']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isDomestic']]
                        ]
                    ]
                ]);
                Z([[7], [3, 'showCancelModal']]);
                Z([3, 'handleCancel']);
                Z([3, 'back']);
                Z([3, '再想想']);
                Z([3, '确认离开']);
                Z([3, 'den']);
                Z([3, '_wxModal']);
                Z([3, 'wx_confirm_set_admin']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'confirmModalInfo']], [3, 'permCode']],
                    [[6], [[7], [3, 'PermCode']], [3, 'bankWithdraw']]
                ]);
                Z([3, 'gvc']);
                Z([[6], [[7], [3, 'followerInfo']], [3, 'avatar']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'confirmModalInfo']], [3, 'permCode']],
                    [[6], [[7], [3, 'PermCode']], [3, 'balancePayment']]
                ]);
                Z(z[22]);
                Z(z[23]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_112_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_112 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_112 = true;
        var x = ['./packageToB/pages/setAdminPerm/setAdminPerm.wxml', '../../$/ku.wxml', '../../$/kv.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_112_1();
            var t97C = _n('r');
            _rz(z, t97C, 'style', 0, e, s, gg);
            var e07C = e_[x[0]].j;
            var oB8C = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(t97C, oB8C);
            var xC8C = _n('v');
            _rz(z, xC8C, 'class', 3, e, s, gg);
            var oD8C = e_[x[0]].j;
            _ic(x[1], e_, x[0], e, s, xC8C, gg);
            var fE8C = _n('v');
            _rz(z, fE8C, 'class', 4, e, s, gg);
            var cF8C = _v();
            _(fE8C, cF8C);
            if (_oz(z, 5, e, s, gg)) {
                cF8C.wxVkey = 1;
            }
            var hG8C = _v();
            _(fE8C, hG8C);
            var oH8C = function (oJ8C, cI8C, lK8C, gg) {
                var tM8C = _v();
                _(lK8C, tM8C);
                var eN8C = function (oP8C, bO8C, xQ8C, gg) {
                    var fS8C = _v();
                    _(xQ8C, fS8C);
                    if (_oz(z, 12, oP8C, bO8C, gg)) {
                        fS8C.wxVkey = 1;
                    }
                    fS8C.wxXCkey = 1;
                    return xQ8C;
                };
                tM8C.wxXCkey = 2;
                _2z(z, 10, eN8C, oJ8C, cI8C, gg, tM8C, 'permCode', 'idx', '*this');
                return lK8C;
            };
            hG8C.wxXCkey = 2;
            _2z(z, 6, oH8C, e, s, gg, hG8C, 'item', 'index', 'moduleName');
            cF8C.wxXCkey = 1;
            _(xC8C, fE8C);
            var cT8C = _n('t');
            _(xC8C, cT8C);
            oD8C.pop();
            _(t97C, xC8C);
            var bA8C = _v();
            _(t97C, bA8C);
            if (_oz(z, 13, e, s, gg)) {
                bA8C.wxVkey = 1;
                var hU8C = _mz(z, 'i', ['bind:cancel', 14, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                _(bA8C, hU8C);
            }
            _ic(x[2], e_, x[0], e, s, t97C, gg);
            var oV8C = _n('an');
            _rz(z, oV8C, 'id', 19, e, s, gg);
            _(t97C, oV8C);
            var cW8C = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'id', 20], [], e, s, gg);
            var oX8C = _v();
            _(cW8C, oX8C);
            if (_oz(z, 21, e, s, gg)) {
                oX8C.wxVkey = 1;
                var lY8C = _mz(z, 'j', ['externalClass', 22, 'src', 1], [], e, s, gg);
                _(oX8C, lY8C);
            } else if (_oz(z, 24, e, s, gg)) {
                oX8C.wxVkey = 2;
                var aZ8C = _mz(z, 'j', ['externalClass', 25, 'src', 1], [], e, s, gg);
                _(oX8C, aZ8C);
            }
            oX8C.wxXCkey = 1;
            oX8C.wxXCkey = 3;
            oX8C.wxXCkey = 3;
            _(t97C, cW8C);
            bA8C.wxXCkey = 1;
            bA8C.wxXCkey = 3;
            e07C.pop();
            _(r, t97C);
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
                g = '$gwx7_XC_112';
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
    $gwx7_XC_112();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/setAdminPerm/setAdminPerm.wxml'] = [$gwx7_XC_112, './packageToB/pages/setAdminPerm/setAdminPerm.wxml'];
} else {
    __wxAppCode__['packageToB/pages/setAdminPerm/setAdminPerm.wxml'] = $gwx7_XC_112('./packageToB/pages/setAdminPerm/setAdminPerm.wxml');
}
__wxRoute = 'packageToB/pages/setAdminPerm/setAdminPerm';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/setAdminPerm/setAdminPerm.js';
define(
    'packageToB/pages/setAdminPerm/setAdminPerm.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../c');
        var i = require('../../c');
        var s = require('../../$/ku');
        (0, t.f_)({
            behaviors: [s.f, t.Z, t.cj],
            pageProperties: i.dQ,
            initProperties: {
                permCodeListTemp: '',
                verifyToken: '',
                updateSuccess: false
            },
            data: {
                PermCode: {
                    bankWithdraw: 'bank_withdraw',
                    balancePayment: 'balance_payment',
                    smsNotification: 'sms_notification'
                },
                permissionIdList: [],
                permissionMap: {},
                needSave: false,
                showCancelModal: false,
                isAdminPermPage: true,
                isRealNameAuth: false,
                isDomestic: false,
                needLivenessPerms: {
                    balance_payment: true,
                    bank_withdraw: false,
                    sms_notification: false
                },
                authLiveSuccess: false,
                confirmModalInfo: {
                    permCode: null
                }
            },
            methods: {
                onSign() {
                    var { user_no: e } = this.$query;
                    this.initData(e);
                    this.Yr();
                },
                setPermissionlistCallback(e) {
                    if (void 0 === e) {
                        e = [];
                    }
                    var t = [];
                    var i = {};
                    var s = '';
                    var n = {};
                    e.forEach((e) => {
                        if (e.moduleName !== s) {
                            n = {
                                moduleName: e.moduleName,
                                selected: true,
                                idList: []
                            };
                            t.push(n);
                            s = e.moduleName;
                        }
                        n.selected = n.selected && e.selected;
                        n.idList.push(e.permissionCode);
                        i[e.permissionCode] = e;
                    });
                    this.s({
                        permissionIdList: t,
                        permissionMap: i
                    });
                    this.permCodeListTemp = JSON.stringify(
                        e
                            .filter((e) => e.selected)
                            .map((e) => e.permissionCode)
                            .sort()
                    );
                },
                back() {
                    if (this.updateSuccess) {
                        t.J.triggerOnce(186, {
                            permissionMap: this.permissionMap
                        });
                    }
                    (0, t.dy)();
                },
                Yl: (0, t._)(function (e) {
                    var that = this;
                    return (0, t.f)(that.Ym(e), function (s) {
                        return (
                            !!s &&
                            (0, t.f)(that.Yn(e), function (e) {
                                return !!e;
                            })
                        );
                    });
                }),
                Ym: (0, t._)(function (e) {
                    if (void 0 === e) {
                        e = '';
                    }
                    var i = false;
                    var that = this;
                    var { isRealNameAuth: n, isDomestic: a, needLivenessPerms: r, authLiveSuccess: o, permissionMap: c } = that;
                    var { selected: d, permissionDesc: l = '' } = c[e] || {};
                    return (
                        !(!e || (!d && r[e])) ||
                        (0, t.d)(
                            function () {
                                return n
                                    ? a
                                        ? (function () {
                                              if (!o) {
                                                  return (0, t.f)(
                                                      that
                                                          .$showModal({
                                                              content: '为确保是团长本人操作，需完成人脸识别认证',
                                                              cancelText: '再想想',
                                                              confirmText: '去认证'
                                                          })
                                                          .catch(t.e),
                                                      function (t) {
                                                          if (t && t.confirm) {
                                                              that.Yo(e);
                                                          }
                                                          i = true;
                                                          return false;
                                                      }
                                                  );
                                              }
                                          })()
                                        : (that.$showToast({
                                              title: '请联系客服～'
                                          }),
                                          (i = true),
                                          false)
                                    : (0, t.f)(
                                          that
                                              .$showModal({
                                                  content: '当前还未完成实名认证，完成后才可授权',
                                                  cancelText: '暂不认证',
                                                  confirmText: '去认证'
                                              })
                                              .catch(t.e),
                                          function (n) {
                                              if (n && n.confirm) {
                                                  that.$addNextShowCallback(
                                                      (0, t._)(function () {
                                                          return (0, t.f)(that.Yr().catch(t.e), function () {
                                                              that.isRealNameAuth
                                                                  ? that.$showToast({
                                                                        title: '实名认证成功'
                                                                    })
                                                                  : that.$showToast({
                                                                        title: '未完成实名识别无法给管理员授权' + ('bank_withdraw' === e ? '提现' : l)
                                                                    });
                                                          });
                                                      })
                                                  );
                                                  (0, t.O)({
                                                      url: t.L.finance
                                                  });
                                              }
                                              i = true;
                                              return false;
                                          }
                                      );
                            },
                            function (e) {
                                return !i || e;
                            }
                        )
                    );
                }),
                Yn: (0, t._)(function (e) {
                    var i = false;
                    var that = this;
                    return (0, t.n)(
                        (0, t.c3)(e, [
                            [
                                function () {
                                    return 'bank_withdraw';
                                }
                            ],
                            [
                                function () {
                                    return 'balance_payment';
                                },
                                function () {
                                    that.s({
                                        confirmModalInfo: {
                                            permCode: e
                                        }
                                    });
                                    return (0, t.f)(
                                        that.$showModal({
                                            id: 'wx_confirm_set_admin',
                                            cancelText: '再想想',
                                            confirmText: '确定开通'
                                        }),
                                        function (e) {
                                            if (!e.confirm) {
                                                i = true;
                                                return false;
                                            }
                                        }
                                    );
                                }
                            ],
                            []
                        ]),
                        function (e) {
                            return !i || e;
                        }
                    );
                }),
                Yo: (0, t._)(function (e) {
                    var that = this;
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/api/user/mall/create_verification_token',
                                method: 'POST',
                                $c: true
                            })
                            .catch(t.e),
                        function (s) {
                            var n = (0, t.k)((s = s || {}), 'result.token') || '';
                            that.verifyToken = n;
                            n
                                ? (that.$addNextShowCallback(
                                      (0, t._)(function () {
                                          return (0, t.f)(
                                              that
                                                  .$baseRequest({
                                                      url: '/api/ktt_gateway/api/user/mall/query_verification_result',
                                                      method: 'POST',
                                                      $c: true,
                                                      data: {
                                                          admin_user_no: that.$query.user_no,
                                                          verification_token: n
                                                      }
                                                  })
                                                  .catch(t.e),
                                              function (t) {
                                                  var { result: s } = t || {};
                                                  if (s) {
                                                      that.$showToast({
                                                          title: '人脸认证成功'
                                                      });
                                                      that.s({
                                                          authLiveSuccess: true
                                                      });
                                                  } else {
                                                      var { permissionDesc: n = '' } = that.permissionMap[e] || {};
                                                      that.$showToast({
                                                          title: '未完成人脸识别无法给管理员授权' + ('bank_withdraw' === e ? '提现' : n)
                                                      });
                                                  }
                                              }
                                          );
                                      })
                                  ),
                                  (0, t.eC)({
                                      path: t.aC.authDomain + '/living-validation/living-validation.html?token=' + n
                                  }))
                                : s.result &&
                                  that.$showToast({
                                      title: '请稍后再试'
                                  });
                        }
                    );
                }),
                handleModuleSwitchChange: (0, t._)(function (i) {
                    var s = false;
                    var that = this;
                    var { moduleIndex: a } = (0, t.g)(i);
                    var { permissionIdList: r, permissionMap: o } = that;
                    var { selected: c, idList: d } = r[a];
                    var l = (0, t.dB)(o);
                    return (0, t.n)(
                        (0, t.eO)(
                            d,
                            function (e) {
                                var i = d[e];
                                var a = !c && !o[i].selected;
                                return (0, t.f)(
                                    a && that.Yl(i),
                                    function (e) {
                                        !a || e ? (l[i].selected = !c) : (s = true);
                                    },
                                    !a
                                );
                            },
                            function () {
                                return s;
                            }
                        ),
                        function (t) {
                            if (s) {
                                return t;
                            }
                            that.s(e({}, 'permissionIdList[' + a + '].selected', !c));
                            that.Yq(l);
                        }
                    );
                }),
                handleSwitchChange: (0, t._)(function (i) {
                    var that = this;
                    var { permCode: n } = (0, t.g)(i);
                    var { permissionMap: a, permissionIdList: r } = that;
                    var { selected: o } = a[n];
                    return (0, t.f)(
                        !o && that.Yl(n),
                        function (t) {
                            if (o || t) {
                                switch (n) {
                                    case 'order_management':
                                        if (o && a.cancel_order_refund.selected) {
                                            that.$showToast({
                                                title: '需与取消订单/退款权限同时关闭',
                                                duration: 3000
                                            });
                                            a.cancel_order_refund.selected = false;
                                        }
                                        break;
                                    case 'cancel_order_refund':
                                        o ||
                                            a.order_management.selected ||
                                            (that.$showToast({
                                                title: '需与订单基础操作权限同时开启',
                                                duration: 3000
                                            }),
                                            (a.order_management.selected = true));
                                        break;
                                    case 'view_balance':
                                        if (!o) {
                                            break;
                                        }
                                        var i = ['export_bill', 'bank_withdraw']
                                            .filter((e) => (a[e] || {}).selected)
                                            .map((e) => a[e].permissionDesc)
                                            .join('、');
                                        if (i) {
                                            that.$showToast({
                                                title: '需与' + i + '权限同时关闭',
                                                duration: 3000
                                            });
                                            a.export_bill.selected = false;
                                            a.bank_withdraw.selected = false;
                                        }
                                        break;
                                    case 'export_bill':
                                    case 'bank_withdraw':
                                        o ||
                                            a.view_balance.selected ||
                                            (that.$showToast({
                                                title: '需与查看余额权限同时开启',
                                                duration: 3000
                                            }),
                                            (a.view_balance.selected = true));
                                        break;
                                    case 'cancel_goods_verification':
                                        o ||
                                            a.goods_verification.selected ||
                                            (that.$showToast({
                                                title: '需与商品核销权限同时打开',
                                                duration: 3000
                                            }),
                                            (a.goods_verification.selected = true));
                                        break;
                                    case 'goods_verification':
                                        if (o && a.cancel_goods_verification.selected) {
                                            that.$showToast({
                                                title: '需与取消商品核销权限同时关闭',
                                                duration: 3000
                                            });
                                            a.cancel_goods_verification.selected = false;
                                        }
                                }
                                a[n].selected = !a[n].selected;
                                that.Yq(a);
                                var c = r.findIndex((e) => e.idList.includes(n));
                                if (c >= 0) {
                                    var d = r[c].idList.every((e) => a[e].selected);
                                    that.s(e({}, 'permissionIdList[' + c + '].selected', d));
                                }
                            } else {
                                that.s(e({}, 'permissionMap.' + n + '.selected', false));
                            }
                        },
                        !!o
                    );
                }),
                handleBack() {
                    var { needSave: e } = this;
                    e
                        ? this.s({
                              showCancelModal: true
                          })
                        : this.back();
                },
                handleCancel() {
                    this.s({
                        showCancelModal: false
                    });
                },
                Yp: (0, t._)(function () {
                    var that = this;
                    var { needSave: s, permissionMap: n } = that;
                    if (s) {
                        if (!n.cancel_order_refund.selected || n.order_management.selected) {
                            if (!n.export_bill.selected || n.view_balance.selected) {
                                return (0, t.G)(
                                    (0, t.o)(
                                        function () {
                                            var s = (0, i.dR)(n);
                                            return (0, t.f)(
                                                (0, i.dS)({
                                                    data: {
                                                        followerUserNo: that.$query.user_no,
                                                        permissionCodeList: s.concat(),
                                                        verificationToken: that.verifyToken || ''
                                                    }
                                                }),
                                                function () {
                                                    that.updateSuccess = true;
                                                    that.s({
                                                        needSave: false
                                                    });
                                                    that.permCodeListTemp = JSON.stringify(s.sort());
                                                    return (0, t.f)(
                                                        (0, t.aj)({
                                                            title: '更新权限成功'
                                                        }),
                                                        function () {
                                                            that.initData(that.$query.user_no);
                                                        }
                                                    );
                                                }
                                            );
                                        },
                                        function (t) {
                                            var { errorMsg: i, errorCode: s } = t;
                                            35017 === s
                                                ? that.Ym().then((t) => {
                                                      if (t) {
                                                          that.$showToast({
                                                              title: i || '更新权限失败'
                                                          });
                                                      }
                                                  })
                                                : that.$showToast({
                                                      title: i || '更新权限失败'
                                                  });
                                            that.s({
                                                needSave: true
                                            });
                                        }
                                    )
                                );
                            }
                            that.$showToast({
                                title: '导出账单权限需查看余额权限同时开启或关闭',
                                duration: 3000
                            });
                        } else {
                            that.$showToast({
                                title: '取消订单/退款权限需与订单基础操作权限同时开启或关闭',
                                duration: 3000
                            });
                        }
                    } else {
                        that.$showToast({
                            title: '更新权限成功'
                        });
                    }
                }),
                Yq(e) {
                    var t = (0, i.dR)(e);
                    this.s({
                        permissionMap: e,
                        needSave: JSON.stringify(t) !== this.permCodeListTemp
                    });
                    this.hQ(t.length);
                },
                Yr: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/api/user/mall/check_admin_withdraw',
                                method: 'POST',
                                $c: true,
                                $s: true,
                                $e: true,
                                data: {
                                    admin_user_no: that.$query.user_no,
                                    scene: [1, 2]
                                }
                            })
                            .catch(t.e),
                        function (t) {
                            var { result: i } = t || {};
                            if (i) {
                                var { needLiveness: s, isRealNameAuth: n, isDomestic: a } = i;
                                that.s({
                                    isRealNameAuth: n,
                                    isDomestic: a,
                                    'needLivenessPerms.bank_withdraw': !!s,
                                    'needLivenessPerms.sms_notification': !!s
                                });
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/setAdminPerm/setAdminPerm.js'
    }
);
require('./packageToB/pages/setAdminPerm/setAdminPerm.js');
