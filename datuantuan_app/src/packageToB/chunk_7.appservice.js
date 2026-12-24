$gwx7_XC_81 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_81 || [];
        function gz$gwx7_XC_81_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_81_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_81_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_81_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
                Z([3, 'v2']);
                Z([3, 'rt']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'ld']);
                Z([3, 'couponType']);
                Z([[6], [[7], [3, 'EXCLUSIVE_COUPON_TYPE']], [3, 'normal']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'couponType']],
                    [[6], [[7], [3, 'EXCLUSIVE_COUPON_TYPE']], [3, 'normal']]
                ]);
                Z(z[4]);
                Z(z[5]);
                Z(z[6]);
                Z([[6], [[7], [3, 'EXCLUSIVE_COUPON_TYPE']], [3, 'reduce']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'couponType']],
                    [[6], [[7], [3, 'EXCLUSIVE_COUPON_TYPE']], [3, 'reduce']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'sceneType']],
                    [[6], [[7], [3, 'EXCLUSIVE_COUPON_SCENE']], [3, 'highPotentialUser']]
                ]);
                Z([[7], [3, 'showCouponControlModal']]);
                Z([3, 'lS']);
                Z([3, 'aQ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_81_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_81_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_81 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_81 = true;
        var x = ['./packageToB/$/cm.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_81_1();
            var x3HC = _mz(z, 'c', ['overHeader', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var o4HC = _n('v');
            _rz(z, o4HC, 'class', 2, e, s, gg);
            var c6HC = _n('v');
            _rz(z, c6HC, 'class', 3, e, s, gg);
            var h7HC = _mz(z, 'v', ['bind:tap', 4, 'class', 1, 'data-path', 2, 'data-value', 3], [], e, s, gg);
            var o8HC = _n('m');
            _rz(z, o8HC, 'select', 8, e, s, gg);
            _(h7HC, o8HC);
            _(c6HC, h7HC);
            var c9HC = _mz(z, 'v', ['bind:tap', 9, 'class', 1, 'data-path', 2, 'data-value', 3], [], e, s, gg);
            var o0HC = _n('m');
            _rz(z, o0HC, 'select', 13, e, s, gg);
            _(c9HC, o0HC);
            _(c6HC, c9HC);
            _(o4HC, c6HC);
            var f5HC = _v();
            _(o4HC, f5HC);
            if (_oz(z, 14, e, s, gg)) {
                f5HC.wxVkey = 1;
            }
            f5HC.wxXCkey = 1;
            _(x3HC, o4HC);
            _(r, x3HC);
            var o2HC = _v();
            _(r, o2HC);
            if (_oz(z, 15, e, s, gg)) {
                o2HC.wxVkey = 1;
                var lAIC = _mz(z, 'ca', ['bind:cancel', 16, 'bind:confirm', 1], [], e, s, gg);
                _(o2HC, lAIC);
            }
            o2HC.wxXCkey = 1;
            o2HC.wxXCkey = 3;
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
                g = '$gwx7_XC_81';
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
    $gwx7_XC_81();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/cm.wxml'] = [$gwx7_XC_81, './packageToB/$/cm.wxml'];
} else {
    __wxAppCode__['packageToB/$/cm.wxml'] = $gwx7_XC_81('./packageToB/$/cm.wxml');
}
__wxRoute = 'packageToB/$/cm';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/$/cm.js';
define(
    'packageToB/$/cm.js',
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

        var o = require('../../c');
        var e = require('gb');
        var r = require('ga');
        var t = require('i');
        var n = require('g');
        (0, o.p)({
            b: [o.s, t.e, n.c, o.cj],
            p: {
                followerUserNo: [
                    0,
                    '',
                    function (o) {
                        this.s({
                            packetUserList: o ? [o] : []
                        });
                    }
                ],
                sceneType: [1, r.E.normal],
                clickPageElSn: [1, 0],
                currentActivityNo: [0, '']
            },
            d: {
                EXCLUSIVE_COUPON_SCENE: r.E,
                EXCLUSIVE_COUPON_TYPE: e.E,
                couponType: e.E.normal,
                couponThreshold: 0,
                componAmount: 0,
                couponPeriod: 0,
                packetUserList: [],
                noCreatedToast: true,
                freqShowStore: {
                    couponControlModal: false
                }
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                lO: (0, o.bV)(
                    (0, o._)(function () {
                        var that = this;
                        if (that.validateExclusiveCoupon()) {
                            var { couponType: t, couponThreshold: n, componAmount: i } = that;
                            var u = t === e.E.reduce;
                            return (0, o.f)(
                                u && that.aP(n, i),
                                function (o) {
                                    (u && !o) || that.lS();
                                },
                                !u
                            );
                        }
                    }),
                    300
                ),
                validateExclusiveCoupon() {
                    var { componAmount: o, couponThreshold: e, couponPeriod: r } = this;
                    return this.lQ(e) && this.lP(o) && this.lR(r);
                },
                exclusiveCouponCreatedCallback(o) {
                    this.t('exclusiveCouponCreated', {
                        result: o
                    });
                    this.handleClose();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/$/cm.js'
    }
);
require('./packageToB/$/cm.js');
