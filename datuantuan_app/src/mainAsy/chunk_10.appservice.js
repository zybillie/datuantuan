$gwx3_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_2 || [];
        function gz$gwx3_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'isShow']]);
                Z([3, 'vt']);
                Z([3, 'bw0']);
                Z([3, '9937461']);
                Z([3, 'qt']);
                Z([3, 'a0s']);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '+'],
                        [[6], [[7], [3, 'guidePosition']], [3, 'top']],
                        [1, 5]
                    ],
                    [3, 'px; right:'],
                    [[6], [[7], [3, 'guidePosition']], [3, 'right']],
                    [3, 'px;']
                ]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/cfe1.png.slim.png']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_2 = true;
        var x = ['./mainAsy/a/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_2_1();
            var oH = _v();
            _(r, oH);
            if (_oz(z, 0, e, s, gg)) {
                oH.wxVkey = 1;
                var cI = _mz(z, 'v', ['bind:tap', 1, 'class', 1], [], e, s, gg);
                var oJ = _mz(z, 'e', ['useNew', -1, 'log', 3], [], e, s, gg);
                var lK = _mz(z, 'g', ['bind:tap', 4, 'externalClass', 1, 'externalStyle', 2, 'src', 3], [], e, s, gg);
                _(oJ, lK);
                _(cI, oJ);
                _(oH, cI);
            }
            oH.wxXCkey = 1;
            oH.wxXCkey = 3;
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
                g = '$gwx3_XC_2';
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
    $gwx3_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/a/a.wxml'] = [$gwx3_XC_2, './mainAsy/a/a/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/a/a.wxml'] = $gwx3_XC_2('./mainAsy/a/a/a.wxml');
}
__wxRoute = 'mainAsy/a/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/a/a.js';
define(
    'mainAsy/a/a/a.js',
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
        require('../../../n/bh/a');
        var i = 'add_favorite_guide';
        var s = new Date().getMonth() + 1;
        (0, e.p)({
            d: {
                isShow: false,
                guidePosition: {
                    top: 0,
                    right: 0
                }
            },
            lifetimes: {
                attached() {
                    this.vr();
                }
            },
            m: {
                vr() {
                    if (e.w.checkIsAddedToMyMiniProgram) {
                        e.w
                            .checkIsAddedToMyMiniProgram({
                                success: (e) => {
                                    if (e && !e.added) {
                                        var t = uni.getStorageSync(i);
                                        if (Number(s) !== Number(t)) {
                                            this.vs();
                                        }
                                    }
                                }
                            })
                            .catch((e) => {
                                console.log('checkIsAddedToMyMiniProgram error: ', e);
                            });
                    }
                },
                vs() {
                    var i = (0, e.dE)();
                    e.w.getSystemInfo({
                        success: (e) => {
                            this.s({
                                guidePosition: {
                                    top: i.bottom,
                                    right: e.screenWidth - i.right + 2
                                },
                                isShow: true
                            });
                        }
                    });
                },
                vt() {
                    this.s({
                        isShow: false
                    });
                },
                qt() {
                    this.$click({
                        page_el_sn: '9937461'
                    });
                    this.s({
                        isShow: false
                    });
                    uni.setStorageSync(i, s);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/a/a.js'
    }
);
require('./mainAsy/a/a/a.js');
