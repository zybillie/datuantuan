$gwx4_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_14 || [];
        function gz$gwx4_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showLiveWindow']]);
                Z([1, false]);
                Z([3, 'kO']);
                Z([3, 'kQ']);
                Z([3, 'kP']);
                Z([3, 'kR']);
                Z([3, 'aq']);
                Z([3, 'all']);
                Z([[7], [3, 'movableX']]);
                Z([[7], [3, 'movableY']]);
                Z([[7], [3, 'showCover']]);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'liveInfo']], [3, 'liveCover']]);
                Z([3, 'ap']);
                Z([[6], [[6], [[7], [3, 'liveInfo']], [3, 'playUrlList']], [3, 'length']]);
                Z([3, 'kL']);
                Z([3, 'close']);
                Z([3, 'kN']);
                Z([3, 'at']);
                Z([[6], [[7], [3, 'liveInfo']], [3, 'playUrlList']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hideStatus']]
                ]);
                Z([3, 'widthFix']);
                Z([3, 'wx/3707.gif']);
                Z([3, 'av']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_14 = true;
        var x = ['./activityAsy/a/h.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_14_1();
            var cPE = _v();
            _(r, cPE);
            if (_oz(z, 0, e, s, gg)) {
                cPE.wxVkey = 1;
                var hQE = _mz(
                    z,
                    'movable-view',
                    ['animation', 1, 'bind:tap', 1, 'bind:touchstart', 2, 'bindchange', 3, 'bindtouchend', 4, 'class', 5, 'direction', 6, 'x', 7, 'y', 8],
                    [],
                    e,
                    s,
                    gg
                );
                var oRE = _v();
                _(hQE, oRE);
                if (_oz(z, 10, e, s, gg)) {
                    oRE.wxVkey = 1;
                    var lUE = _mz(z, 'a', ['mode', 11, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(oRE, lUE);
                }
                var cSE = _v();
                _(hQE, cSE);
                if (_oz(z, 14, e, s, gg)) {
                    cSE.wxVkey = 1;
                    var aVE = _mz(z, 'f', ['bind:onPlay', 15, 'bind:onPlayend', 1, 'bind:onvideoDecodeFail', 2, 'class', 3, 'playUrlList', 4], [], e, s, gg);
                    _(cSE, aVE);
                }
                var oTE = _v();
                _(hQE, oTE);
                if (_oz(z, 20, e, s, gg)) {
                    oTE.wxVkey = 1;
                    var tWE = _mz(z, 'a', ['mode', 21, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(oTE, tWE);
                }
                oRE.wxXCkey = 1;
                oRE.wxXCkey = 3;
                cSE.wxXCkey = 1;
                cSE.wxXCkey = 3;
                oTE.wxXCkey = 1;
                oTE.wxXCkey = 3;
                _(cPE, hQE);
            }
            cPE.wxXCkey = 1;
            cPE.wxXCkey = 3;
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
                g = '$gwx4_XC_14';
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
    $gwx4_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/h.wxml'] = [$gwx4_XC_14, './activityAsy/a/h.wxml'];
} else {
    __wxAppCode__['activityAsy/a/h.wxml'] = $gwx4_XC_14('./activityAsy/a/h.wxml');
}
__wxRoute = 'activityAsy/a/h';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/h.js';
define(
    'activityAsy/a/h.js',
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

        var e = require('../../c');
        var i = require('../$/ld');
        var { store: t = {} } = getApp();
        var {
            main: { systemInfo: s }
        } = t.getState && t.getState();
        var { navBarHeight: o } = (0, e.H)();
        var { windowWidth: a } = s;
        var h = (0, e.I)(480);
        (0, e.p)({
            p: {
                liveInfo: [
                    3,
                    {},
                    function (e) {
                        this.s({
                            showLiveWindow: (null == e ? void 0 : e.kttShowId) !== this.existPipModeLive
                        });
                    }
                ],
                trackInfo: [3, {}]
            },
            existPipModeLive: '',
            lifetimes: {
                created() {
                    this.existPipModeLive = '';
                    e.J.listen(333, (e) => {
                        var { showId: i } = e;
                        var { liveInfo: t } = this;
                        this.existPipModeLive = i;
                        if (null == t ? void 0 : t.kttShowId) {
                            this.s({
                                showLiveWindow: i !== t.kttShowId
                            });
                        }
                    });
                },
                ready() {
                    this.$impr({
                        page_el_sn: this.trackInfo.liveWindow
                    });
                },
                detached() {
                    this.existPipModeLive = '';
                }
            },
            d: {
                showLiveWindow: false,
                showCover: true,
                movableX: a,
                movableY: h,
                navBarHeight: o,
                hideStatus: false
            },
            m: {
                close() {
                    this.s({
                        showLiveWindow: false
                    });
                },
                kL() {
                    this.s({
                        showCover: false
                    });
                },
                kM() {
                    this.s({
                        showCover: true
                    });
                },
                kN() {
                    this.s({
                        showCover: true
                    });
                },
                kO() {
                    var { liveInfo: { roomId: t, kttShowId: s, externalSourceId: o } = {} } = this;
                    this.$click({
                        page_el_sn: this.trackInfo.liveWindow
                    });
                    (0, e.K)({
                        type: 'live_audience',
                        tags: {
                            liveAudience: 'liveWindow'
                        }
                    });
                    (0, i.n)({
                        url: e.L.liveRoom,
                        params: {
                            roomId: t,
                            live_show_id: s,
                            live_extra_id: o,
                            external_source_id: o
                        },
                        requireParams: ['roomId']
                    });
                },
                kP(e) {
                    if (e && e.detail) {
                        this.mX = e.detail.x;
                        this.mY = e.detail.y;
                    }
                },
                kQ() {
                    if ('ios' === s.platform) {
                        this.s({
                            hideStatus: true
                        });
                    }
                },
                kR(e) {
                    var i = {
                        hideStatus: false
                    };
                    if (this.mY >= 0 && this.mX > 0 && e && e.changedTouches && e.changedTouches[0]) {
                        var t = e.changedTouches[0];
                        var s = t.clientX;
                        var o = t.clientY;
                        if (s > 0 || o > 0) {
                            i.movableX = this.mX > a / 2 ? a : 0;
                            i.movableY = this.mY;
                        }
                    }
                    this.s(i);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/h.js'
    }
);
require('./activityAsy/a/h.js');
