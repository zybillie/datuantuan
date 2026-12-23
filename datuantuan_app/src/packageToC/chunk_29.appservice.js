$gwx14_XC_22 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_22 || [];
        function gz$gwx14_XC_22_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '']);
                Z([3, 'agg-container']);
                Z([3, 'handle2Captain']);
                Z([[6], [[7], [3, 'captainData']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([3, 'loadMoreListData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z(z[1]);
                Z([3, 'pageIndex']);
                Z([3, 'pageList']);
                Z([[7], [3, 'listData']]);
                Z([[7], [3, 'pageList']]);
                Z([3, 'index']);
                Z([3, 'handleItemClick']);
                Z([3, 'handleShare']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'index']]);
                Z([3, 'listData']);
                Z([[7], [3, 'pageIndex']]);
                Z([3, 'g0b']);
                Z([3, 'g0c']);
                Z([[7], [3, 'item']]);
                Z([1, false]);
                Z([[7], [3, 'trackingInfo']]);
                Z([[6], [[7], [3, 'recList']], [3, 'length']]);
                Z([3, 'loadMoreRecFeeds']);
                Z([[7], [3, 'hasMoreRec']]);
                Z([[7], [3, 'isLoadingRec']]);
                Z([3, '没有更多了']);
                Z(z[11]);
                Z(z[12]);
                Z([[7], [3, 'recList']]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z([3, 'recList']);
                Z(z[21]);
                Z(z[22]);
                Z(z[23]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z([1, 24]);
                Z([3, 'hideShare']);
                Z([[7], [3, 'shareInfo']]);
                Z([[7], [3, 'showShare']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_22 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_22 = true;
        var x = ['./packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_22_1();
            var ePEB = _n('r');
            _rz(z, ePEB, 'style', 0, e, s, gg);
            var bQEB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(ePEB, bQEB);
            var oREB = _n('v');
            _rz(z, oREB, 'class', 2, e, s, gg);
            var fUEB = _mz(z, 'a', ['bind:tap', 3, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(oREB, fUEB);
            var xSEB = _v();
            _(oREB, xSEB);
            if (_oz(z, 6, e, s, gg)) {
                xSEB.wxVkey = 1;
                var cVEB = _mz(z, 's', ['bind:loadMore', 7, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var hWEB = _v();
                _(cVEB, hWEB);
                var oXEB = function (oZEB, cYEB, l1EB, gg) {
                    var t3EB = _v();
                    _(l1EB, t3EB);
                    var e4EB = function (o6EB, b5EB, x7EB, gg) {
                        var f9EB = _mz(
                            z,
                            'h0',
                            [
                                'showSubscribe',
                                -1,
                                'showVipTag',
                                -1,
                                'bind:onClick',
                                16,
                                'bind:onShare',
                                1,
                                'canCreateModifyGroup',
                                2,
                                'data-index',
                                3,
                                'data-key',
                                4,
                                'data-page-index',
                                5,
                                'externalClass',
                                6,
                                'goodsBottomBarClass',
                                7,
                                'item',
                                8,
                                'showAuthor',
                                9,
                                'trackingInfo',
                                10
                            ],
                            [],
                            o6EB,
                            b5EB,
                            gg
                        );
                        _(x7EB, f9EB);
                        return x7EB;
                    };
                    t3EB.wxXCkey = 4;
                    _2z(z, 14, e4EB, oZEB, cYEB, gg, t3EB, 'item', 'index', 'index');
                    return l1EB;
                };
                hWEB.wxXCkey = 4;
                _2z(z, 13, oXEB, e, s, gg, hWEB, 'pageList', 'pageIndex', '');
                _(xSEB, cVEB);
            }
            var oTEB = _v();
            _(oREB, oTEB);
            if (_oz(z, 27, e, s, gg)) {
                oTEB.wxVkey = 1;
                var c0EB = _mz(z, 's', ['bind:loadMore', 28, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var hAFB = _v();
                _(c0EB, hAFB);
                var oBFB = function (oDFB, cCFB, lEFB, gg) {
                    var tGFB = _v();
                    _(lEFB, tGFB);
                    var eHFB = function (oJFB, bIFB, xKFB, gg) {
                        var fMFB = _mz(
                            z,
                            'h0',
                            [
                                'bind:onClick',
                                37,
                                'bind:onShare',
                                1,
                                'canCreateModifyGroup',
                                2,
                                'data-index',
                                3,
                                'data-key',
                                4,
                                'data-page-index',
                                5,
                                'externalClass',
                                6,
                                'goodsBottomBarClass',
                                7,
                                'item',
                                8,
                                'showAuthor',
                                9,
                                'trackingInfo',
                                10
                            ],
                            [],
                            oJFB,
                            bIFB,
                            gg
                        );
                        _(xKFB, fMFB);
                        return xKFB;
                    };
                    tGFB.wxXCkey = 4;
                    _2z(z, 35, eHFB, oDFB, cCFB, gg, tGFB, 'item', 'index', 'index');
                    return lEFB;
                };
                hAFB.wxXCkey = 4;
                _2z(z, 34, oBFB, e, s, gg, hAFB, 'pageList', 'pageIndex', '');
                _(oTEB, c0EB);
            }
            var cNFB = _n('t');
            _rz(z, cNFB, 'deltaHeight', 48, e, s, gg);
            _(oREB, cNFB);
            xSEB.wxXCkey = 1;
            xSEB.wxXCkey = 3;
            oTEB.wxXCkey = 1;
            oTEB.wxXCkey = 3;
            _(ePEB, oREB);
            var hOFB = _mz(z, 'eu', ['bind:close', 49, 'shareInfo', 1, 'show', 2], [], e, s, gg);
            _(ePEB, hOFB);
            _(r, ePEB);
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
                g = '$gwx14_XC_22';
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
    $gwx14_XC_22();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.wxml'] = [$gwx14_XC_22, './packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.wxml'];
} else {
    __wxAppCode__['packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.wxml'] = $gwx14_XC_22('./packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.wxml');
}
__wxRoute = 'packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.js';
define(
    'packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.js',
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

        var a = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var t = require('../../$/a5');
        var i = require('../../c');
        var s = require('../../$/jp');
        var r = {
            feedsItemEle: 5115854,
            moreActivity: 5115846
        };
        (0, t.p)({
            mixins: [e.gy],
            pageProperties: i.e,
            data: {
                listData: [],
                isLoading: false,
                hasMore: true,
                trackingInfo: r,
                isHelpSellAggrMsg: false,
                hasMoreRec: true,
                isLoadingRec: false,
                recList: [],
                shareInfo: null,
                captainData: {},
                totalNum: 0
            },
            pageSize: 20,
            pageNum: 1,
            pageNumForRec: 1,
            listId: '',
            requestId: '',
            aggrId: '',
            captainUserNo: '',
            informUserLabels: '',
            scene: null,
            onLoad() {
                (0, e.g2)();
            },
            onSignIn: (0, e._)(function () {
                var that = this;
                var { aggr_id: t, user_no: i, inform_user_labels: s, agg_info_type: r } = that.$query;
                that.aggrId = t;
                that.captainUserNo = i;
                that.informUserLabels = s;
                if (that.captainUserNo) {
                    that.getCaptainData();
                }
                return (0, e.f)(e.E.call(that).getStore().catch(e.e), function () {
                    var e = r && 2 == +r;
                    that.setData({
                        hasLogin: true,
                        isHelpSellAggrMsg: e
                    });
                    that.loadMoreListData({
                        isInit: true
                    });
                    that.am();
                });
            }),
            getCaptainData: (0, e._)(function () {
                var that = this;
                return (0, e.G)(
                    (0, e.o)(function () {
                        return (0, e.f)(
                            that.$baseRequest(
                                a(
                                    a({}, s.p),
                                    {},
                                    {
                                        data: {
                                            userNo: decodeURIComponent(that.captainUserNo)
                                        }
                                    }
                                )
                            ),
                            function (a) {
                                if (null == a ? void 0 : a.result) {
                                    var { avatar: i, nickName: s, orderCount: r, followerCount: o } = a.result;
                                    that.setData({
                                        captainData: {
                                            avatar: i,
                                            nickName: (null == s ? void 0 : s.length) > 6 ? (0, e.eK)(s, 6) + '…' : s,
                                            orderCount: e.N.sales(r),
                                            followerCount: e.N.sales(o)
                                        }
                                    });
                                }
                            }
                        );
                    }, e.q)
                );
            }),
            loadMoreListData(t) {
                var { isInit: s = false } = t;
                var { isLoading: o, hasMore: n, isHelpSellAggrMsg: l, totalNum: g } = this;
                var h = 1 === this.pageNum;
                if (n && !o) {
                    if (this.aggrId || !s) {
                        this.setData({
                            isLoading: true
                        });
                        var c = {
                            aggr_id: this.aggrId,
                            page: this.pageNum,
                            size: this.pageSize
                        };
                        if (this.informUserLabels) {
                            c.inform_user_labels = this.informUserLabels;
                        }
                        this.$baseRequest(
                            a(
                                a({}, i.l),
                                {},
                                {
                                    data: c
                                }
                            )
                        )
                            .then((a) => {
                                var { feeds: t, end: i } = a.result || {};
                                var s = (t || []).map((a) => (0, e.fX)(a));
                                var o = {
                                    isLoading: false,
                                    hasMore: !i
                                };
                                s.length
                                    ? ((o['listData[' + (this.pageNum - 1) + ']'] = s),
                                      h &&
                                          this.$impr({
                                              page_el_sn: r.moreActivity
                                          }),
                                      (o.totalNum = g + s.length),
                                      this.pageNum++)
                                    : h &&
                                      this.forWardCaptainHomePage({
                                          reload: true
                                      });
                                o.hasMore || l || this.loadMoreRecFeeds();
                                this.setData(o);
                            })
                            .catch((a) => {
                                this.forWardCaptainHomePage({
                                    reload: true
                                });
                                this.$error({
                                    err: a,
                                    msg: 'load aggr activity fail'
                                });
                                this.setData({
                                    isLoading: false,
                                    hasMore: false
                                });
                            });
                    } else {
                        (0, e.dz)({
                            url: e.L.index
                        });
                    }
                }
            },
            loadMoreRecFeeds() {
                var { hasMoreRec: t, isLoadingRec: s } = this;
                if (t && !s) {
                    this.setData({
                        isLoadingRec: true
                    });
                    this.$baseRequest(
                        a(
                            a({}, i.f),
                            {},
                            {
                                data: {
                                    list_id: this.listId,
                                    target_capt_user_no: this.captainUserNo,
                                    page_size: this.pageSize,
                                    previous_request_id: this.requestId
                                }
                            }
                        )
                    )
                        .then((a) => {
                            var { hasMore: t, listId: i, requestId: s, activityFeeds: r = [] } = (null == a ? void 0 : a.result) || {};
                            var o = (r || []).map((a) => (0, e.fX)(a));
                            this.listId = i;
                            this.requestId = s;
                            var n = {
                                hasMoreRec: t,
                                isLoadingRec: false
                            };
                            if (o.length) {
                                n['recList[' + (this.pageNumForRec - 1) + ']'] = o;
                                this.pageNumForRec++;
                            }
                            this.setData(n);
                        })
                        .catch((a) => {
                            console.log('err', a);
                            this.setData({
                                isLoadingRec: false
                            });
                        });
                }
            },
            forWardCaptainHomePage(a) {
                var { reload: t = false } = a;
                var i = t ? e.dz : e.O;
                t ||
                    this.$click({
                        page_el_sn: r.moreActivity
                    });
                i({
                    url: e.L.captain,
                    params: {
                        userNo: this.captainUserNo
                    }
                });
            },
            handleItemClick(a) {
                var { key: t, index: i, pageIndex: s } = (0, e.g)(a);
                var r = this[t][s][i];
                (0, e.bK)(r.activityNo, {
                    isSelf: (0, e.cf)(r.ownerUserNo),
                    displayType: r.displayType,
                    activityParams: {
                        is_mock: r.mock ? 1 : 0
                    }
                });
            },
            handleShare(a) {
                var { key: t, index: i, pageIndex: s } = (0, e.g)(a);
                var r = this[t][s][i];
                var o = (0, e.k)(r, 'displayImageList[0].picUrl');
                this.setData({
                    showShare: true,
                    shareInfo: {
                        shareScene: 9,
                        activityNo: r.activityNo,
                        title: r.title || e.g1.title,
                        path: e.L.activity,
                        imageUrl: o || e.g1.imageUrl,
                        params: {
                            collection_activity_no: r.activityNo || ''
                        }
                    }
                });
                this.scene = 9;
            },
            onShareAppMessage(t) {
                var i = (0, e.g)(t, 'info') || this.shareInfo || e.gx;
                return e.gk.call(
                    this,
                    {},
                    {
                        scene: this.scene,
                        shareinfo: a(a({}, this.shareInfo), i)
                    }
                );
            },
            handle2Captain() {
                (0, e.O)({
                    url: e.L.captain,
                    params: {
                        user_no: this.captainUserNo
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.js'
    }
);
require('./packageToC/pages/aggreOpenActivityMsg/aggreOpenActivityMsg.js');
