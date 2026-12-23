$gwx16_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
        function gz$gwx16_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖分销设置']);
                Z([[7], [3, 'distributionOn']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'activityNo']],
                        [[7], [3, 'distributionOn']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'noRequest']]
                    ]
                ]);
                Z([[7], [3, 'showConfirmForShutdown']]);
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'fd1']);
                Z([3, '确定关闭帮卖分销吗？']);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[7], [3, 'helpSellGoodsCount']],
                        [1, 0]
                    ],
                    [
                        [2, '>'],
                        [[7], [3, 'supplyGoodsCount']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'dd']);
                Z([
                    [2, '>'],
                    [[7], [3, 'helpSellGoodsCount']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[7], [3, 'supplyGoodsCount']],
                    [1, 0]
                ]);
                Z([3, 'hideSharePanel']);
                Z([1, false]);
                Z([[6], [[7], [3, '$shareInfoPosterMap']], [[6], [[7], [3, '$shareConfig']], [3, 'type']]]);
                Z([[7], [3, 'sharePanelShown']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_8 = true;
        var x = ['./packageMallToB/pages/distributionSetting/distributionSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_8_1();
            var tUG = _n('r');
            _rz(z, tUG, 'style', 0, e, s, gg);
            var oZG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tUG, oZG);
            var eVG = _v();
            _(tUG, eVG);
            if (_oz(z, 2, e, s, gg)) {
                eVG.wxVkey = 1;
            }
            var bWG = _v();
            _(tUG, bWG);
            if (_oz(z, 3, e, s, gg)) {
                bWG.wxVkey = 1;
                var f1G = _n('t');
                _(bWG, f1G);
            }
            var oXG = _v();
            _(tUG, oXG);
            if (_oz(z, 4, e, s, gg)) {
                oXG.wxVkey = 1;
                var c2G = _mz(z, 'i', ['overHeader', -1, 'bind:cancel', 5, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4, 'title', 5], [], e, s, gg);
                var h3G = _v();
                _(c2G, h3G);
                if (_oz(z, 11, e, s, gg)) {
                    h3G.wxVkey = 1;
                    var o4G = _n('v');
                    _rz(z, o4G, 'class', 12, e, s, gg);
                    var c5G = _v();
                    _(o4G, c5G);
                    if (_oz(z, 13, e, s, gg)) {
                        c5G.wxVkey = 1;
                    }
                    var o6G = _v();
                    _(o4G, o6G);
                    if (_oz(z, 14, e, s, gg)) {
                        o6G.wxVkey = 1;
                    }
                    c5G.wxXCkey = 1;
                    o6G.wxXCkey = 1;
                    _(h3G, o4G);
                }
                h3G.wxXCkey = 1;
                _(oXG, c2G);
            }
            var l7G = _mz(z, 'eu', ['bindclose', 15, 'preLoad', 1, 'shareParams', 2, 'show', 3], [], e, s, gg);
            _(tUG, l7G);
            var a8G = _n('an');
            _rz(z, a8G, 'id', 19, e, s, gg);
            _(tUG, a8G);
            var xYG = _v();
            _(tUG, xYG);
            if (_oz(z, 20, e, s, gg)) {
                xYG.wxVkey = 1;
                var t9G = _mz(z, 'a1', ['bind:close', 21, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(xYG, t9G);
            }
            eVG.wxXCkey = 1;
            bWG.wxXCkey = 1;
            bWG.wxXCkey = 3;
            oXG.wxXCkey = 1;
            oXG.wxXCkey = 3;
            xYG.wxXCkey = 1;
            xYG.wxXCkey = 3;
            _(r, tUG);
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
                g = '$gwx16_XC_8';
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
    $gwx16_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/distributionSetting/distributionSetting.wxml'] = [$gwx16_XC_8, './packageMallToB/pages/distributionSetting/distributionSetting.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/distributionSetting/distributionSetting.wxml'] = $gwx16_XC_8('./packageMallToB/pages/distributionSetting/distributionSetting.wxml');
}
__wxRoute = 'packageMallToB/pages/distributionSetting/distributionSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/distributionSetting/distributionSetting.js';
define(
    'packageMallToB/pages/distributionSetting/distributionSetting.js',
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
        var i = require('../../$/kg');
        var o = require('../../c');
        var n = require('../../$/aw');
        var s = require('../../$/e8');
        var r = require('../../$/fg');
        var a = require('../../$/p');
        (0, t.f_)({
            pageProperties: o.D,
            data: {
                expressEnable: false,
                distributionOn: false,
                showConfirmForShutdown: false,
                helpSellGoodsCount: 0,
                supplyGoodsCount: 0
            },
            behaviors: [
                (0, t.b$)({
                    b: [t.jb],
                    d: {
                        shareParams: {
                            shareScene: 88,
                            collectionActivityNo: ''
                        },
                        sharePanelShown: false
                    },
                    m: {
                        initCardShare: (0, t._)(function (i) {
                            return (0, t.f)(
                                this.$baseRequest(
                                    e(
                                        e({}, t.jc),
                                        {},
                                        {
                                            data: {
                                                shareScene: 88,
                                                shareType: r.S.CARD,
                                                collection_activity_no: i
                                            }
                                        }
                                    )
                                ).catch(t.e),
                                function (e) {
                                    return (null == e ? void 0 : e.result) || {};
                                }
                            );
                        }),
                        initShare: (0, t._)(function (e) {
                            var i;
                            var that = this;
                            return (0, t.f)(that.initCardShare(e), function (n) {
                                var { imageUrl: r, ticket: a } = n;
                                return (0, t.f)(
                                    that
                                        .$baseRequest({
                                            url: '/api/ktt_shop/shop_query/query_shop_for_business',
                                            $c: true,
                                            $s: true,
                                            $e: true,
                                            data: {
                                                activityNo: e
                                            }
                                        })
                                        .catch(t.e),
                                    function (n) {
                                        that.$prepareShare({
                                            card: {
                                                imageUrl: r || s.D.imageUrl,
                                                title: (null === (i = null == n ? void 0 : n.result) || void 0 === i ? void 0 : i.shopName) || '',
                                                path: t.L.captainShop,
                                                params: {
                                                    collection_activity_no: e,
                                                    ticket_info: a,
                                                    mall_help_sell: 1,
                                                    jump_to_help_sell_tab: 1,
                                                    share_scene: 88
                                                }
                                            },
                                            poster: {
                                                shareScene: 88,
                                                collection_activity_no: e,
                                                params: {
                                                    jump_to_help_sell_tab: 1,
                                                    collection_activity_no: e,
                                                    mall_help_sell: 1
                                                }
                                            }
                                        });
                                    }
                                );
                            });
                        }),
                        onShareAppMessage(e) {
                            var { type: i } = (0, t.g)(e);
                            return this.$share({
                                type: i,
                                defaultShareInfo: s.D
                            });
                        },
                        handleShareBtnClick() {
                            this.s({
                                sharePanelShown: true
                            });
                        },
                        hideSharePanel() {
                            this.s({
                                sharePanelShown: false
                            });
                        }
                    }
                }),
                a.m
            ],
            methods: {
                cancelSetLogisticsMethod() {},
                onLoad() {
                    var { express_enable: e, init_value: t, commission_rate: i, pay_method: o, collection_activity_no: n, no_request: s } = this.$query;
                    this.s({
                        expressEnable: 'false' !== e,
                        distributionOn: 'true' === t,
                        commissionRate: i,
                        payMethod: o,
                        'shareParams.collectionActivityNo': n,
                        activityNo: n,
                        noRequest: s
                    });
                    this.fetchData();
                    if (n) {
                        this.initShare(n);
                    }
                },
                fetchData: (0, t._)(function () {
                    var that = this;
                    var { collection_activity_no: o, no_request: n } = that.$query;
                    if (!n && o) {
                        return (0, t.f)((0, i.f)(o), function (t) {
                            if (null == t ? void 0 : t.result) {
                                var { supplyGoodsCount: i, enableHelpSell: o, helpSellGoodsCount: n } = (null == t ? void 0 : t.result) || {};
                                that.s({
                                    supplyGoodsCount: i,
                                    helpSellGoodsCount: n,
                                    enableHelpSell: o
                                });
                            }
                        });
                    }
                }),
                NZ: (0, t._)(function () {
                    var that = this;
                    return (0, t.D)(function () {
                        if (!that.expressEnable && !that.distributionOn) {
                            var { collection_activity_no: i } = that.$query;
                            var o = !i;
                            var s = o ? '目前仅支持物流方式为快递时开启，请返回修改物流方式' : '目前仅支持物流方式为快递时，可开启帮卖分销';
                            return (0, t.f)(
                                that.$showModal({
                                    title: s,
                                    cancelText: '取消',
                                    confirmText: '修改物流'
                                }),
                                function (s) {
                                    var { confirm: r } = s;
                                    return (0, t.D)(function () {
                                        if (r && !o) {
                                            that.$showLoading();
                                            return (0, t.f)(
                                                that.$baseRequest({
                                                    url: '/api/ktt_shop/shop_query/query_shop_for_business',
                                                    $c: true,
                                                    $s: true,
                                                    $e: true,
                                                    data: {
                                                        activityNo: i
                                                    }
                                                }),
                                                function (i) {
                                                    that.$hideLoading();
                                                    var { result: o } = i || {};
                                                    var { shopName: s, shopLogo: r, shopIntroduction: a, expressList: l, bgUrl: u } = o || {};
                                                    t.J.trigger(63, {
                                                        expressList: l,
                                                        canSelectMultiLogistics: true,
                                                        mentionManagerEnabled: false
                                                    });
                                                    t.J.cancelEvent(62);
                                                    if (that.cancelSetLogisticsMethod) {
                                                        that.cancelSetLogisticsMethod();
                                                    }
                                                    that.cancelSetLogisticsMethod = t.J.listenOnce(62, (i) => {
                                                        var { expressList: o = [] } = i;
                                                        that.$addNextShowCallback(() => {
                                                            var i = (0, n.f)(o);
                                                            var l = -1 === i.findIndex((e) => e.expressType !== t.bE.express);
                                                            l ||
                                                                that.$showToast({
                                                                    title: '存在非快递运费类型'
                                                                });
                                                            that.$showLoading();
                                                            that.$baseRequest({
                                                                url: '/api/ktt_shop/shop_operate/update_shop',
                                                                $c: true,
                                                                $s: true,
                                                                data: {
                                                                    activityNo: that.$query.collection_activity_no,
                                                                    shopLogo: r,
                                                                    shopIntroduction: a,
                                                                    bgUrl: u,
                                                                    shopName: s,
                                                                    expressList: i
                                                                }
                                                            }).then(
                                                                (0, t._)(function (i) {
                                                                    if (void 0 === i) {
                                                                        i = {};
                                                                    }
                                                                    return (0, t.D)(function () {
                                                                        if (i && i.success) {
                                                                            return (0, t.D)(function () {
                                                                                if ((0, t.k)(i, 'result.isCallback')) {
                                                                                    return (0, t.f)(that.checkReady(), function () {
                                                                                        that.$hideLoading();
                                                                                        that.$showToast({
                                                                                            title: '物流方式修改成功'
                                                                                        });
                                                                                        if (l) {
                                                                                            that.s({
                                                                                                expressEnable: true
                                                                                            });
                                                                                        }
                                                                                    });
                                                                                }
                                                                            });
                                                                        }
                                                                    });
                                                                })
                                                            );
                                                        });
                                                    });
                                                    (0, t.O)({
                                                        url: t.L.logisticsMethod,
                                                        params: {
                                                            can_edit_shipping_template: 1,
                                                            can_edit_express: 1,
                                                            create_mall_template: 1
                                                        }
                                                    });
                                                }
                                            );
                                        }
                                        if (r && o) {
                                            (0, t.dy)();
                                        }
                                    });
                                }
                            );
                        }
                        that.handleDistributionChange();
                    });
                }),
                checkReady(e) {
                    if (void 0 === e) {
                        e = 1;
                    }
                    return new Promise((i, o) => {
                        var that = this;
                        try {
                            if (e > 50) {
                                this.$showToast({
                                    title: '修改失败，请稍后再试'
                                });
                                return o();
                            }
                            setTimeout(
                                (0, t._)(function () {
                                    return (0, t.f)(
                                        that
                                            .$baseRequest({
                                                url: '/api/ktt_shop/shop_operate/callback_express',
                                                $c: true,
                                                $s: true,
                                                data: {
                                                    activity_no: that.$query.collection_activity_no
                                                }
                                            })
                                            .catch(t.e),
                                        function (s) {
                                            var r = (0, t.k)(s || {}, 'result.expressModifyStatus');
                                            return 1 === r
                                                ? i(that.checkReady(e + 1))
                                                : 2 === r
                                                ? i(true)
                                                : (that.$showToast({
                                                      title: '修改失败，请稍后再试'
                                                  }),
                                                  o());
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
                            o(e);
                        }
                    });
                },
                handleDistributionChange: (0, t._)(function () {
                    var e;
                    var i;
                    var that = this;
                    var { no_request: n } = that.$query;
                    var { distributionOn: s } = that;
                    var { collection_activity_no: r } = that.$query;
                    var a = !s;
                    return n
                        ? (that.s({
                              distributionOn: a
                          }),
                          void t.J.trigger(10, {
                              on: a
                          }))
                        : (0, t.D)(function () {
                              if (a) {
                                  return (0, t.D)(function () {
                                      if (r) {
                                          return (0, t.f)(that.updateHelpSellStatus(r, a), function (n) {
                                              if (null === (e = null == n ? void 0 : n.result) || void 0 === e ? void 0 : e.modifyResult) {
                                                  that.s({
                                                      distributionOn: null === (i = null == n ? void 0 : n.result) || void 0 === i ? void 0 : i.modifyResult
                                                  });
                                                  that.$showToast({
                                                      title: '帮卖分销已开启'
                                                  });
                                                  t.J.trigger(10, {
                                                      on: a
                                                  });
                                              }
                                          });
                                      }
                                  });
                              }
                              that.s({
                                  showConfirmForShutdown: true
                              });
                          });
                }),
                cancel() {
                    this.s({
                        showConfirmForShutdown: false
                    });
                },
                confirm: (0, t._)(function () {
                    var e;
                    var that = this;
                    var { collection_activity_no: o } = that.$query;
                    return (0, t.D)(function () {
                        if (o) {
                            return (0, t.f)(that.updateHelpSellStatus(o, false), function (o) {
                                if (o && (null == o ? void 0 : o.result) && (null === (e = null == o ? void 0 : o.result) || void 0 === e ? void 0 : e.modifyResult)) {
                                    that.s({
                                        showConfirmForShutdown: false,
                                        distributionOn: false
                                    });
                                    that.$showToast({
                                        title: '帮卖分销已关闭'
                                    });
                                    t.J.trigger(10, {
                                        on: false
                                    });
                                }
                            });
                        }
                        t.J.trigger(10, {
                            on: false
                        });
                    });
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/distributionSetting/distributionSetting.js'
    }
);
require('./packageMallToB/pages/distributionSetting/distributionSetting.js');
