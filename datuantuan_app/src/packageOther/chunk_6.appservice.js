$gwx15_XC_46 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_46 || [];
        function gz$gwx15_XC_46_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_46_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_46_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_46_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'a6h external-class']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'orderInfo']], [3, 'ownerAvatar']],
                    [[6], [[7], [3, 'orderInfo']], [3, 'ownerNickName']]
                ]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'ownerAvatar']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'orderInfo']], [3, 'subOrderList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'orderInfo']], [3, 'subOrderList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'orderInfo']], [3, 'subOrderList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'fgs']);
                Z([3, 'fj']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[7], [3, 'orderInfo']], [3, 'subOrderList']], [1, 0]], [3, 'thumbUrl']],
                    [[7], [3, 'DEFAULT_GOODS_IMG']]
                ]);
                Z([[6], [[7], [3, 'order']], [3, 'goodsSpecification']]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'subOrderList']]);
                Z([3, 'index']);
                Z(z[7]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'thumbUrl']],
                    [[7], [3, 'DEFAULT_GOODS_IMG']]
                ]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'aggregateStatus']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_46_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_46_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_46 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_46 = true;
        var x = ['./packageOther/b/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_46_1();
            var oFBB = _n('v');
            _rz(z, oFBB, 'class', 0, e, s, gg);
            var cGBB = _v();
            _(oFBB, cGBB);
            if (_oz(z, 1, e, s, gg)) {
                cGBB.wxVkey = 1;
                var lIBB = _mz(z, 'j', ['externalClass', 2, 'src', 1], [], e, s, gg);
                _(cGBB, lIBB);
            }
            var oHBB = _v();
            _(oFBB, oHBB);
            if (_oz(z, 4, e, s, gg)) {
                oHBB.wxVkey = 1;
                var aJBB = _v();
                _(oHBB, aJBB);
                if (_oz(z, 5, e, s, gg)) {
                    aJBB.wxVkey = 1;
                    var tKBB = _n('v');
                    _rz(z, tKBB, 'class', 6, e, s, gg);
                    var bMBB = _mz(z, 'j', ['externalClass', 7, 'src', 1], [], e, s, gg);
                    _(tKBB, bMBB);
                    var eLBB = _v();
                    _(tKBB, eLBB);
                    if (_oz(z, 9, e, s, gg)) {
                        eLBB.wxVkey = 1;
                    }
                    eLBB.wxXCkey = 1;
                    _(aJBB, tKBB);
                } else {
                    aJBB.wxVkey = 2;
                    var oNBB = _v();
                    _(aJBB, oNBB);
                    var xOBB = function (fQBB, oPBB, cRBB, gg) {
                        var oTBB = _mz(z, 'j', ['externalClass', 12, 'src', 1], [], fQBB, oPBB, gg);
                        _(cRBB, oTBB);
                        return cRBB;
                    };
                    oNBB.wxXCkey = 4;
                    _2z(z, 10, xOBB, e, s, gg, oNBB, 'item', 'index', 'index');
                }
                aJBB.wxXCkey = 1;
                aJBB.wxXCkey = 3;
                aJBB.wxXCkey = 3;
            }
            var cUBB = _n('c0');
            _rz(z, cUBB, 'status', 14, e, s, gg);
            _(oFBB, cUBB);
            cGBB.wxXCkey = 1;
            cGBB.wxXCkey = 3;
            oHBB.wxXCkey = 1;
            oHBB.wxXCkey = 3;
            _(r, oFBB);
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
                g = '$gwx15_XC_46';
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
    $gwx15_XC_46();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/b/b/a.wxml'] = [$gwx15_XC_46, './packageOther/b/b/a.wxml'];
} else {
    __wxAppCode__['packageOther/b/b/a.wxml'] = $gwx15_XC_46('./packageOther/b/b/a.wxml');
}
__wxRoute = 'packageOther/b/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/b/b/a.js';
define(
    'packageOther/b/b/a.js',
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

        var e = require('../../../c');
        (0, e.p)({
            externalClasses: ['external-class'],
            p: {
                orderInfo: [3, {}]
            },
            d: {
                DEFAULT_GOODS_IMG: (0, e.ed)()
            },
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/b/b/a.js'
    }
);
require('./packageOther/b/b/a.js');
