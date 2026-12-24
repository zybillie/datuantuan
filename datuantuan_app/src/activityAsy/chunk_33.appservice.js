$gwx4_XC_27 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_27 || [];
        function gz$gwx4_XC_27_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_27_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_27_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_27_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([
                    a,
                    [3, 'gz '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showActivitySkin']],
                        [1, 'hb'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSuperise']],
                        [
                            [2, '?:'],
                            [[7], [3, 'doubleEleActivitiesRedPacket']],
                            [1, ' g9 g_'],
                            [1, 'g9']
                        ],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'redPacketType']],
                            [[6], [[7], [3, 'RED_PACKET_TYPE']], [3, 'subscribe']]
                        ],
                        [1, 'g-'],
                        [1, '']
                    ]
                ]);
                Z(z[0]);
                Z([3, 'wx/a0bf']);
                Z([3, 'bq']);
                Z([
                    [2, '==='],
                    [[7], [3, 'redPacketType']],
                    [[6], [[7], [3, 'RED_PACKET_TYPE']], [3, 'exclusive']]
                ]);
                Z([[6], [[7], [3, 'captainData']], [3, 'avatar']]);
                Z([3, 'g3']);
                Z([[7], [3, 'isSuperise']]);
                Z([3, 'lk']);
                Z([
                    a,
                    [3, 'g7 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showActivitySkin']],
                        [1, 'hd'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'showActivitySkin']]);
                Z([3, 'wx/dfc2']);
                Z([3, 'g8 hc']);
                Z(z[9]);
                Z([
                    [2, '!'],
                    [[7], [3, 'doubleEleActivitiesRedPacket']]
                ]);
                Z([3, 'wx/520b']);
                Z([3, 'g8']);
                Z([3, 'wx/afba']);
                Z(z[18]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_27_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_27_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_27 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_27 = true;
        var x = ['./activityAsy/a/u.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_27_1();
            var a0L = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var tAM = _n('v');
            _rz(z, tAM, 'class', 2, e, s, gg);
            var bCM = _mz(z, 'a', ['catchtap', 3, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(tAM, bCM);
            var eBM = _v();
            _(tAM, eBM);
            if (_oz(z, 6, e, s, gg)) {
                eBM.wxVkey = 1;
                var oDM = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                _(eBM, oDM);
            } else {
                eBM.wxVkey = 2;
                var xEM = _v();
                _(eBM, xEM);
                if (_oz(z, 9, e, s, gg)) {
                    xEM.wxVkey = 1;
                }
                xEM.wxXCkey = 1;
            }
            var oFM = _mz(z, 'v', ['catchtap', 10, 'class', 1], [], e, s, gg);
            var fGM = _v();
            _(oFM, fGM);
            if (_oz(z, 12, e, s, gg)) {
                fGM.wxVkey = 1;
                var cHM = _mz(z, 'a', ['src', 13, 'vClass', 1], [], e, s, gg);
                _(fGM, cHM);
            } else if (_oz(z, 15, e, s, gg)) {
                fGM.wxVkey = 2;
                var hIM = _v();
                _(fGM, hIM);
                if (_oz(z, 16, e, s, gg)) {
                    hIM.wxVkey = 1;
                    var oJM = _mz(z, 'a', ['src', 17, 'vClass', 1], [], e, s, gg);
                    _(hIM, oJM);
                }
                hIM.wxXCkey = 1;
                hIM.wxXCkey = 3;
            } else {
                fGM.wxVkey = 3;
                var cKM = _mz(z, 'a', ['src', 19, 'vClass', 1], [], e, s, gg);
                _(fGM, cKM);
            }
            fGM.wxXCkey = 1;
            fGM.wxXCkey = 3;
            fGM.wxXCkey = 3;
            fGM.wxXCkey = 3;
            _(tAM, oFM);
            eBM.wxXCkey = 1;
            eBM.wxXCkey = 3;
            _(a0L, tAM);
            _(r, a0L);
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
                g = '$gwx4_XC_27';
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
    $gwx4_XC_27();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/u.wxml'] = [$gwx4_XC_27, './activityAsy/a/u.wxml'];
} else {
    __wxAppCode__['activityAsy/a/u.wxml'] = $gwx4_XC_27('./activityAsy/a/u.wxml');
}
__wxRoute = 'activityAsy/a/u';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/u.js';
define(
    'activityAsy/a/u.js',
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

        var e = require('../../@babel/runtime/a');
        var t = require('../../c');
        var a = 3771188;
        var s = e(e(e({}, t.W.superise, 1), t.W.subscribe, 2), t.W.exclusive, 3);
        (0, t.p)({
            p: {
                redPacketInfo: [3, {}],
                doubleEleActivitiesRedPacket: [2, false],
                redPacketType: [
                    0,
                    '',
                    function (e) {
                        this.s({
                            isSuperise: e === t.W.superise
                        });
                    }
                ],
                isExclusive: [2, false],
                captainData: [3, {}],
                showActivitySkin: [2, false]
            },
            d: {
                RED_PACKET_TYPE: t.W,
                isSuperise: false,
                duration: ''
            },
            ready() {
                var { redPacketType: e } = this;
                (0, t.K)({
                    type: 'red_packet',
                    tags: {
                        redpacket: e + '-total'
                    }
                });
                this.$impr({
                    page_el_sn: a,
                    extParams: {
                        red_packet_type: s[e]
                    }
                });
            },
            lifetimes: {
                attached() {
                    this.lj();
                }
            },
            m: {
                lj: (0, t._)(function () {
                    var that = this;
                    var { redPacketType: a, captainData: s } = that;
                    if (a === t.W.subscribe) {
                        return (0, t.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/platform_subsidy/v2/subscribe_coupon/query',
                                    data: {
                                        userNo: s.userNo
                                    },
                                    $c: true,
                                    $s: true
                                })
                                .catch(t.e),
                            function (a) {
                                var s = (0, t.k)(a, 'result.redPacketInfo.duration') || 0;
                                that.s({
                                    duration: s + 1
                                });
                            }
                        );
                    }
                }),
                close() {
                    this.t('close');
                },
                lk() {
                    var { redPacketType: e } = this;
                    this.t('receive');
                    this.$click({
                        page_el_sn: a,
                        extParams: {
                            red_packet_type: s[e]
                        }
                    });
                    (0, t.K)({
                        type: 'red_packet',
                        tags: {
                            redpacket: e + '-receive'
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/u.js'
    }
);
require('./activityAsy/a/u.js');
