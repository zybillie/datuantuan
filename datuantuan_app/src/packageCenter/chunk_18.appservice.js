$gwx8_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_20 || [];
        function gz$gwx8_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClick']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_20 = true;
        var x = ['./packageCenter/$/mj.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_20_1();
            var lWIB = _n('v');
            _rz(z, lWIB, 'bindtap', 0, e, s, gg);
            var aXIB = _n('slot');
            _(lWIB, aXIB);
            _(r, lWIB);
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
                g = '$gwx8_XC_20';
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
    $gwx8_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/mj.wxml'] = [$gwx8_XC_20, './packageCenter/$/mj.wxml'];
} else {
    __wxAppCode__['packageCenter/$/mj.wxml'] = $gwx8_XC_20('./packageCenter/$/mj.wxml');
}
__wxRoute = 'packageCenter/$/mj';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/mj.js';
define(
    'packageCenter/$/mj.js',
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

        Object.defineProperty(exports, '__esModule', {
            value: true
        });
        exports.addressPicker = void 0;
        var e = require('../../@babel/runtime/w');
        var i = require('../../c');
        var r = (e) => {
            var { id: i, region_name: r } = e;
            return {
                regionId: i,
                regionName: r
            };
        };
        function t(e) {
            return 'number' == typeof e;
        }
        exports.addressPicker = (0, i.p)({
            b: ['wx://form-field'],
            p: {
                show: [2, false],
                disabled: [2, false]
            },
            d: {
                provinces: [],
                cities: [],
                districts: [],
                show: false,
                regionsData: {},
                editValue: [0, 0, 0]
            },
            lifetimes: {
                attached: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(i.dH.getRegionsData().catch(i.e), function (t) {
                        if ((t = t || {}).error_msg) {
                            that.$showToast({
                                title: t.error_msg,
                                icon: 'none'
                            });
                        }
                        var n = i.dH.getRegions();
                        var { map: s, connections: a } = ((e) => {
                            var i = {};
                            var t = {};
                            if (Array.isArray(e)) {
                                e.map((e) =>
                                    (function e(n, s) {
                                        if (n) {
                                            var { id: a, children: d } = n;
                                            i[a] || (i[a] = r(n));
                                            if ('number' == typeof s) {
                                                t[s] || (t[s] = {});
                                                t[s][a] = 1;
                                            }
                                            if (Array.isArray(d)) {
                                                d.map((i) => e(i, a));
                                            }
                                        }
                                    })(e)
                                );
                            }
                            return {
                                map: i,
                                connections: t
                            };
                        })(n);
                        that.addressMap = s;
                        that.addressConnections = a;
                        that.regionsData = n;
                        that.o3();
                    });
                }),
                detached: function () {}
            },
            addressMap: {},
            addressConnections: {},
            regionsData: [],
            m: {
                o3() {
                    var { regionsData: e } = this;
                    var i = (null == e ? void 0 : e.map(r)) || [];
                    var t = this.o5();
                    var n = this.o6();
                    this.s({
                        provinces: i,
                        cities: t,
                        districts: n,
                        editValue: this.o4(i, t, n)
                    });
                },
                o4(e, r, n) {
                    var { value: s } = this;
                    var { regionsData: a } = this;
                    return Array.isArray(s) && 3 === s.length
                        ? s.map((i, t) =>
                              0 === t
                                  ? e.findIndex((e) => {
                                        var { regionId: r } = e;
                                        return r === i;
                                    })
                                  : 1 === t
                                  ? r.findIndex((e) => {
                                        var { regionId: r } = e;
                                        return r === i;
                                    })
                                  : 2 === t
                                  ? n.findIndex((e) => {
                                        var { regionId: r } = e;
                                        return r === i;
                                    })
                                  : void 0
                          )
                        : s && t(s.provinceId) && t(s.cityId) && t(s.districtId)
                        ? [
                              e.findIndex((e) => {
                                  var { regionId: i } = e;
                                  return i === s.provinceId;
                              }),
                              r.findIndex((e) => {
                                  var { regionId: i } = e;
                                  return i === s.cityId;
                              }),
                              n.findIndex((e) => {
                                  var { regionId: i } = e;
                                  return i === s.districtId;
                              })
                          ]
                        : [
                              e.findIndex((e) => {
                                  var { regionId: r } = e;
                                  return r === (0, i.k)(a, '0.id');
                              }),
                              r.findIndex((e) => {
                                  var { regionId: r } = e;
                                  return r === (0, i.k)(a, '0.children.0.id');
                              }),
                              n.findIndex((e) => {
                                  var { regionId: r } = e;
                                  return r === (0, i.k)(a, '0.children.0.children.0.id');
                              })
                          ];
                },
                o5() {
                    var { value: e } = this;
                    var { regionsData: n } = this;
                    return Array.isArray(e) && 'number' == typeof e[0] ? this.o9(e[0]) : e && t(e.provinceId) ? this.o9(e.provinceId) : ((0, i.k)(n, '0.children') || []).map(r);
                },
                o6() {
                    var { value: e } = this;
                    var { regionsData: n } = this;
                    if (Array.isArray(e) && 'number' == typeof e[1]) {
                        return this.o9(e[1]);
                    }
                    if (Array.isArray(e) && 'number' == typeof e[0]) {
                        var s = Object.keys(this.addressConnections[e[0]])[0];
                        return this.o9(s);
                    }
                    if (e && t(e.cityId)) {
                        return this.o9(e.cityId);
                    }
                    if (e && t(e.provinceId)) {
                        var a = Object.keys(this.addressConnections[e.provinceId])[0];
                        return this.o9(a);
                    }
                    return ((0, i.k)(n, '0.children.0.children') || []).map(r);
                },
                onChange() {
                    var { editValue: i, provinces: r, cities: t, districts: n } = this;
                    var s = i.reduce(
                        (i, s, a) =>
                            0 === a
                                ? e(
                                      e({}, i),
                                      {},
                                      {
                                          provinceId: r[s].regionId,
                                          provinceName: r[s].regionName
                                      }
                                  )
                                : 1 === a
                                ? e(
                                      e({}, i),
                                      {},
                                      {
                                          cityId: t[s].regionId,
                                          cityName: t[s].regionName
                                      }
                                  )
                                : 2 === a
                                ? e(
                                      e({}, i),
                                      {},
                                      {
                                          districtId: n[s].regionId,
                                          districtName: n[s].regionName
                                      }
                                  )
                                : void 0,
                        {}
                    );
                    this.s({
                        show: false,
                        value: s
                    });
                    this.t('change', {
                        value: s
                    });
                },
                o7() {
                    this.s({
                        show: false
                    });
                },
                o8(e) {
                    var {
                        detail: { value: i }
                    } = e;
                    var { editValue: r } = this;
                    var { provinces: t, cities: n } = this;
                    if (i[0] !== r[0]) {
                        var s = this.o9(t[i[0]].regionId);
                        var a = this.o9(s[0].regionId);
                        this.s({
                            editValue: [i[0], 0, 0],
                            cities: s,
                            districts: a
                        });
                    } else if (i[1] !== r[1]) {
                        var d = this.o9(n[i[1]].regionId);
                        this.s({
                            editValue: [i[0], i[1], 0],
                            districts: d
                        });
                    } else {
                        this.s({
                            editValue: i
                        });
                    }
                },
                handleClick() {
                    var { show: e, disabled: i } = this;
                    i ||
                        e ||
                        (this.o3(),
                        this.s({
                            show: true
                        }));
                },
                o9(e) {
                    return Object.keys(this.addressConnections[e] || {}).map((e) => this.addressMap[e]);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/mj.js'
    }
);
require('./packageCenter/$/mj.js');
