$gwx8_XC_109 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_109 || [];
        function gz$gwx8_XC_109_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_109_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_109_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_109_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '不配送地区']);
                Z([3, 'dfk']);
                Z([3, 'metaId']);
                Z([[7], [3, 'metaList']]);
                Z([3, '*this']);
                Z([3, 'dfm']);
                Z([3, 'handleTapMeta']);
                Z([3, 'dfn']);
                Z([[7], [3, 'metaId']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'metaMap']], [[7], [3, 'metaId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'SELECTED']]
                ]);
                Z([3, 'regionId']);
                Z([[6], [[6], [[7], [3, 'metaMap']], [[7], [3, 'metaId']]], [3, 'metaRegions']]);
                Z(z[5]);
                Z([3, 'handleTapRegion']);
                Z([3, 'r8']);
                Z(z[9]);
                Z([[7], [3, 'regionId']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'SELECTED']]
                ]);
                Z([[7], [3, 'noShippingText']]);
                Z([3, 'dfs bcp']);
                Z(z[19]);
                Z([3, 'handleTapAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'isSelectAll']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_109_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_109_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_109 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_109 = true;
        var x = ['./packageCenter/pages/settingNoShipping/settingNoShipping.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_109_1();
            var bU2C = _n('r');
            _rz(z, bU2C, 'style', 0, e, s, gg);
            var oV2C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bU2C, oV2C);
            var xW2C = _n('v');
            _rz(z, xW2C, 'class', 2, e, s, gg);
            var fY2C = _v();
            _(xW2C, fY2C);
            var cZ2C = function (o22C, h12C, c32C, gg) {
                var l52C = _n('v');
                _rz(z, l52C, 'class', 6, o22C, h12C, gg);
                var a62C = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-meta-id', 2], [], o22C, h12C, gg);
                var t72C = _n('m');
                _rz(z, t72C, 'select', 10, o22C, h12C, gg);
                _(a62C, t72C);
                _(l52C, a62C);
                var e82C = _v();
                _(l52C, e82C);
                var b92C = function (xA3C, o02C, oB3C, gg) {
                    var cD3C = _mz(z, 'v', ['bindtap', 14, 'class', 1, 'data-meta-id', 2, 'data-region-id', 3], [], xA3C, o02C, gg);
                    var hE3C = _n('m');
                    _rz(z, hE3C, 'select', 18, xA3C, o02C, gg);
                    _(cD3C, hE3C);
                    _(oB3C, cD3C);
                    return oB3C;
                };
                e82C.wxXCkey = 4;
                _2z(z, 12, b92C, o22C, h12C, gg, e82C, 'regionId', 'index', '*this');
                _(c32C, l52C);
                return c32C;
            };
            fY2C.wxXCkey = 4;
            _2z(z, 4, cZ2C, e, s, gg, fY2C, 'metaId', 'index', '*this');
            var oX2C = _v();
            _(xW2C, oX2C);
            if (_oz(z, 19, e, s, gg)) {
                oX2C.wxVkey = 1;
            }
            var oF3C = _n('t');
            _(xW2C, oF3C);
            var cG3C = _n('v');
            _rz(z, cG3C, 'class', 20, e, s, gg);
            var oH3C = _v();
            _(cG3C, oH3C);
            if (_oz(z, 21, e, s, gg)) {
                oH3C.wxVkey = 1;
            }
            var lI3C = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
            var aJ3C = _n('m');
            _rz(z, aJ3C, 'select', 24, e, s, gg);
            _(lI3C, aJ3C);
            _(cG3C, lI3C);
            var tK3C = _n('t');
            _(cG3C, tK3C);
            oH3C.wxXCkey = 1;
            _(xW2C, cG3C);
            oX2C.wxXCkey = 1;
            _(bU2C, xW2C);
            _(r, bU2C);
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
                g = '$gwx8_XC_109';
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
    $gwx8_XC_109();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/settingNoShipping/settingNoShipping.wxml'] = [$gwx8_XC_109, './packageCenter/pages/settingNoShipping/settingNoShipping.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/settingNoShipping/settingNoShipping.wxml'] = $gwx8_XC_109('./packageCenter/pages/settingNoShipping/settingNoShipping.wxml');
}
__wxRoute = 'packageCenter/pages/settingNoShipping/settingNoShipping';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/settingNoShipping/settingNoShipping.js';
define(
    'packageCenter/pages/settingNoShipping/settingNoShipping.js',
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
        var a = require('../../$/a5');
        var i = require('../../$/kq');
        var n = require('../../$/hr');
        var c = require('../../$/hs');
        var s = require('../../c');
        var E = {
            UNSELECT: 1,
            SELECTED: 2,
            DISABLED: 3
        };
        (0, a.p)({
            pageProperties: s.d6,
            data: {
                CheckStatus: E,
                metaMap: {},
                regionMap: {},
                cityMap: {},
                metaList: [],
                isSelectAll: false,
                isFold: true,
                noShippingCityIdList: [],
                noShippingText: ''
            },
            onLoad: (0, e._)(function () {
                var that = this;
                return (0, e.f)(
                    (0, i.g)({
                        data: {
                            settingGroup: 11
                        },
                        noErrorToast: true
                    }).catch(e.e),
                    function (a) {
                        var i = (0, e.k)(a, 'result.deliverySetting.nonDyRegion') || [];
                        that.initStatus(i);
                    }
                );
            }),
            togggleList() {
                this.setData({
                    isFold: !this.isFold
                });
            },
            updateStat() {
                var { cityMap: t, metaMap: e, metaList: a, regionMap: i } = this;
                var n = true;
                var c = [];
                var s = [];
                a.forEach((a) => {
                    e[a].metaRegions.forEach((e) => {
                        var a = t[e].children.filter((t) => t.checkStatus === E.SELECTED) || [];
                        s = s.concat(
                            a.map((t) => (t.selectedDistinctCount === t.children.length ? t.id : t.children.filter((t) => t.checkStatus === E.SELECTED).map((t) => t.id)))
                        );
                        var h = a.length === t[e].children.length;
                        h && t[e].children.length > 1
                            ? c.push('全' + i[e].regionName)
                            : a.length > 0 &&
                              c.push(
                                  i[e].regionName +
                                      '（' +
                                      a
                                          .map((t) =>
                                              t.selectedDistinctCount === t.children.length
                                                  ? '全' + t.region_name
                                                  : '' +
                                                    t.region_name +
                                                    t.children
                                                        .filter((t) => t.checkStatus === E.SELECTED)
                                                        .map((t) => t.region_name)
                                                        .join('、')
                                          )
                                          .join('，') +
                                      '）'
                              );
                        n = n && h;
                    });
                });
                var h = c.length > 0 ? '已选' + s.length + '个：' + c.join('、') : '';
                this.setData({
                    isSelectAll: n,
                    noShippingCityIdList: s.reduce((t, e) => t.concat(e), []),
                    noShippingText: h
                });
            },
            initStatus: (0, e._)(function (a) {
                if (void 0 === a) {
                    a = [];
                }
                var i = false;
                var that = this;
                var h = {};
                return (0, e.d)(
                    function () {
                        if (!that.regionsDatas) {
                            return (0, e.f)(e.dH.getRegionsData().catch(e.e), function (t) {
                                if (t && t.error_msg) {
                                    that.$showToast({
                                        title: t.error_msg
                                    });
                                }
                                that.regionsDatas = e.dH.getRegions();
                                that.regionsDatas ||
                                    (that.$showToast({
                                        title: '获取地址失败，请稍后重试'
                                    }),
                                    (0, e.dy)(),
                                    (i = true));
                            });
                        }
                    },
                    function (r) {
                        if (i) {
                            return r;
                        }
                        that.regionsDatas.forEach((t) => {
                            t.children.forEach((t) => {
                                a.indexOf(t.id) >= 0
                                    ? ((t.selectedDistinctCount = t.children.length),
                                      (t.checkStatus = E.SELECTED),
                                      t.children.forEach((e) => {
                                          e.checkStatus = t.checkStatus = E.SELECTED;
                                      }))
                                    : ((t.selectedDistinctCount = 0),
                                      t.children.forEach((e) => {
                                          if (a.indexOf(e.id) >= 0) {
                                              e.checkStatus = t.checkStatus = E.SELECTED;
                                              t.selectedDistinctCount += 1;
                                          }
                                      }),
                                      (t.checkStatus = t.selectedDistinctCount > 0 ? E.SELECTED : E.UNSELECT));
                            });
                            h[t.id] = t;
                        });
                        var o = {};
                        that.regions = (0, e.dB)(c.R);
                        that.regions.forEach((e) => {
                            var a = h[e.regionId].children.filter((t) => t.checkStatus === E.SELECTED).length;
                            o[e.regionId] = t(
                                t({}, e),
                                {},
                                {
                                    selectedCityCount: a,
                                    checkStatus: a > 0 ? E.SELECTED : E.UNSELECT
                                }
                            );
                        });
                        var S = {};
                        that.metaRegions = (0, e.dB)(n.M);
                        Object.keys(that.metaRegions).forEach((t) => {
                            var e = that.metaRegions[t].regions.filter((t) => o[t].checkStatus === E.SELECTED).length;
                            S[t] = {
                                metaId: that.metaRegions[t].id,
                                metaName: that.metaRegions[t].name,
                                metaRegions: that.metaRegions[t].regions,
                                checkStatus: e > 0 ? E.SELECTED : E.UNSELECT
                            };
                        });
                        that.setData(
                            {
                                regionMap: o,
                                metaMap: S,
                                cityMap: h,
                                metaList: Object.keys(that.metaRegions)
                            },
                            that.updateStat
                        );
                    }
                );
            }),
            handleTapMeta(t) {
                var { metaId: a } = (0, e.g)(t);
                var { cityMap: i, regionMap: n, metaMap: c } = this;
                var s = c[a].checkStatus === E.SELECTED;
                c[a].metaRegions.forEach((t) => {
                    i[t].children.forEach((t) => {
                        t.checkStatus = s ? E.UNSELECT : E.SELECTED;
                        t.selectedDistinctCount = s ? 0 : t.children.length;
                        t.children.forEach((t) => {
                            t.checkStatus = s ? E.UNSELECT : E.SELECTED;
                        });
                    });
                    n[t].selectedCityCount = s ? 0 : i[t].children.length;
                    n[t].checkStatus = s ? E.UNSELECT : E.SELECTED;
                });
                c[a].checkStatus = s ? E.UNSELECT : E.SELECTED;
                this.setData(
                    {
                        cityMap: i,
                        regionMap: n,
                        metaMap: c
                    },
                    this.updateStat
                );
            },
            handleTapRegionDetail(t) {
                var { metaId: a, regionId: i } = (0, e.g)(t);
                var { cityMap: n, regionMap: c, metaMap: s } = this;
                this.$eventChannel.clear(259);
                this.$eventChannel.on(259, (t) => {
                    n[i].children = t;
                    var e = t.filter((t) => t.checkStatus === E.SELECTED).length;
                    c[i].selectedCityCount = e;
                    c[i].checkStatus = e > 0 ? E.SELECTED : E.UNSELECT;
                    s[a].checkStatus = s[a].metaRegions.some((t) => c[t].checkStatus === E.SELECTED) ? E.SELECTED : E.UNSELECT;
                    this.setData(
                        {
                            cityMap: n,
                            regionMap: c,
                            metaMap: s
                        },
                        this.updateStat
                    );
                });
                this.$eventChannel.emitPromise(258, n[i]);
                (0, e.O)({
                    url: e.L.settingNoShippingCity
                });
            },
            handleTapRegion(t) {
                var { metaId: a, regionId: i } = (0, e.g)(t);
                var { cityMap: n, regionMap: c, metaMap: s } = this;
                var h = c[i].checkStatus === E.SELECTED;
                n[i].children.forEach((t) => {
                    t.checkStatus = h ? E.UNSELECT : E.SELECTED;
                    t.selectedDistinctCount = h ? 0 : t.children.length;
                    t.children.forEach((t) => {
                        t.checkStatus = h ? E.UNSELECT : E.SELECTED;
                    });
                });
                c[i].selectedCityCount = h ? 0 : n[i].children.length;
                c[i].checkStatus = h ? E.UNSELECT : E.SELECTED;
                s[a].checkStatus = s[a].metaRegions.some((t) => c[t].checkStatus === E.SELECTED) ? E.SELECTED : E.UNSELECT;
                this.setData(
                    {
                        metaMap: s,
                        regionMap: c,
                        cityMap: n
                    },
                    this.updateStat
                );
            },
            handleTapAll() {
                var { isSelectAll: t } = this;
                var { cityMap: e, regionMap: a, metaMap: i, metaList: n } = this;
                n.forEach((n) => {
                    i[n].metaRegions.forEach((i) => {
                        e[i].children.forEach((e) => {
                            e.checkStatus = t ? E.UNSELECT : E.SELECTED;
                            e.selectedDistinctCount = t ? 0 : e.children.length;
                            e.children.forEach((e) => {
                                e.checkStatus = t ? E.UNSELECT : E.SELECTED;
                            });
                        });
                        a[i].selectedCityCount = t ? 0 : e[i].children.length;
                        a[i].checkStatus = t ? E.UNSELECT : E.SELECTED;
                    });
                    i[n].checkStatus = t ? E.UNSELECT : E.SELECTED;
                });
                this.setData(
                    {
                        cityMap: e,
                        regionMap: a,
                        metaMap: i
                    },
                    this.updateStat
                );
            },
            handleSubmit: (0, e._)(function () {
                var that = this;
                var { noShippingCityIdList: i } = that;
                var n = [];
                i.forEach((t) => {
                    n.includes(t) || n.push(t);
                });
                return (0, e.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, s.d7),
                                {},
                                {
                                    data: {
                                        city_list: n
                                    }
                                }
                            )
                        )
                        .catch(e.e),
                    function (t) {
                        if ((0, e.k)(t, 'result.editResult')) {
                            that.$showToast({
                                title: '设置成功'
                            });
                            (0, e.dy)();
                        }
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/settingNoShipping/settingNoShipping.js'
    }
);
require('./packageCenter/pages/settingNoShipping/settingNoShipping.js');
