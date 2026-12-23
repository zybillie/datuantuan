$gwx4_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_11 || [];
        function gz$gwx4_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [[7], [3, 'hasFollow']],
                            [
                                [2, '?:'],
                                [
                                    [2, '&&'],
                                    [[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']],
                                    [[7], [3, 'useIsSubscribe']]
                                ],
                                [
                                    [2, '==='],
                                    [[7], [3, 'lockSubStatusVal']],
                                    [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                                ],
                                [1, true]
                            ]
                        ]
                    ],
                    [[7], [3, 'loadFinish']]
                ]);
                Z([3, 'kE']);
                Z([a, [3, '__'], [[7], [3, 'position']]]);
                Z([[7], [3, 'canReceiveSubscribeCoupon']]);
                Z([[6], [[6], [[7], [3, 'imgMap']], [[7], [3, 'position']]], [1, 'redpacket']]);
                Z([3, 'ak']);
                Z([[7], [3, 'canReceiveGrowthValue']]);
                Z([[6], [[6], [[7], [3, 'imgMap']], [[7], [3, 'position']]], [1, 'czz']]);
                Z([3, 'al']);
                Z([[7], [3, 'canReceiveMallPoint']]);
                Z([[6], [[6], [[7], [3, 'imgMap']], [[7], [3, 'position']]], [1, 'jf']]);
                Z([3, 'aj']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [[7], [3, 'visible']],
                                [
                                    [2, '!'],
                                    [[7], [3, 'subscribeChange']]
                                ]
                            ],
                            [[7], [3, 'hasSubscribed']]
                        ],
                        [
                            [2, '!=='],
                            [[7], [3, 'lockSubStatusVal']],
                            [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                        ]
                    ],
                    [[7], [3, 'cloudStorageShowToast']]
                ]);
                Z([
                    a,
                    [3, 'ag '],
                    [
                        [2, '?:'],
                        [[7], [3, 'shortSubscribeTip']],
                        [1, ''],
                        [1, 'ah']
                    ]
                ]);
                Z([
                    [6],
                    [[6], [[7], [3, 'imgMap']], [[7], [3, 'position']]],
                    [
                        [2, '?:'],
                        [[7], [3, 'shortSubscribeTip']],
                        [1, 'shortSubscribe'],
                        [1, 'subscribe']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'shortSubscribeTip']],
                    [1, 'ai'],
                    [1, 'ah']
                ]);
                Z([3, 'kG']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_11 = true;
        var x = ['./activityAsy/a/f.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_11_1();
            var cBE = _v();
            _(r, cBE);
            if (_oz(z, 0, e, s, gg)) {
                cBE.wxVkey = 1;
                var hCE = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
                var oDE = _v();
                _(hCE, oDE);
                if (_oz(z, 3, e, s, gg)) {
                    oDE.wxVkey = 1;
                    var cEE = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
                    _(oDE, cEE);
                } else if (_oz(z, 6, e, s, gg)) {
                    oDE.wxVkey = 2;
                    var oFE = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                    _(oDE, oFE);
                } else if (_oz(z, 9, e, s, gg)) {
                    oDE.wxVkey = 3;
                    var lGE = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                    _(oDE, lGE);
                } else if (_oz(z, 12, e, s, gg)) {
                    oDE.wxVkey = 4;
                    var aHE = _n('v');
                    _rz(z, aHE, 'class', 13, e, s, gg);
                    var tIE = _mz(z, 'a', ['src', 14, 'vClass', 1], [], e, s, gg);
                    _(aHE, tIE);
                    var eJE = _n('e');
                    _rz(z, eJE, 'bind:onImpr', 16, e, s, gg);
                    _(aHE, eJE);
                    _(oDE, aHE);
                } else {
                    oDE.wxVkey = 5;
                }
                oDE.wxXCkey = 1;
                oDE.wxXCkey = 3;
                oDE.wxXCkey = 3;
                oDE.wxXCkey = 3;
                oDE.wxXCkey = 3;
                _(cBE, hCE);
            }
            cBE.wxXCkey = 1;
            cBE.wxXCkey = 3;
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
                g = '$gwx4_XC_11';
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
    $gwx4_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/f.wxml'] = [$gwx4_XC_11, './activityAsy/a/f.wxml'];
} else {
    __wxAppCode__['activityAsy/a/f.wxml'] = $gwx4_XC_11('./activityAsy/a/f.wxml');
}
__wxRoute = 'activityAsy/a/f';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/f.js';
define(
    'activityAsy/a/f.js',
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

        var t = require('../../@babel/runtime/w');
        var a = require('../../c');
        var e = require('../$/ks');
        var s = {
            followToastCenterKey: '11',
            followToastActivityKey: '10'
        };
        (0, a.p)({
            b: [a.v, a.x],
            p: {
                storageKey: [0, ''],
                userNo: [
                    0,
                    '',
                    function (t, a) {
                        if (t && t !== a) {
                            this.kB();
                        }
                    }
                ],
                followTrackingEle: [1, 0],
                subscribeChange: [2, false],
                isFollow: [
                    2,
                    false,
                    function (t) {
                        var { hasFollow: a, useIsSubscribe: e, loadDataFinish: s } = this;
                        if (t !== a) {
                            this.s({
                                hasFollow: t,
                                hasFollowChanged: true
                            });
                            if (e) {
                                if (s) {
                                    this.queryUserSubscribeBonusInfo();
                                }
                            } else {
                                this.queryUserSubscribeBonusInfo();
                            }
                        }
                    }
                ],
                tagList: [4, []],
                position: [0, 'bottom'],
                shortSubscribeTip: [2, false],
                useIsSubscribe: [2, false],
                loadDataFinish: [
                    2,
                    false,
                    function (t) {
                        if (t && this.useIsSubscribe) {
                            this.queryUserSubscribeBonusInfo();
                        }
                    }
                ],
                showModalToast: [2, false]
            },
            d: {
                visible: false,
                hasFollow: false,
                hasFollowChanged: false,
                imgMap: {
                    bottom: {
                        redpacket: (0, a.u)('wx/c929'),
                        czz: (0, a.u)('wx/b058'),
                        jf: (0, a.u)('wx/d43f'),
                        subscribe: (0, a.u)('wx/0c4b'),
                        shortSubscribe: (0, a.u)('wx/2878')
                    },
                    left: {
                        redpacket: (0, a.u)('wx/d815'),
                        czz: (0, a.u)('wx/0779'),
                        jf: (0, a.u)('wx/dfdb'),
                        subscribe: (0, a.u)('wx/4f0f'),
                        shortSubscribe: (0, a.u)('wx/aaae')
                    },
                    top: {
                        redpacket: (0, a.u)('wx/550a'),
                        czz: (0, a.u)('wx/e52b'),
                        jf: (0, a.u)('wx/734f'),
                        subscribe: (0, a.u)('wx/3cf2'),
                        shortSubscribe: (0, a.u)('wx/421e')
                    }
                },
                canReceiveSubscribeCoupon: false,
                canReceiveGrowthValue: false,
                canReceiveMallPoint: false,
                cloudStorageShowToast: false,
                $gray: {
                    locationSubscribeMessage: false
                }
            },
            captainToastCloudStorageData: {},
            lifetimes: {
                attached() {
                    this.captainToastCloudStorageData = {};
                },
                ready() {
                    this.useIsSubscribe || this.queryUserSubscribeBonusInfo();
                }
            },
            m: {
                kB: function () {
                    var that = this;
                    return (0, a.f)(
                        (0, a.o)(function () {
                            if (!that.subscribeChange) {
                                var { userNo: e } = that;
                                return (0, a.f)(that.getCloudStorage(101).catch(a.e), function (s) {
                                    var o = false;
                                    var i = (s = s || {})[e] || {};
                                    that.captainToastCloudStorageData = s || {};
                                    var { todayEndTime: r = 0, todayCnt: u = 0 } = i;
                                    r && (0, a.C)() <= r ? u < 1 && (o = true) : (o = true);
                                    that.s({
                                        cloudStorageShowToast: o,
                                        visible: true
                                    });
                                });
                            }
                        }, a.q)
                    );
                },
                kC(t) {
                    this.s({
                        visible: true,
                        followedOrganizerList: t
                    });
                    if (!this.hasFollowChanged) {
                        uni.setStorage({
                            key: s[this.storageKey],
                            data: t
                        });
                        var { tagList: a = [] } = this;
                        if (!(a || []).length) {
                            return;
                        }
                        this.t('onShowSubscribeToast');
                    }
                },
                kD() {
                    if (this.visible) {
                        this.s({
                            visible: false
                        });
                    }
                },
                kE: (0, a._)(function () {
                    var that = this;
                    var { hasFollow: e, useIsSubscribe: s, SUBSCRIBE_STATUS: o } = that;
                    return (0, a.D)(function () {
                        if (s) {
                            return (0, a.f)(that.kF(), function (a) {
                                var { locationSubscribeMessage: s, lockSubStatusVal: i } = a;
                                (e && (!s || i === o.ACCEPT)) || that.t('triggerSubscribe');
                            });
                        }
                        e || that.handleAddSubscribe();
                    });
                }),
                handleAddSubscribe() {
                    var { userNo: e, followTrackingEle: s, showModalToast: o } = this;
                    if (s) {
                        (0, a.y)({
                            page_el_sn: s
                        });
                    }
                    if (e) {
                        (0, a.b)(
                            t(
                                t({}, a.z),
                                {},
                                {
                                    data: {
                                        user_no: e,
                                        type: 1
                                    }
                                }
                            )
                        )
                            .then(() => {
                                this.s({
                                    hasFollow: true,
                                    visible: false
                                });
                                o ||
                                    this.$showToast({
                                        title: '订阅成功'
                                    });
                                this.t('onSubscribeChange', {
                                    isFollow: true,
                                    showModalToast: o
                                });
                            })
                            .catch(a.e);
                    }
                },
                kF: function () {
                    return (0, a.A)(a.F, function () {
                        var { store: t = {} } = getApp();
                        var {
                            biz: { lockSubStatusVal: e }
                        } = t.getState && t.getState();
                        return (0, a.f)((0, a.E)().getStore().catch(a.e), function (t) {
                            var { locationSubscribeMessage: a } = t || {};
                            return {
                                lockSubStatusVal: e,
                                locationSubscribeMessage: a
                            };
                        });
                    });
                },
                kG() {
                    try {
                        var { userNo: t } = this;
                        var e = (0, a.C)();
                        var s = Object.keys(this.captainToastCloudStorageData);
                        if (s.length > 0) {
                            if (e > Object.values(this.captainToastCloudStorageData)[0].todayEndTime) this.captainToastCloudStorageData = {};
                            else if (s.length > 50) {
                                var o = s[0];
                                delete this.captainToastCloudStorageData[o];
                            }
                        }
                        var { todayCnt: i = 0 } = this.captainToastCloudStorageData[t] || {};
                        var r = this.captainToastCloudStorageData[t];
                        r
                            ? (r.todayCnt = i + 1)
                            : (this.captainToastCloudStorageData[t] = {
                                  todayEndTime: e,
                                  todayCnt: 1
                              });
                        this.setCloudStorage({
                            scene: 101,
                            data: this.captainToastCloudStorageData
                        });
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                },
                queryUserSubscribeBonusInfo: (0, a._)(function () {
                    var that = this;
                    var { userNo: o, useIsSubscribe: i, SUBSCRIBE_STATUS: r } = that;
                    if (o) {
                        return (0, a.G)(
                            (0, a.o)(
                                function () {
                                    var u = {
                                        user_no: o
                                    };
                                    return (0, a.d)(
                                        function () {
                                            if (i) {
                                                return (0, a.f)(that.kF(), function (t) {
                                                    var { locationSubscribeMessage: a, lockSubStatusVal: e } = t;
                                                    if (a) {
                                                        u.select_always = e === r.ACCEPT;
                                                    }
                                                });
                                            }
                                        },
                                        function () {
                                            return (0, a.f)(
                                                (0, e.q)({
                                                    data: u
                                                }),
                                                function (a) {
                                                    if (null == a ? void 0 : a.result) {
                                                        var e = {
                                                            loadFinish: true
                                                        };
                                                        var { subscribeHint: o, redPacketInfo: i = {}, hasSubscribed: r } = a.result || {};
                                                        if (1 === o) {
                                                            var u = {
                                                                canReceiveSubscribeCoupon: true,
                                                                subscribeRedPacketInfo: i
                                                            };
                                                            that.t('updateSubscribeRedpacketInfo', t({}, u));
                                                            e = Object.assign({}, e, u);
                                                        } else {
                                                            2 === o
                                                                ? (e.canReceiveGrowthValue = true)
                                                                : 3 === o
                                                                ? (e.canReceiveMallPoint = true)
                                                                : 5 === o &&
                                                                  that.t('updateSubscribeRedpacketInfo', {
                                                                      showSubscribeRedpacketDialog: true,
                                                                      subscribeRedPacketInfo: i
                                                                  });
                                                        }
                                                        e.hasSubscribed = r;
                                                        that.s(e);
                                                    }
                                                }
                                            );
                                        }
                                    );
                                },
                                function () {
                                    that.s({
                                        loadFinish: true
                                    });
                                }
                            )
                        );
                    }
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/f.js'
    }
);
require('./activityAsy/a/f.js');
