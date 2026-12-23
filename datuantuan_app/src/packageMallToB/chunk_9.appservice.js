$gwx16_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_12 || [];
        function gz$gwx16_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isCreate']],
                    [1, '创建店铺'],
                    [1, '店铺信息']
                ]);
                Z([3, 'ff0']);
                Z([3, 'ffg']);
                Z([3, 'Pb']);
                Z([3, 'dum']);
                Z([[7], [3, 'shopLogo']]);
                Z([3, 'Pa']);
                Z(z[5]);
                Z(z[6]);
                Z([3, 'ais']);
                Z([3, 'aspectFill']);
                Z(z[6]);
                Z(z[3]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isCreate']]
                ]);
                Z([3, 'Pe']);
                Z(z[5]);
                Z([[7], [3, 'bgUrl']]);
                Z([3, 'ff1']);
                Z(z[11]);
                Z(z[17]);
                Z(z[14]);
                Z(z[14]);
                Z([[7], [3, 'showPosition']]);
                Z([[7], [3, 'showShopNameEdit']]);
                Z([3, 'Pc']);
                Z([1, false]);
                Z([[7], [3, 'showMallIntrEdit']]);
                Z([3, 'Pg']);
                Z(z[26]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
                Z([[7], [3, 'showAuthPhoneDialog']]);
                Z([3, 'hideAuthPhoneDialog']);
                Z([3, 'bn']);
                Z(z[26]);
                Z([[7], [3, 'showAuthPhoneInfo']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_12 = true;
        var x = ['./packageMallToB/pages/mallSetting/mallSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_12_1();
            var o0H = _n('r');
            _rz(z, o0H, 'style', 0, e, s, gg);
            var tEI = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o0H, tEI);
            var eFI = _n('v');
            _rz(z, eFI, 'class', 2, e, s, gg);
            var oHI = _n('v');
            _rz(z, oHI, 'class', 3, e, s, gg);
            var xII = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
            var oJI = _v();
            _(xII, oJI);
            if (_oz(z, 6, e, s, gg)) {
                oJI.wxVkey = 1;
            }
            oJI.wxXCkey = 1;
            _(oHI, xII);
            var fKI = _mz(z, 'v', ['bindtap', 7, 'class', 1], [], e, s, gg);
            var cLI = _v();
            _(fKI, cLI);
            if (_oz(z, 9, e, s, gg)) {
                cLI.wxVkey = 1;
                var hMI = _mz(z, 'g', ['externalClass', 10, 'mode', 1, 'src', 2], [], e, s, gg);
                _(cLI, hMI);
            }
            cLI.wxXCkey = 1;
            cLI.wxXCkey = 3;
            _(oHI, fKI);
            _(eFI, oHI);
            var oNI = _n('v');
            _rz(z, oNI, 'class', 13, e, s, gg);
            var cOI = _v();
            _(oNI, cOI);
            if (_oz(z, 14, e, s, gg)) {
                cOI.wxVkey = 1;
                var lQI = _mz(z, 'v', ['bindtap', 15, 'class', 1], [], e, s, gg);
                var aRI = _v();
                _(lQI, aRI);
                if (_oz(z, 17, e, s, gg)) {
                    aRI.wxVkey = 1;
                    var tSI = _mz(z, 'g', ['externalClass', 18, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(aRI, tSI);
                }
                aRI.wxXCkey = 1;
                aRI.wxXCkey = 3;
                _(cOI, lQI);
            }
            var oPI = _v();
            _(oNI, oPI);
            if (_oz(z, 21, e, s, gg)) {
                oPI.wxVkey = 1;
            }
            cOI.wxXCkey = 1;
            cOI.wxXCkey = 3;
            oPI.wxXCkey = 1;
            _(eFI, oNI);
            var bGI = _v();
            _(eFI, bGI);
            if (_oz(z, 22, e, s, gg)) {
                bGI.wxVkey = 1;
                var eTI = _v();
                _(bGI, eTI);
                if (_oz(z, 23, e, s, gg)) {
                    eTI.wxVkey = 1;
                }
                eTI.wxXCkey = 1;
            }
            var bUI = _n('t');
            _(eFI, bUI);
            var oVI = _n('t');
            _(eFI, oVI);
            bGI.wxXCkey = 1;
            _(o0H, eFI);
            var cAI = _v();
            _(o0H, cAI);
            if (_oz(z, 24, e, s, gg)) {
                cAI.wxVkey = 1;
                var xWI = _mz(z, 'c', ['bind:close', 25, 'showClose', 1], [], e, s, gg);
                _(cAI, xWI);
            }
            var oBI = _v();
            _(o0H, oBI);
            if (_oz(z, 27, e, s, gg)) {
                oBI.wxVkey = 1;
                var oXI = _mz(z, 'c', ['bind:close', 28, 'showClose', 1], [], e, s, gg);
                _(oBI, oXI);
            }
            var fYI = _n('an');
            _rz(z, fYI, 'id', 30, e, s, gg);
            _(o0H, fYI);
            var lCI = _v();
            _(o0H, lCI);
            if (_oz(z, 31, e, s, gg)) {
                lCI.wxVkey = 1;
                var cZI = _mz(z, 'a1', ['bind:close', 32, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(lCI, cZI);
            }
            var aDI = _v();
            _(o0H, aDI);
            if (_oz(z, 35, e, s, gg)) {
                aDI.wxVkey = 1;
                var h1I = _mz(z, 'aa', ['bind:close', 36, 'bind:success', 1, 'isHelpSell', 2, 'showAuthPhoneInfo', 3], [], e, s, gg);
                _(aDI, h1I);
            }
            cAI.wxXCkey = 1;
            cAI.wxXCkey = 3;
            oBI.wxXCkey = 1;
            oBI.wxXCkey = 3;
            lCI.wxXCkey = 1;
            lCI.wxXCkey = 3;
            aDI.wxXCkey = 1;
            aDI.wxXCkey = 3;
            _(r, o0H);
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
                g = '$gwx16_XC_12';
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
    $gwx16_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallSetting/mallSetting.wxml'] = [$gwx16_XC_12, './packageMallToB/pages/mallSetting/mallSetting.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallSetting/mallSetting.wxml'] = $gwx16_XC_12('./packageMallToB/pages/mallSetting/mallSetting.wxml');
}
__wxRoute = 'packageMallToB/pages/mallSetting/mallSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallSetting/mallSetting.js';
define(
    'packageMallToB/pages/mallSetting/mallSetting.js',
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
        var t = require('../../../@babel/runtime/w');
        var s = require('../../../c');
        var i = require('../../$/e9');
        var o = require('../../$/e7');
        var a = require('../../$/fs');
        var r = require('../../$/fw');
        var n = require('../../$/aw');
        var c = require('../../c');
        var l = require('../../$/p');
        (0, s.f_)({
            behaviors: [
                (0, s.bI)({
                    mapState: {
                        userInfo: s.bL
                    }
                }),
                s.s,
                s.f$,
                l.m
            ],
            pageProperties: c.f,
            initProperties: {
                needUpdateExpressList: false
            },
            data: {
                isCreate: false,
                maxlength: 200,
                shopIntroduction: '',
                shopName: '',
                shopLogo: '',
                bgUrl: '',
                expressText: '',
                expressList: [],
                showPosition: false,
                position: {},
                addressText: '',
                cursorSpacing: 0,
                enableHelpSell: false,
                expressEnable: false,
                shopIntrValue: '',
                shopNameValue: ''
            },
            methods: {
                onSign: (0, s._)(function () {
                    var that = this;
                    var { collection_activity_no: a } = that.$query;
                    var { nick_name: n, avatar: l } = that.$query;
                    var h = !a;
                    return (0, s.D)(function () {
                        return h
                            ? (that.s({
                                  isCreate: h,
                                  shopIntroduction: '这是我的店铺，欢迎大家来逛逛~',
                                  expressText: i.E[s.bE.express],
                                  expressList: [
                                      {
                                          expressType: s.bE.express,
                                          expressStatus: 1,
                                          customList: [...o.D],
                                          isNew: true,
                                          isCustomEmpty: 0
                                      }
                                  ],
                                  expressEnable: true,
                                  enableHelpSell: true
                              }),
                              (that.needUpdateExpressList = true),
                              (0, s.d)(
                                  function () {
                                      if (!n || !l) {
                                          (0, s.i)({
                                              mask: true
                                          });
                                          return (0, s.f)(
                                              that
                                                  .$baseRequest(
                                                      t(
                                                          t({}, s.fW),
                                                          {},
                                                          {
                                                              noErrorToast: true
                                                          }
                                                      )
                                                  )
                                                  .catch(s.e),
                                              function (e) {
                                                  var { result: t } = e || {};
                                                  (0, s.j)();
                                                  if (t) {
                                                      n = t.nickName;
                                                      l = t.avatar;
                                                  }
                                              }
                                          );
                                      }
                                  },
                                  function () {
                                      that.s({
                                          shopName: n ? (0, s.eK)(n, 12) + '的小店' : '',
                                          shopLogo: l || ''
                                      });
                                  }
                              ))
                            : (that.$showLoading({
                                  title: ''
                              }),
                              (0, s.a8)(
                                  Promise.all([
                                      that
                                          .$baseRequest({
                                              url: '/api/ktt_shop/shop_query/query_shop_for_business',
                                              $c: true,
                                              $s: true,
                                              $e: true,
                                              data: {
                                                  activityNo: a
                                              }
                                          })
                                          .then((t) => {
                                              var {
                                                  result: {
                                                      shopName: s,
                                                      shopLogo: i,
                                                      shopIntroduction: o,
                                                      expressList: a,
                                                      bgUrl: n,
                                                      showPosition: l = 0,
                                                      shopAddress: u = {},
                                                      enableHelpSell: p
                                                  }
                                              } = t;
                                              that.$hideLoading();
                                              that.s({
                                                  isCreate: h,
                                                  shopName: s,
                                                  shopLogo: i,
                                                  bgUrl: n,
                                                  shopIntroduction: o,
                                                  expressText: (0, r.g)(a),
                                                  expressList: a,
                                                  showPosition: !!l,
                                                  position: {
                                                      latitude: +u.lat || void 0,
                                                      longitude: +u.lng || void 0,
                                                      name: u.address || ''
                                                  },
                                                  addressText: u.address || '',
                                                  enableHelpSell: p,
                                                  expressEnable: (0, c.i)(a)
                                              });
                                          })
                                          .catch((t) => {
                                              that.$hideLoading();
                                              (0, c.h)(t);
                                          })
                                  ])
                              ));
                    });
                }),
                onShow: function () {
                    if (this.cancelSetLogisticsMethod) {
                        this.cancelSetLogisticsMethod();
                    }
                },
                O7: (0, s.bX)(
                    function (e) {
                        this.handleMallDescBlur(e);
                    },
                    300,
                    {
                        trailing: true
                    }
                ),
                handleMallDescBlur(t) {
                    var { value: i, target: o } = (0, s.g)(t);
                    this.s(e({}, '' + o, i));
                },
                handleChangeLogistics() {
                    var { expressList: e } = this;
                    s.J.trigger(63, {
                        expressList: e,
                        canSelectMultiLogistics: true,
                        mentionManagerEnabled: false
                    });
                    s.J.cancelEvent(62);
                    if (this.cancelSetLogisticsMethod) {
                        this.cancelSetLogisticsMethod();
                    }
                    this.cancelSetLogisticsMethod = s.J.listenOnce(62, (e) => {
                        var { expressList: t } = e;
                        this.needUpdateExpressList = true;
                        var i = (0, c.i)(t);
                        this.s({
                            expressList: t,
                            expressText: (0, r.g)(t),
                            expressEnable: i
                        });
                        if ((0, a.g)(t)) {
                            this.$showModal({
                                title: '请填写各商品物流重量',
                                content: '您设置了按重量计费运费模板，需要填写各商品重量，若未填写则默认重量为0，保存运费模板后立即生效',
                                confirmText: '去填写',
                                cancelText: '我已填写'
                            }).then((e) => {
                                if (e && e.confirm) {
                                    (0, s.O)({
                                        url: s.L.mallGoods,
                                        params: {
                                            is_charge_by_weight: '1',
                                            collection_activity_no: this.$query.collection_activity_no
                                        }
                                    });
                                }
                            });
                        }
                    });
                    (0, s.O)({
                        url: s.L.logisticsMethod,
                        params: {
                            can_edit_shipping_template: 1,
                            can_edit_express: 1,
                            create_mall_template: 1
                        }
                    });
                },
                handleConfirm: (0, s.bX)(
                    (0, s._)(function () {
                        var that = this;
                        var { enableHelpSell: t, isCreate: i, shopLogo: o, shopIntroduction: a, expressList: r, shopName: l, bgUrl: h } = that;
                        if (o) {
                            if (l.trim()) {
                                if (a.trim()) {
                                    return (0, s.f)(that.checkProtocolAndPhone(), function (u) {
                                        if (u) {
                                            return (0, s.f)(that.checkAuthPhone(), function (u) {
                                                if (u) {
                                                    (0, s.i)({
                                                        mask: true
                                                    });
                                                    return (function () {
                                                        if (i) {
                                                            var u = (0, n.f)(r);
                                                            return !(0, c.i)(r) && t
                                                                ? void that.$showToast({
                                                                      title: '目前仅支持物流方式仅为快递时，可开启帮卖分销'
                                                                  })
                                                                : (0, s.f)(
                                                                      that
                                                                          .$baseRequest({
                                                                              url: '/api/ktt_shop/shop_operate/create_shop',
                                                                              $c: true,
                                                                              $s: true,
                                                                              data: {
                                                                                  shopLogo: o,
                                                                                  shopIntroduction: a,
                                                                                  shopName: l,
                                                                                  expressList: u,
                                                                                  enableHelpSell: t
                                                                              }
                                                                          })
                                                                          .catch(s.e),
                                                                      function (t) {
                                                                          s.J.trigger('editChainDetail', {});
                                                                          var i = (0, s.k)(t || {}, 'result.activityNo');
                                                                          (0, s.j)(!i);
                                                                          var { no_nv_reload: o } = that.$query;
                                                                          !o && i
                                                                              ? (0, s.dz)({
                                                                                    url: s.L.mallHome,
                                                                                    params: {
                                                                                        collection_activity_no: i,
                                                                                        need_guide: 1
                                                                                    }
                                                                                })
                                                                              : o &&
                                                                                i &&
                                                                                (s.J.trigger(5, {
                                                                                    activityNo: i
                                                                                }),
                                                                                (0, s.dy)());
                                                                      }
                                                                  );
                                                        }
                                                        var p = that.needUpdateExpressList ? (0, n.f)(r) : void 0;
                                                        var d = (0, c.i)(p);
                                                        return (0, s.d)(
                                                            function () {
                                                                if (!d && !t) {
                                                                    return (0, s.a8)(that.updateHelpSellStatus(that.$query.collection_activity_no, !!t));
                                                                }
                                                            },
                                                            function () {
                                                                Promise.all([
                                                                    that
                                                                        .$baseRequest({
                                                                            url: '/api/ktt_shop/shop_operate/update_shop',
                                                                            $c: true,
                                                                            $s: true,
                                                                            data: {
                                                                                activityNo: that.$query.collection_activity_no,
                                                                                shopLogo: o,
                                                                                shopIntroduction: a,
                                                                                bgUrl: h,
                                                                                shopName: l,
                                                                                expressList: p,
                                                                                enableHelpSell: t
                                                                            }
                                                                        })
                                                                        .catch(s.e),
                                                                    that.savePosition()
                                                                ])
                                                                    .then(
                                                                        (0, s._)(function (i) {
                                                                            var [o] = i;
                                                                            var a = false;
                                                                            return (function () {
                                                                                if (o && o.success) {
                                                                                    return (0, s.d)(
                                                                                        function () {
                                                                                            if ((0, s.k)(o, 'result.isCallback')) {
                                                                                                return (0, s.f)(that.checkReady().catch(s.e), function (e) {
                                                                                                    (0, s.j)();
                                                                                                    e || (a = true);
                                                                                                });
                                                                                            }
                                                                                        },
                                                                                        function (i) {
                                                                                            return a
                                                                                                ? i
                                                                                                : (0, s.D)(function () {
                                                                                                      return t || d
                                                                                                          ? (0, s.f)(
                                                                                                                that.updateHelpSellStatus(that.$query.collection_activity_no, !!t),
                                                                                                                function (e) {
                                                                                                                    return (0, s.D)(function () {
                                                                                                                        if (null == e ? void 0 : e.success) {
                                                                                                                            return (0, s.f)(
                                                                                                                                (0, s.aj)({
                                                                                                                                    title: '修改成功'
                                                                                                                                }),
                                                                                                                                function () {
                                                                                                                                    (0, s.dy)();
                                                                                                                                }
                                                                                                                            );
                                                                                                                        }
                                                                                                                    });
                                                                                                                }
                                                                                                            )
                                                                                                          : (0, s.f)(
                                                                                                                (0, s.aj)({
                                                                                                                    title: '修改成功'
                                                                                                                }),
                                                                                                                function () {
                                                                                                                    (0, s.dy)();
                                                                                                                }
                                                                                                            );
                                                                                                  });
                                                                                        }
                                                                                    );
                                                                                }
                                                                                (0, s.j)(true);
                                                                            })();
                                                                        })
                                                                    )
                                                                    .catch(() => {
                                                                        (0, s.j)(true);
                                                                    });
                                                            }
                                                        );
                                                    })();
                                                }
                                            });
                                        }
                                    });
                                }
                                that.$showToast({
                                    title: '请填写店铺简介'
                                });
                            } else {
                                (0, s.h)({
                                    title: '店铺名称不可为空'
                                });
                            }
                        } else {
                            (0, s.h)({
                                title: '店铺头像不可为空'
                            });
                        }
                    }),
                    500
                ),
                bn() {
                    this.hideAuthPhoneDialog();
                    this.handleConfirm();
                },
                O8() {
                    this.s({
                        showPosition: !this.showPosition
                    });
                },
                checkReady(e) {
                    if (void 0 === e) {
                        e = 1;
                    }
                    return new Promise((t, i) => {
                        var that = this;
                        try {
                            if (e > 50) {
                                this.$showToast({
                                    title: '修改失败，请稍后再试'
                                });
                                return i();
                            }
                            setTimeout(
                                (0, s._)(function () {
                                    return (0, s.f)(
                                        that
                                            .$baseRequest({
                                                url: '/api/ktt_shop/shop_operate/callback_express',
                                                $c: true,
                                                $s: true,
                                                data: {
                                                    activity_no: that.$query.collection_activity_no
                                                }
                                            })
                                            .catch(s.e),
                                        function (a) {
                                            var r = (0, s.k)(a || {}, 'result.expressModifyStatus');
                                            return 1 === r
                                                ? t(that.checkReady(e + 1))
                                                : 2 === r
                                                ? t(true)
                                                : (that.$showToast({
                                                      title: '修改失败，请稍后再试'
                                                  }),
                                                  i());
                                        }
                                    );
                                }),
                                1000
                            );
                        } catch (e) {
                            console.log('CatchClause', e);
                            console.log('CatchClause', e);
                            this.$showToast({
                                title: '修改失败，请稍后再试'
                            });
                            i(e);
                        }
                    });
                },
                O9(e) {
                    var { value: t, target: i } = (0, s.g)(e);
                    (0, s.c5)(this, '' + i, t);
                },
                O_(t) {
                    var { value: i, target: o } = (0, s.g)(t);
                    this.s(e({}, '' + o, '' === i ? '' : i));
                },
                Pa: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(
                        (0, s.as)({
                            count: 1,
                            sizeType: ['original', 'compressed'],
                            sourceType: ['album', 'camera']
                        }).catch(s.e),
                        function (t) {
                            return (0, s.D)(function () {
                                if (t) {
                                    var i = t.tempFilePaths[0];
                                    that.$showLoading({
                                        title: '上传中'
                                    });
                                    return (0, s.f)(
                                        (0, s.hn)({
                                            path: i
                                        }).catch(s.e),
                                        function (t) {
                                            var { url: s } = t || {};
                                            that.$hideLoading();
                                            if (s) {
                                                that.s({
                                                    shopLogo: s
                                                });
                                            }
                                        }
                                    );
                                }
                            });
                        }
                    );
                }),
                Pb() {
                    this.s({
                        showShopNameEdit: true,
                        shopNameValue: this.shopName
                    });
                },
                Pc() {
                    this.s({
                        showShopNameEdit: false
                    });
                },
                Pd() {
                    setTimeout(() => {
                        this.s({
                            showShopNameEdit: false,
                            shopName: this.shopNameValue
                        });
                    }, 100);
                },
                Pe: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(
                        (0, s.as)({
                            count: 1,
                            sizeType: ['original', 'compressed'],
                            sourceType: ['album', 'camera']
                        }).catch(s.e),
                        function (t) {
                            return (0, s.D)(function () {
                                if (t) {
                                    var i = t.tempFilePaths[0];
                                    that.$showLoading({
                                        title: '上传中'
                                    });
                                    return (0, s.f)(
                                        (0, s.at)({
                                            filePath: i
                                        }).catch(s.e),
                                        function (t) {
                                            var { url: s } = t || {};
                                            that.$hideLoading();
                                            if (s) {
                                                that.s({
                                                    bgUrl: s
                                                });
                                            }
                                        }
                                    );
                                }
                            });
                        }
                    );
                }),
                Pf() {
                    this.s({
                        showMallIntrEdit: true,
                        shopIntrValue: this.shopIntroduction
                    });
                },
                Pg() {
                    this.s({
                        showMallIntrEdit: false
                    });
                },
                Ph() {
                    this.s({
                        showMallIntrEdit: false,
                        shopIntroduction: this.shopIntrValue
                    });
                },
                Pi() {
                    (0, s.O)({
                        url: s.L.mallShare,
                        params: {
                            collection_activity_no: this.$query.collection_activity_no
                        }
                    });
                },
                Pj(e) {
                    var { value: t } = (0, s.g)(e);
                    this.s({
                        addressText: (t || '').trim(),
                        position: {}
                    });
                },
                vx: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(s.w.chooseLocation(), function (t) {
                        t = t || {};
                        that.s({
                            position: t,
                            addressText: t.name || ''
                        });
                    });
                }),
                savePosition: (0, s._)(function () {
                    var that = this;
                    var { position: t, addressText: i = '', showPosition: o } = that;
                    var { collection_activity_no: a } = that.$query;
                    return (function () {
                        if (o) {
                            var r = {};
                            if (t && t.name) {
                                r = {
                                    lat: '' + t.latitude,
                                    lng: '' + t.longitude,
                                    address: t.name
                                };
                            } else {
                                if (!i.trim()) {
                                    throw (
                                        ((0, s.h)({
                                            title: '您还未填写地址'
                                        }),
                                        new Error())
                                    );
                                }
                                r.address = i.trim();
                            }
                            return (0, s.a8)(
                                that
                                    .$baseRequest({
                                        url: '/api/ktt_shop/shop_address/edit_address',
                                        $s: true,
                                        data: {
                                            activityNo: a,
                                            shopAddress: r
                                        }
                                    })
                                    .catch(() => {
                                        throw (
                                            ((0, s.h)({
                                                title: '地址保存失败，请稍后重试'
                                            }),
                                            new Error())
                                        );
                                    })
                            );
                        }
                        return (0, s.a8)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_shop/shop_address/hide_address',
                                    $s: true,
                                    data: {
                                        activityNo: a
                                    }
                                })
                                .catch(() => {
                                    throw (
                                        ((0, s.h)({
                                            title: '地址隐藏失败，请稍后重试'
                                        }),
                                        new Error())
                                    );
                                })
                        );
                    })();
                }),
                Pk() {
                    this.s({
                        cursorSpacing: 220
                    });
                },
                cancelSetLogisticsMethod() {},
                OZ() {
                    s.J.cancelEvent(10);
                    s.J.listen(10, (e) => {
                        var { on: t } = e;
                        this.s({
                            enableHelpSell: t
                        });
                    });
                    var { expressList: e } = this;
                    s.J.trigger(63, {
                        expressList: e,
                        canSelectMultiLogistics: true,
                        mentionManagerEnabled: false
                    });
                    s.J.cancelEvent(62);
                    if (this.cancelSetLogisticsMethod) {
                        this.cancelSetLogisticsMethod();
                    }
                    this.cancelSetLogisticsMethod = s.J.listen(62, (e) => {
                        var { expressList: t } = e;
                        this.needUpdateExpressList = true;
                        var i = (0, c.i)(t);
                        this.s({
                            expressList: t,
                            expressText: (0, r.g)(t),
                            expressEnable: i
                        });
                        if ((0, a.g)(t)) {
                            this.$showModal({
                                title: '请填写各商品物流重量',
                                content: '您设置了按重量计费运费模板，需要填写各商品重量，若未填写则默认重量为0，保存运费模板后立即生效',
                                confirmText: '去填写',
                                cancelText: '我已填写'
                            }).then((e) => {
                                if (e && e.confirm) {
                                    (0, s.O)({
                                        url: s.L.mallGoods,
                                        params: {
                                            is_charge_by_weight: '1',
                                            collection_activity_no: this.$query.collection_activity_no
                                        }
                                    });
                                }
                            });
                        }
                    });
                    var { enableHelpSell: t, expressEnable: i } = this;
                    var { collection_activity_no: o } = this.$query;
                    (0, s.O)({
                        url: s.L.distributionSetting,
                        params: {
                            express_enable: i,
                            init_value: t,
                            collection_activity_no: o,
                            no_request: 1
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/mallSetting/mallSetting.js'
    }
);
require('./packageMallToB/pages/mallSetting/mallSetting.js');
