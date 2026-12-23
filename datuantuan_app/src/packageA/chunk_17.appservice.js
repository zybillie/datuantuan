$gwx6_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
        function gz$gwx6_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[6], [[7], [3, 'baseInfo']], [3, 'userInfoVo']]);
                Z([
                    [2, '+'],
                    [[6], [[7], [3, 'baseInfo']], [3, 'audienceCnt']],
                    [1, '人观看']
                ]);
                Z([3, 'triggerSubscribe']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'baseInfo']], [3, 'isSubscribed']],
                    [[7], [3, 'isSelf']]
                ]);
                Z(z[1]);
                Z([3, 'nav-item']);
                Z([[7], [3, 'tracking']]);
                Z([[7], [3, 'isSelf']]);
                Z([3, 'hideSharePanel']);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
                Z([[7], [3, 'shareType']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showEndUp']]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'baseInfo']], [3, 'userInfoVo']], [3, 'avatar']],
                    [[7], [3, 'avatar']]
                ]);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_9 = true;
        var x = ['./packageA/pages/videoBackPlay/videoBackPlay.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_9_1();
            var oJV = _n('r');
            _rz(z, oJV, 'style', 0, e, s, gg);
            var tMV = _n('hl');
            var eNV = _v();
            _(tMV, eNV);
            if (_oz(z, 1, e, s, gg)) {
                eNV.wxVkey = 1;
                var bOV = _mz(z, 'hn', ['audienceCountTip', 2, 'bind:subscribeLive', 1, 'isSubscribed', 2, 'organizer', 3, 'slot', 4, 'track', 5], [], e, s, gg);
                _(eNV, bOV);
            }
            eNV.wxXCkey = 1;
            eNV.wxXCkey = 3;
            _(oJV, tMV);
            var lKV = _v();
            _(oJV, lKV);
            if (_oz(z, 8, e, s, gg)) {
                lKV.wxVkey = 1;
            }
            var oPV = _mz(z, 'eu', ['newVersion', -1, 'bind:close', 9, 'shareParams', 1, 'show', 2, 'type', 3], [], e, s, gg);
            _(oJV, oPV);
            var xQV = _n('an');
            _rz(z, xQV, 'id', 13, e, s, gg);
            _(oJV, xQV);
            var aLV = _v();
            _(oJV, aLV);
            if (_oz(z, 14, e, s, gg)) {
                aLV.wxVkey = 1;
                var oRV = _n('g');
                _rz(z, oRV, 'src', 15, e, s, gg);
                _(aLV, oRV);
            }
            var fSV = _mz(z, 'bp', ['bind:onSubscribeChange', 16, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(oJV, fSV);
            lKV.wxXCkey = 1;
            aLV.wxXCkey = 1;
            aLV.wxXCkey = 3;
            _(r, oJV);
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
                g = '$gwx6_XC_9';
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
    $gwx6_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/videoBackPlay/videoBackPlay.wxml'] = [$gwx6_XC_9, './packageA/pages/videoBackPlay/videoBackPlay.wxml'];
} else {
    __wxAppCode__['packageA/pages/videoBackPlay/videoBackPlay.wxml'] = $gwx6_XC_9('./packageA/pages/videoBackPlay/videoBackPlay.wxml');
}
__wxRoute = 'packageA/pages/videoBackPlay/videoBackPlay';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/videoBackPlay/videoBackPlay.js';
define(
    'packageA/pages/videoBackPlay/videoBackPlay.js',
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
        var t = require('../../$/a5');
        var r = require('../../c');
        require('../../../n/bh/a');
        var s = require('../../$/k');
        (0, t.p)({
            mixins: [s.a, a.g0],
            pageProperties: r.W,
            withTicket: true,
            data: {
                showSharePanel: false,
                shareParams: {},
                exitTime: 3,
                showEndUp: false,
                shareType: 97,
                baseInfo: {},
                $gray: {
                    locationSubscribeMessage: false
                }
            },
            onLoad() {
                this.queryBaseInfo();
                this.setSharePanelParams();
            },
            liveEndCountDownTimer: 0,
            detached() {
                if (this.liveEndCountDownTimer) {
                    clearInterval(this.liveEndCountDownTimer);
                }
            },
            onShow() {
                if (this.hasShow) {
                    this.ax();
                }
            },
            queryBaseInfo: (0, a._)(function () {
                var that = this;
                var { ktt_show_id: t, avatar: r, userno: s, nickname: i, external_source_id: o } = that.$query;
                var n = (0, a.cf)(s);
                that.setData({
                    avatar: r,
                    nickName: i,
                    isSelf: n
                });
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/live_show/query_live_replay_info',
                            $c: true,
                            $e: true,
                            $s: true,
                            data: {
                                externalSourceId: o,
                                kttShowId: t
                            }
                        })
                        .catch((a) => {
                            that.setData({
                                showEndUp: true,
                                errorMsg: a.errorMsg
                            });
                            that.handleLiveEndCountDown();
                        }),
                    function (a) {
                        var t = (null == a ? void 0 : a.result) || that.baseInfo;
                        that.setData({
                            baseInfo: t
                        });
                        that.setSharePanelParams();
                    }
                );
            }),
            handleLiveEndCountDown() {
                var { exitTime: e } = this;
                this.liveEndCountDownTimer = setTimeout(() => {
                    var t;
                    var r;
                    if (e > 0) {
                        this.setData({
                            exitTime: e - 1
                        });
                        this.handleLiveEndCountDown();
                    } else {
                        var { userno: s } = this.$query;
                        var { baseInfo: i } = this;
                        s || (null === (t = null == i ? void 0 : i.userInfoVo) || void 0 === t ? void 0 : t.userNo)
                            ? (0, a.dz)({
                                  url: a.L.captain,
                                  params: {
                                      user_no: s || (null === (r = null == i ? void 0 : i.userInfoVo) || void 0 === r ? void 0 : r.userNo)
                                  }
                              })
                            : (0, a.dz)({
                                  url: a.L.index
                              });
                    }
                }, 1000);
            },
            sharePanelTap() {
                this.setData({
                    showSharePanel: true
                });
            },
            hideSharePanel() {
                this.setData({
                    showSharePanel: false
                });
            },
            setSharePanelParams() {
                var e;
                var t;
                var r;
                var { baseInfo: s } = this;
                var { ktt_show_id: i, external_source_id: o } = this.$query;
                var n = {
                    shareScene: 97,
                    path: 'packageA/pages/videoBackPlay/videoBackPlay',
                    params: {
                        ktt_show_id: i,
                        live_show_id: i,
                        live_extra_id: o,
                        userno: null === (e = null == s ? void 0 : s.userInfoVo) || void 0 === e ? void 0 : e.userNo,
                        avatar: null === (t = null == s ? void 0 : s.userInfoVo) || void 0 === t ? void 0 : t.avatar,
                        nickname: null === (r = null == s ? void 0 : s.userInfoVo) || void 0 === r ? void 0 : r.nickName,
                        external_source_id: o,
                        video_url: (0, a.k)(this.baseInfo, 'replayInfoVo.playUrl')
                    }
                };
                this.setData({
                    shareParams: n
                });
            },
            back() {
                (0, a.dy)();
            },
            deleteVideo: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that.$showModal({
                        title: '',
                        content: '直播回放视频删除后无法恢复，确定要删除吗？',
                        cancelText: '取消',
                        confirmText: '确定'
                    }),
                    function (t) {
                        if ((t || {}).confirm) {
                            var { ktt_show_id: r } = that.$query;
                            return (0, a.f)(
                                that
                                    .$baseRequest({
                                        url: '/api/ktt_group/live_show/delete_live_replay',
                                        $c: true,
                                        $s: true,
                                        data: {
                                            kttShowId: r
                                        }
                                    })
                                    .catch(() => {}),
                                function (e) {
                                    return (0, a.D)(function () {
                                        if (null == e ? void 0 : e.success) {
                                            return (0, a.f)(
                                                (0, a.aj)({
                                                    title: '删除成功'
                                                }),
                                                function () {
                                                    (0, a.dy)();
                                                }
                                            );
                                        }
                                    });
                                }
                            );
                        }
                    }
                );
            }),
            subscribeLive: (0, a._)(function () {
                var that = this;
                var { isSubscribed: r, userInfoVo: s } = that.baseInfo;
                return (0, a.D)(function () {
                    if (!r) {
                        var i = null == s ? void 0 : s.userNo;
                        return (0, a.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, a.z),
                                        {},
                                        {
                                            data: {
                                                type: 1,
                                                user_no: i
                                            }
                                        }
                                    )
                                )
                                .catch(() => {}),
                            function (a) {
                                if (a) {
                                    that.setData({
                                        baseInfo: e(
                                            e({}, that.baseInfo),
                                            {},
                                            {
                                                isSubscribed: !r
                                            }
                                        )
                                    });
                                    that.$showToast({
                                        title: '订阅成功',
                                        icon: 'none'
                                    });
                                }
                            }
                        );
                    }
                });
            }),
            triggerSubscribe() {
                var { baseInfo: { userInfoVo: { userNo: e = '' } = {}, isSubscribed: a } = {} } = this;
                if (e) {
                    this.triggerFollowSubscribe(e, a);
                }
            },
            onSubscribeChange(t) {
                var { isFollow: r } = (0, a.g)(t);
                this.setData({
                    baseInfo: e(
                        e({}, this.baseInfo),
                        {},
                        {
                            isSubscribed: r
                        }
                    )
                });
            },
            onShareAppMessage(e) {
                var t;
                var { baseInfo: r } = this;
                var { type: s = 97 } = (0, a.g)(e);
                return this.$share({
                    type: s,
                    extUrlParams: {
                        userno: null === (t = null == r ? void 0 : r.userInfoVo) || void 0 === t ? void 0 : t.userNo
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageA/pages/videoBackPlay/videoBackPlay.js'
    }
);
require('./packageA/pages/videoBackPlay/videoBackPlay.js');
