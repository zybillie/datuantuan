$gwx6_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
        function gz$gwx6_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([[7], [3, 'ready']]);
                Z([[6], [[7], [3, 'organizer']], [3, 'avatar']]);
                Z([3, 'sh']);
                Z([3, 'handleShowPacketDetail']);
                Z([3, 'wb']);
                Z([3, 'startLive']);
                Z([[7], [3, 'liveShowStartTime']]);
                Z([[7], [3, 'externalSourceId']]);
                Z(z[8]);
                Z([[6], [[7], [3, 'organizer']], [3, 'nickName']]);
                Z([[7], [3, 'reserveRedPacketVo']]);
                Z([[7], [3, 'kttShowId']]);
                Z([[7], [3, 'isSubscribed']]);
                Z([[6], [[7], [3, 'liveShowConfigVo']], [3, 'title']]);
                Z([3, 'hideSharePanel']);
                Z([[7], [3, 'externalLinkData']]);
                Z(z[1]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'hideAuthSignProtocol']);
                Z([3, 'X']);
                Z([[7], [3, 'needCheckItems']]);
                Z(z[5]);
                Z([3, 'handlePauseRedPacket']);
                Z([[6], [[7], [3, 'reserveRedPacketVo']], [3, 'eventNo']]);
                Z(z[12]);
                Z([[7], [3, 'showPacketDetailPanel']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_6 = true;
        var x = ['./packageA/pages/liveBroadcastPreview/liveBroadcastPreview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_6_1();
            var tSP = _n('r');
            _rz(z, tSP, 'style', 0, e, s, gg);
            var oVP = _mz(z, 'el', ['hideHeader', -1, 'immersiveBack', -1, 'showHeader', 1], [], e, s, gg);
            _(tSP, oVP);
            var eTP = _v();
            _(tSP, eTP);
            if (_oz(z, 2, e, s, gg)) {
                eTP.wxVkey = 1;
                var xWP = _mz(
                    z,
                    'g4',
                    [
                        'isB',
                        -1,
                        'avatar',
                        3,
                        'bind:end',
                        1,
                        'bind:handleRedPacketDetail',
                        2,
                        'bind:onShare',
                        3,
                        'bind:start',
                        4,
                        'endTime',
                        5,
                        'externalSourceId',
                        6,
                        'liveShowStartTime',
                        7,
                        'nickName',
                        8,
                        'reserveRedPacketVo',
                        9,
                        'showId',
                        10,
                        'subscribeAccept',
                        11,
                        'title',
                        12
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(eTP, xWP);
            }
            var oXP = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'externalLink', -1, 'supportPreview', -1, 'bind:close', 16, 'externalLinkData', 1, 'preLoad', 2, 'shareParams', 3, 'show', 4],
                [],
                e,
                s,
                gg
            );
            _(tSP, oXP);
            var bUP = _v();
            _(tSP, bUP);
            if (_oz(z, 21, e, s, gg)) {
                bUP.wxVkey = 1;
                var fYP = _mz(z, 'a1', ['bind:close', 22, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(bUP, fYP);
            }
            var cZP = _mz(
                z,
                'g2',
                ['isPreviewLive', -1, 'bind:close', 25, 'bind:handlePause', 1, 'eventNo', 2, 'previewRedPacketInfo', 3, 'showPacketDetailPanel', 4],
                [],
                e,
                s,
                gg
            );
            _(tSP, cZP);
            var h1P = _n('an');
            _rz(z, h1P, 'id', 30, e, s, gg);
            _(tSP, h1P);
            eTP.wxXCkey = 1;
            eTP.wxXCkey = 3;
            bUP.wxXCkey = 1;
            bUP.wxXCkey = 3;
            _(r, tSP);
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
                g = '$gwx6_XC_6';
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
    $gwx6_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/liveBroadcastPreview/liveBroadcastPreview.wxml'] = [$gwx6_XC_6, './packageA/pages/liveBroadcastPreview/liveBroadcastPreview.wxml'];
} else {
    __wxAppCode__['packageA/pages/liveBroadcastPreview/liveBroadcastPreview.wxml'] = $gwx6_XC_6('./packageA/pages/liveBroadcastPreview/liveBroadcastPreview.wxml');
}
__wxRoute = 'packageA/pages/liveBroadcastPreview/liveBroadcastPreview';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/liveBroadcastPreview/liveBroadcastPreview.js';
define(
    'packageA/pages/liveBroadcastPreview/liveBroadcastPreview.js',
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
        var a = require('../../../c');
        var r = require('../../c');
        var t = require('../../$/ab');
        (0, a.f_)({
            behaviors: [a.cb, t.s, a.f$],
            pageProperties: r.h,
            data: {
                externalSourceId: '',
                kttShowId: '',
                roomId: '',
                liveShowConfigVo: {},
                liveShowStartTime: Date.now(),
                organizer: {},
                showSharePanel: false,
                ready: false,
                isSelfCreate: false,
                isSubscribed: false,
                shareParams: {},
                externalLinkData: {
                    scene: 15,
                    params: {}
                },
                showPacketDetailPanel: false,
                reserveRedPacketVo: {}
            },
            methods: {
                onSign() {
                    this.queryLiveShowConfig();
                },
                queryLiveShowConfig() {
                    var { ktt_show_id: t, live_extra_id: s } = this.$query;
                    this.$baseRequest(
                        e(
                            e({}, r.c),
                            {},
                            {
                                data: {
                                    ktt_show_id: t,
                                    external_source_id: s
                                }
                            }
                        )
                    )
                        .then((r) => {
                            if (r.result) {
                                var {
                                    externalSourceId: t,
                                    kttShowId: s,
                                    liveShowConfigVo: i,
                                    roomId: o,
                                    userInfoVo: h,
                                    isSelfCreate: n,
                                    isSubscribed: l,
                                    reserveRedPacketVo: d
                                } = r.result;
                                var { liveShowStartTime: v, cover: S, title: u } = i;
                                this.s({
                                    organizer: h,
                                    externalSourceId: t,
                                    kttShowId: s,
                                    roomId: o,
                                    liveShowConfigVo: i,
                                    liveShowStartTime: v,
                                    shareParams: {
                                        shareScene: 10005,
                                        mainImgUrl: S || h.avatar,
                                        roomId: o,
                                        path: a.L.liveRoom,
                                        params: {
                                            roomId: o,
                                            live_show_id: s,
                                            live_extra_id: t
                                        }
                                    },
                                    externalLinkData: {
                                        scene: 15,
                                        params: {
                                            roomId: o,
                                            live_show_id: s,
                                            live_extra_id: t,
                                            live_title: (0, a.eK)(u || '', 30) || ''
                                        }
                                    },
                                    ready: true,
                                    isSelfCreate: n,
                                    isSubscribed: l,
                                    reserveRedPacketVo: e(
                                        e({}, d),
                                        {},
                                        {
                                            isUsing: (null == d ? void 0 : d.eventNo) && 0 === (null == d ? void 0 : d.status)
                                        }
                                    )
                                });
                                this.loadShareInfo();
                            }
                        })
                        .catch(a.e);
                },
                sh() {
                    this.queryLiveShowConfig();
                },
                startLive: (0, a._)(function () {
                    var that = this;
                    var { isSelfCreate: t, liveShowStartTime: s } = that;
                    var i = Date.now();
                    return (0, a.f)(that.checkProtocol(), function (o) {
                        if (o) {
                            if (!t) {
                                var h = that.$getCurrentProxyUserNo();
                                return void that.$showToast({
                                    title: (0, a.cf)(h) ? '管理员创建的直播需由管理员开播' : '团长创建的直播需由团长开播',
                                    icon: 'none'
                                });
                            }
                            i > s && i - s > r.i
                                ? that.$showToast({
                                      title: '未按时开播，本场直播已失效'
                                  })
                                : that.auth();
                        }
                    });
                }),
                authPassed() {
                    var { kttShowId: e, externalSourceId: r, liveShowConfigVo: t, organizer: s } = this;
                    var { cover: i, title: o } = t;
                    var h = a.N.formatTime(new Date().getTime() / 1000, 'YYYY/MM/dd') + '直播开始啦';
                    this._cd({
                        image: i || s.avatar,
                        title: o || h,
                        externalSourceId: r,
                        showId: e
                    });
                },
                wb() {
                    this.s({
                        showSharePanel: !this.showSharePanel
                    });
                },
                hideSharePanel() {
                    this.s({
                        showSharePanel: false
                    });
                },
                loadShareInfo: (0, a._)(function () {
                    var that = this;
                    var { shareParams: t } = that;
                    return (0, a.f)(
                        that.$prepareShare(
                            {
                                cardMsgFromServer: t,
                                posterMsgFromServer: t
                            },
                            10005
                        ),
                        function (a) {
                            var { nextMessage: t, nextPoster: s } = a;
                            t.imageUrls = (t.shareImages || []).map((e) => e.url);
                            s.imageUrls = (s.shareImages || []).map((e) => e.url);
                            that.s({
                                'shareParams.multiShareParams.shareCard': e({}, t),
                                'shareParams.multiShareParams.sharePoster': e({}, s),
                                '$shareInfoMessageMap.10005': t,
                                '$shareInfoPosterMap.10005': s
                            });
                        }
                    );
                }),
                onShareAppMessage(e) {
                    var { currentIndex: r = 0 } = (0, a.g)(e);
                    var { liveShowConfigVo: t, roomId: s, organizer: i } = this;
                    return this.$share({
                        type: 10005,
                        currentIndex: r,
                        defaultShareInfo: {
                            title: '快来看我的直播吧！',
                            path: a.L.liveRoom,
                            params: {
                                roomId: s
                            },
                            imageUrl: t.cover || i.avatar
                        }
                    });
                },
                handleShowPacketDetail() {
                    this.s({
                        showPacketDetailPanel: !this.showPacketDetailPanel
                    });
                },
                handlePauseRedPacket(r) {
                    var { status: t } = (0, a.g)(r);
                    var { reserveRedPacketVo: s } = this;
                    this.s({
                        reserveRedPacketVo: e(
                            e({}, s),
                            {},
                            {
                                status: t,
                                isUsing: false
                            }
                        )
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageA/pages/liveBroadcastPreview/liveBroadcastPreview.js'
    }
);
require('./packageA/pages/liveBroadcastPreview/liveBroadcastPreview.js');
