$gwx19_XC_66 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_66 || [];
        function gz$gwx19_XC_66_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_66_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_66_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_66_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleCustomBack']);
                Z([3, '帮卖评价']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'b69']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showTab']],
                    [
                        [2, '||'],
                        [
                            [2, '!'],
                            [[7], [3, 'isFeedsEmpty']]
                        ],
                        [[7], [3, 'hasHelpScore']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isFeedsEmpty']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'showTab']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'helpNotReadNum']],
                    [
                        [2, '!'],
                        [[7], [3, 'isWaitTab']]
                    ]
                ]);
                Z([3, '7175102']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isFeedsEmpty']]
                    ],
                    [[7], [3, 'isWaitTab']]
                ]);
                Z([3, 'loadFeeds']);
                Z([[7], [3, 'hasMoreFeeds']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loadingFeeds']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'feedList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([[7], [3, 'feedList']]);
                Z([3, 'supplyActivityNo']);
                Z([3, 'handleFocus']);
                Z([
                    [2, '+'],
                    [[7], [3, 'COMPONENT_ID_PREFIX']],
                    [[7], [3, 'index']]
                ]);
                Z([[7], [3, 'item']]);
                Z(z[18]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isWaitTab']]
                    ],
                    [[7], [3, 'hasHelpScore']]
                ]);
                Z([3, 'eo6']);
                Z([3, 'commentList']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isWaitTab']],
                        [[7], [3, 'isFeedsEmpty']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loadingFeeds']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showTab']]
                ]);
                Z([
                    a,
                    [3, '暂无'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isAll']],
                        [1, '供货'],
                        [1, '明星']
                    ],
                    [3, '团长可评价']
                ]);
                Z([[7], [3, 'showTab']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasHelpScore']],
                    [1, '已评价完所有可评价的团，快去帮卖吧'],
                    [1, '你还没有帮卖过，帮卖后可评价哦']
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'hasHelpScore']]
                        ],
                        [[7], [3, 'showTab']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isWaitTab']]
                    ]
                ]);
                Z([3, '你还未评价过任何供货团长的团，快去评价吧']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_66_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_66_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_66 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_66 = true;
        var x = ['./packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_66_1();
            var oJZB = _n('r');
            _rz(z, oJZB, 'style', 0, e, s, gg);
            var cKZB = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(oJZB, cKZB);
            var oLZB = _mz(z, 'v', ['bind:touchend', 3, 'class', 1], [], e, s, gg);
            var lMZB = _v();
            _(oLZB, lMZB);
            if (_oz(z, 5, e, s, gg)) {
                lMZB.wxVkey = 1;
            }
            var aNZB = _v();
            _(oLZB, aNZB);
            if (_oz(z, 6, e, s, gg)) {
                aNZB.wxVkey = 1;
            }
            var tOZB = _v();
            _(oLZB, tOZB);
            if (_oz(z, 7, e, s, gg)) {
                tOZB.wxVkey = 1;
                var xSZB = _mz(z, 'e', ['useNew', -1, 'log', 8], [], e, s, gg);
                _(tOZB, xSZB);
            }
            var ePZB = _v();
            _(oLZB, ePZB);
            if (_oz(z, 9, e, s, gg)) {
                ePZB.wxVkey = 1;
                var oTZB = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4], [], e, s, gg);
                var fUZB = _v();
                _(oTZB, fUZB);
                var cVZB = function (oXZB, hWZB, cYZB, gg) {
                    var l1ZB = _mz(z, 'nz', ['nvSupplyActivity', -1, 'bind:onFocusComment', 17, 'data-id', 1, 'feedsItem', 2, 'id', 3], [], oXZB, hWZB, gg);
                    _(cYZB, l1ZB);
                    return cYZB;
                };
                fUZB.wxXCkey = 4;
                _2z(z, 15, cVZB, e, s, gg, fUZB, 'item', 'index', 'supplyActivityNo');
                _(ePZB, oTZB);
                var a2ZB = _n('t');
                _(ePZB, a2ZB);
                var t3ZB = _n('t');
                _(ePZB, t3ZB);
            }
            var bQZB = _v();
            _(oLZB, bQZB);
            if (_oz(z, 21, e, s, gg)) {
                bQZB.wxVkey = 1;
                var e4ZB = _mz(z, 'n0', ['isHelpSeller', -1, 'class', 22, 'id', 1], [], e, s, gg);
                _(bQZB, e4ZB);
            }
            var oRZB = _v();
            _(oLZB, oRZB);
            if (_oz(z, 24, e, s, gg)) {
                oRZB.wxVkey = 1;
                var b5ZB = _v();
                _(oRZB, b5ZB);
                if (_oz(z, 25, e, s, gg)) {
                    b5ZB.wxVkey = 1;
                    var o6ZB = _n('bw');
                    _rz(z, o6ZB, 'hintText', 26, e, s, gg);
                    _(b5ZB, o6ZB);
                } else if (_oz(z, 27, e, s, gg)) {
                    b5ZB.wxVkey = 2;
                    var x7ZB = _n('bw');
                    _rz(z, x7ZB, 'hintText', 28, e, s, gg);
                    _(b5ZB, x7ZB);
                }
                b5ZB.wxXCkey = 1;
                b5ZB.wxXCkey = 3;
                b5ZB.wxXCkey = 3;
            } else if (_oz(z, 29, e, s, gg)) {
                oRZB.wxVkey = 2;
                var o8ZB = _n('bw');
                _rz(z, o8ZB, 'hintText', 30, e, s, gg);
                _(oRZB, o8ZB);
            }
            lMZB.wxXCkey = 1;
            aNZB.wxXCkey = 1;
            tOZB.wxXCkey = 1;
            tOZB.wxXCkey = 3;
            ePZB.wxXCkey = 1;
            ePZB.wxXCkey = 3;
            bQZB.wxXCkey = 1;
            bQZB.wxXCkey = 3;
            oRZB.wxXCkey = 1;
            oRZB.wxXCkey = 3;
            oRZB.wxXCkey = 3;
            _(oJZB, oLZB);
            var f9ZB = _n('an');
            _rz(z, f9ZB, 'id', 31, e, s, gg);
            _(oJZB, f9ZB);
            _(r, oJZB);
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
                g = '$gwx19_XC_66';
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
    $gwx19_XC_66();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.wxml'] = [$gwx19_XC_66, './packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.wxml'] = $gwx19_XC_66('./packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.wxml');
}
__wxRoute = 'packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.js';
define(
    'packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.js',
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
        var e = require('../../../c');
        var a = require('../../c');
        var i = 'comments-comp-';
        (0, e.f_)({
            behaviors: [e.Z, a.t, e.a],
            pageProperties: a.I,
            data: {
                hasMoreFeeds: false,
                loadingFeeds: true,
                feedList: [],
                isFeedsEmpty: false,
                COMPONENT_ID_PREFIX: i,
                showTab: false,
                isWaitTab: true,
                hasHelpScore: false,
                isAll: false
            },
            initProperties: {
                commentModel: null,
                pageStartId: 0,
                recommendPageStartId: 0,
                actNoMap: {}
            },
            methods: {
                onSignIn() {
                    var { is_all: t, is_show_tab: e } = this.$query;
                    var a = !!e;
                    this.s({
                        isAll: !!t,
                        showTab: a
                    });
                    this.initData();
                    if (a) {
                        this.J3();
                    }
                },
                JZ() {
                    this.commentModel || (this.commentModel = new a.bk());
                    return this.commentModel;
                },
                J0() {
                    var t = this.JZ();
                    this.s({
                        loadingFeeds: true,
                        loadMoreError: false
                    });
                    return t
                        .getNextPage()
                        .then((t) => {
                            var { hasMore: e, list: a = [], pageNumber: i } = t;
                            var s = 1 === i ? a : this.feedList.concat(a);
                            this.s({
                                hasMoreFeeds: e,
                                feedList: s,
                                loadingFeeds: false,
                                isFeedsEmpty: !s.length && !e
                            });
                        })
                        .catch(() => {
                            this.s({
                                loadingFeeds: false,
                                hasMoreFeeds: false,
                                loadMoreError: true
                            });
                        });
                },
                initData() {
                    var { isAll: t } = this;
                    t ? (this.JZ().reset(), this.J0()) : ((this.pageStartId = 0), this.loadFeeds(null, true));
                },
                loadFeeds: (0, e._)(function (i, s) {
                    var that = this;
                    var { isAll: o } = that;
                    if (!o) {
                        that.s({
                            loadingFeeds: true
                        });
                        return (0, e.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, a.bl),
                                        {},
                                        {
                                            data: {
                                                next_start_id: that.pageStartId,
                                                size: 10
                                            }
                                        }
                                    )
                                )
                                .catch(() => {
                                    that.s({
                                        loadingFeeds: false,
                                        hasMoreFeeds: false,
                                        loadMoreError: true
                                    });
                                }),
                            function (t) {
                                if (t && t.success) {
                                    var { result: e } = t;
                                    var { feedList: a = [], hasMore: i, nextStartId: o } = e;
                                    var { feedList: l } = that;
                                    i || 0 !== l.length || 0 !== a.length
                                        ? ((that.pageStartId = o),
                                          that.s({
                                              loadingFeeds: false,
                                              hasMoreFeeds: i,
                                              feedList: (s ? [] : l).concat(a.map(that.H8))
                                          }))
                                        : that.s({
                                              isFeedsEmpty: true,
                                              loadingFeeds: false,
                                              hasMoreFeeds: i
                                          });
                                }
                            }
                        );
                    }
                    that.J0();
                }),
                handleSubmit: (0, e.t)(
                    (0, e._)(function () {
                        var that = this;
                        that.$click({
                            page_el_sn: 5070254
                        });
                        var s = [];
                        try {
                            s = that.getSubmitData();
                        } catch (s) {
                            console.log('CatchClause', s);
                            console.log('CatchClause', s);
                            return void that.$showToast({
                                title: s.errorMsg
                            });
                        }
                        if (!(s.length > 20)) {
                            return (0, e.G)(
                                (0, e.o)(
                                    function () {
                                        (0, e.i)();
                                        return (0, e.f)(
                                            that.$baseRequest(
                                                t(
                                                    t({}, a.v),
                                                    {},
                                                    {
                                                        data: {
                                                            scoreList: s
                                                        }
                                                    }
                                                )
                                            ),
                                            function () {
                                                (0, e.j)();
                                                var { feedList: t } = that;
                                                var a = t.filter((t) => {
                                                    var { supplyActivityNo: e } = t;
                                                    return !that.actNoMap[e];
                                                });
                                                that.s({
                                                    hasHelpScore: true,
                                                    feedList: a,
                                                    isFeedsEmpty: !a.length
                                                });
                                                that.hasCommented = true;
                                                that.$showToast({
                                                    title: '评价成功'
                                                });
                                            }
                                        );
                                    },
                                    function (t) {
                                        (0, e.j)();
                                        (0, e.h)({
                                            title: t.errorMsg
                                        });
                                    }
                                )
                            );
                        }
                        that.$showToast({
                            title: '批量评价最多1次评价20个团哦，提交后再评价吧'
                        });
                    }),
                    500
                ),
                getSubmitData() {
                    var { feedList: t } = this;
                    this.actNoMap = {};
                    var e = [];
                    t.forEach((t, a) => {
                        var s = this.zpSelectComponent('#' + i + a);
                        var r = s ? s.getSubmitDetail() : null;
                        if (r) {
                            var { levelMap: o, urlList: l = [], inputText: n = '', feedsItem: c, isAnonymous: d } = r;
                            var { activity: h, helpSellActivityNo: u, supplyActivityNo: p, uin: m } = c;
                            var { total: v, quality: g, speed: f, afterSale: S } = o;
                            if (!Object.values(o).reduce((t, e) => t && e > 0, true)) {
                                throw {
                                    errorMsg: h.activityTitle.slice(0, 10) + '需要填入全部四项评价'
                                };
                            }
                            this.actNoMap[p] = true;
                            var M = {
                                scoreActNo: u,
                                supplierActNo: p,
                                supplierActUin: m,
                                scoreText: n,
                                scoreUrl: l,
                                totalScore: v,
                                afterSaleScore: S,
                                logisticsScore: f,
                                quaScore: g,
                                isAnonymous: +d || 0
                            };
                            e.push(M);
                        }
                    });
                    if (0 === e.length) {
                        throw {
                            errorMsg: '请选择团进行评价'
                        };
                    }
                    return e;
                },
                H8(a) {
                    var { activity: i, avatar: s, nickName: r, supplyAvatar: o, supplyNickName: l } = a;
                    var { goodsMinPrice: n, goodsMaxPrice: c } = i;
                    var d = e.N.price(n, 100);
                    var h = e.N.price(c, 100);
                    var u = d === h;
                    var p = t(
                        t({}, i),
                        {},
                        {
                            fmtPrice: u ? d : d + '-' + h,
                            participateCount: e.N.sales(i.participateCount),
                            isOver: i.activityStatus === e.M.STOPPED,
                            isPreview: i.activityStatus === e.M.PREVIEW,
                            notStarted: i.activityStatus === e.M.NOT_STARTED,
                            timeSpan: (0, e.ao)(i.createdAt),
                            displayImageList: i.goodsPicList,
                            title: i.activityTitle,
                            isShare: false,
                            ownerAvatar: s,
                            ownerNickName: r
                        }
                    );
                    return t(
                        t({}, a),
                        {},
                        {
                            activity: p,
                            avatar: o,
                            nickName: l
                        }
                    );
                },
                handleCustomBack() {
                    var { isAll: t, feedList: a } = this;
                    a.length && !this.hasCommented
                        ? this.$showModal({
                              title: '确认放弃评价吗？',
                              content: '你的评价对' + (t ? '供货' : '明星') + '团长很重要哦~',
                              cancelText: '确认放弃',
                              confirmText: '再想想'
                          }).then((t) => t.cancel && (0, e.dy)())
                        : (0, e.dy)();
                },
                loadCommentList: (0, e._)(function () {
                    var t = this.zpSelectComponent('#commentList');
                    return (0, e.f)(t && t.reloadCommentList(), function (t) {}, !t);
                }),
                J1() {
                    this.isWaitTab ||
                        (this.s({
                            isWaitTab: true
                        }),
                        this.initData());
                },
                J2() {
                    if (this.isWaitTab) {
                        this.s(
                            {
                                isWaitTab: false
                            },
                            () => {
                                this.loadCommentList();
                                this.getScoreReplyMsgNum();
                            }
                        );
                    }
                },
                J3: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, a.l),
                                    {},
                                    {
                                        data: {
                                            parse_level: -1,
                                            page_size: 5
                                        }
                                    }
                                )
                            )
                            .catch(e.e),
                        function (t) {
                            var { result: { activityScoreResponseList: e = [] } = {} } = t || {};
                            that.s({
                                hasHelpScore: e && e.length > 0
                            });
                        }
                    );
                }),
                handleToHelpSell() {
                    (0, e.O)({
                        url: e.L.helpSellActivity
                    });
                },
                handleToReplayMessage(t) {
                    this.gJ(
                        {
                            isHelpSeller: true
                        },
                        t
                    );
                },
                handleFocus: (0, e._)(function (t) {
                    var { id: a } = (0, e.g)(t);
                    return (0, e.f)((0, e.dL)(this, '#' + a), function (t) {
                        uni.pageScrollTo({
                            scrollTop: t + 58,
                            duration: 500
                        });
                    });
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.js'
    }
);
require('./packageHelpSell/pages/inviteCommentSupply/inviteCommentSupply.js');
