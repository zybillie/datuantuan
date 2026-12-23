$gwx6_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
        function gz$gwx6_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团购排列样式']);
                Z([3, 'style-page']);
                Z([3, 'hanldeStyle']);
                Z([3, 'aiy']);
                Z([[6], [[7], [3, 'LIST_STYLE']], [3, 'LEFT_RIGHT']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'listStyle']],
                    [[6], [[7], [3, 'LIST_STYLE']], [3, 'LEFT_RIGHT']]
                ]);
                Z([3, 'e_']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/7586']]]);
                Z(z[3]);
                Z(z[4]);
                Z([[6], [[7], [3, 'LIST_STYLE']], [3, 'UP_DOWN']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'listStyle']],
                    [[6], [[7], [3, 'LIST_STYLE']], [3, 'UP_DOWN']]
                ]);
                Z(z[7]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/3c49']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_4 = true;
        var x = ['./packageA/pages/groupArrayStyle/groupArrayStyle.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_4_1();
            var cTO = _n('r');
            _rz(z, cTO, 'style', 0, e, s, gg);
            var hUO = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cTO, hUO);
            var oVO = _n('v');
            _rz(z, oVO, 'class', 2, e, s, gg);
            var cWO = _mz(z, 'v', ['bindtap', 3, 'class', 1, 'data-type', 2], [], e, s, gg);
            var oXO = _n('m');
            _rz(z, oXO, 'select', 6, e, s, gg);
            _(cWO, oXO);
            var lYO = _mz(z, 'g', ['externalClass', 7, 'src', 1], [], e, s, gg);
            _(cWO, lYO);
            _(oVO, cWO);
            var aZO = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-type', 2], [], e, s, gg);
            var t1O = _n('m');
            _rz(z, t1O, 'select', 12, e, s, gg);
            _(aZO, t1O);
            var e2O = _mz(z, 'g', ['externalClass', 13, 'src', 1], [], e, s, gg);
            _(aZO, e2O);
            _(oVO, aZO);
            var b3O = _n('t');
            _(oVO, b3O);
            var o4O = _n('t');
            _(oVO, o4O);
            _(cTO, oVO);
            _(r, cTO);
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
                g = '$gwx6_XC_4';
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
    $gwx6_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/groupArrayStyle/groupArrayStyle.wxml'] = [$gwx6_XC_4, './packageA/pages/groupArrayStyle/groupArrayStyle.wxml'];
} else {
    __wxAppCode__['packageA/pages/groupArrayStyle/groupArrayStyle.wxml'] = $gwx6_XC_4('./packageA/pages/groupArrayStyle/groupArrayStyle.wxml');
}
__wxRoute = 'packageA/pages/groupArrayStyle/groupArrayStyle';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/groupArrayStyle/groupArrayStyle.js';
define(
    'packageA/pages/groupArrayStyle/groupArrayStyle.js',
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

        var t = require('../../../c');
        var e = require('../../$/a5');
        var a = require('../../c');
        (0, e.p)({
            pageProperties: a.G,
            data: {
                LIST_STYLE: a.L,
                listStyle: a.L.LEFT_RIGHT
            },
            onLoad() {
                this.$eventChannel.once(254, (t) => {
                    var { listStyle: e = 0 } = t;
                    this.setData({
                        listStyle: e
                    });
                });
            },
            hanldeStyle(e) {
                var { type: a } = (0, t.g)(e);
                this.setData({
                    listStyle: a
                });
            },
            handleSubmit() {
                var { listStyle: e } = this;
                this.$eventChannel.emitPromise(255, {
                    listStyle: e
                });
                (0, t.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageA/pages/groupArrayStyle/groupArrayStyle.js'
    }
);
require('./packageA/pages/groupArrayStyle/groupArrayStyle.js');
