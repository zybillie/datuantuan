$gwx4_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_13 || [];
        function gz$gwx4_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_13 = true;
        var x = ['./activityAsy/a/g.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_13_1();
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
                g = '$gwx4_XC_13';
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
    $gwx4_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/g.wxml'] = [$gwx4_XC_13, './activityAsy/a/g.wxml'];
} else {
    __wxAppCode__['activityAsy/a/g.wxml'] = $gwx4_XC_13('./activityAsy/a/g.wxml');
}
__wxRoute = 'activityAsy/a/g';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/g.js';
define(
    'activityAsy/a/g.js',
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

        var t = require('../../c');
        require('../../n/bh/a');
        (0, t.p)({
            p: {
                isHorizontal: [2, false],
                videoStyle: [0, ''],
                mode: [0, 'live'],
                autoplay: [2, true],
                muted: [2, true],
                orientation: [0, 'vertical'],
                objectFit: [0, 'fillCrop'],
                backgroundMute: [2, false],
                soundMode: [0, 'speaker'],
                autoPauseIfNavigate: [2, true],
                autoPauseIfOpenNative: [2, true],
                debug: [2, false],
                liveInfo: [3, {}],
                playUrlList: [
                    3,
                    {},
                    function (t) {
                        if (t && t[0]) {
                            if (this.playUrlList) {
                                this.disconnectId
                                    ? this.s({
                                          playUrl: t[0].playUrl + '&reconnectId=' + this.disconnectId
                                      })
                                    : this.liveRoomComponent && this.liveRoomComponent.resume();
                            } else {
                                this.s({
                                    playUrl: t[0].playUrl
                                }),
                                    this.kH(t);
                            }
                        }
                    }
                ]
            },
            liveRoomComponent: null,
            playMode: '',
            playUrlList: null,
            hasRecordCostTime: false,
            slowCount: 0,
            lastSlowTime: 0,
            disconnectId: 0,
            d: {
                LIVE_STATUS: {
                    NETWORKDOWN: -1,
                    PLAYING: 1,
                    END: 2
                },
                NAV_TOP_VALUE: 82,
                isStartPlay: false,
                playUrl: '',
                height: 0
            },
            lifetimes: {
                created() {
                    this.liveRoomComponent = null;
                    this.playMode = '';
                    this.playUrlList = null;
                    this.hasRecordCostTime = false;
                    this.slowCount = 0;
                    this.lastSlowTime = 0;
                    this.disconnectId = 0;
                },
                detached() {
                    if (this.liveRoomComponent) {
                        this.liveRoomComponent.stop();
                    }
                },
                ready() {
                    var i = t.w.createLivePlayerContext('livePlayer', this);
                    this.liveRoomComponent = i;
                }
            },
            pageLifetimes: {
                show() {
                    if (this.liveRoomComponent) {
                        this.liveRoomComponent.resume();
                    }
                },
                hide() {
                    if (this.liveRoomComponent) {
                        this.liveRoomComponent.pause();
                    }
                }
            },
            m: {
                kH(t) {
                    if (t) {
                        this.playMode = 'high';
                        this.playUrlList = {
                            high: t[0],
                            low: t[1],
                            middle: t[2]
                        };
                    }
                },
                kI(t) {
                    var { detail: i } = t;
                    this.kJ(i);
                },
                kJ(t) {
                    var { code: i } = t;
                    switch (
                        (console.log('======play code======', i),
                        this.$infoByBatch({
                            msg: 'live window play event',
                            data: t
                        }),
                        i)
                    ) {
                        case 2003:
                        case 2004:
                            this.isStartPlay ||
                                this.s({
                                    isStartPlay: true
                                });
                            this.t('onPlay');
                            2003 !== i || this.hasRecordCostTime || (this.hasRecordCostTime = true);
                            uni.setInnerAudioOption({
                                mixWithOther: false
                            });
                            break;
                        case 2006:
                            this.t('onPlayend');
                            break;
                        case 2103:
                            this.disconnect();
                            break;
                        case 2104:
                        case 2105:
                            this.kK();
                            break;
                        case 2101:
                            this.t('onvideoDecodeFail');
                            break;
                        case -2302:
                        case -2301:
                            this.t('onPlayend');
                    }
                },
                kK() {
                    var t;
                    var i;
                    var o;
                    var e;
                    if ('low' !== this.playMode) {
                        if (void 0 === this.slowCount) {
                            this.slowCount = 0;
                        }
                        this.lastSlowTime && Date.now() - this.lastSlowTime >= 10000 ? (this.slowCount = 0) : (this.slowCount += 1);
                        this.lastSlowTime = Date.now();
                        if (this.slowCount >= 3) {
                            'high' === this.playMode && (null === (t = this.playUrlList) || void 0 === t ? void 0 : t.middle)
                                ? (this.s({
                                      playUrl: null === (i = this.playUrlList.middle) || void 0 === i ? void 0 : i.playUrl
                                  }),
                                  (this.playMode = 'middle'))
                                : 'middle' === this.playMode &&
                                  (null === (o = this.playUrlList) || void 0 === o ? void 0 : o.low) &&
                                  (this.s({
                                      playUrl: null === (e = this.playUrlList.low) || void 0 === e ? void 0 : e.playUrl
                                  }),
                                  (this.playMode = 'low')),
                                (this.slowCount = 0);
                        }
                    }
                },
                disconnect() {
                    this.disconnectId ? this.disconnectId++ : (this.disconnectId = 1);
                    if (this.disconnectId >= 3) {
                        this.t('onPlayend');
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/g.js'
    }
);
require('./activityAsy/a/g.js');
