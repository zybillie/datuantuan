$gwx7_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_9 || [];
        function gz$gwx7_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '短信明细']);
                Z([[7], [3, 'inited']]);
                Z([[6], [[7], [3, 'item']], [3, 'transactionId']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_9 = true;
        var x = ['./packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_9_1();
            var cQN = _n('r');
            _rz(z, cQN, 'style', 0, e, s, gg);
            var lSN = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cQN, lSN);
            var oRN = _v();
            _(cQN, oRN);
            if (_oz(z, 2, e, s, gg)) {
                oRN.wxVkey = 1;
                var aTN = _v();
                _(oRN, aTN);
                if (_oz(z, 3, e, s, gg)) {
                    aTN.wxVkey = 1;
                }
                aTN.wxXCkey = 1;
            }
            oRN.wxXCkey = 1;
            _(r, cQN);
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
                g = '$gwx7_XC_9';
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
    $gwx7_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.wxml'] = [$gwx7_XC_9, './packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.wxml'];
} else {
    __wxAppCode__['packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.wxml'] = $gwx7_XC_9('./packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.wxml');
}
__wxRoute = 'packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.js';
define(
    'packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.js',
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
        var a = require('../../../c');
        var e = require('../../c');
        (0, a.f_)({
            pageProperties: e.eh,
            data: {
                inited: false,
                item: {},
                SMS_OPERATE_TYPE: e.ee
            },
            initProperties: {
                transactionId: null,
                transactionType: null
            },
            methods: {
                onSignIn() {
                    var { transaction_id: t, transaction_type: a } = this.$query;
                    this.transactionId = t || null;
                    this.transactionType = Number(a) || null;
                    this.loadDetail();
                },
                loadDetail: (0, a._)(function () {
                    var that = this;
                    return (0, a.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, e.ei),
                                    {},
                                    {
                                        data: {
                                            transactionId: that.transactionId,
                                            transactionType: that.transactionType
                                        }
                                    }
                                )
                            )
                            .catch(a.e),
                        function (a) {
                            var { detailVo: n, userVo: r } = (null == a ? void 0 : a.result) || {};
                            if (null == n ? void 0 : n.transactionId) {
                                that.s({
                                    inited: true,
                                    item: t(t({}, (0, e.ef)(n)), r)
                                });
                            }
                        }
                    );
                }),
                handleCopy(t) {
                    var { text: e } = (0, a.g)(t);
                    if (e) {
                        (0, a.P)({
                            data: e
                        });
                    }
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.js'
    }
);
require('./packageToB/pages/smsRechargeLogDetail/smsRechargeLogDetail.js');
