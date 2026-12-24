$gwx3_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_5 || [];
        function gz$gwx3_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'virtualMobileStatus']],
                        [[6], [[7], [3, 'VIRTUAL_MOBILE_STATUS']], [3, 'VALID']]
                    ],
                    [1, 'close'],
                    [1, 'apply']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'virtualMobileStatus']],
                        [[6], [[7], [3, 'VIRTUAL_MOBILE_STATUS']], [3, 'VALID']]
                    ],
                    [1, '我知道了'],
                    [1, '申请虚拟号']
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_5 = true;
        var x = ['./mainAsy/a/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_5_1();
            var cAB = _mz(z, 'i', ['canBgClose', -1, 'bind:close', 0, 'bind:confirm', 1, 'confirmText', 1], [], e, s, gg);
            _(r, cAB);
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
                g = '$gwx3_XC_5';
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
    $gwx3_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b/a.wxml'] = [$gwx3_XC_5, './mainAsy/a/b/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b/a.wxml'] = $gwx3_XC_5('./mainAsy/a/b/a.wxml');
}
__wxRoute = 'mainAsy/a/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b/a.js';
define(
    'mainAsy/a/b/a.js',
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
        var e = require('../../../c');
        require('../../../n/bh/a');
        var r = {
            url: '/api/ktt_order/business/modify/batch_extend_virtual_number',
            $c: true,
            $s: true
        };
        (0, e.p)({
            p: {
                virtualMobileStatus: [1, -1],
                parentOrderSn: [0, '']
            },
            d: {
                VIRTUAL_MOBILE_STATUS: e.dg
            },
            m: {
                close() {
                    this.t('close');
                },
                apply() {
                    this.t('close');
                    var { parentOrderSn: a } = this;
                    return (0, e.b)(
                        t(
                            t({}, r),
                            {},
                            {
                                data: {
                                    parent_order_sn_list: [a]
                                }
                            }
                        )
                    )
                        .then((t) => {
                            var r;
                            if (1 === (null === (r = t.result) || void 0 === r ? void 0 : r.successCnt)) {
                                (0, e.h)({
                                    title: '申请成功'
                                });
                                this.t('update');
                            } else {
                                (0, e.h)({
                                    title: '申请失败'
                                });
                            }
                        })
                        .catch((t) => {
                            (0, e.h)({
                                title: t.errorMsg
                            });
                        });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b/a.js'
    }
);
require('./mainAsy/a/b/a.js');
