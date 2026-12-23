$gwx3_XC_23 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_23 || [];
        function gz$gwx3_XC_23_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>='],
                        [[7], [3, 'loadedNum']],
                        [1, 2]
                    ],
                    [1, ''],
                    [1, 'display: none']
                ]);
                Z([3, 't0']);
                Z([3, 'handleTap']);
                Z([3, 'aia']);
                Z([[7], [3, 'showClose']]);
                Z([[6], [[7], [3, 'frontFixedParam']], [3, 'bgUrl']]);
                Z([3, 'tV']);
                Z([3, 'widthFix']);
                Z(z[6]);
                Z([3, 'a5z']);
                Z([[7], [3, 'contentUrl']]);
                Z(z[7]);
                Z([[6], [[7], [3, 'frontFixedParam']], [3, 'contentStyle']]);
                Z(z[11]);
                Z([3, 'a50']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_23 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_23 = true;
        var x = ['./mainAsy/a/bh.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_23_1();
            var oPH = _mz(z, 'c', ['showClose', 0, 'style', 1], [], e, s, gg);
            var xQH = _mz(z, 'v', ['bind:longpress', 2, 'bindtap', 1, 'class', 2], [], e, s, gg);
            var oRH = _v();
            _(xQH, oRH);
            if (_oz(z, 5, e, s, gg)) {
                oRH.wxVkey = 1;
            }
            var fSH = _v();
            _(xQH, fSH);
            if (_oz(z, 6, e, s, gg)) {
                fSH.wxVkey = 1;
                var hUH = _mz(z, 'a', ['showMenuByLongpress', -1, 'bind:imgLoadFinish', 7, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                _(fSH, hUH);
            }
            var cTH = _v();
            _(xQH, cTH);
            if (_oz(z, 11, e, s, gg)) {
                cTH.wxVkey = 1;
                var oVH = _mz(z, 'a', ['showMenuByLongpress', -1, 'bind:imgLoadFinish', 12, 'externalStyle', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                _(cTH, oVH);
            }
            oRH.wxXCkey = 1;
            fSH.wxXCkey = 1;
            fSH.wxXCkey = 3;
            cTH.wxXCkey = 1;
            cTH.wxXCkey = 3;
            _(oPH, xQH);
            _(r, oPH);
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
                g = '$gwx3_XC_23';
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
    $gwx3_XC_23();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bh.wxml'] = [$gwx3_XC_23, './mainAsy/a/bh.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bh.wxml'] = $gwx3_XC_23('./mainAsy/a/bh.wxml');
}
__wxRoute = 'mainAsy/a/bh';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bh.js';
define(
    'mainAsy/a/bh.js',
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

        var t = require('../../c');
        require('../../n/bh/a');
        (0, t.p)({
            p: {
                contentUrl: [0, ''],
                frontFixedParam: [
                    3,
                    {
                        contentStyle: '',
                        bgUrl: '',
                        jumpUrl: '',
                        pageElSn: '',
                        op: []
                    }
                ],
                showClose: [2, true]
            },
            d: {
                loadedNum: 0
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                    var a = (0, t.k)(this, 'frontFixedParam.pageElSn');
                    if (a) {
                        this.$impr({
                            page_el_sn: a
                        });
                    }
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                tZ(a) {
                    var e = (0, t.k)(this, 'frontFixedParam.op') || [];
                    var i = (0, t.k)(this, 'frontFixedParam.pageElSn');
                    if (i && e.includes(a)) {
                        this.$click({
                            page_el_sn: i
                        });
                    }
                },
                handleTap() {
                    var a = (0, t.k)(this, 'frontFixedParam.jumpUrl');
                    this.tZ('click');
                    if (a) {
                        (0, t.O)({
                            url: a
                        });
                    }
                    this.close();
                },
                tV() {
                    var { loadedNum: t } = this;
                    this.s({
                        loadedNum: t + 1
                    });
                },
                t0() {
                    this.tZ('longpress');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bh.js'
    }
);
require('./mainAsy/a/bh.js');
