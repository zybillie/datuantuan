$gwx14_XC_18 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_18 || [];
        function gz$gwx14_XC_18_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'goToLocalLivingActivity']);
                Z([3, 'item']);
                Z([3, 'gzi']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isSoldOut']],
                        [1, 'opacity: 0.6;'],
                        [1, '']
                    ],
                    [3, ' ']
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'cover']]);
                Z([
                    a,
                    [3, 'right '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isSoldOut']],
                        [1, 'gy-'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'soldQuantityTip']]);
                Z([[6], [[7], [3, 'item']], [3, 'fmtDiscount']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_18 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_18 = true;
        var x = ['./packageToC/b/h/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_18_1();
            var aZ0 = _mz(z, 'v', ['bind:tap', 0, 'class', 1], [], e, s, gg);
            var t10 = _n('j');
            var e20 = _mz(z, 'g', ['externalClass', 2, 'externalStyle', 1, 'src', 2], [], e, s, gg);
            _(t10, e20);
            _(aZ0, t10);
            var b30 = _n('v');
            _rz(z, b30, 'class', 5, e, s, gg);
            var o40 = _v();
            _(b30, o40);
            if (_oz(z, 6, e, s, gg)) {
                o40.wxVkey = 1;
            }
            var x50 = _v();
            _(b30, x50);
            if (_oz(z, 7, e, s, gg)) {
                x50.wxVkey = 1;
            }
            o40.wxXCkey = 1;
            x50.wxXCkey = 1;
            _(aZ0, b30);
            _(r, aZ0);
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
                g = '$gwx14_XC_18';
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
    $gwx14_XC_18();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/h/a.wxml'] = [$gwx14_XC_18, './packageToC/b/h/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/h/a.wxml'] = $gwx14_XC_18('./packageToC/b/h/a.wxml');
}
__wxRoute = 'packageToC/b/h/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/b/h/a.js';
define(
    'packageToC/b/h/a.js',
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

        var o = require('../../../c');
        (0, o.p)({
            p: {
                item: [3, {}],
                ownerUserNo: [0, ''],
                type: [0, 'c'],
                bottomSize: [0, ''],
                tracking: [3, {}]
            },
            d: {},
            m: {
                goToLocalLivingActivity() {
                    var { item: i, ownerUserNo: t, tracking: e } = this;
                    if (!i.goodsId || !t) {
                        return this.$showToast({
                            title: '缺少必要参数，跳转失败'
                        });
                    }
                    (0, o.O)({
                        url: o.L.localLivingActivity,
                        params: {
                            goods_id: i.goodsId,
                            owner_user_no: t
                        }
                    });
                    this.$click({
                        page_el_sn: e.goodsItem,
                        extParams: {
                            goods_id: i.goodsId
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/b/h/a.js'
    }
);
require('./packageToC/b/h/a.js');
