$gwx10_XC_54 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_54 || [];
        function gz$gwx10_XC_54_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '导入商品反馈']);
                Z([[7], [3, 'failList']]);
                Z([3, 'd9m']);
                Z([3, 'fj']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'importVo']], [3, 'goodsCover']],
                    [[7], [3, 'defaultGoodsImg']]
                ]);
                Z(z[4]);
                Z(z[5]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'targetVo']], [3, 'goodsCover']],
                    [[7], [3, 'defaultGoodsImg']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_54 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_54 = true;
        var x = ['./packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_54_1();
            var oZ8B = _n('r');
            _rz(z, oZ8B, 'style', 0, e, s, gg);
            var f18B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oZ8B, f18B);
            var c28B = _v();
            _(oZ8B, c28B);
            var h38B = function (c58B, o48B, o68B, gg) {
                var a88B = _n('v');
                _rz(z, a88B, 'class', 3, c58B, o48B, gg);
                var t98B = _mz(z, 'j', ['externalClass', 4, 'mode', 1, 'src', 2], [], c58B, o48B, gg);
                _(a88B, t98B);
                var e08B = _mz(z, 'j', ['externalClass', 7, 'mode', 1, 'src', 2], [], c58B, o48B, gg);
                _(a88B, e08B);
                _(o68B, a88B);
                return o68B;
            };
            c28B.wxXCkey = 4;
            _2z(z, 2, h38B, e, s, gg, c28B, 'item', 'index', '');
            var bA9B = _n('t');
            _(oZ8B, bA9B);
            _(r, oZ8B);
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
                g = '$gwx10_XC_54';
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
    $gwx10_XC_54();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml'] = [
        $gwx10_XC_54,
        './packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml'] = $gwx10_XC_54('./packageCreate/pages/importGoodsFailResult/importGoodsFailResult.wxml');
}
__wxRoute = 'packageCreate/pages/importGoodsFailResult/importGoodsFailResult';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/importGoodsFailResult/importGoodsFailResult.js';
define(
    'packageCreate/pages/importGoodsFailResult/importGoodsFailResult.js',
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

        var s = require('../../$/a5');
        var e = require('../../../c');
        var o = require('../../c');
        (0, s.p)({
            pageProperties: o.cX,
            data: {
                defaultGoodsImg: (0, e.ed)(),
                successCount: 0,
                failList: []
            },
            onLoad() {
                this.$eventChannel.on('onImportGoodsSuccess', (s) => {
                    var { importGoodsNum: e, failList: o, skuCodeDuplicateGoodsCount: t } = s;
                    this.setData({
                        successCount: e,
                        failList: o,
                        skuCodeDuplicateGoodsCount: t
                    });
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/importGoodsFailResult/importGoodsFailResult.js'
    }
);
require('./packageCreate/pages/importGoodsFailResult/importGoodsFailResult.js');
