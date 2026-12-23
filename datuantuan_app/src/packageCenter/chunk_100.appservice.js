$gwx8_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_3 || [];
        function gz$gwx8_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '不配送地区']);
                Z([3, 'dfx']);
                Z([[7], [3, 'cityIdList']]);
                Z([3, 'index']);
                Z([3, 'handleTapCity']);
                Z([3, 'r8']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'cityMap']], [[7], [3, 'item']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'SELECTED']]
                ]);
                Z([3, 'dfs bcp']);
                Z([3, 'handleTapAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'isSelectAll']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_3 = true;
        var x = ['./packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_3_1();
            var oR3 = _n('r');
            _rz(z, oR3, 'style', 0, e, s, gg);
            var fS3 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oR3, fS3);
            var cT3 = _n('v');
            _rz(z, cT3, 'class', 2, e, s, gg);
            var hU3 = _v();
            _(cT3, hU3);
            var oV3 = function (oX3, cW3, lY3, gg) {
                var t13 = _mz(z, 'v', ['bindtap', 5, 'class', 1, 'data-city-id', 2], [], oX3, cW3, gg);
                var e23 = _n('m');
                _rz(z, e23, 'select', 8, oX3, cW3, gg);
                _(t13, e23);
                _(lY3, t13);
                return lY3;
            };
            hU3.wxXCkey = 4;
            _2z(z, 3, oV3, e, s, gg, hU3, 'item', 'index', 'index');
            var b33 = _n('t');
            _(cT3, b33);
            var o43 = _n('v');
            _rz(z, o43, 'class', 9, e, s, gg);
            var x53 = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
            var o63 = _n('m');
            _rz(z, o63, 'select', 12, e, s, gg);
            _(x53, o63);
            _(o43, x53);
            var f73 = _n('t');
            _(o43, f73);
            _(cT3, o43);
            _(oR3, cT3);
            _(r, oR3);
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
                g = '$gwx8_XC_3';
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
    $gwx8_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml'] = [$gwx8_XC_3, './packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml'] = $gwx8_XC_3('./packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml');
}
__wxRoute = 'packageCenter/pages/settingNoShippingCity/settingNoShippingCity';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/settingNoShippingCity/settingNoShippingCity.js';
define(
    'packageCenter/pages/settingNoShippingCity/settingNoShippingCity.js',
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
        var i = require('../../c');
        var c = {
            UNSELECT: 1,
            SELECTED: 2,
            DISABLED: 3
        };
        (0, e.p)({
            pageProperties: i.d8,
            data: {
                CheckStatus: c,
                cityMap: {},
                provinceName: '',
                selectedCityCount: 0,
                cityIdList: [],
                isSelectAll: false
            },
            onLoad: (0, t._)(function () {
                var that = this;
                that.$eventChannel.on(258, (t) => {
                    var i = {};
                    var a = [];
                    var l = 0;
                    t.children.forEach((t) => {
                        if (t.checkStatus === c.SELECTED) {
                            l += 1;
                        }
                        t.selectedDistinctCount = t.children.filter((t) => t.checkStatus === c.SELECTED).length;
                        i[t.id] = t;
                        a.push(t.id);
                    });
                    that.setData({
                        provinceName: t.region_name,
                        cityIdList: a,
                        cityMap: i,
                        selectedCityCount: l,
                        isSelectAll: a.length === l
                    });
                });
                return (0, t.f)();
            }),
            handleTapCity(e) {
                var { cityId: i } = (0, t.g)(e);
                var { cityIdList: a, cityMap: l } = this;
                var n = l[i].checkStatus === c.SELECTED;
                l[i].children.forEach((t) => {
                    t.checkStatus = n ? c.UNSELECT : c.SELECTED;
                });
                l[i].selectedDistinctCount = n ? 0 : l[i].children.length;
                l[i].checkStatus = n ? c.UNSELECT : c.SELECTED;
                var s = a.filter((t) => l[t].checkStatus === c.SELECTED).length;
                this.setData({
                    cityMap: l,
                    selectedCityCount: s,
                    isSelectAll: s === a.length
                });
            },
            handleTapCityDetail(e) {
                var { cityId: i } = (0, t.g)(e);
                var { cityIdList: a, cityMap: l } = this;
                this.$eventChannel.clear(261);
                this.$eventChannel.on(261, (t) => {
                    l[i].children = t;
                    var e = t.filter((t) => t.checkStatus === c.SELECTED).length;
                    l[i].selectedDistinctCount = e;
                    l[i].checkStatus = e > 0 ? c.SELECTED : c.UNSELECT;
                    var n = a.filter((t) => l[t].checkStatus === c.SELECTED).length;
                    this.setData({
                        cityMap: l,
                        selectedCityCount: n,
                        isSelectAll: n === a.length
                    });
                });
                this.$eventChannel.emitPromise(260, l[i]);
                (0, t.O)({
                    url: t.L.settingNoShippingDistinct
                });
            },
            handleTapAll() {
                var { cityIdList: t, cityMap: e, isSelectAll: i } = this;
                t.forEach((t) => {
                    e[t].checkStatus = i ? c.UNSELECT : c.SELECTED;
                    e[t].selectedDistinctCount = i ? 0 : e[t].children.length;
                    e[t].children.forEach((t) => {
                        t.checkStatus = i ? c.UNSELECT : c.SELECTED;
                    });
                });
                this.setData({
                    cityMap: e,
                    selectedCityCount: i ? 0 : t.length,
                    isSelectAll: !i
                });
            },
            handleSubmit() {
                var { cityIdList: e, cityMap: i } = this;
                var c = e.map((t) => i[t]);
                this.$eventChannel.emit(259, c);
                (0, t.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/settingNoShippingCity/settingNoShippingCity.js'
    }
);
require('./packageCenter/pages/settingNoShippingCity/settingNoShippingCity.js');
