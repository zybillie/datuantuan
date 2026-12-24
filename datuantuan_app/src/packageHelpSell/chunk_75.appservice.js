$gwx19_XC_73 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_73 || [];
        function gz$gwx19_XC_73_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_73_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_73_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_73_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '运营计划详情']);
                Z([3, 'goToLhb']);
                Z([3, 'adf']);
                Z([[7], [3, 'lhId']]);
                Z([3, 'wx/1246']);
                Z([3, 'b0t']);
                Z([1, false]);
                Z([3, 'ezk']);
                Z([[7], [3, 'informChat']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'informChat']],
                    [[7], [3, 'informNotice']]
                ]);
                Z([[7], [3, 'informNotice']]);
                Z([3, 'handleShowIntr']);
                Z([3, 'wx/93f7']);
                Z([3, 'cni']);
                Z(z[7]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'vc']);
                Z([3, 'loadMoreList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'group-item']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'isSubscribed']]);
                Z([3, 'goToChat']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'wx/f93a']);
                Z([3, 'a13']);
                Z(z[7]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_73_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_73_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_73 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_73 = true;
        var x = ['./packageHelpSell/pages/operationPlanDetail/operationPlanDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_73_1();
            var bS5B = _n('r');
            _rz(z, bS5B, 'style', 0, e, s, gg);
            var xU5B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bS5B, xU5B);
            var oV5B = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var fW5B = _v();
            _(oV5B, fW5B);
            if (_oz(z, 4, e, s, gg)) {
                fW5B.wxVkey = 1;
                var cX5B = _mz(z, 'a', ['src', 5, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(fW5B, cX5B);
            }
            fW5B.wxXCkey = 1;
            fW5B.wxXCkey = 3;
            _(bS5B, oV5B);
            var hY5B = _n('v');
            _rz(z, hY5B, 'class', 8, e, s, gg);
            var oZ5B = _v();
            _(hY5B, oZ5B);
            if (_oz(z, 9, e, s, gg)) {
                oZ5B.wxVkey = 1;
            }
            var c15B = _v();
            _(hY5B, c15B);
            if (_oz(z, 10, e, s, gg)) {
                c15B.wxVkey = 1;
            }
            var o25B = _v();
            _(hY5B, o25B);
            if (_oz(z, 11, e, s, gg)) {
                o25B.wxVkey = 1;
            }
            oZ5B.wxXCkey = 1;
            c15B.wxXCkey = 1;
            o25B.wxXCkey = 1;
            _(bS5B, hY5B);
            var l35B = _mz(z, 'a', ['bindtap', 12, 'src', 1, 'vClass', 2, 'webp', 3], [], e, s, gg);
            _(bS5B, l35B);
            var oT5B = _v();
            _(bS5B, oT5B);
            if (_oz(z, 16, e, s, gg)) {
                oT5B.wxVkey = 1;
                var a45B = _n('v');
                _rz(z, a45B, 'class', 17, e, s, gg);
                var t55B = _mz(z, 's', ['bind:loadMore', 18, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var e65B = _v();
                _(t55B, e65B);
                var b75B = function (x95B, o85B, o05B, gg) {
                    var cB6B = _n('v');
                    _rz(z, cB6B, 'class', 25, x95B, o85B, gg);
                    var oD6B = _mz(z, 'j', ['externalClass', 26, 'src', 1], [], x95B, o85B, gg);
                    _(cB6B, oD6B);
                    var hC6B = _v();
                    _(cB6B, hC6B);
                    if (_oz(z, 28, x95B, o85B, gg)) {
                        hC6B.wxVkey = 1;
                    }
                    var cE6B = _mz(z, 'a', ['catchtap', 29, 'data-user-no', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], x95B, o85B, gg);
                    _(cB6B, cE6B);
                    hC6B.wxXCkey = 1;
                    _(o05B, cB6B);
                    return o05B;
                };
                e65B.wxXCkey = 4;
                _2z(z, 23, b75B, e, s, gg, e65B, 'item', 'index', 'index');
                _(a45B, t55B);
                var oF6B = _n('t');
                _(a45B, oF6B);
                _(oT5B, a45B);
            }
            var lG6B = _n('an');
            _rz(z, lG6B, 'id', 34, e, s, gg);
            _(bS5B, lG6B);
            oT5B.wxXCkey = 1;
            oT5B.wxXCkey = 3;
            _(r, bS5B);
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
                g = '$gwx19_XC_73';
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
    $gwx19_XC_73();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/operationPlanDetail/operationPlanDetail.wxml'] = [$gwx19_XC_73, './packageHelpSell/pages/operationPlanDetail/operationPlanDetail.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/operationPlanDetail/operationPlanDetail.wxml'] = $gwx19_XC_73('./packageHelpSell/pages/operationPlanDetail/operationPlanDetail.wxml');
}
__wxRoute = 'packageHelpSell/pages/operationPlanDetail/operationPlanDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/operationPlanDetail/operationPlanDetail.js';
define(
    'packageHelpSell/pages/operationPlanDetail/operationPlanDetail.js',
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
        var a = require('../../c');
        function r(a) {
            var { beRefundAmt: r, afOrderAmt: i, afRefundAmt: o, afCommissionIn: n, beOrderAmt: s, beCommissionIn: l, helpSellInfo: p } = a;
            return e(
                e({}, p),
                {},
                {
                    beRefundAmt: t.N.price(r, 100),
                    afOrderAmt: t.N.price(i, 100),
                    afRefundAmt: t.N.price(o, 100),
                    afCommissionIn: t.N.price(n, 100),
                    beOrderAmt: t.N.price(s, 100),
                    beCommissionIn: t.N.price(l, 100)
                }
            );
        }
        class i extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gateway/crm/query/help/sell/effect',
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    pageNumberKey: 'page_no',
                    key: 'userNo',
                    name: 'EffectListModel'
                });
            }
            formatData(e) {
                var { recallEffects: t = [] } = e.result;
                return t.map(r);
            }
        }
        (0, t.f_)({
            pageProperties: a.bw,
            behaviors: [],
            initProperties: {
                effctModel: null,
                operationPlanId: ''
            },
            data: {
                OPERAION_PLAN_STATUS: a.bx,
                planName: '',
                planStatus: null,
                planUserPkgName: '',
                planUserPkgDesc: '',
                planUserPkgCount: 0,
                createdAt: '',
                lhId: '',
                promotionActivityNo: '',
                isTopic: false,
                sentCount: 0,
                clickCount: 0,
                helpSellOrderAmt: '',
                openGroupCnt: 0,
                informChat: false,
                informNotice: false,
                curTime: '',
                commissionRate: 0,
                listData: [],
                hasMore: false,
                isLoading: true
            },
            methods: {
                onLoad() {
                    var { operation_plan_id: e } = this.$query;
                    this.operationPlanId = e;
                    this.queryOperationPlanDetail();
                    this.loadMoreList();
                },
                J8() {
                    this.effctModel ||
                        (this.effctModel = new i({
                            data: {
                                plan_id: this.operationPlanId
                            }
                        }));
                    return this.effctModel;
                },
                loadMoreList() {
                    this.s({
                        isLoading: true
                    });
                    this.J8()
                        .getNextPage()
                        .then((e) => {
                            var { abort: t, list: a = [], originList: r = [], pageNumber: i } = e;
                            t ||
                                this.s({
                                    hasMore: r.length > 0,
                                    listData: 1 === i ? a : this.listData.concat(a),
                                    isLoading: false
                                });
                        })
                        .catch(() => {
                            this.s({
                                hasMore: false,
                                isLoading: false
                            });
                        });
                },
                queryOperationPlanDetail: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/crm/query/operation/plan/detail',
                                $c: true,
                                $s: true,
                                data: {
                                    planId: that.operationPlanId
                                }
                            })
                            .catch(t.e),
                        function (r) {
                            if (r && r.result) {
                                var { operationPlanDetail: i, serverTime: o } = r.result;
                                var {
                                    activityNoType: n,
                                    createdAt: s,
                                    informType: l,
                                    lhId: p,
                                    planName: c,
                                    planUserPkgCount: m,
                                    planUserPkgDesc: d,
                                    planUserPkgName: u,
                                    promotionActivityNo: h,
                                    status: f,
                                    sentCount: N = 0,
                                    clickCount: g = 0,
                                    helpSellOrderAmt: C,
                                    openGroupCnt: P = 0,
                                    commissionRate: A
                                } = i || {};
                                that.s({
                                    planName: c,
                                    planStatus: f,
                                    planUserPkgName: u,
                                    planUserPkgDesc: d,
                                    planUserPkgCount: m,
                                    createdAt: t.N.formatTime(s, 'YYYY/MM/dd hh:mm:ss'),
                                    lhId: p,
                                    promotionActivityNo: h,
                                    isTopic: n === a.p.TOPIC,
                                    sentCount: N,
                                    clickCount: g,
                                    helpSellOrderAmt: t.N.price(C, 100),
                                    openGroupCnt: P,
                                    informChat: (l || []).includes(a.r.CHAT),
                                    informNotice: (l || []).includes(a.r.NOTICE),
                                    curTime: t.N.formatTime(o, 'YYYY/MM/dd hh:mm'),
                                    commissionRate: A ? parseFloat((A / 1000).toFixed(1)) : 0
                                });
                            }
                        }
                    );
                }),
                goToChat(e) {
                    var { userNo: a } = (0, t.g)(e);
                    (0, t.Y)({
                        toUserNo: a
                    });
                },
                goToLhb() {
                    var { lhId: e } = this;
                    if (e) {
                        (0, t.O)({
                            url: t.L.helpSellRewardDetail,
                            params: {
                                award_act_id: e
                            }
                        });
                    }
                },
                handleShowIntr() {
                    this.$showModal({
                        content: '运营效果仅统计召回渠道内产生的浏览、开团等数据',
                        confirmText: '知道了',
                        showCancel: false
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/operationPlanDetail/operationPlanDetail.js'
    }
);
require('./packageHelpSell/pages/operationPlanDetail/operationPlanDetail.js');
