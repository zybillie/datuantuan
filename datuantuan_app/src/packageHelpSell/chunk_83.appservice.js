$gwx19_XC_82 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_82 || [];
        function gz$gwx19_XC_82_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_82_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_82_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_82_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'headerChange']);
                Z([3, 'handleHome']);
                Z([3, '回到明星团']);
                Z([1, false]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'activityList']], [3, 'length']],
                    [
                        [2, '!'],
                        [[7], [3, 'isFromNewcomerStrategy']]
                    ]
                ]);
                Z([3, 'handleShare']);
                Z([3, 'wx/7f40']);
                Z([3, 'fd']);
                Z(z[4]);
                Z([3, 'e1x']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFromNewcomerStrategy']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'activityList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'e1z']);
                Z([3, 'feeds-list']);
                Z([3, 'xX']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z([[7], [3, 'bUserNo']]);
                Z([3, 'fO']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'tracking']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'canAllOneCreateHelpSell']],
                    [1, 138],
                    [1, 0]
                ]);
                Z([[7], [3, 'canAllOneCreateHelpSell']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'loading']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'activityList']], [3, 'length']]
                    ]
                ]);
                Z([3, 'shoppingCard']);
                Z([3, '24']);
                Z([3, 'u']);
                Z([[7], [3, 'shareParams']]);
                Z([[6], [[7], [3, '$shareConfig']], [3, 'show']]);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
                Z([[7], [3, 'showCreateResultModal']]);
                Z([3, 'xZ']);
                Z([3, 'inner']);
                Z([[7], [3, 'notHelpSellCount']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_82_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_82_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_82 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_82 = true;
        var x = ['./packageHelpSell/pages/starActivityZone/starActivityZone.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_82_1();
            var fSFC = _n('r');
            _rz(z, fSFC, 'style', 0, e, s, gg);
            var cWFC = _mz(z, 'el', ['customHomeHandle', -1, 'bind:showHeaderChange', 1, 'bindhome', 1, 'customHomeText', 2, 'showHeader', 3], [], e, s, gg);
            var oXFC = _v();
            _(cWFC, oXFC);
            if (_oz(z, 5, e, s, gg)) {
                oXFC.wxVkey = 1;
                var lYFC = _mz(z, 'a', ['catchtap', 6, 'src', 1, 'vClass', 2, 'webp', 3], [], e, s, gg);
                _(oXFC, lYFC);
            }
            oXFC.wxXCkey = 1;
            oXFC.wxXCkey = 3;
            _(fSFC, cWFC);
            var aZFC = _n('v');
            _rz(z, aZFC, 'class', 10, e, s, gg);
            var t1FC = _v();
            _(aZFC, t1FC);
            if (_oz(z, 11, e, s, gg)) {
                t1FC.wxVkey = 1;
            }
            var e2FC = _v();
            _(aZFC, e2FC);
            if (_oz(z, 12, e, s, gg)) {
                e2FC.wxVkey = 1;
                var b3FC = _mz(z, 'v', ['class', 13, 'id', 1], [], e, s, gg);
                var x5FC = _mz(z, 's', ['bind:loadMore', 15, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4], [], e, s, gg);
                var o6FC = _v();
                _(x5FC, o6FC);
                var f7FC = function (h9FC, c8FC, o0FC, gg) {
                    var oBGC = _mz(z, 'or', ['bUserNo', 22, 'bind:updateFeedsItemEvent', 1, 'canCreateModifyGroup', 2, 'index', 3, 'item', 4, 'tracking', 5], [], h9FC, c8FC, gg);
                    _(o0FC, oBGC);
                    return o0FC;
                };
                o6FC.wxXCkey = 4;
                _2z(z, 20, f7FC, e, s, gg, o6FC, 'item', 'index', 'index');
                _(b3FC, x5FC);
                var lCGC = _n('t');
                _rz(z, lCGC, 'deltaHeight', 28, e, s, gg);
                _(b3FC, lCGC);
                var o4FC = _v();
                _(b3FC, o4FC);
                if (_oz(z, 29, e, s, gg)) {
                    o4FC.wxVkey = 1;
                    var aDGC = _n('t');
                    _(o4FC, aDGC);
                }
                o4FC.wxXCkey = 1;
                o4FC.wxXCkey = 3;
                _(e2FC, b3FC);
            }
            t1FC.wxXCkey = 1;
            e2FC.wxXCkey = 1;
            e2FC.wxXCkey = 3;
            _(fSFC, aZFC);
            var cTFC = _v();
            _(fSFC, cTFC);
            if (_oz(z, 30, e, s, gg)) {
                cTFC.wxVkey = 1;
                var tEGC = _n('bw');
                _rz(z, tEGC, 'type', 31, e, s, gg);
                _(cTFC, tEGC);
                var eFGC = _n('t');
                _rz(z, eFGC, 'deltaHeight', 32, e, s, gg);
                _(cTFC, eFGC);
            }
            var bGGC = _mz(z, 'eu', ['newVersion', -1, 'bind:close', 33, 'shareParams', 1, 'show', 2], [], e, s, gg);
            _(fSFC, bGGC);
            var hUFC = _v();
            _(fSFC, hUFC);
            if (_oz(z, 36, e, s, gg)) {
                hUFC.wxVkey = 1;
                var oHGC = _mz(z, 'a1', ['bind:close', 37, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(hUFC, oHGC);
            }
            var oVFC = _v();
            _(fSFC, oVFC);
            if (_oz(z, 40, e, s, gg)) {
                oVFC.wxVkey = 1;
                var xIGC = _mz(z, 'c', ['bind:close', 41, 'closeType', 1], [], e, s, gg);
                var oJGC = _v();
                _(xIGC, oJGC);
                if (_oz(z, 43, e, s, gg)) {
                    oJGC.wxVkey = 1;
                }
                oJGC.wxXCkey = 1;
                _(oVFC, xIGC);
            }
            cTFC.wxXCkey = 1;
            cTFC.wxXCkey = 3;
            hUFC.wxXCkey = 1;
            hUFC.wxXCkey = 3;
            oVFC.wxXCkey = 1;
            oVFC.wxXCkey = 3;
            _(r, fSFC);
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
                g = '$gwx19_XC_82';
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
    $gwx19_XC_82();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/starActivityZone/starActivityZone.wxml'] = [$gwx19_XC_82, './packageHelpSell/pages/starActivityZone/starActivityZone.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/starActivityZone/starActivityZone.wxml'] = $gwx19_XC_82('./packageHelpSell/pages/starActivityZone/starActivityZone.wxml');
}
__wxRoute = 'packageHelpSell/pages/starActivityZone/starActivityZone';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/starActivityZone/starActivityZone.js';
define(
    'packageHelpSell/pages/starActivityZone/starActivityZone.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../@babel/runtime/a');
        var o = require('../../../c');
        var r = require('../../$/ao');
        var p = require('../../c');
        var i = [
            'https://promotion.pddpic.com/promo/ktt/wx/64e0.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/35fa.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/c62a.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/4e9d.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/c504.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/8c19.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/0c2f.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/c73a.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/f19b.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/726f.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/b42c.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/1ddb.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/d24e.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/b80c.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/5e4b.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/6c23.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/d24b.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/e6a0.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/0bb0.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/444f.png.slim.png'
        ].map((t, e) => ({
            imgUrl: t,
            style: e < 3 ? 'width: 124rpx;height: 36rpx;' : 'width: 100rpx;height: 34rpx;'
        }));
        var { menuLeft: a = 0 } = (0, o.H)();
        var s = [
            {
                key: o.hU.HOT,
                name: '7天热销榜'
            },
            {
                key: o.hU.HIGH,
                name: '高转化榜'
            },
            {
                key: o.hU.COMM,
                name: '高佣专区'
            }
        ];
        var n = e(
            e(
                e(
                    e({}, o.hU.COMM, {
                        shareScene: 10002,
                        title: '【明星团·高佣专区】精选高佣好物，超好卖！',
                        backImg: 'https://promotion.pddpic.com/promo/ktt/wx/7fcc.png.slim.png'
                    }),
                    o.hU.HIGH,
                    {
                        shareScene: 10016,
                        title: '【明星团·高转化榜】精选高转化好物，易出单！',
                        backImg: 'https://promotion.pddpic.com/promo/ktt/wx/e075.png.slim.png'
                    }
                ),
                o.hU.HOT,
                {
                    shareScene: 10003,
                    title: '【明星团·七天热销榜】实时爆品推荐，畅销很好卖！',
                    backImg: 'https://promotion.pddpic.com/promo/ktt/wx/73ac.png.slim.png'
                }
            ),
            o.hU.SUPPORT,
            {
                shareScene: 10017,
                title: '【明星团·官方推荐】优选团长，安心卖！',
                backImg: 'https://promotion.pddpic.com/promo/ktt/wx/b44665.png.slim.png'
            }
        );
        class l extends o.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_gameplay/star_leader/help_sell/query/star/month/task/feeds',
                            $c: true,
                            $s: true
                        },
                        e
                    ),
                    name: 'StarActivityTaskModel',
                    key: 'activityNo',
                    pageNumberKey: 'page_no',
                    pageSizeKey: 'page_size',
                    pageSize: 20
                });
            }
            formatList(t) {
                return ((null == t ? void 0 : t.activityFeedList) || []).map(o.gv);
            }
        }
        (0, o.f_)({
            behaviors: [r.s, o.g8, p.bG, o.gu, o.Z],
            withTicket: true,
            pageProperties: p.bP,
            initProperties: {
                starTaskModel: void 0
            },
            data: {
                tracking: {
                    directHelpSell: '4467150',
                    editHelpSell: '4467149',
                    ACTIVITY_CARD: '4467147'
                },
                menuLeftRpx: (0, o.ab)(a) || 0,
                showCreateResultModal: false,
                totalHelpSellCount: 0,
                notHelpSellCount: 0,
                canAllOneCreateHelpSell: false,
                tabList: s,
                STAR_SHARE_INFO: n,
                rewardType: o.hU.HOT,
                isFromNewcomerStrategy: false
            },
            methods: {
                onSign: (0, o._)(function () {
                    var that = this;
                    var { reward_type: e, custom_src: r = '' } = that.$query;
                    var p = parseFloat(e);
                    var i = s;
                    return (0, o.f)(that.KG().catch(o.e), function (e) {
                        e
                            ? ((p = p === o.hU.COMM ? o.hU.HOT : p),
                              (i = s
                                  .concat([
                                      {
                                          key: o.hU.SUPPORT,
                                          name: '官方推荐'
                                      }
                                  ])
                                  .filter((t) => t.key !== o.hU.COMM)))
                            : (p = p === o.hU.SUPPORT ? o.hU.HOT : p);
                        r ||
                            that.i({
                                _x_rec_universal_src: '60',
                                _x_sub_universal_src: p
                            });
                        that.s({
                            rewardType: p,
                            tabList: i
                        });
                        that.KH();
                        (0, o.g2)();
                        that.beforeInitStarActivity();
                        that.xV();
                    });
                }),
                KG: (0, o._)(function () {
                    var t;
                    return (0, o.f)(
                        this.$baseRequest({
                            url: '/api/ktt_rec/star/query_is_show_supply_support_tab',
                            $c: true,
                            $e: true
                        }).catch(o.e),
                        function (e) {
                            return null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.show;
                        }
                    );
                }),
                KH() {
                    var { is_from_newcomer_strategy: t = '' } = this.$query;
                    var { rewardType: e } = this;
                    if (t && e === o.hU.HIGH) {
                        var { STAR_SHARE_INFO: r } = this;
                        r[o.hU.HIGH].backImg = 'https://promotion.pddpic.com/promo/ktt/wx/20ce.png.slim.png';
                        this.s({
                            STAR_SHARE_INFO: r,
                            isFromNewcomerStrategy: true
                        });
                    }
                },
                xV: (0, o._)(function () {
                    var that = this;
                    that.$showLoading();
                    that.xW().reset();
                    return (0, o.f)(that.xX().catch(o.e), function () {
                        that.$hideLoading();
                    });
                }),
                xW() {
                    this.starTaskModel || (this.starTaskModel = new l());
                    return this.starTaskModel;
                },
                xX() {
                    var e = this.xW();
                    this.s({
                        loading: true,
                        loadMoreError: false
                    });
                    return e
                        .getNextPage({
                            data: {
                                taskType: 0,
                                rewardType: this.rewardType
                            }
                        })
                        .then((e) => {
                            var { list: r = [], isFirstPage: p, abort: a, hasMore: s } = e;
                            if (!a) {
                                var { rewardType: n, activityList: l } = this;
                                var c = !p && this.canAllOneCreateHelpSell;
                                (n !== o.hU.HOT && n !== o.hU.HIGH) ||
                                    r.forEach((e, r) => {
                                        if (n === o.hU.HOT) {
                                            var a = (0, o.k)(e, 'showLabelVo.beforeTitleLabelList') || [];
                                            var s = i[(p ? 0 : l.length) + r];
                                            if (s) {
                                                a.unshift(
                                                    t(
                                                        {
                                                            labelType: 2
                                                        },
                                                        s
                                                    )
                                                );
                                            }
                                            e.showLabelVo = Object.assign(e.showLabelVo || {}, {
                                                beforeTitleLabelList: a
                                            });
                                        }
                                        c || (c = e.canOneCreateHelpSell);
                                    });
                                this.s({
                                    loading: false,
                                    activityList: (p ? [] : l).concat(r),
                                    hasMore: n !== o.hU.HOT && s,
                                    canAllOneCreateHelpSell: c
                                });
                            }
                        })
                        .catch(() => {
                            this.s({
                                loading: false,
                                hasMore: false,
                                loadMoreError: true
                            });
                        });
                },
                handleShare() {
                    var t;
                    var { rewardType: e } = this;
                    this.s({
                        shareParams: {
                            shareScene: null === (t = n[e]) || void 0 === t ? void 0 : t.shareScene,
                            path: o.L.starActivityZone,
                            params: {
                                reward_type: e
                            }
                        }
                    });
                    this.$showShare();
                },
                handleHome() {
                    (0, o.dz)({
                        url: o.L.todayStarCaptains
                    });
                },
                onShareAppMessage(t) {
                    var e;
                    var { scene: r } = (0, o.g)(t);
                    var { rewardType: p } = this;
                    return this.$share({
                        type: r,
                        defaultShareInfo: {
                            title: null === (e = n[p]) || void 0 === e ? void 0 : e.title,
                            path: o.L.starActivityZone,
                            params: {
                                reward_type: p
                            }
                        }
                    });
                },
                xY: (0, o._)(function () {
                    var that = this;
                    return (0, o.f)(that.signHelpSellProtocol(), function (e) {
                        var { success: o } = e;
                        if (o) {
                            var { activityList: r } = that;
                            that.batchCreateHelpSell({
                                list: r,
                                requestParams: {
                                    needCreateTopic: false
                                },
                                afterCreateSuccess: (e) => {
                                    var { supply2HelpSellActNoMap: o } = e;
                                    var p = Object.values(o).length;
                                    that.s({
                                        totalHelpSellCount: p,
                                        notHelpSellCount: r.length - p,
                                        showCreateResultModal: true
                                    });
                                }
                            });
                        }
                    });
                }),
                xZ() {
                    this.s({
                        showCreateResultModal: false,
                        canAllOneCreateHelpSell: false
                    });
                    this.xV();
                },
                changeTab(t) {
                    var { key: e } = (0, o.g)(t);
                    if (this.rewardType !== e) {
                        this.s({
                            rewardType: e
                        });
                        this.i({
                            _x_rec_universal_src: '60',
                            _x_sub_universal_src: e
                        });
                        this.handleTabScroll();
                        this.xV();
                    }
                },
                handleTabScroll: (0, o._)(function () {
                    var that = this;
                    var {
                        kttHeader: { navBarHeight: e }
                    } = that;
                    return (0, o.f)(
                        (0, o.eW)({
                            $this: that,
                            selector: '.tab-wrap',
                            field: 'top'
                        }),
                        function (r) {
                            var p = r - e;
                            return (0, o.D)(function () {
                                if (p <= 0) {
                                    return (0, o.f)((0, o.dL)(that, '#feeds-list'), function (r) {
                                        return (0, o.f)(
                                            (0, o.eW)({
                                                $this: that,
                                                selector: '.tab-wrap',
                                                field: 'height'
                                            }),
                                            function (t) {
                                                o.w.pageScrollTo({
                                                    duration: 0,
                                                    scrollTop: r - e - t + 1
                                                });
                                            }
                                        );
                                    });
                                }
                            });
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/starActivityZone/starActivityZone.js'
    }
);
require('./packageHelpSell/pages/starActivityZone/starActivityZone.js');
