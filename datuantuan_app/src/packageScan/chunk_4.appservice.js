$gwx12_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx12_XC_4 || [];
        function gz$gwx12_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '交易详情']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'recordDetail']], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx12_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx12_XC_4 = true;
        var x = ['./packageScan/pages/payRecordDetail/payRecordDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_4_1();
            var hQE = _n('r');
            _rz(z, hQE, 'style', 0, e, s, gg);
            var oRE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hQE, oRE);
            var cSE = _mz(z, 'j', ['externalClass', 2, 'src', 1], [], e, s, gg);
            _(hQE, cSE);
            _(r, hQE);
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
                g = '$gwx12_XC_4';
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
    $gwx12_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payRecordDetail/payRecordDetail.wxml'] = [$gwx12_XC_4, './packageScan/pages/payRecordDetail/payRecordDetail.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payRecordDetail/payRecordDetail.wxml'] = $gwx12_XC_4('./packageScan/pages/payRecordDetail/payRecordDetail.wxml');
}
__wxRoute = 'packageScan/pages/payRecordDetail/payRecordDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/payRecordDetail/payRecordDetail.js';
define(
    'packageScan/pages/payRecordDetail/payRecordDetail.js',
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
        var r = require('../../$/a5');
        var t = require('../../c');
        (0, r.p)({
            pageProperties: t.l,
            data: {
                recordDetail: {}
            },
            onSignIn() {
                var { order_sn: e } = this.$query;
                this.orderSn = e;
                this.initData();
            },
            initData() {
                this.$baseRequest(
                    e(
                        e({}, t.n),
                        {},
                        {
                            data: {
                                orderSn: this.orderSn
                            }
                        }
                    )
                ).then((e) => {
                    var r;
                    if (e && e.result) {
                        this.setData({
                            recordDetail: ((r = e.result), (r.payTime = (0, t.a)(r.date, 'YYYY-MM-dd hh:mm')), r)
                        });
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageScan/pages/payRecordDetail/payRecordDetail.js'
    }
);
require('./packageScan/pages/payRecordDetail/payRecordDetail.js');
