$gwx7_XC_51 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_51 || [];
        function gz$gwx7_XC_51_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖佣金发放情况']);
                Z([3, 'gi0']);
                Z([[7], [3, 'actualCommission']]);
                Z([[7], [3, 'actualHelpSiteCommission']]);
                Z([[7], [3, 'actualOrderHelpSellCommission']]);
                Z([3, 'navToDelivered']);
                Z([1, '已发放佣金']);
                Z([[7], [3, 'extraCommissionAmount']]);
                Z([[7], [3, 'recHelpSellCommission']]);
                Z([1, false]);
                Z([3, 'loadMoreNumbers']);
                Z([[7], [3, 'preOutList']]);
                Z([[7], [3, 'noMoreText']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'preCommissionAmount']],
                    [
                        [2, '!=='],
                        [[7], [3, 'preCommissionAmount']],
                        [1, '0']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_51 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_51 = true;
        var x = ['./packageToB/pages/commissionToBePay/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_51_1();
            var x7ZB = _n('r');
            _rz(z, x7ZB, 'style', 0, e, s, gg);
            var o8ZB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x7ZB, o8ZB);
            var f9ZB = _n('v');
            _rz(z, f9ZB, 'class', 2, e, s, gg);
            var hA1B = _mz(
                z,
                'tt',
                [
                    'showLookdetail',
                    -1,
                    'actualCommission',
                    3,
                    'actualHelpSiteCommission',
                    1,
                    'actualOrderHelpSellCommission',
                    2,
                    'bind:navToDelivered',
                    3,
                    'commissionText',
                    4,
                    'extraCommissionAmount',
                    5,
                    'recHelpSellCommission',
                    6,
                    'showCommisssionDetail',
                    7
                ],
                [],
                e,
                s,
                gg
            );
            _(f9ZB, hA1B);
            var oB1B = _mz(z, 'tu', ['bind:reqNumbersList', 11, 'commissionList', 1, 'noMoreText', 2], [], e, s, gg);
            _(f9ZB, oB1B);
            var c0ZB = _v();
            _(f9ZB, c0ZB);
            if (_oz(z, 14, e, s, gg)) {
                c0ZB.wxVkey = 1;
                var cC1B = _n('t');
                _(c0ZB, cC1B);
            }
            var oD1B = _n('t');
            _(f9ZB, oD1B);
            c0ZB.wxXCkey = 1;
            c0ZB.wxXCkey = 3;
            _(x7ZB, f9ZB);
            _(r, x7ZB);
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
                g = '$gwx7_XC_51';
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
    $gwx7_XC_51();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/commissionToBePay/index.wxml'] = [$gwx7_XC_51, './packageToB/pages/commissionToBePay/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/commissionToBePay/index.wxml'] = $gwx7_XC_51('./packageToB/pages/commissionToBePay/index.wxml');
}
__wxRoute = 'packageToB/pages/commissionToBePay/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/commissionToBePay/index.js';
define(
    'packageToB/pages/commissionToBePay/index.js',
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

        var i = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var e = require('../../$/a5');
        var s = require('../../c');
        require('../../../n/bh/a');
        (0, e.p)({
            pageProperties: s.Z,
            data: {
                preOutList: [],
                pageNo: 1,
                noMoreText: '加载更多',
                isAllCommission: false,
                preCommissionAmount: 0,
                helpSellCommission: 0,
                helpSitCommission: 0,
                recPreCommission: 0,
                extraCommission: 0,
                extractArr: [],
                extractMoney: 0,
                userNoList: [],
                actualOrderHelpSellCommission: 0,
                actualHelpSiteCommission: 0,
                recHelpSellCommission: 0,
                extraCommissionAmount: 0,
                actualCommission: 0
            },
            onLoad: function () {
                this.loadData();
                this.reqNumbersList();
            },
            loadData: (0, t._)(function () {
                var that = this;
                var { collectionActivityNo: o } = that.$query;
                return (0, t.f)(
                    that.$baseRequest(
                        i(
                            i({}, s.$),
                            {},
                            {
                                data: {
                                    activity_no: o,
                                    need_commission_grouping_detail: 1,
                                    commission_type_list: Object.values(s._)
                                }
                            }
                        )
                    ),
                    function (i) {
                        i = i || {};
                        var { commissionDetailList: t = [], totalCommission: o = {} } = i || {};
                        var { actualCommission: a = '0' } = o;
                        var m = {
                            preCommissionAmount: o.preCommissionAmount || 0,
                            preCommissionUidCnt: o.preCommissionUidCnt || 0,
                            helpSellCommission: 0,
                            helpSiteCommission: 0,
                            recPreCommission: 0,
                            extraCommission: 0,
                            actualOrderHelpSellCommission: 0,
                            actualHelpSiteCommission: 0,
                            recHelpSellCommission: 0,
                            extraCommissionAmount: 0,
                            actualCommission: a
                        };
                        t.filter((i) => '0' !== i.preCommissionAmount || '0' !== i.actualCommission).forEach((i) => {
                            if (i.commissionType === s._.HELP_SELL) {
                                m.helpSellCommission = i.preCommissionAmount || 0;
                                m.actualOrderHelpSellCommission = i.actualCommission || 0;
                            }
                            if (i.commissionType === s._.SITE_SELL) {
                                m.helpSitCommission = i.preCommissionAmount || 0;
                                m.actualHelpSiteCommission = i.actualCommission || 0;
                            }
                            if (i.commissionType === s._.REC_SELL) {
                                m.recPreCommission = i.preCommissionAmount || 0;
                                m.recHelpSellCommission = i.actualCommission || 0;
                            }
                            if (i.commissionType === s._.CAPTAIN_SELL) {
                                m.extraCommission = i.preCommissionAmount || 0;
                                m.extraCommissionAmount = i.actualCommission || 0;
                            }
                            if (i.commissionType === s._.FREE_HELP_SELL) {
                                m.helpSellCommission = i.preCommissionAmount || 0;
                                m.actualOrderHelpSellCommission = i.actualCommission || 0;
                            }
                        });
                        that.setData(m);
                    }
                );
            }),
            toggleSelectAll(i) {
                var { isAllCommission: t } = this;
                var { preOutList: e } = this;
                t = !t;
                this.setData({
                    isAllCommission: t
                });
                e.forEach((i) => {
                    i.selected = t;
                });
                this.setData({
                    preOutList: e
                });
                this.extractCountChange();
            },
            setUserNoDate() {
                var i = {};
                var { preOutList: t } = this;
                t.forEach((t) => {
                    i[t.userNo] = false;
                });
                this.setData({
                    selectedMember: i
                });
            },
            extractCountChange() {
                var { preOutList: i } = this;
                var t = i.filter((i) => i.selected) || [];
                var e = t.reduce((i, t) => i + Number(t.totalCommission || 0), 0);
                if (t.length === i.length && 0 !== i.length) {
                    this.setData({
                        isAllCommission: true
                    });
                } else {
                    this.setData({
                        isAllCommission: false
                    });
                }
                this.setData({
                    extractArr: t
                });
                e = Number(e).toFixed(2);
                this.setData({
                    extractMoney: e
                });
            },
            loadMoreNumbers() {
                if ('没有更多了' !== this.noMoreText) {
                    this.reqNumbersList();
                }
            },
            reqNumbersList: (0, t._)(function () {
                var that = this;
                var { collectionActivityNo: o } = that.$query;
                var { pageNo: a } = that;
                return (0, t.f)(
                    (0, t.b)(
                        i(
                            i({}, s.a0),
                            {},
                            {
                                data: {
                                    activity_no: o,
                                    page: a || 1,
                                    size: 20
                                },
                                convertToCamel: true
                            }
                        )
                    ),
                    function (i) {
                        i.preOutList.forEach((i) => {
                            i.selected = false;
                        });
                        if (i.preOutList && i.preOutList.length) {
                            that.setData({
                                pageNo: a + 1
                            }),
                                that.concatMoreData(i.preOutList || []);
                        } else {
                            that.setData({
                                noMoreText: '没有更多了'
                            });
                        }
                    }
                );
            }),
            concatMoreData(i) {
                var t;
                var { preOutList: e } = this;
                t = e.concat(i);
                this.setData({
                    preOutList: t
                });
            },
            submitCommission: (0, t._)(function () {
                (0, t.y)({
                    page_el_sn: 4598493
                });
                var { collectionActivityNo: e } = this.$query;
                return (0, t.f)(
                    (0, t.b)(
                        i(
                            i({}, s.a1),
                            {},
                            {
                                data: {
                                    activity_no: e,
                                    is_all_commission: true
                                }
                            }
                        )
                    ),
                    function (i) {
                        var { success: e = false, errorMsg: s } = i || {};
                        e
                            ? ((0, t.h)({
                                  title: '发放成功!'
                              }),
                              setTimeout(() => {
                                  (0, t.dy)();
                              }, 1000))
                            : (0, t.h)({
                                  title: s || '提交失败，请稍后重试'
                              });
                    }
                );
            }),
            handleToggleMention(i) {
                var { preOutList: e } = this;
                var { index: s } = (0, t.g)(i);
                e[s].selected = !e[s].selected;
                this.setData({
                    preOutList: e
                });
                this.extractCountChange();
            },
            navToCommissionToBePay() {
                (0, t.O)({
                    url: t.L.commissionManager
                });
            },
            navToDelivered() {
                (0, t.O)({
                    url: t.L.hadDeliveredCommission,
                    params: {
                        collectionActivityNo: this.$query.collectionActivityNo
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/commissionToBePay/index.js'
    }
);
require('./packageToB/pages/commissionToBePay/index.js');
