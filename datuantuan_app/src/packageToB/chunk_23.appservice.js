$gwx7_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_30 || [];
        function gz$gwx7_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'subOrder']);
                Z([[6], [[7], [3, 'item']], [3, 'subOrderList']]);
                Z([3, 'index']);
                Z([3, 'd0']);
                Z([[6], [[7], [3, 'subOrder']], [3, 'goodsSpecification']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'aggregateStatus']],
                        [[6], [[7], [3, 'ORDER_STATUS']], [3, 'CANCEL']]
                    ],
                    [[6], [[7], [3, 'subOrder']], [3, 'alreadyCancelNumber']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'subOrder']], [3, 'cancelStatus']],
                    [[6], [[7], [3, 'suborderCancelStatus']], [3, 'PRESERVED']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantFullReductionDiscountYuan']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantMultiDiscountYuan']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantMemberDiscountYuan']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantFirstOrderDiscountYuan']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantAssistOrderDiscount']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantNoThresholdCoupon']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'merchantFullReductionCoupon']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'shippingAmountYuan']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'serviceAmountStr']],
                    [1, 0]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'platformDiscountYuan']],
                    [1, 0]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_30 = true;
        var x = ['./packageToB/a/h/c/d/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_30_1();
            var oNDB = _n('v');
            var bYDB = _v();
            _(oNDB, bYDB);
            var oZDB = function (o2DB, x1DB, f3DB, gg) {
                var h5DB = _n('v');
                _rz(z, h5DB, 'class', 3, o2DB, x1DB, gg);
                var o6DB = _v();
                _(h5DB, o6DB);
                if (_oz(z, 4, o2DB, x1DB, gg)) {
                    o6DB.wxVkey = 1;
                }
                var c7DB = _v();
                _(h5DB, c7DB);
                if (_oz(z, 5, o2DB, x1DB, gg)) {
                    c7DB.wxVkey = 1;
                    var o8DB = _v();
                    _(c7DB, o8DB);
                    if (_oz(z, 6, o2DB, x1DB, gg)) {
                        o8DB.wxVkey = 1;
                    }
                    o8DB.wxXCkey = 1;
                }
                o6DB.wxXCkey = 1;
                c7DB.wxXCkey = 1;
                _(f3DB, h5DB);
                return f3DB;
            };
            bYDB.wxXCkey = 2;
            _2z(z, 1, oZDB, e, s, gg, bYDB, 'subOrder', 'index', 'index');
            var fODB = _v();
            _(oNDB, fODB);
            if (_oz(z, 7, e, s, gg)) {
                fODB.wxVkey = 1;
            }
            var cPDB = _v();
            _(oNDB, cPDB);
            if (_oz(z, 8, e, s, gg)) {
                cPDB.wxVkey = 1;
            }
            var hQDB = _v();
            _(oNDB, hQDB);
            if (_oz(z, 9, e, s, gg)) {
                hQDB.wxVkey = 1;
            }
            var oRDB = _v();
            _(oNDB, oRDB);
            if (_oz(z, 10, e, s, gg)) {
                oRDB.wxVkey = 1;
            }
            var cSDB = _v();
            _(oNDB, cSDB);
            if (_oz(z, 11, e, s, gg)) {
                cSDB.wxVkey = 1;
            }
            var oTDB = _v();
            _(oNDB, oTDB);
            if (_oz(z, 12, e, s, gg)) {
                oTDB.wxVkey = 1;
            }
            var lUDB = _v();
            _(oNDB, lUDB);
            if (_oz(z, 13, e, s, gg)) {
                lUDB.wxVkey = 1;
            }
            var aVDB = _v();
            _(oNDB, aVDB);
            if (_oz(z, 14, e, s, gg)) {
                aVDB.wxVkey = 1;
            }
            var tWDB = _v();
            _(oNDB, tWDB);
            if (_oz(z, 15, e, s, gg)) {
                tWDB.wxVkey = 1;
            }
            var eXDB = _v();
            _(oNDB, eXDB);
            if (_oz(z, 16, e, s, gg)) {
                eXDB.wxVkey = 1;
            }
            fODB.wxXCkey = 1;
            cPDB.wxXCkey = 1;
            hQDB.wxXCkey = 1;
            oRDB.wxXCkey = 1;
            cSDB.wxXCkey = 1;
            oTDB.wxXCkey = 1;
            lUDB.wxXCkey = 1;
            aVDB.wxXCkey = 1;
            tWDB.wxXCkey = 1;
            eXDB.wxXCkey = 1;
            _(r, oNDB);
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
                g = '$gwx7_XC_30';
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
    $gwx7_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/h/c/d/a.wxml'] = [$gwx7_XC_30, './packageToB/a/h/c/d/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/h/c/d/a.wxml'] = $gwx7_XC_30('./packageToB/a/h/c/d/a.wxml');
}
__wxRoute = 'packageToB/a/h/c/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/a/h/c/d/a.js';
define(
    'packageToB/a/h/c/d/a.js',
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

        var e = require('../../../../../c');
        (0, e.p)({
            p: {
                item: [3, {}]
            },
            d: {
                suborderCancelStatus: void 0,
                ORDER_STATUS: e.U
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/a/h/c/d/a.js'
    }
);
require('./packageToB/a/h/c/d/a.js');
