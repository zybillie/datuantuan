$gwx19_XC_68 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_68 || [];
        function gz$gwx19_XC_68_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '发放奖励']);
                Z([3, 'be5']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'list']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'onLoadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'list']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'curTabKey']],
                    [[6], [[7], [3, 'PAY_TYPE']], [3, 'UNPAY']]
                ]);
                Z([[6], [[7], [3, 'selectedMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([1, false]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, '0']);
                Z([
                    a,
                    [3, '暂无'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'curTabKey']],
                            [[6], [[7], [3, 'PAY_TYPE']], [3, 'UNPAY']]
                        ],
                        [1, '待'],
                        [1, '已']
                    ],
                    [3, '支付奖励']
                ]);
                Z([1, 138]);
                Z(z[13]);
                Z([3, 'tl']);
                Z([3, 'handleSelectAll']);
                Z([3, 'left']);
                Z([[7], [3, 'isSelectedAll']]);
                Z([3, 'closeUnablePayPanel']);
                Z([[7], [3, 'showUnablePayPanel']]);
                Z([3, 'eyy']);
                Z([3, 'body']);
                Z([[7], [3, 'invalidUserList']]);
                Z(z[9]);
                Z(z[17]);
                Z(z[16]);
                Z([[7], [3, 'showInvalidPayBtn']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_68_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_68 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_68 = true;
        var x = ['./packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_68_1();
            var oP1B = _n('r');
            _rz(z, oP1B, 'style', 0, e, s, gg);
            var cQ1B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oP1B, cQ1B);
            var oR1B = _n('v');
            _rz(z, oR1B, 'class', 2, e, s, gg);
            var lS1B = _v();
            _(oR1B, lS1B);
            if (_oz(z, 3, e, s, gg)) {
                lS1B.wxVkey = 1;
                var tU1B = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
                var eV1B = _v();
                _(tU1B, eV1B);
                var bW1B = function (xY1B, oX1B, oZ1B, gg) {
                    var c21B = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-user-no', 2], [], xY1B, oX1B, gg);
                    var h31B = _v();
                    _(c21B, h31B);
                    if (_oz(z, 13, xY1B, oX1B, gg)) {
                        h31B.wxVkey = 1;
                        var o41B = _n('m');
                        _rz(z, o41B, 'select', 14, xY1B, oX1B, gg);
                        _(h31B, o41B);
                    }
                    var c51B = _mz(z, 'a', ['mode', 15, 'src', 1, 'vClass', 2, 'webp', 3], [], xY1B, oX1B, gg);
                    _(c21B, c51B);
                    h31B.wxXCkey = 1;
                    h31B.wxXCkey = 3;
                    _(oZ1B, c21B);
                    return oZ1B;
                };
                eV1B.wxXCkey = 4;
                _2z(z, 8, bW1B, e, s, gg, eV1B, 'item', 'index', 'index');
                _(lS1B, tU1B);
            } else if (_oz(z, 19, e, s, gg)) {
                lS1B.wxVkey = 2;
                var o61B = _mz(z, 'bw', ['bottomMarginRatio', 20, 'hintText', 1], [], e, s, gg);
                _(lS1B, o61B);
            }
            var l71B = _n('t');
            _rz(z, l71B, 'deltaHeight', 22, e, s, gg);
            _(oR1B, l71B);
            var aT1B = _v();
            _(oR1B, aT1B);
            if (_oz(z, 23, e, s, gg)) {
                aT1B.wxVkey = 1;
                var a81B = _n('v');
                _rz(z, a81B, 'class', 24, e, s, gg);
                var t91B = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
                var e01B = _n('m');
                _rz(z, e01B, 'select', 27, e, s, gg);
                _(t91B, e01B);
                _(a81B, t91B);
                var bA2B = _n('t');
                _(a81B, bA2B);
                _(aT1B, a81B);
            }
            lS1B.wxXCkey = 1;
            lS1B.wxXCkey = 3;
            lS1B.wxXCkey = 3;
            aT1B.wxXCkey = 1;
            aT1B.wxXCkey = 3;
            _(oP1B, oR1B);
            var oB2B = _mz(z, 'p', ['slow', -1, 'bind:close', 28, 'show', 1], [], e, s, gg);
            var xC2B = _mz(z, 'v', ['class', 30, 'slot', 1], [], e, s, gg);
            var fE2B = _v();
            _(xC2B, fE2B);
            var cF2B = function (oH2B, hG2B, cI2B, gg) {
                var lK2B = _mz(z, 'j', ['externalClass', 34, 'src', 1], [], oH2B, hG2B, gg);
                _(cI2B, lK2B);
                return cI2B;
            };
            fE2B.wxXCkey = 4;
            _2z(z, 32, cF2B, e, s, gg, fE2B, 'item', 'index', 'index');
            var oD2B = _v();
            _(xC2B, oD2B);
            if (_oz(z, 36, e, s, gg)) {
                oD2B.wxVkey = 1;
            }
            var aL2B = _n('t');
            _(xC2B, aL2B);
            oD2B.wxXCkey = 1;
            _(oB2B, xC2B);
            _(oP1B, oB2B);
            _(r, oP1B);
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
                g = '$gwx19_XC_68';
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
    $gwx19_XC_68();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml'] = [$gwx19_XC_68, './packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml'] = $gwx19_XC_68('./packageHelpSell/pages/lhbRewardPay/lhbRewardPay.wxml');
}
__wxRoute = 'packageHelpSell/pages/lhbRewardPay/lhbRewardPay';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/lhbRewardPay/lhbRewardPay.js';
define(
    'packageHelpSell/pages/lhbRewardPay/lhbRewardPay.js',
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
        var a = require('../../$/a5');
        var r = require('../../c');
        var i = require('../../$/lh');
        var { navBarHeight: s } = (0, t.H)();
        var n = {
            UNPAY: 0,
            PAID: 1
        };
        class l extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gameplay/dragon_tiger_billboard/page_query/reward_user',
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    pageSize: 20,
                    pageNumberKey: 'page',
                    pageSizeKey: 'size',
                    key: 'userNo',
                    name: 'RewardUserModel'
                });
            }
            formatList(a) {
                return ((null == a ? void 0 : a.helpSellLeaderList) || []).map((a) =>
                    e(
                        e({}, a),
                        {},
                        {
                            helpSellGmvStr: t.N.price(a.helpSellGmv, 100),
                            rewardAmountStr: t.N.price(a.rewardAmount, 100)
                        }
                    )
                );
            }
        }
        class o extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(e({}, r.a9), t),
                    pageSize: 20,
                    key: 'userNo',
                    name: 'RewardModel'
                });
            }
            formatList(a) {
                return a.awardListVolist.map((a) =>
                    e(
                        e({}, a),
                        {},
                        {
                            rewardAmount: a.ladderAward,
                            helpSellGmvStr: t.N.price(a.gmv, 100),
                            rewardAmountStr: t.N.price(a.ladderAward, 100)
                        }
                    )
                );
            }
        }
        (0, a.p)({
            pageProperties: r.bn,
            data: {
                MAX_SELECT: 20,
                isSelectedAll: false,
                navBarHeight: s,
                list: [],
                selectedMap: {},
                totalPayAmount: 0,
                totalPayAmountStr: '0',
                PAY_TYPE: n,
                curTabKey: n.UNPAY,
                hasMore: true,
                isGroupLhb: false,
                showUnablePayPanel: false,
                invalidUserList: [],
                remainPayAmountStr: '',
                showInvalidPayBtn: false,
                invliadUserMap: {}
            },
            tigerSn: '',
            model: void 0,
            pending: false,
            paying: false,
            onLoad() {
                var { is_group_lhb: e } = this.$query;
                this.setData({
                    isGroupLhb: !!e
                });
                this.tigerSn = this.$query.dragon_tiger_sn || '';
                this.tigerSn || (0, t.dy)();
                this.initData();
            },
            switchTab(e) {
                var { target: a } = (0, t.g)(e);
                if (this.curTabKey !== a) {
                    this.setData(
                        {
                            curTabKey: a
                        },
                        this.initData
                    );
                }
            },
            initData() {
                this.getModel()
                    .reset()
                    .updateRequestParams({
                        data: {
                            type: this.curTabKey
                        }
                    });
                this.setData({
                    list: []
                });
                this.onLoadMore();
            },
            getModel() {
                this.model ||
                    (this.model = this.isGroupLhb
                        ? new l({
                              data: {
                                  dragonTigerSn: this.tigerSn
                              }
                          })
                        : new o({
                              data: {
                                  awardActId: this.tigerSn
                              }
                          }));
                return this.model;
            },
            onLoadMore: (0, t._)(function () {
                var that = this;
                that.$showLoading();
                return (0, t.f)(
                    that
                        .getModel()
                        .getNextPage()
                        .then((t) => {
                            var { abort: a, pageNumber: r, list: i = [] } = t;
                            a ||
                                that.setData({
                                    list: 1 === r ? i : that.list.concat(i),
                                    hasMore: i.length > 0
                                });
                        })
                        .catch(t.e),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            handleSelect(e) {
                if (this.curTabKey === n.UNPAY) {
                    var { userNo: a } = (0, t.g)(e);
                    var { list: r, selectedMap: i, isSelectedAll: s } = this;
                    if (i[a]) {
                        delete i[a];
                    } else {
                        if (s) {
                            return void this.$showToast({
                                title: '单次最多选择20单',
                                icon: 'none'
                            });
                        }
                        i[a] = true;
                    }
                    var l = r.filter((e) => i[e.userNo]);
                    var o = 0;
                    l.forEach((e) => {
                        o += +e.rewardAmount || 0;
                    });
                    this.setData({
                        selectedMap: i,
                        isSelectedAll: l.length >= 20,
                        totalPayAmount: o,
                        totalPayAmountStr: t.N.price(o, 100)
                    });
                }
            },
            handleSelectAll() {
                var { list: e, isSelectedAll: a, selectedMap: r } = this;
                if (a) {
                    this.setData({
                        selectedMap: {},
                        isSelectedAll: false,
                        totalPayAmount: 0,
                        totalPayAmountStr: ''
                    });
                } else {
                    var i = e.filter((e) => r[e.userNo]);
                    e.forEach((e) => {
                        if (i.length < 20) {
                            i.push(e);
                            r[e.userNo] = true;
                        }
                    });
                    var s = 0;
                    i.forEach((e) => {
                        s += +e.rewardAmount || 0;
                    });
                    this.setData({
                        selectedMap: r,
                        isSelectedAll: true,
                        totalPayAmount: s,
                        totalPayAmountStr: t.N.price(s, 100)
                    });
                }
            },
            handlePay: (0, t._)(function (a) {
                var s = false;
                var that = this;
                var { type: o } = (0, t.g)(a);
                if (!that.paying) {
                    that.paying = true;
                    var { selectedMap: d, isGroupLhb: u, invliadUserMap: c } = that;
                    var h = 'invalid' === o ? c : {};
                    var p = Object.keys(d).filter((e) => d[e] && !h[e]);
                    return p.length <= 0
                        ? (that.$showToast({
                              title: '未选择帮卖团长',
                              icon: 'none'
                          }),
                          void (that.paying = false))
                        : (0, t.n)(
                              (0, t.o)(function () {
                                  return (0, t.f)(
                                      that
                                          .$baseRequest(
                                              u
                                                  ? e(
                                                        e({}, r.bo),
                                                        {},
                                                        {
                                                            noErrorToast: true,
                                                            data: {
                                                                dragonTigerSn: that.tigerSn,
                                                                pageSn: r.bn.page_sn,
                                                                userNoList: p
                                                            }
                                                        }
                                                    )
                                                  : {
                                                        url: '/api/ktt_gateway/helpsell/award/redeem_reward',
                                                        $c: true,
                                                        $s: true,
                                                        $e: true,
                                                        data: {
                                                            awardActId: that.tigerSn,
                                                            pageSn: r.bn.page_sn,
                                                            userNoList: p
                                                        }
                                                    }
                                          )
                                          .catch((e) => {
                                              var { errorCode: t, errorMsg: a } = e;
                                              70003 === t
                                                  ? that.checkInvalidUser()
                                                  : that.$showToast({
                                                        title: a || '支付失败，请重试~'
                                                    });
                                              return Promise.reject(e);
                                          }),
                                      function (e) {
                                          var { paySn: a, orderType: r } = e.result || {};
                                          if (!a) {
                                              that.$showToast({
                                                  title: '创建订单失败，请重试',
                                                  icon: 'none'
                                              });
                                              that.paying = false;
                                              return void (s = true);
                                          }
                                          var o = new i.W({
                                              orderSn: a,
                                              createType: r
                                          });
                                          return (0, t.f)(o.start(), function () {
                                              that.setData({
                                                  selectedMap: {},
                                                  invliadUserMap: {},
                                                  showUnablePayPanel: false
                                              });
                                              that.switchTab({
                                                  detail: {
                                                      target: n.PAID
                                                  }
                                              });
                                          });
                                      }
                                  );
                              }, t.q),
                              function (e) {
                                  if (s) {
                                      return e;
                                  }
                                  that.paying = false;
                              }
                          );
                }
            }),
            checkInvalidUser: (0, t._)(function () {
                var that = this;
                var { selectedMap: i, isGroupLhb: s, list: n } = that;
                var l = Object.keys(i).filter((e) => i[e]);
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                {
                                    convertToCamel: true,
                                    convertRequestToSnake: true
                                },
                                s
                                    ? {
                                          url: '/api/ktt_gameplay/dragon_tiger_billboard/check/invalid_help_sell_user',
                                          data: {
                                              dragonTigerSn: that.tigerSn,
                                              pageSn: r.bn.page_sn,
                                              userNoList: l
                                          }
                                      }
                                    : {
                                          url: '/api/ktt_gateway/helpsell/award/query_reward_invalid_user',
                                          data: {
                                              awardActId: that.tigerSn,
                                              pageSn: r.bn.page_sn,
                                              userNoList: l
                                          }
                                      }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { invalidUserInfoList: r } = e.result;
                            var s = (r || []).reduce((e, t) => ((e[t.userNo] = true), e), {});
                            var l = n.filter((e) => i[e.userNo] && !s[e.userNo]);
                            var o = 0;
                            l.forEach((e) => {
                                o += +e.rewardAmount || 0;
                            });
                            that.setData({
                                invalidUserList: r,
                                showUnablePayPanel: true,
                                remainPayAmountStr: t.N.price(o, 100),
                                invliadUserMap: s,
                                showInvalidPayBtn: !!l.length
                            });
                        }
                    }
                );
            }),
            closeUnablePayPanel() {
                this.setData({
                    showUnablePayPanel: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/lhbRewardPay/lhbRewardPay.js'
    }
);
require('./packageHelpSell/pages/lhbRewardPay/lhbRewardPay.js');
