$gwx3_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
        function gz$gwx3_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([
                    a,
                    [3, 'dd '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'bizToastData']], [3, 'length']],
                            [1, 1]
                        ],
                        [1, 'a45'],
                        [1, '']
                    ]
                ]);
                Z([3, 'wx/dc4d']);
                Z([3, 'gp']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'bizToastData']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'a48']);
                Z([3, '112']);
                Z([3, 'font-size: 20rpx; height: 28rpx;border-radius: 0 0 16rpx 16rpx;']);
                Z([3, 'position: absolute;']);
                Z([[6], [[6], [[7], [3, 'bizToastData']], [1, 0]], [3, 'avatar']]);
                Z([3, 'a49']);
                Z([3, 'tQ']);
                Z([3, 'btn']);
                Z([[6], [[7], [3, 'bizToastData']], [1, 0]]);
                Z([3, '8493699']);
                Z([[7], [3, 'bizToastData']]);
                Z([3, 'a5a']);
                Z(z[6]);
                Z([3, '84']);
                Z([3, 'font-size: 20rpx; height: 28rpx;border-radius: 0 0 14rpx 14rpx;']);
                Z(z[9]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z(z[11]);
                Z(z[12]);
                Z([3, 'a5b']);
                Z([[7], [3, 'item']]);
                Z(z[15]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_3 = true;
        var x = ['./mainAsy/a/z.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_3_1();
            var tM = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var eN = _n('v');
            _rz(z, eN, 'class', 2, e, s, gg);
            var oP = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(eN, oP);
            var bO = _v();
            _(eN, bO);
            if (_oz(z, 5, e, s, gg)) {
                bO.wxVkey = 1;
                var xQ = _n('v');
                _rz(z, xQ, 'class', 6, e, s, gg);
                var oR = _mz(z, 'bs', ['size', 7, 'statusStyle', 1, 'style', 2], [], e, s, gg);
                _(xQ, oR);
                var fS = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                _(xQ, fS);
                _(bO, xQ);
                var cT = _mz(z, 'v', ['bind:tap', 12, 'class', 1, 'data-live-info', 2], [], e, s, gg);
                var hU = _mz(z, 'e', ['useNew', -1, 'log', 15], [], e, s, gg);
                _(cT, hU);
                _(bO, cT);
            } else {
                bO.wxVkey = 2;
                var oV = _v();
                _(bO, oV);
                var cW = function (lY, oX, aZ, gg) {
                    var e2 = _n('v');
                    _rz(z, e2, 'class', 17, lY, oX, gg);
                    var b3 = _n('v');
                    _rz(z, b3, 'class', 18, lY, oX, gg);
                    var o4 = _mz(z, 'bs', ['size', 19, 'statusStyle', 1, 'style', 2], [], lY, oX, gg);
                    _(b3, o4);
                    var x5 = _mz(z, 'a', ['src', 22, 'vClass', 1], [], lY, oX, gg);
                    _(b3, x5);
                    _(e2, b3);
                    var o6 = _mz(z, 'v', ['bind:tap', 24, 'class', 1, 'data-live-info', 2], [], lY, oX, gg);
                    var f7 = _mz(z, 'e', ['useNew', -1, 'log', 27], [], lY, oX, gg);
                    _(o6, f7);
                    _(e2, o6);
                    _(aZ, e2);
                    return aZ;
                };
                oV.wxXCkey = 4;
                _2z(z, 16, cW, e, s, gg, oV, 'item', 'index', '');
            }
            bO.wxXCkey = 1;
            bO.wxXCkey = 3;
            bO.wxXCkey = 3;
            _(tM, eN);
            _(r, tM);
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
                g = '$gwx3_XC_3';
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
    $gwx3_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/z.wxml'] = [$gwx3_XC_3, './mainAsy/a/z.wxml'];
} else {
    __wxAppCode__['mainAsy/a/z.wxml'] = $gwx3_XC_3('./mainAsy/a/z.wxml');
}
__wxRoute = 'mainAsy/a/z';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/z.js';
define(
    'mainAsy/a/z.js',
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

        var e = require('../../c');
        require('../../n/bh/a');
        (0, e.p)({
            p: {
                bizToastData: [3, {}]
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                    this.$impr({
                        page_el_sn: 8493698
                    });
                }
            },
            d: {},
            m: {
                close() {
                    this.t('close');
                },
                tQ(i) {
                    this.close();
                    this.$click({
                        page_el_sn: 8493699
                    });
                    var { liveInfo: t } = (0, e.g)(i);
                    (0, e.O)({
                        url: e.L.liveRoom,
                        params: {
                            live_show_id: t.kttShowId,
                            live_extra_id: t.externalSourceId
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/z.js'
    }
);
require('./mainAsy/a/z.js');
