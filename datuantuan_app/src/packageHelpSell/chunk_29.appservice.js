$gwx19_XC_22 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_22 || [];
        function gz$gwx19_XC_22_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_22_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_22_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_22_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'pageTitle']]);
                Z([3, 'ene']);
                Z([3, 'enf']);
                Z([3, 'eng']);
                Z([[6], [[7], [3, 'commissionOverview']], [3, 'avatar']]);
                Z([3, 'goToChat']);
                Z([3, 'wx/8e42.png']);
                Z([3, 'adp']);
                Z([1, false]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'siteNo']],
                        [[7], [3, 'isMention']]
                    ],
                    [[6], [[7], [3, 'siteInfoVoList']], [3, 'length']]
                ]);
                Z([3, 'enu']);
                Z([[6], [[7], [3, 'orderCommissionDetailVoList']], [3, 'length']]);
                Z([3, 'HR']);
                Z([3, 'bux']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了']);
                Z([[7], [3, 'orderCommissionDetailVoList']]);
                Z([3, 'index']);
                Z([3, 'en0']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'g3']);
                Z(z[9]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'commissionOverview']], [3, 'supplyType']],
                    [[6], [[7], [3, 'SUPPLY_TYPE']], [3, 'FREE']]
                ]);
                Z([3, 'HT']);
                Z([[7], [3, 'selectMentionPanelVisible']]);
                Z([3, '选择自提点']);
                Z([3, 'en_']);
                Z([3, 'body']);
                Z([[7], [3, 'siteInfoVoList']]);
                Z(z[20]);
                Z([3, 'HV']);
                Z([3, 'eoa']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'isChecked']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_22_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_22_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_22 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_22 = true;
        var x = ['./packageHelpSell/pages/commissionDetail/commissionDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_22_1();
            var oNY = _n('r');
            _rz(z, oNY, 'style', 0, e, s, gg);
            var lOY = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oNY, lOY);
            var aPY = _n('v');
            _rz(z, aPY, 'class', 2, e, s, gg);
            var eRY = _n('v');
            _rz(z, eRY, 'class', 3, e, s, gg);
            var bSY = _mz(z, 'j', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(eRY, bSY);
            var oTY = _mz(z, 'a', ['catch:tap', 6, 'src', 1, 'vClass', 2, 'webp', 3], [], e, s, gg);
            _(eRY, oTY);
            _(aPY, eRY);
            var tQY = _v();
            _(aPY, tQY);
            if (_oz(z, 10, e, s, gg)) {
                tQY.wxVkey = 1;
            }
            tQY.wxXCkey = 1;
            _(oNY, aPY);
            var xUY = _n('v');
            _rz(z, xUY, 'class', 11, e, s, gg);
            var oVY = _v();
            _(xUY, oVY);
            if (_oz(z, 12, e, s, gg)) {
                oVY.wxVkey = 1;
                var fWY = _mz(z, 's', ['bind:loadMore', 13, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5], [], e, s, gg);
                var cXY = _v();
                _(fWY, cXY);
                var hYY = function (c1Y, oZY, o2Y, gg) {
                    var a4Y = _n('v');
                    _rz(z, a4Y, 'class', 21, c1Y, oZY, gg);
                    var e6Y = _mz(z, 'a', ['src', 22, 'vClass', 1, 'webp', 2], [], c1Y, oZY, gg);
                    _(a4Y, e6Y);
                    var t5Y = _v();
                    _(a4Y, t5Y);
                    if (_oz(z, 25, c1Y, oZY, gg)) {
                        t5Y.wxVkey = 1;
                    }
                    t5Y.wxXCkey = 1;
                    _(o2Y, a4Y);
                    return o2Y;
                };
                cXY.wxXCkey = 4;
                _2z(z, 19, hYY, e, s, gg, cXY, 'item', 'index', 'index');
                _(oVY, fWY);
            } else {
                oVY.wxVkey = 2;
            }
            oVY.wxXCkey = 1;
            oVY.wxXCkey = 3;
            _(oNY, xUY);
            var b7Y = _mz(z, 'p', ['slow', -1, 'bind:close', 26, 'show', 1, 'title', 2], [], e, s, gg);
            var o8Y = _mz(z, 'v', ['class', 29, 'slot', 1], [], e, s, gg);
            var x9Y = _v();
            _(o8Y, x9Y);
            var o0Y = function (cBZ, fAZ, hCZ, gg) {
                var cEZ = _mz(z, 'v', ['bind:tap', 33, 'class', 1, 'data-index', 2], [], cBZ, fAZ, gg);
                var oFZ = _v();
                _(cEZ, oFZ);
                if (_oz(z, 36, cBZ, fAZ, gg)) {
                    oFZ.wxVkey = 1;
                }
                oFZ.wxXCkey = 1;
                _(hCZ, cEZ);
                return hCZ;
            };
            x9Y.wxXCkey = 2;
            _2z(z, 31, o0Y, e, s, gg, x9Y, 'item', 'index', 'index');
            var lGZ = _n('t');
            _(o8Y, lGZ);
            _(b7Y, o8Y);
            _(oNY, b7Y);
            _(r, oNY);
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
                g = '$gwx19_XC_22';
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
    $gwx19_XC_22();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/commissionDetail/commissionDetail.wxml'] = [$gwx19_XC_22, './packageHelpSell/pages/commissionDetail/commissionDetail.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/commissionDetail/commissionDetail.wxml'] = $gwx19_XC_22('./packageHelpSell/pages/commissionDetail/commissionDetail.wxml');
}
__wxRoute = 'packageHelpSell/pages/commissionDetail/commissionDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/commissionDetail/commissionDetail.js';
define(
    'packageHelpSell/pages/commissionDetail/commissionDetail.js',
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

        var i = require('../../../c');
        var e = require('../../c');
        var s = function (i, e) {
            if (void 0 === i) {
                i = 0;
            }
            if (void 0 === e) {
                e = 1000;
            }
            return i / e;
        };
        var t = (e) => (
            (e.orderAmountYuan = i.N.price(e.orderAmount, 100)),
            (e.commissionAmountYuan = i.N.price(e.commissionAmount, 100)),
            (e.commissionRateRange = e.commissionMinRate === e.commissionMaxRate ? s(e.commissionMinRate) + '%' : s(e.commissionMinRate) + '-' + s(e.commissionMaxRate) + '%'),
            (e.commissionTime = i.N.formatTime(e.commissionTime, 'YYYY/MM/dd hh:mm')),
            e
        );
        (0, i.f_)({
            pageProperties: e.K,
            initProperties: {
                activityNo: '',
                userNo: '',
                senseType: -1,
                pageNo: 1
            },
            data: {
                SUPPLY_TYPE: e.S,
                pageTitle: '帮卖佣金明细',
                hasMore: true,
                isLoading: false,
                orderCommissionDetailVoList: [],
                isMention: false,
                selectMentionPanelVisible: false,
                commissionOverview: {},
                siteInfoVoList: [],
                curCheckedSite: null,
                siteNo: ''
            },
            methods: {
                onSign() {
                    this.initQuery();
                    this.initData();
                },
                initQuery() {
                    this.activityNo = this.$query.collection_activity_no;
                    this.userNo = this.$query.user_no;
                    this.senseType = parseInt(this.$query.sense_type, 10);
                    var i = this.senseType === e.j.MENTION;
                    this.s({
                        isMention: i,
                        pageTitle: i ? '自提点佣金明细' : '帮卖佣金明细',
                        siteNo: this.$query.site_no
                    });
                },
                initData() {
                    this.senseType === e.j.COPY_HELP_SELL || this.senseType === e.j.SHARE_HELP_SELL ? this.HP() : this.senseType === e.j.MENTION && this.HQ();
                    this.HR();
                },
                HP: (0, i._)(function () {
                    var that = this;
                    var t = {
                        activityNo: that.activityNo
                    };
                    if (that.userNo) {
                        t.userNo = that.userNo;
                    }
                    return (0, i.f)(
                        (0, e.k)({
                            data: t
                        }).catch(i.e),
                        function (e) {
                            if (e) {
                                var { avatar: t = '', nickname: o = '', helpCommission: n = 0, orderAmount: a = 0, extraCommission: r = 0, supplyType: c = 0 } = e || {};
                                var m = {
                                    avatar: t,
                                    nickname: o,
                                    helpCommissionYuan: i.N.price(n, 100),
                                    orderAmountYuan: i.N.price(a, 100),
                                    extraCommissionYuan: i.N.price(r, 100),
                                    helpSellCommissionInYuan: i.N.price(n + r, 100),
                                    supplyType: c
                                };
                                that.s({
                                    commissionOverview: m
                                });
                            } else {
                                that.s({
                                    isLoading: false
                                });
                            }
                        }
                    );
                }),
                HQ: (0, i._)(function () {
                    var that = this;
                    var t = {
                        activityNo: that.activityNo
                    };
                    if (that.userNo) {
                        t.userNo = that.userNo;
                    }
                    if (that.siteNo) {
                        t.siteNo = that.siteNo;
                    }
                    return (0, i.f)(
                        (0, e.m)({
                            data: t
                        }).catch(i.e),
                        function (e) {
                            if (e) {
                                var {
                                    avatar: t = '',
                                    nickname: o = '',
                                    bonusAmount: n = 0,
                                    orderCnt: a = 0,
                                    orderAmount: r = 0,
                                    siteBonusPercentConfigMin: c = '0',
                                    siteBonusPercentConfigMax: m = '0',
                                    siteInfoVoList: u = []
                                } = e;
                                var h = {
                                    avatar: t,
                                    nickname: o,
                                    bonusAmountYuan: i.N.price(n, 100),
                                    orderCnt: a,
                                    orderAmountYuan: i.N.price(r, 100),
                                    siteBonusPercentRange: c === m ? c + '%' : c + '-' + m + '%'
                                };
                                that.s({
                                    commissionOverview: h,
                                    siteInfoVoList: u
                                });
                            } else {
                                that.s({
                                    isLoading: false
                                });
                            }
                        }
                    );
                }),
                HR: (0, i._)(function (e) {
                    var { siteNo: s = '' } = void 0 === e ? {} : e;
                    var that = this;
                    if (that.hasMore && !that.isLoading) {
                        that.s({
                            isLoading: true
                        });
                        var n = 1 === that.pageNo;
                        var a = {
                            activityNo: that.activityNo,
                            senseType: that.senseType,
                            pageNo: that.pageNo,
                            pageSize: 10
                        };
                        if (that.userNo) {
                            a.userNo = that.userNo;
                        }
                        if (that.siteNo || s) {
                            a.siteNo = that.siteNo || s;
                        }
                        return (0, i.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt/papeete/commission/query_commission_detail',
                                    method: 'GET',
                                    $c: true,
                                    $s: true,
                                    data: a
                                })
                                .catch(i.e),
                            function (i) {
                                if (i) {
                                    var e = i.orderCommissionDetailVoList || [];
                                    if (e.length) {
                                        that.pageNo++;
                                        var s = (n ? [] : that.orderCommissionDetailVoList).concat(e.map(t));
                                        that.s({
                                            isLoading: false,
                                            orderCommissionDetailVoList: s
                                        });
                                    } else {
                                        that.s({
                                            hasMore: false,
                                            isLoading: false
                                        });
                                    }
                                } else {
                                    that.s({
                                        isLoading: false
                                    });
                                }
                            }
                        );
                    }
                }),
                HS() {
                    if (this.siteInfoVoList.length) {
                        this.s({
                            selectMentionPanelVisible: true
                        });
                    }
                },
                HT(i) {
                    var { reset: e = true } = void 0 === i ? {} : i;
                    if (e) {
                        this.HU();
                    }
                    this.s({
                        selectMentionPanelVisible: false
                    });
                },
                HU() {
                    this.s({
                        siteInfoVoList: this.siteInfoVoList.map((i) => ((i.isChecked = false), i))
                    });
                },
                HV(e) {
                    var { index: s } = (0, i.g)(e);
                    this.s({
                        siteInfoVoList: this.siteInfoVoList.map((i, e) => (s === e ? ((i.isChecked = !i.isChecked), i) : ((i.isChecked = false), i)))
                    });
                },
                HW() {
                    var { curCheckedSite: i, siteInfoVoList: e } = this;
                    var s = e.find((i) => i.isChecked) || {};
                    (i && s.siteNo === i.siteNo) ||
                        (this.s({
                            hasMore: true,
                            curCheckedSite: s
                        }),
                        (this.pageNo = 1),
                        this.HR({
                            siteNo: s.siteNo
                        }));
                    this.HT({
                        reset: false
                    });
                },
                goToChat() {
                    var e = (0, i.ae)();
                    (0, i.Y)({
                        toUserNo: this.userNo || e
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/commissionDetail/commissionDetail.js'
    }
);
require('./packageHelpSell/pages/commissionDetail/commissionDetail.js');
