$gwx4_XC_19 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_19 || [];
        function gz$gwx4_XC_19_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([
                    a,
                    [3, 'de '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'redPacketType']],
                            [[6], [[7], [3, 'RED_PACKET_TYPE']], [3, 'subscribe']]
                        ],
                        [1, 'dr'],
                        [1, '']
                    ]
                ]);
                Z(z[0]);
                Z([3, 'wx/a0bf']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'doubleEleActivitiesRedPacket']],
                    [1, 'df'],
                    [1, 'bq']
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'doubleEleActivitiesRedPacket']],
                        [1, ' dg ds'],
                        [1, 'dg']
                    ],
                    [3, ' ']
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'doubleEleActivitiesRedPacket']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'redPacketType']],
                        [[6], [[7], [3, 'RED_PACKET_TYPE']], [3, 'exclusive']]
                    ],
                    [[7], [3, 'couponThresholdDesc']]
                ]);
                Z(z[7]);
                Z([[7], [3, 'isHelpSell']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_19 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_19 = true;
        var x = ['./activityAsy/a/m.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_19_1();
            var lSG = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var aTG = _n('v');
            _rz(z, aTG, 'class', 2, e, s, gg);
            var tUG = _mz(z, 'a', ['catchtap', 3, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(aTG, tUG);
            var eVG = _n('v');
            _rz(z, eVG, 'class', 6, e, s, gg);
            var bWG = _v();
            _(eVG, bWG);
            if (_oz(z, 7, e, s, gg)) {
                bWG.wxVkey = 1;
            }
            var oXG = _v();
            _(eVG, oXG);
            if (_oz(z, 8, e, s, gg)) {
                oXG.wxVkey = 1;
            }
            var xYG = _v();
            _(eVG, xYG);
            if (_oz(z, 9, e, s, gg)) {
                xYG.wxVkey = 1;
            }
            var oZG = _v();
            _(eVG, oZG);
            if (_oz(z, 10, e, s, gg)) {
                oZG.wxVkey = 1;
            }
            bWG.wxXCkey = 1;
            oXG.wxXCkey = 1;
            xYG.wxXCkey = 1;
            oZG.wxXCkey = 1;
            _(aTG, eVG);
            _(lSG, aTG);
            _(r, lSG);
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
                g = '$gwx4_XC_19';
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
    $gwx4_XC_19();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/m.wxml'] = [$gwx4_XC_19, './activityAsy/a/m.wxml'];
} else {
    __wxAppCode__['activityAsy/a/m.wxml'] = $gwx4_XC_19('./activityAsy/a/m.wxml');
}
__wxRoute = 'activityAsy/a/m';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/m.js';
define(
    'activityAsy/a/m.js',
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
        var a = e(e(e({}, t.W.superise, 1), t.W.subscribe, 2), t.W.exclusive, 3);
        (0, t.p)({
            p: {
                maxAmount: [0, ''],
                userName: [0, ''],
                couponThresholdDesc: [0, ''],
                doubleEleActivitiesRedPacket: [2, false],
                redPacketType: [0, ''],
                isHelpSell: [2, false],
                redPacketInfo: [3, {}]
            },
            d: {
                name: '',
                RED_PACKET_TYPE: t.W
            },
            lifetimes: {
                attached() {
                    this.$impr({
                        page_el_sn: 9397896,
                        extParams: {
                            red_packet_type: a[this.redPacketType]
                        }
                    });
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                usePacket() {
                    this.$click({
                        page_el_sn: 9397897,
                        extParams: {
                            red_packet_type: a[this.redPacketType]
                        }
                    });
                    this.t('usePacket');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/m.js'
    }
);
require('./activityAsy/a/m.js');
