$gwx4_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_37 || [];
        function gz$gwx4_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([3, 'act']);
                Z([3, 'kh']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'inputCouponInfo']], [3, 'receiveStatus']],
                        [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'canReceive']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'clickCanReceive']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'clickCanReceive']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'inputCouponInfo']], [3, 'receiveStatus']],
                        [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'received']]
                    ]
                ]);
                Z(z[0]);
                Z([3, 'kj']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'inputCouponInfo']], [3, 'receiveStatus']],
                        [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'received']]
                    ],
                    [1, 'background-image: url(https://promotion.pddpic.com/promo/ktt/wx/362d.png.slim.png)'],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'inputCouponInfo']], [3, 'expireTime']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_37 = true;
        var x = ['./activityAsy/a/5.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_37_1();
            var eZQ = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var b1Q = _n('v');
            _rz(z, b1Q, 'class', 2, e, s, gg);
            var o2Q = _v();
            _(b1Q, o2Q);
            if (_oz(z, 3, e, s, gg)) {
                o2Q.wxVkey = 1;
            } else if (_oz(z, 4, e, s, gg)) {
                o2Q.wxVkey = 2;
                var x3Q = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'style', 2], [], e, s, gg);
                var o4Q = _v();
                _(x3Q, o4Q);
                if (_oz(z, 8, e, s, gg)) {
                    o4Q.wxVkey = 1;
                }
                o4Q.wxXCkey = 1;
                _(o2Q, x3Q);
            }
            o2Q.wxXCkey = 1;
            _(eZQ, b1Q);
            _(r, eZQ);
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
                g = '$gwx4_XC_37';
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
    $gwx4_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/5.wxml'] = [$gwx4_XC_37, './activityAsy/a/5.wxml'];
} else {
    __wxAppCode__['activityAsy/a/5.wxml'] = $gwx4_XC_37('./activityAsy/a/5.wxml');
}
__wxRoute = 'activityAsy/a/5';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/5.js';
define(
    'activityAsy/a/5.js',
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
        var o = require('../../c');
        var n = {
            url: '/api/ktt_group/red_packet/input_method/send_coupon',
            $c: true,
            $s: true
        };
        var i = {
            message: 100104,
            shortLink: 100106,
            poster: 100105
        };
        (0, o.p)({
            p: {
                inputCouponInfo: [3, {}],
                organizer: [3, {}]
            },
            d: {
                RECEIVE_STATUS: {
                    canReceive: 1,
                    received: 2,
                    noCoupon: 3
                },
                clickCanReceive: false
            },
            m: {
                closeDialog() {
                    this.t('close');
                },
                handleReceive: (0, o._)(function () {
                    var t;
                    var that = this;
                    var {
                        organizer: { userNo: a } = {},
                        inputCouponInfo: { eventNo: s }
                    } = that;
                    var { ref_share_channel: u = 'message' } = (null === (t = that.$currentPage) || void 0 === t ? void 0 : t.$query) || {};
                    if (a && s) {
                        that.$showLoading({
                            title: '加载中'
                        });
                        return (0, o.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, n),
                                        {},
                                        {
                                            data: {
                                                eventNo: s,
                                                ownerUserNo: a,
                                                sceneType: i[u]
                                            }
                                        }
                                    )
                                )
                                .catch(o.e),
                            function (e) {
                                var { result: { sendSuccess: n = false, couponInfoVo: i = {} } = {} } = e || {};
                                if (n) {
                                    var { expireTime: t = '' } = i;
                                    var { inputCouponInfo: a } = that;
                                    a.expireTime = t ? o.N.formatTime(+t / 1000, 'YYYY/M/d hh:mm') : '';
                                    that.s({
                                        clickCanReceive: true,
                                        inputCouponInfo: a
                                    });
                                } else {
                                    that.$showToast({
                                        title: '请稍后重试'
                                    });
                                }
                                that.$hideLoading();
                            }
                        );
                    }
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/5.js'
    }
);
require('./activityAsy/a/5.js');
