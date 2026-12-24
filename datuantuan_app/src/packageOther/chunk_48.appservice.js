$gwx15_XC_43 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_43 || [];
        function gz$gwx15_XC_43_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_43_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_43_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_43_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '']);
                Z([3, 'wx/93e7.png']);
                Z([3, 'fop']);
                Z([1, false]);
                Z([
                    [2, '||'],
                    [[7], [3, 'isFinanceRisk']],
                    [[7], [3, 'isFakedOrders']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_43_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_43_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_43 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_43 = true;
        var x = ['./packageOther/pages/verifyRisk/verifyRisk.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_43_1();
            var lK0 = _n('r');
            _rz(z, lK0, 'style', 0, e, s, gg);
            var aL0 = _mz(z, 'el', ['hideHome', -1, 'usePlace', -1, 'title', 1], [], e, s, gg);
            _(lK0, aL0);
            var tM0 = _mz(z, 'a', ['src', 2, 'vClass', 1], [], e, s, gg);
            _(lK0, tM0);
            var eN0 = _n('c');
            _rz(z, eN0, 'showClose', 4, e, s, gg);
            var bO0 = _v();
            _(eN0, bO0);
            if (_oz(z, 5, e, s, gg)) {
                bO0.wxVkey = 1;
            }
            bO0.wxXCkey = 1;
            _(lK0, eN0);
            _(r, lK0);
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
                g = '$gwx15_XC_43';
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
    $gwx15_XC_43();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/verifyRisk/verifyRisk.wxml'] = [$gwx15_XC_43, './packageOther/pages/verifyRisk/verifyRisk.wxml'];
} else {
    __wxAppCode__['packageOther/pages/verifyRisk/verifyRisk.wxml'] = $gwx15_XC_43('./packageOther/pages/verifyRisk/verifyRisk.wxml');
}
__wxRoute = 'packageOther/pages/verifyRisk/verifyRisk';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/verifyRisk/verifyRisk.js';
define(
    'packageOther/pages/verifyRisk/verifyRisk.js',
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

        var e = require('../../$/a5');
        var r = require('../../c');
        var i = require('../../../c');
        require('../../../n/bh/a');
        (0, e.p)({
            pageProperties: r.bN,
            mixins: [i.hv],
            data: {
                $gray: {
                    kttOfficalCustomerServiceUserNo: ''
                },
                userInfo: {
                    uin: ''
                },
                isGroupCommanderRisk: false,
                isFinanceRisk: false,
                isFakedOrders: false
            },
            onLoadNoLogin() {
                if (uni.hideHomeButton) {
                    uni.hideHomeButton();
                }
                var e = parseInt(this.$query.error_code, 10);
                this.setData({
                    isGroupCommanderRisk: 960010 === e,
                    isFinanceRisk: 960011 === e,
                    isFakedOrders: 960012 === e
                });
            },
            forwardChatDetail() {
                (0, i.es)();
            },
            handleForwardFinance() {
                (0, i.O)({
                    url: i.L.finance
                });
            },
            handleCopy() {
                (0, i.P)({
                    data: this.userInfo.uin
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/verifyRisk/verifyRisk.js'
    }
);
require('./packageOther/pages/verifyRisk/verifyRisk.js');
