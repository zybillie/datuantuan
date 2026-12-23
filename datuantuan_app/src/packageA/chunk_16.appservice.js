$gwx6_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
        function gz$gwx6_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '直播工具']);
                Z([3, 'b2a']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'userInfoVo']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'liveList']], [3, 'length']]);
                Z([3, 'loadLiveList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'liveList']]);
                Z([3, 'index']);
                Z([3, 'handleLiveItem']);
                Z([3, 'l7']);
                Z([[7], [3, 'index']]);
                Z([3, 'e9']);
                Z([3, 'fj']);
                Z(z[17]);
                Z([3, 'aspectFill']);
                Z([3, '270']);
                Z([[6], [[7], [3, 'item']], [3, 'cover']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'LIVE_STATUS']], [3, 'LIVING']]
                ]);
                Z([3, 'av']);
                Z([3, 'widthFix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/3707.gif']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'LIVE_STATUS']], [3, 'UN_START']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'LIVE_STATUS']], [3, 'END']]
                ]);
                Z([3, 'f6']);
                Z(z[27]);
                Z([3, 'b2m']);
                Z([[6], [[7], [3, 'item']], [3, 'showAudienceEntry']]);
                Z([[6], [[7], [3, 'item']], [3, 'replayInfoVo']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'status']],
                                [[6], [[7], [3, 'LIVE_STATUS']], [3, 'LIVING']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'status']],
                                [[6], [[7], [3, 'LIVE_STATUS']], [3, 'UN_START']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'item']], [3, 'previewIsNotValid']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'pushType']],
                        [[6], [[7], [3, 'PUSH_TYPE_MAP']], [3, 'SELF']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'liveList']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, '暂无直播']);
                Z([3, 'hideSharePanel']);
                Z([[7], [3, 'externalLinkData']]);
                Z([1, false]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_8 = true;
        var x = ['./packageA/pages/liveTool/liveTool.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_8_1();
            var oPU = _n('r');
            _rz(z, oPU, 'style', 0, e, s, gg);
            var oRU = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oPU, oRU);
            var lSU = _n('v');
            _rz(z, lSU, 'class', 2, e, s, gg);
            var tUU = _mz(z, 'j', ['externalClass', 3, 'src', 1], [], e, s, gg);
            _(lSU, tUU);
            var aTU = _v();
            _(lSU, aTU);
            if (_oz(z, 5, e, s, gg)) {
                aTU.wxVkey = 1;
                var eVU = _mz(z, 's', ['bind:loadMore', 6, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var bWU = _v();
                _(eVU, bWU);
                var oXU = function (oZU, xYU, f1U, gg) {
                    var h3U = _mz(z, 'v', ['bindtap', 13, 'class', 1, 'data-index', 2], [], oZU, xYU, gg);
                    var o4U = _n('v');
                    _rz(z, o4U, 'class', 16, oZU, xYU, gg);
                    var o6U = _n('j');
                    var l7U = _mz(z, 'g', ['class', 17, 'externalClass', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], oZU, xYU, gg);
                    _(o6U, l7U);
                    _(o4U, o6U);
                    var c5U = _v();
                    _(o4U, c5U);
                    if (_oz(z, 22, oZU, xYU, gg)) {
                        c5U.wxVkey = 1;
                        var a8U = _mz(z, 'g', ['externalClass', 23, 'mode', 1, 'src', 2], [], oZU, xYU, gg);
                        _(c5U, a8U);
                    } else if (_oz(z, 26, oZU, xYU, gg)) {
                        c5U.wxVkey = 2;
                    } else if (_oz(z, 27, oZU, xYU, gg)) {
                        c5U.wxVkey = 3;
                    }
                    c5U.wxXCkey = 1;
                    c5U.wxXCkey = 3;
                    _(h3U, o4U);
                    var t9U = _n('v');
                    _rz(z, t9U, 'class', 28, oZU, xYU, gg);
                    var e0U = _v();
                    _(t9U, e0U);
                    if (_oz(z, 29, oZU, xYU, gg)) {
                        e0U.wxVkey = 1;
                    }
                    var bAV = _n('v');
                    _rz(z, bAV, 'class', 30, oZU, xYU, gg);
                    var oBV = _v();
                    _(bAV, oBV);
                    if (_oz(z, 31, oZU, xYU, gg)) {
                        oBV.wxVkey = 1;
                    }
                    var xCV = _v();
                    _(bAV, xCV);
                    if (_oz(z, 32, oZU, xYU, gg)) {
                        xCV.wxVkey = 1;
                    }
                    var oDV = _v();
                    _(bAV, oDV);
                    if (_oz(z, 33, oZU, xYU, gg)) {
                        oDV.wxVkey = 1;
                    }
                    oBV.wxXCkey = 1;
                    xCV.wxXCkey = 1;
                    oDV.wxXCkey = 1;
                    _(t9U, bAV);
                    e0U.wxXCkey = 1;
                    _(h3U, t9U);
                    _(f1U, h3U);
                    return f1U;
                };
                bWU.wxXCkey = 4;
                _2z(z, 11, oXU, e, s, gg, bWU, 'item', 'index', 'index');
                _(aTU, eVU);
            }
            var fEV = _n('t');
            _(lSU, fEV);
            var cFV = _n('t');
            _(lSU, cFV);
            aTU.wxXCkey = 1;
            aTU.wxXCkey = 3;
            _(oPU, lSU);
            var cQU = _v();
            _(oPU, cQU);
            if (_oz(z, 34, e, s, gg)) {
                cQU.wxVkey = 1;
                var hGV = _n('bw');
                _rz(z, hGV, 'hintText', 35, e, s, gg);
                _(cQU, hGV);
            }
            var oHV = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'externalLink', -1, 'supportPreview', -1, 'bind:close', 36, 'externalLinkData', 1, 'preLoad', 2, 'shareParams', 3, 'show', 4],
                [],
                e,
                s,
                gg
            );
            _(oPU, oHV);
            cQU.wxXCkey = 1;
            cQU.wxXCkey = 3;
            _(r, oPU);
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
                g = '$gwx6_XC_8';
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
    $gwx6_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/liveTool/liveTool.wxml'] = [$gwx6_XC_8, './packageA/pages/liveTool/liveTool.wxml'];
} else {
    __wxAppCode__['packageA/pages/liveTool/liveTool.wxml'] = $gwx6_XC_8('./packageA/pages/liveTool/liveTool.wxml');
}
__wxRoute = 'packageA/pages/liveTool/liveTool';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/liveTool/liveTool.js';
define(
    'packageA/pages/liveTool/liveTool.js',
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
        var a = require('../../../c');
        var i = require('../../$/a5');
        var r = require('../../c');
        var o = (0, a.bW)('2023/08/07').getTime();
        function s(e) {
            var { createdAt: i, startAt: s, endAt: n, gmv: l, liveShowConfigVo: h, audienceCnt: d, status: u } = e;
            var { liveShowStartTime: v } = h;
            return t(
                t({}, e),
                {},
                {
                    startAtTime: a.N.formatTime(s / 1000, 'YYYY/MM/dd hh:mm'),
                    gmvYuan: a.N.price(l || 0, 100),
                    videoDuration: ((n - s) / 60000).toFixed(0) || 1,
                    showAudienceEntry: d && i > o,
                    liveShowStartTimeStr: v ? a.N.formatTime(v / 1000, 'YYYY/MM/dd hh:mm') : '',
                    previewIsNotValid: !!(u === r.b.UN_START && v && Date.now() - v > r.i)
                },
                h
            );
        }
        class n extends a.B {
            constructor(e) {
                super({
                    requestConfig: t(t({}, r.U), e),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    key: 'kttShowId',
                    name: 'LiveModel'
                });
            }
            formatList(e) {
                var { liveShowInfoVolist: t } = e;
                return t.map(s);
            }
        }
        (0, i.p)({
            pageProperties: r.S,
            liveModel: void 0,
            data: {
                liveList: [],
                isLoading: true,
                hasMore: false,
                LIVE_STATUS: r.b,
                PUSH_TYPE_MAP: r.t,
                userInfoVo: {
                    userNo: ''
                },
                liveShowCnt: 0,
                showSharePanel: false,
                liveShowConfig: {},
                shareParams: {},
                externalLinkData: {
                    scene: 15,
                    params: {}
                }
            },
            onLoad() {
                (0, a.g2)();
                this.queryCanOpenLive();
                this.loadLiveList();
                this.loadLiveSummary();
            },
            getModel() {
                this.liveModel || (this.liveModel = new n());
                return this.liveModel;
            },
            loadLiveList() {
                var e = this.getModel();
                var t = e.listId || '';
                this.setData({
                    isLoading: true
                });
                e.getNextPage({
                    data: {
                        list_id: t
                    }
                })
                    .then((t) => {
                        var { list: a = [], pageNumber: i, abort: r } = t;
                        if (!r) {
                            var o = e.hasMore;
                            this.setData({
                                hasMore: o,
                                isLoading: false,
                                liveList: 1 === i ? a : this.liveList.concat(a)
                            });
                        }
                    })
                    .catch(() => {
                        this.setData({
                            isLoading: false,
                            hasMore: false
                        });
                    });
            },
            initList() {
                var e = this.getModel();
                e.reset();
                e.listId = '';
                this.loadLiveList();
            },
            loadLiveSummary: (0, a._)(function () {
                var that = this;
                return (0, a.f)(that.$baseRequest(r.T).catch(a.e), function (t) {
                    if (t && t.result) {
                        var { userInfoVo: a, liveShowCnt: i } = t.result;
                        that.setData({
                            userInfoVo: a,
                            liveShowCnt: i
                        });
                    }
                });
            }),
            handleCreate() {
                this.$click({
                    page_el_sn: 5690157
                });
                this.$eventChannel.cancel(253);
                this.$eventChannel.once(253, () => {
                    this.initList();
                    this.loadLiveSummary();
                });
                (0, a.O)({
                    url: a.L.createAndModifyLive
                });
            },
            toBackPlay(e) {
                var { index: t } = (0, a.g)(e);
                var { liveList: i, userInfoVo: r } = this;
                var { kttShowId: o, externalSourceId: s } = i[t] || {};
                (0, a.O)({
                    url: a.L.videoBackPlay,
                    params: {
                        ktt_show_id: o || '',
                        userno: null == r ? void 0 : r.userNo,
                        external_source_id: s || ''
                    }
                });
            },
            handleLiveItem(e) {
                var { index: t } = (0, a.g)(e);
                var { liveList: i } = this;
                var { kttShowId: r, externalSourceId: o, previewIsNotValid: s } = i[t] || {};
                s
                    ? this.$showToast({
                          title: '未按时开播，本场直播已失效'
                      })
                    : (this.$addNextShowCallback(() => {
                          this.queryLiveInfo({
                              kttShowId: r,
                              externalSourceId: o,
                              index: t
                          });
                      }),
                      (0, a.O)({
                          url: a.L.createAndModifyLive,
                          params: {
                              ktt_show_id: r || '',
                              external_source_id: o || ''
                          }
                      }));
            },
            queryLiveInfo: (0, a._)(function (i) {
                var { kttShowId: o = '', externalSourceId: s = '', index: n = 0 } = void 0 === i ? {} : i;
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, r.c),
                                {},
                                {
                                    data: {
                                        ktt_show_id: o,
                                        external_source_id: s
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (i) {
                        if (i && i.result) {
                            var { liveShowConfigVo: r, subscribeNum: o } = i.result;
                            var { liveList: s } = that;
                            var { liveShowStartTime: h } = r;
                            that.setData(
                                e(
                                    {},
                                    'liveList[' + n + ']',
                                    t(
                                        t(
                                            t({}, s[n]),
                                            {},
                                            {
                                                liveShowConfigVo: r
                                            },
                                            r
                                        ),
                                        {},
                                        {
                                            liveShowStartTimeStr: h ? a.N.formatTime(h / 1000, 'YYYY/MM/dd hh:mm') : '',
                                            subscribeNum: o
                                        }
                                    )
                                )
                            );
                        }
                    }
                );
            }),
            onPullDownRefresh() {
                this.initList();
                this.loadLiveSummary();
                setTimeout(uni.stopPullDownRefresh);
            },
            handle2Statistic(e) {
                var { showId: t } = (0, a.g)(e);
                (0, a.O)({
                    url: a.L.liveAudienceStat,
                    params: {
                        ktt_show_id: t
                    }
                });
            },
            copyObsPushLink() {
                (0, a.P)({
                    data: 'https://ktt.pinduoduo.com/live/list'
                }).catch(a.e);
            },
            queryCanOpenLive: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/live_show/query_can_open_live',
                            $e: true
                        })
                        .catch(a.e),
                    function (t) {
                        if (false === (0, a.k)(t, 'result.can_live')) {
                            that.$showToast({
                                title: '暂无直播权限，请联系官方客服',
                                duration: 800
                            });
                            setTimeout(() => {
                                (0, a.O)({
                                    url: a.L.personal
                                });
                            }, 800);
                        }
                    }
                );
            }),
            onShareAppMessage(e) {
                var t;
                var i;
                var o;
                var { currentIndex: s = 0 } = (0, a.g)(e);
                var { liveShowConfig: n } = this;
                var l =
                    (null == n ? void 0 : n.status) === r.b.UN_START && !!(null === (t = null == n ? void 0 : n.liveShowConfigVo) || void 0 === t ? void 0 : t.liveShowStartTime);
                return this.$share({
                    type: l ? 10005 : 18,
                    currentIndex: s,
                    defaultShareInfo: {
                        title: '快来看我的直播吧！',
                        path: a.L.liveRoom,
                        params: {
                            roomId: n.roomId,
                            live_show_id: n.kttShowId,
                            live_extra_id: n.externalSourceId
                        },
                        imageUrl: (null === (i = n.liveShowConfigVo) || void 0 === i ? void 0 : i.cover) || (null === (o = n.userInfoVo) || void 0 === o ? void 0 : o.avatar)
                    }
                });
            },
            handleShareLive: (0, a._)(function (i) {
                var that = this;
                var { index: s } = (0, a.g)(i);
                var { liveList: n } = that;
                var { kttShowId: l, externalSourceId: h } = n[s] || {};
                that.$showLoading();
                return (0, a.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, r.c),
                                {},
                                {
                                    data: {
                                        ktt_show_id: l,
                                        external_source_id: h
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (t) {
                        return (0, a.d)(
                            function () {
                                if (t && t.result) {
                                    var { externalSourceId: i, kttShowId: s, liveShowConfigVo: n, roomId: l, userInfoVo: h, status: d } = t.result;
                                    var { cover: u, title: v } = n;
                                    var c = {
                                        shareScene: d === r.b.UN_START && (null == n ? void 0 : n.liveShowStartTime) ? 10005 : 18,
                                        mainImgUrl: u || h.avatar,
                                        roomId: l,
                                        path: a.L.liveRoom,
                                        params: {
                                            roomId: l,
                                            live_show_id: s,
                                            live_extra_id: i
                                        }
                                    };
                                    var m = {
                                        scene: 15,
                                        params: {
                                            roomId: l,
                                            live_show_id: s,
                                            live_extra_id: i,
                                            live_title: (0, a.eK)(v || '', 30) || ''
                                        }
                                    };
                                    that.setData({
                                        liveShowConfig: t.result,
                                        shareParams: c,
                                        externalLinkData: m,
                                        $shareInfoMessageMap: {},
                                        $shareInfoPosterMap: {}
                                    });
                                    return (0, a.f)(
                                        that.$prepareShare(
                                            {
                                                cardMsgFromServer: c,
                                                posterMsgFromServer: c
                                            },
                                            c.shareScene
                                        ),
                                        function (t) {
                                            var { nextMessage: a, nextPoster: i } = t;
                                            a.imageUrls = (a.shareImages || []).map((e) => e.url);
                                            i.imageUrls = (i.shareImages || []).map((e) => e.url);
                                            c.multiShareParams = {
                                                shareCard: a,
                                                sharePoster: i
                                            };
                                            that.setData(
                                                e(
                                                    e(
                                                        {
                                                            showSharePanel: true,
                                                            shareParams: c,
                                                            externalLinkData: m
                                                        },
                                                        '$shareInfoMessageMap.' + c.shareScene,
                                                        a
                                                    ),
                                                    '$shareInfoPosterMap.' + c.shareScene,
                                                    i
                                                )
                                            );
                                        }
                                    );
                                }
                                that.$showToast({
                                    title: '直播查询失败'
                                });
                                that.setData({
                                    liveShowConfig: {},
                                    shareParams: {},
                                    externalLinkData: {
                                        scene: 15,
                                        params: {}
                                    },
                                    $shareInfoMessageMap: {},
                                    $shareInfoPosterMap: {}
                                });
                            },
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                );
            }),
            hideSharePanel() {
                this.setData({
                    showSharePanel: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageA/pages/liveTool/liveTool.js'
    }
);
require('./packageA/pages/liveTool/liveTool.js');
