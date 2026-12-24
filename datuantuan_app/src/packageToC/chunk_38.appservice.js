$gwx14_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_32 || [];
        function gz$gwx14_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, 'g2p']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'activityList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'loadActivityList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z([3, 'forwardActivity']);
                Z([3, 'fi']);
                Z([[7], [3, 'item']]);
                Z([3, 'handleActivityImpr']);
                Z(z[14]);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z(z[17]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPic']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_32 = true;
        var x = ['./packageToC/pages/hotSellActivityList/hotSellActivityList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_32_1();
            var oDTB = _n('r');
            _rz(z, oDTB, 'style', 0, e, s, gg);
            var lETB = _mz(z, 'el', ['hideHeader', -1, 'showHeader', 1], [], e, s, gg);
            _(oDTB, lETB);
            var aFTB = _n('v');
            _rz(z, aFTB, 'class', 2, e, s, gg);
            var tGTB = _v();
            _(aFTB, tGTB);
            if (_oz(z, 3, e, s, gg)) {
                tGTB.wxVkey = 1;
                var eHTB = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var bITB = _v();
                _(eHTB, bITB);
                var oJTB = function (oLTB, xKTB, fMTB, gg) {
                    var hOTB = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-activity-info', 2], [], oLTB, xKTB, gg);
                    var oPTB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 15, 'data-activity-info', 1], [], oLTB, xKTB, gg);
                    var cQTB = _mz(z, 'j', ['mode', 17, 'src', 1], [], oLTB, xKTB, gg);
                    _(oPTB, cQTB);
                    var oRTB = _mz(z, 'j', ['mode', 19, 'src', 1], [], oLTB, xKTB, gg);
                    _(oPTB, oRTB);
                    _(hOTB, oPTB);
                    _(fMTB, hOTB);
                    return fMTB;
                };
                bITB.wxXCkey = 4;
                _2z(z, 10, oJTB, e, s, gg, bITB, 'item', 'index', 'index');
                _(tGTB, eHTB);
            }
            var lSTB = _n('t');
            _(aFTB, lSTB);
            tGTB.wxXCkey = 1;
            tGTB.wxXCkey = 3;
            _(oDTB, aFTB);
            _(r, oDTB);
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
                g = '$gwx14_XC_32';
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
    $gwx14_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/hotSellActivityList/hotSellActivityList.wxml'] = [$gwx14_XC_32, './packageToC/pages/hotSellActivityList/hotSellActivityList.wxml'];
} else {
    __wxAppCode__['packageToC/pages/hotSellActivityList/hotSellActivityList.wxml'] = $gwx14_XC_32('./packageToC/pages/hotSellActivityList/hotSellActivityList.wxml');
}
__wxRoute = 'packageToC/pages/hotSellActivityList/hotSellActivityList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/hotSellActivityList/hotSellActivityList.js';
define(
    'packageToC/pages/hotSellActivityList/hotSellActivityList.js',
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
        var i = require('../../../c');
        var e = require('../../$/a5');
        var r = require('../../c');
        var s = {
            url: '/api/ktt_rec/customer/recommend/query_order_list_rec_feeds_list',
            $c: true,
            $s: true
        };
        var a = {
            ACTIVITY_CARD: 7791561
        };
        (0, e.p)({
            pageProperties: r.z,
            pageNumber: 1,
            pageSize: 10,
            listId: '',
            requestId: '',
            listHelper: null,
            recommndSn: '',
            clickActivityNo: '',
            data: {
                tracking: a,
                activityList: [],
                loading: false,
                hasMore: false,
                loadMoreError: false
            },
            onSignIn() {
                var { hot_sell_recommend_sn: t, activity_no: i } = this.$query;
                this.recommndSn = t;
                this.clickActivityNo = i;
                this.loadActivityList();
            },
            loadActivityList: (0, i._)(function () {
                var that = this;
                var r = !that.requestId;
                that.setData({
                    loading: true
                });
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, s),
                                {},
                                {
                                    data: Object.assign(
                                        {
                                            pageSize: that.pageSize,
                                            tab: 3
                                        },
                                        r
                                            ? {
                                                  recommendSn: that.recommndSn,
                                                  clickActivityNo: that.clickActivityNo || null
                                              }
                                            : {
                                                  listId: that.listId,
                                                  previousRequestId: that.requestId
                                              }
                                    )
                                }
                            )
                        )
                        .catch(i.e),
                    function (s) {
                        if (null == s ? void 0 : s.success) {
                            var { listId: a = '', requestId: o = '', activityFeeds: c = [] } = (null == s ? void 0 : s.result) || {};
                            var l = c.map((e) =>
                                t(
                                    t({}, (0, i.fX)(e)),
                                    {},
                                    {
                                        goodsPic: (0, i.k)(e.goodsPicList || [], '0.picUrl') || (0, i.ed)()
                                    }
                                )
                            );
                            var d = that
                                .getListHelper(r)
                                .formatListData(l)
                                .map((i) =>
                                    t(
                                        t({}, i),
                                        {},
                                        {
                                            requestId: o
                                        }
                                    )
                                );
                            that.listId || (that.listId = a);
                            that.requestId = o;
                            that.setData({
                                loading: false,
                                loadMoreError: false,
                                hasMore: c.length > 0,
                                activityList: (r ? [] : that.activityList).concat(d)
                            });
                        } else {
                            that.setData(
                                t(
                                    {
                                        loading: false,
                                        loadMoreError: true
                                    },
                                    r
                                        ? {
                                              activityList: []
                                          }
                                        : {}
                                )
                            );
                        }
                    }
                );
            }),
            getListHelper(t) {
                if (void 0 === t) {
                    t = false;
                }
                this.listHelper ||
                    (this.listHelper = new i.ap({
                        uniqueKey: 'activityNo'
                    }));
                if (t) {
                    this.listHelper.reset();
                }
                return this.listHelper;
            },
            forwardActivity(t) {
                var { activityNo: e, displayType: r, isCoronaGroup: s, requestId: o } = (0, i.g)(t, 'activityInfo');
                this.$click({
                    page_el_sn: a.ACTIVITY_CARD,
                    extParams: {
                        collection_activity_no: e,
                        request_id: o
                    }
                });
                (0, i.bK)(e, {
                    displayType: r,
                    isCoronaGroup: s
                });
            },
            handleActivityImpr(t) {
                var { activityNo: e, requestId: r } = (0, i.g)(t, 'activityInfo');
                this.$impr({
                    page_el_sn: a.ACTIVITY_CARD,
                    extParams: {
                        collection_activity_no: e,
                        request_id: r
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/hotSellActivityList/hotSellActivityList.js'
    }
);
require('./packageToC/pages/hotSellActivityList/hotSellActivityList.js');
