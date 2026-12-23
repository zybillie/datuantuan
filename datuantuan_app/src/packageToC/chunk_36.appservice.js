$gwx14_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_30 || [];
        function gz$gwx14_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '邀请团员收货']);
                Z([3, 'h']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'curUserInfo']], [3, 'avatar']]);
                Z([3, 'fe']);
                Z([3, 'handleShareBtnClick']);
                Z([3, 'b-']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'pushTicket']],
                    [1, 'share'],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'tracking']], [3, 'shareBtn']]);
                Z([3, 'a1u']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_30 = true;
        var x = ['./packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_30_1();
            var fGSB = _n('r');
            _rz(z, fGSB, 'style', 0, e, s, gg);
            var cHSB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fGSB, cHSB);
            var hISB = _mz(z, 'g', ['externalClass', 2, 'mode', 1, 'src', 2], [], e, s, gg);
            _(fGSB, hISB);
            var oJSB = _n('t');
            _(fGSB, oJSB);
            var cKSB = _n('v');
            _rz(z, cKSB, 'class', 5, e, s, gg);
            var oLSB = _mz(z, 'button', ['bindtap', 6, 'class', 1, 'openType', 2], [], e, s, gg);
            var lMSB = _mz(z, 'e', ['useNew', -1, 'log', 9, 'observerClass', 1], [], e, s, gg);
            _(oLSB, lMSB);
            _(cKSB, oLSB);
            var aNSB = _n('t');
            _(cKSB, aNSB);
            _(fGSB, cKSB);
            _(r, fGSB);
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
                g = '$gwx14_XC_30';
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
    $gwx14_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml'] = [$gwx14_XC_30, './packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml'];
} else {
    __wxAppCode__['packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml'] = $gwx14_XC_30('./packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml');
}
__wxRoute = 'packageToC/pages/helpSellPushReceive/helpSellPushReceive';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/helpSellPushReceive/helpSellPushReceive.js';
define(
    'packageToC/pages/helpSellPushReceive/helpSellPushReceive.js',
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
        var t = require('../../../c');
        var i = require('../../c');
        var s = {
            shareBtn: 8730445
        };
        (0, t.f_)({
            pageProperties: i.H,
            initProperties: {
                supplyUserNo: ''
            },
            data: {
                tracking: s,
                curUserInfo: {},
                pushTicket: ''
            },
            methods: {
                onSign() {
                    var { supply_user_no: e = '' } = this.$query;
                    this.supplyUserNo = e;
                    (0, t.g2)();
                    this.Zf = (0, t.bM)(this.Zf);
                    this.Ze();
                    this.Zf();
                },
                Ze: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(that.h(), function (t) {
                        that.s({
                            curUserInfo: t
                        });
                    });
                }),
                Zf: (0, t._)(function () {
                    var i;
                    var that = this;
                    that.$showLoading();
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, t.cS),
                                    {},
                                    {
                                        data: {
                                            originShareUserNo: that.supplyUserNo
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            that.$hideLoading();
                            if (null === (i = null == e ? void 0 : e.result) || void 0 === i ? void 0 : i.ticket) {
                                that.s({
                                    pushTicket: e.result.ticket
                                });
                            }
                        }
                    );
                }),
                handleShareBtnClick() {
                    this.$click({
                        page_el_sn: s.shareBtn
                    });
                    this.pushTicket || this.Zf();
                },
                onShareAppMessage() {
                    return this.$share({
                        defaultShareInfo: {
                            title: '收到货品，检查无误记得确认收货哦～',
                            imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/fe01.png.slim.png',
                            path: t.L.myToReceiveOrderList,
                            params: {
                                push_ticket: this.pushTicket
                            }
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/helpSellPushReceive/helpSellPushReceive.js'
    }
);
require('./packageToC/pages/helpSellPushReceive/helpSellPushReceive.js');
