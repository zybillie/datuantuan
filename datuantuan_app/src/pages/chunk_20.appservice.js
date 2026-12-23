$gwx5_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx5_XC_13 || [];
        function gz$gwx5_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'hideShare']);
                Z([[7], [3, 'canShowShortLink']]);
                Z([[7], [3, 'newVersion']]);
                Z([[7], [3, 'noTimeline']]);
                Z([[7], [3, 'shareRelateInfo']]);
                Z([[7], [3, 'shareInfo']]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'shareTrackingInfo']]);
                Z([[7], [3, 'showShare']]);
                Z([[7], [3, 'supportPreview']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx5_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx5_XC_13 = true;
        var x = ['./pages/midShare/midShare.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx5_XC_13_1();
            var h5YB = _n('r');
            _rz(z, h5YB, 'style', 0, e, s, gg);
            var o6YB = _mz(
                z,
                'eu',
                [
                    'bind:close',
                    1,
                    'canShowShortLink',
                    1,
                    'newVersion',
                    2,
                    'noTimeline',
                    3,
                    'relateInfo',
                    4,
                    'shareInfo',
                    5,
                    'shareParams',
                    6,
                    'shareTrackingInfo',
                    7,
                    'show',
                    8,
                    'supportPreview',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(h5YB, o6YB);
            _(r, h5YB);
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
                g = '$gwx5_XC_13';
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
    $gwx5_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['pages/midShare/midShare.wxml'] = [$gwx5_XC_13, './pages/midShare/midShare.wxml'];
} else {
    __wxAppCode__['pages/midShare/midShare.wxml'] = $gwx5_XC_13('./pages/midShare/midShare.wxml');
}
__wxRoute = 'pages/midShare/midShare';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'pages/midShare/midShare.js';
define(
    'pages/midShare/midShare.js',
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

        var e = require('../../@babel/runtime/w');
        var r = require('../../c');
        var a = require('../$/a5');
        var n = (0, r.u)('wx/815d');
        var t = {
            share: 5217939,
            poster: 5217940
        };
        (0, a.p)({
            pageProperties: {
                page_sn: 99356,
                page_name: 'ktt_mid_share'
            },
            data: {
                showShare: false,
                shareInfo: null,
                shareParams: null,
                noTimeline: false,
                newVersion: false,
                supportPreview: false,
                canShowShortLink: false
            },
            onLoad: (0, r._)(function () {
                var that = this;
                var { share_scene: s, fe_share_scene: o, collection_activity_no: i, user_no: c, prize_no: p, prize_type: h } = that.$query;
                that.scene = parseInt(s, 10);
                that.feShareScene = parseInt(o, 10);
                var u = null;
                var l = null;
                var f = {
                    showEntry: false
                };
                var m = null;
                var S = false;
                var _ = false;
                var g = false;
                var d = false;
                return (0, r.d)(
                    function () {
                        if (!that.feShareScene) {
                            return (0, r.G)(
                                (0, r.c3)(that.scene, [
                                    [
                                        function () {
                                            return 48;
                                        },
                                        function () {
                                            u = {
                                                params: {
                                                    userNo: (0, r.ae)()
                                                }
                                            };
                                            l = {
                                                isSelf: true,
                                                path: r.L.captain,
                                                shareScene: that.scene
                                            };
                                            m = t;
                                        }
                                    ],
                                    [
                                        function () {
                                            return 2;
                                        },
                                        function () {
                                            u = {
                                                params: {
                                                    userNo: (0, r.ae)()
                                                }
                                            };
                                            l = {
                                                isSelf: true,
                                                path: r.L.captain,
                                                shareScene: that.scene
                                            };
                                        }
                                    ],
                                    [
                                        function () {
                                            return 54;
                                        },
                                        function () {
                                            u = {
                                                params: {
                                                    user_no: that.$getCurrentProxyUserNo() || (0, r.ae)()
                                                }
                                            };
                                            l = {
                                                path: r.L.evaluateSingleSupply,
                                                shareScene: that.scene
                                            };
                                        }
                                    ],
                                    [
                                        function () {
                                            return 85;
                                        }
                                    ],
                                    [
                                        function () {
                                            return 86;
                                        },
                                        function () {
                                            S = 86 === that.scene;
                                            _ = true;
                                            g = true;
                                            l = {};
                                            return (0, r.f)(
                                                that.$prepareShare({
                                                    card: {
                                                        title: '团长喊你兑换超值奖品，积分兑好物好券享不停',
                                                        imageUrl: n
                                                    },
                                                    cardMsgFromServer: {
                                                        shareScene: that.scene,
                                                        path: r.L.web,
                                                        prize_no: p || '',
                                                        params: {
                                                            src: 'wdrpplbr.html',
                                                            ktt_alias: 'ktt_point_mall',
                                                            owner_user_no: that.$getCurrentProxyUserNo() || (0, r.ae)(),
                                                            prize_no: p || '',
                                                            prize_type: h || ''
                                                        }
                                                    }
                                                }),
                                                function () {
                                                    l = e(
                                                        e({}, that.$shareInfoMessageMap.default),
                                                        {},
                                                        {
                                                            shareScene: that.scene
                                                        }
                                                    );
                                                }
                                            );
                                        }
                                    ],
                                    [
                                        function () {
                                            return 10004;
                                        },
                                        function () {
                                            S = true;
                                            _ = true;
                                            g = true;
                                            d = true;
                                            l = {};
                                            return (0, r.f)(
                                                that.$prepareShare({
                                                    card: {
                                                        title: '邀请你打卡团长主页获得积分',
                                                        imageUrl: n
                                                    },
                                                    cardMsgFromServer: {
                                                        shareScene: that.scene,
                                                        path: r.L.captain,
                                                        ownerUserNo: that.$getCurrentUserNo(),
                                                        params: {
                                                            user_no: that.$getCurrentUserNo(),
                                                            share_scene: 10004,
                                                            scene: 1
                                                        }
                                                    }
                                                }),
                                                function () {
                                                    l = e(
                                                        e({}, that.$shareInfoMessageMap.default),
                                                        {},
                                                        {
                                                            shareScene: that.scene
                                                        }
                                                    );
                                                }
                                            );
                                        }
                                    ],
                                    [
                                        void 0,
                                        function () {
                                            if (i) {
                                                that.scene = 1;
                                                u = {
                                                    params: {
                                                        collection_activity_no: i
                                                    }
                                                };
                                                l = {
                                                    path: r.L.activity,
                                                    shareScene: 1,
                                                    collectionActivityNo: i,
                                                    params: u.params || {}
                                                };
                                            } else {
                                                if (c) {
                                                    that.scene = 3;
                                                    u = {
                                                        params: {
                                                            user_no: c
                                                        }
                                                    };
                                                    l = {
                                                        path: r.L.captain,
                                                        shareScene: 3,
                                                        ownerUserNo: c,
                                                        params: u.params || {}
                                                    };
                                                }
                                            }
                                        }
                                    ]
                                ])
                            );
                        }
                        if (1 === that.feShareScene) {
                            S = true;
                            _ = true;
                            l = {};
                            that.$prepareShare({
                                card: {
                                    title: '我正在参加快团团中秋卖货节，赢百万红包大奖，快来一起参加吧！',
                                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/b347.png.slim.png',
                                    path: r.L.web,
                                    params: {
                                        user_no: that.$getCurrentProxyUserNo() || (0, r.ae)(),
                                        src: (0, r.g$)('ktt_oct_autumn')
                                    }
                                }
                            });
                        }
                    },
                    function () {
                        if (l) {
                            that.setData({
                                showShare: true,
                                shareInfo: u,
                                shareParams: l,
                                shareTrackingInfo: m,
                                shareRelateInfo: f,
                                noTimeline: S,
                                newVersion: _,
                                supportPreview: g,
                                canShowShortLink: d
                            });
                        } else {
                            (0, r.dy)();
                        }
                    }
                );
            }),
            onShareAppMessage(a) {
                if (this.newVersion) {
                    return this.$share();
                }
                var n = (0, r.g)(a, 'info') || r.gx;
                return r.gk.call(
                    this,
                    {},
                    {
                        shareinfo: e(
                            e({}, n),
                            {},
                            {
                                params: e(e({}, this.k()), n.params)
                            }
                        ),
                        scene: this.scene
                    }
                );
            },
            hideShare(e) {
                var a = (0, r.g)(e, 'closeType');
                ('btn' !== a && 'bg' !== a) ||
                    (this.setData({
                        showShare: false,
                        shareParams: null,
                        shareRelateInfo: {}
                    }),
                    (0, r.dy)());
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'pages/midShare/midShare.js'
    }
);
require('./pages/midShare/midShare.js');
