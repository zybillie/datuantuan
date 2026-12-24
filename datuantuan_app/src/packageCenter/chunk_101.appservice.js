$gwx8_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_4 || [];
        function gz$gwx8_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '不配送地区']);
                Z([3, 'df4']);
                Z([[7], [3, 'distinctIdList']]);
                Z([3, 'index']);
                Z([3, 'handleTapDistinct']);
                Z([3, 'df5']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'distinctMap']], [[7], [3, 'item']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'SELECTED']]
                ]);
                Z([3, 'dfs bcp']);
                Z([3, 'handleTapAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'isSelectAll']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_4 = true;
        var x = ['./packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_4_1();
            var h93 = _n('r');
            _rz(z, h93, 'style', 0, e, s, gg);
            var o03 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(h93, o03);
            var cA4 = _n('v');
            _rz(z, cA4, 'class', 2, e, s, gg);
            var oB4 = _v();
            _(cA4, oB4);
            var lC4 = function (tE4, aD4, eF4, gg) {
                var oH4 = _mz(z, 'v', ['bindtap', 5, 'class', 1, 'data-distinct-id', 2], [], tE4, aD4, gg);
                var xI4 = _n('m');
                _rz(z, xI4, 'select', 8, tE4, aD4, gg);
                _(oH4, xI4);
                _(eF4, oH4);
                return eF4;
            };
            oB4.wxXCkey = 4;
            _2z(z, 3, lC4, e, s, gg, oB4, 'item', 'index', 'index');
            var oJ4 = _n('t');
            _(cA4, oJ4);
            var fK4 = _n('v');
            _rz(z, fK4, 'class', 9, e, s, gg);
            var cL4 = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
            var hM4 = _n('m');
            _rz(z, hM4, 'select', 12, e, s, gg);
            _(cL4, hM4);
            _(fK4, cL4);
            var oN4 = _n('t');
            _(fK4, oN4);
            _(cA4, fK4);
            _(h93, cA4);
            _(r, h93);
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
                g = '$gwx8_XC_4';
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
    $gwx8_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'] = [
        $gwx8_XC_4,
        './packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'] = $gwx8_XC_4(
        './packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'
    );
}
__wxRoute = 'packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.js';
define(
    'packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.js',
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
        var i = require('../../$/a5');
        var e = require('../../c');
        var s = {
            UNSELECT: 1,
            SELECTED: 2,
            DISABLED: 3
        };
        (0, i.p)({
            pageProperties: e.d8,
            data: {
                CheckStatus: s,
                distinctMap: {},
                provinceName: '',
                selectedDistinctCount: 0,
                distinctIdList: [],
                isSelectAll: false
            },
            onLoad: (0, t._)(function () {
                var that = this;
                that.$eventChannel.on(260, (t) => {
                    var e = {};
                    var a = [];
                    var c = 0;
                    t.children.forEach((t) => {
                        if (t.checkStatus === s.SELECTED) {
                            c += 1;
                        }
                        e[t.id] = t;
                        a.push(t.id);
                    });
                    that.setData({
                        cityName: t.region_name,
                        distinctIdList: a,
                        distinctMap: e,
                        selectedDistinctCount: c,
                        isSelectAll: a.length === c
                    });
                });
                return (0, t.f)();
            }),
            handleTapDistinct(i) {
                var { distinctId: e } = (0, t.g)(i);
                var { distinctIdList: a, distinctMap: c } = this;
                var n = c[e].checkStatus === s.SELECTED;
                c[e].checkStatus = n ? s.UNSELECT : s.SELECTED;
                var d = a.filter((t) => c[t].checkStatus === s.SELECTED).length;
                this.setData({
                    distinctMap: c,
                    selectedDistinctCount: d,
                    isSelectAll: d === a.length
                });
            },
            handleTapAll() {
                var { distinctIdList: t, distinctMap: i, isSelectAll: e } = this;
                t.forEach((t) => {
                    i[t].checkStatus = e ? s.UNSELECT : s.SELECTED;
                });
                this.setData({
                    distinctMap: i,
                    selectedDistinctCount: e ? 0 : t.length,
                    isSelectAll: !e
                });
            },
            handleSubmit() {
                var { distinctIdList: i, distinctMap: e } = this;
                var s = i.map((t) => e[t]);
                this.$eventChannel.emit(261, s);
                (0, t.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.js'
    }
);
require('./packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.js');
