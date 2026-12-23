$gwx3_XC_33 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_33 || [];
        function gz$gwx3_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'act']);
                Z([3, 'a43']);
                Z([3, 'wx/3f45']);
                Z([3, 'apx']);
                Z([3, 'aw2']);
                Z([[6], [[7], [3, 'list']], [3, 'length']]);
                Z([3, 't']);
                Z([
                    [2, '<'],
                    [[7], [3, 'prizeCnt']],
                    [1, 4]
                ]);
                Z([
                    [2, '>='],
                    [[7], [3, 'prizeCnt']],
                    [1, 4]
                ]);
                Z([[7], [3, 'prizeInfoList']]);
                Z([3, 'index']);
                Z([3, 'a77']);
                Z([3, 'wx/a261']);
                Z([3, 'left']);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z([3, 'a79']);
                Z([3, 'wx/ca20']);
                Z(z[14]);
                Z([3, 'handleConfirm']);
                Z([3, 'wx/b841']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_33 = true;
        var x = ['./mainAsy/a/br.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_33_1();
            var xGK = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oHK = _n('v');
            _rz(z, oHK, 'class', 2, e, s, gg);
            var fIK = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(oHK, fIK);
            var cJK = _mz(z, 'v', ['class', 5, 'style', 1], [], e, s, gg);
            var hKK = _n('text');
            _rz(z, hKK, 'class', 7, e, s, gg);
            var oLK = _v();
            _(hKK, oLK);
            if (_oz(z, 8, e, s, gg)) {
                oLK.wxVkey = 1;
            }
            var cMK = _v();
            _(hKK, cMK);
            if (_oz(z, 9, e, s, gg)) {
                cMK.wxVkey = 1;
            }
            oLK.wxXCkey = 1;
            cMK.wxXCkey = 1;
            _(cJK, hKK);
            var oNK = _v();
            _(cJK, oNK);
            var lOK = function (tQK, aPK, eRK, gg) {
                var oTK = _n('v');
                _rz(z, oTK, 'class', 12, tQK, aPK, gg);
                var xUK = _mz(z, 'a', ['src', 13, 'vClass', 1], [], tQK, aPK, gg);
                _(oTK, xUK);
                var oVK = _mz(z, 'a', ['src', 15, 'vClass', 1], [], tQK, aPK, gg);
                _(oTK, oVK);
                var fWK = _mz(z, 'a', ['src', 17, 'vClass', 1], [], tQK, aPK, gg);
                _(oTK, fWK);
                _(eRK, oTK);
                return eRK;
            };
            oNK.wxXCkey = 4;
            _2z(z, 10, lOK, e, s, gg, oNK, 'item', 'index', 'index');
            var cXK = _mz(z, 'a', ['bindtap', 19, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(cJK, cXK);
            _(oHK, cJK);
            _(xGK, oHK);
            _(r, xGK);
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
                g = '$gwx3_XC_33';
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
    $gwx3_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/br.wxml'] = [$gwx3_XC_33, './mainAsy/a/br.wxml'];
} else {
    __wxAppCode__['mainAsy/a/br.wxml'] = $gwx3_XC_33('./mainAsy/a/br.wxml');
}
__wxRoute = 'mainAsy/a/br';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/br.js';
define(
    'mainAsy/a/br.js',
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
                bizToastData: [3, {}]
            },
            d: {
                prizeInfoList: [],
                contentClass: '',
                prizeCnt: ''
            },
            lifetimes: {
                attached() {
                    var a = (0, t.k)(this, 'bizToastData.prizeInfoList') || [];
                    var e = (0, t.k)(this, 'bizToastData.prizeCnt') || '';
                    this.s({
                        prizeCnt: e,
                        prizeInfoList: a,
                        contentClass: 'contentClass' + (a.length || 1)
                    });
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                handleConfirm() {
                    this.t('close');
                    (0, t.O)({
                        url: t.L.areaRankLabelSet
                    });
                },
                handleClose() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/br.js'
    }
);
require('./mainAsy/a/br.js');
