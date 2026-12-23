$gwx15_XC_24 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_24 || [];
        function gz$gwx15_XC_24_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '']);
                Z([[7], [3, 'showAuthPhonePage']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasAccount']],
                    [1, 'handleHasAccount'],
                    [1, '']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasAccount']],
                    [1, ''],
                    [1, 'phoneRiskAuthOverload']
                ]);
                Z([[7], [3, 'loading']]);
                Z([
                    a,
                    [3, 'uo '],
                    [
                        [2, '?:'],
                        [[7], [3, 'loading']],
                        [1, 'flb'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasAccount']],
                    [1, ''],
                    [1, 'getPhoneNumber']
                ]);
                Z([3, 'display: contents;']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'loading']],
                    [1, '加载中...'],
                    [1, '授权快团团']
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_24 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_24 = true;
        var x = ['./packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_24_1();
            var xGY = _n('r');
            _rz(z, xGY, 'style', 0, e, s, gg);
            var fIY = _mz(z, 'el', ['hideHome', -1, 'usePlace', -1, 'title', 1], [], e, s, gg);
            _(xGY, fIY);
            var oHY = _v();
            _(xGY, oHY);
            if (_oz(z, 2, e, s, gg)) {
                oHY.wxVkey = 1;
                var cJY = _mz(z, 'b8', ['bind:btnTap', 3, 'bind:getPhoneNumber', 1, 'disabled', 2, 'externalClass', 3, 'openType', 4, 'style', 5], [], e, s, gg);
                var hKY = _n('b9');
                _rz(z, hKY, 'text', 9, e, s, gg);
                _(cJY, hKY);
                _(oHY, cJY);
            }
            var oLY = _n('an');
            _rz(z, oLY, 'id', 10, e, s, gg);
            _(xGY, oLY);
            oHY.wxXCkey = 1;
            oHY.wxXCkey = 3;
            _(r, xGY);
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
                g = '$gwx15_XC_24';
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
    $gwx15_XC_24();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml'] = [$gwx15_XC_24, './packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml'];
} else {
    __wxAppCode__['packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml'] = $gwx15_XC_24('./packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml');
}
__wxRoute = 'packageOther/pages/deliveryFlowAuth/deliveryFlowAuth';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.js';
define(
    'packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.js',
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

        var t = require('../../../@babel/runtime/w');
        var n = require('../../../c');
        var i = require('../../$/a5');
        var r = require('../../c');
        var { navBarHeight: e } = (0, n.H)();
        (0, i.p)({
            mixins: [n.h7],
            pageProperties: r.au,
            data: {
                navBarHeight: e,
                name: '',
                hasAccount: false,
                bUserInfo: {},
                loading: true
            },
            hasSigned: false,
            dataObservers(t) {
                var { bUserInfo: n } = t;
                if (Object.prototype.hasOwnProperty.call(n, 'hasAccount')) {
                    this.initHasAccount();
                }
                return t;
            },
            initHasAccount: (0, n._)(function () {
                var that = this;
                return (0, n.f)(that.I(), function (n) {
                    that.setData({
                        loading: false,
                        hasAccount: n
                    });
                });
            }),
            onSignIn: (0, n._)(function () {
                var that = this;
                that.initQuery();
                that.$showLoading();
                return (0, n.f)(that.G(), function () {
                    return (0, n.f)(that.checkProtocolSignedStatus(), function () {
                        that.$hideLoading();
                    });
                });
            }),
            initQuery() {
                var { name: t = '' } = this.$query;
                t = decodeURIComponent(t);
                this.setData({
                    name: t.length > 5 ? t.substring(0, 5) + '...' : t
                });
            },
            checkProtocolSignedStatus: (0, n._)(function () {
                var that = this;
                return (0, n.f)((0, n.gB)(n.a6.ktt_distribution_authorization), function (n) {
                    that.hasSigned = n;
                });
            }),
            phoneRiskAuthOverload: (0, n._)(function (t) {
                var that = this;
                that.K(t, n.ca.DFA);
                return (0, n.f)(that.F(t), function (t) {
                    return (0, n.f)(
                        t && that.ticketAuth(),
                        function (t) {
                            if (t) {
                                that.showAuthSuccess();
                            }
                        },
                        !t
                    );
                });
            }),
            showAuthSuccess: (0, n._)(function () {
                var that = this;
                return (0, n.f)(
                    that.$showModal({
                        title: '授权成功',
                        confirmText: '确认',
                        showCancel: false
                    }),
                    function (n) {
                        if (n.confirm) {
                            that.exitMiniProgram();
                        }
                    }
                );
            }),
            handleHasAccount: (0, n._)(function () {
                var that = this;
                return (0, n.f)(that.ticketAuth(), function (n) {
                    if (n) {
                        that.showAuthSuccess();
                    }
                });
            }),
            exitMiniProgram() {
                if (uni.canIUse('exitMiniProgram')) {
                    uni.exitMiniProgram();
                }
            },
            signAuthProtocol: (0, n._)(function () {
                var that = this;
                return (0, n.f)((0, n.f8)([n.a6.ktt_distribution_authorization]), function (n) {
                    return n
                        ? ((that.hasSigned = true), true)
                        : (that.$showToast({
                              title: '签署协议失败，请重试'
                          }),
                          false);
                });
            }),
            ticketAuth: (0, n._)(function () {
                var that = this;
                var { custom_ticket: e } = that.$query;
                if (!e) {
                    return that.$showToast({
                        title: '缺少必要参数，请稍后重试'
                    });
                }
                var o = !that.hasSigned;
                return (0, n.f)(
                    o && that.signAuthProtocol(),
                    function (a) {
                        if (!o || a) {
                            return (0, n.f)(
                                that
                                    .$baseRequest(
                                        t(
                                            t({}, r.av),
                                            {},
                                            {
                                                data: {
                                                    customTicket: e
                                                }
                                            }
                                        )
                                    )
                                    .catch(n.e),
                                function (t) {
                                    var { success: n } = t || {};
                                    return n;
                                }
                            );
                        }
                    },
                    !o
                );
            }),
            readProtocol() {
                (0, n.a5)(n.a6.ktt_distribution_authorization);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.js'
    }
);
require('./packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.js');
