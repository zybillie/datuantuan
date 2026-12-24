$gwx10_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_40 || [];
        function gz$gwx10_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '地区选择']);
                Z([3, 'd6i']);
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
                    [[6], [[7], [3, 'CheckStatus']], [3, 'DISABLED']]
                ]);
                Z([1, 32]);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'metaMap']], [[7], [3, 'metaId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'UNSELECT']]
                ]);
                Z(z[11]);
                Z([3, 'regionId']);
                Z([[6], [[6], [[7], [3, 'metaMap']], [[7], [3, 'metaId']]], [3, 'metaRegions']]);
                Z(z[5]);
                Z([3, 'dfq']);
                Z([3, 'handleTapRegion']);
                Z([3, 'r8']);
                Z(z[9]);
                Z([[7], [3, 'regionId']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'DISABLED']]
                ]);
                Z(z[11]);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'UNSELECT']]
                ]);
                Z(z[11]);
                Z([3, 'handleTapRegionName']);
                Z([3, 'dfr']);
                Z(z[9]);
                Z(z[21]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, '$gray']], [3, 'useMultiFreight']],
                    [
                        [2, '!'],
                        [[7], [3, 'noMultiFreight']]
                    ]
                ]);
                Z([3, 'dfs bcp']);
                Z([3, 'handleTapAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'disabledAll']]);
                Z(z[11]);
                Z([[7], [3, 'selectedAll']]);
                Z(z[11]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_40 = true;
        var x = ['./packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_40_1();
            var lMZB = _n('r');
            _rz(z, lMZB, 'style', 0, e, s, gg);
            var aNZB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lMZB, aNZB);
            var tOZB = _n('v');
            _rz(z, tOZB, 'class', 2, e, s, gg);
            var ePZB = _v();
            _(tOZB, ePZB);
            var bQZB = function (xSZB, oRZB, oTZB, gg) {
                var cVZB = _n('v');
                _rz(z, cVZB, 'class', 6, xSZB, oRZB, gg);
                var hWZB = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-meta-id', 2], [], xSZB, oRZB, gg);
                var oXZB = _mz(z, 'm', ['disabled', 10, 'height', 1, 'select', 2, 'width', 3], [], xSZB, oRZB, gg);
                _(hWZB, oXZB);
                _(cVZB, hWZB);
                var cYZB = _v();
                _(cVZB, cYZB);
                var oZZB = function (a2ZB, l1ZB, t3ZB, gg) {
                    var b5ZB = _n('v');
                    _rz(z, b5ZB, 'class', 17, a2ZB, l1ZB, gg);
                    var o6ZB = _mz(z, 'v', ['catch:tap', 18, 'class', 1, 'data-meta-id', 2, 'data-region-id', 3], [], a2ZB, l1ZB, gg);
                    var x7ZB = _mz(z, 'm', ['useNewTheme', -1, 'disabled', 22, 'height', 1, 'select', 2, 'width', 3], [], a2ZB, l1ZB, gg);
                    _(o6ZB, x7ZB);
                    _(b5ZB, o6ZB);
                    var o8ZB = _mz(z, 'v', ['catch:tap', 26, 'class', 1, 'data-meta-id', 2, 'data-region-id', 3], [], a2ZB, l1ZB, gg);
                    var f9ZB = _v();
                    _(o8ZB, f9ZB);
                    if (_oz(z, 30, a2ZB, l1ZB, gg)) {
                        f9ZB.wxVkey = 1;
                    }
                    f9ZB.wxXCkey = 1;
                    _(b5ZB, o8ZB);
                    _(t3ZB, b5ZB);
                    return t3ZB;
                };
                cYZB.wxXCkey = 4;
                _2z(z, 15, oZZB, xSZB, oRZB, gg, cYZB, 'regionId', 'index', '*this');
                _(oTZB, cVZB);
                return oTZB;
            };
            ePZB.wxXCkey = 4;
            _2z(z, 4, bQZB, e, s, gg, ePZB, 'metaId', 'index', '*this');
            var c0ZB = _n('t');
            _(tOZB, c0ZB);
            var hA1B = _n('v');
            _rz(z, hA1B, 'class', 31, e, s, gg);
            var oB1B = _mz(z, 'v', ['bindtap', 32, 'class', 1], [], e, s, gg);
            var cC1B = _mz(z, 'm', ['disabled', 34, 'height', 1, 'select', 2, 'width', 3], [], e, s, gg);
            _(oB1B, cC1B);
            _(hA1B, oB1B);
            var oD1B = _n('t');
            _(hA1B, oD1B);
            _(tOZB, hA1B);
            _(lMZB, tOZB);
            _(r, lMZB);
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
                g = '$gwx10_XC_40';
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
    $gwx10_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml'] = [
        $gwx10_XC_40,
        './packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml'] = $gwx10_XC_40('./packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml');
}
__wxRoute = 'packageCreate/pages/deliverManageLocation/deliverManageLocation';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/deliverManageLocation/deliverManageLocation.js';
define(
    'packageCreate/pages/deliverManageLocation/deliverManageLocation.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var i = require('../../$/a5');
        var a = require('../../$/hr');
        var s = require('../../$/hs');
        var n = require('../../$/hp');
        var r = require('../../$/hq');
        var c = require('../../c');
        var o = {
            UNSELECT: 1,
            SELECTED: 2,
            DISABLED: 3
        };
        var d = function (e) {
            if (void 0 === e) {
                e = [];
            }
            return e.every((e) => e.checkStatus === o.DISABLED) ? o.DISABLED : e.some((e) => e.checkStatus === o.SELECTED) ? o.SELECTED : o.UNSELECT;
        };
        var l = (e) => {
            var { nextSelect: t, region: i } = e;
            i.checkStatus = t ? o.SELECTED : o.UNSELECT;
            i.cityList = i.cityList.map((e) => (e.checkStatus === o.DISABLED || (e.checkStatus = t ? o.SELECTED : o.UNSELECT), e));
            return i;
        };
        (0, i.p)({
            selectedRegions: [],
            disabledRegions: [],
            pageProperties: c.cm,
            data: {
                CheckStatus: o,
                mode: 0,
                modeIndex: -1,
                $gray: {
                    gangaotai: false,
                    useMultiFreight: false
                },
                regionMap: {},
                metaMap: {},
                metaList: [],
                selectedAll: false,
                disabledAll: false,
                noMultiFreight: false
            },
            onLoad(e) {
                t.J.listen(77, (e) => {
                    var { mode: i, modeIndex: a, selectedRegions: s, disabledRegions: n, noMultiFreight: r, disableModify: c } = e;
                    this.selectedRegions = s;
                    this.disabledRegions = n;
                    this.disableModify = c;
                    this.setData({
                        mode: i,
                        modeIndex: a,
                        noMultiFreight: r
                    });
                    t.J.cancel(77);
                });
                this.initStatus();
            },
            onUnload() {
                t.J.cancel(77);
            },
            initStatus: (0, t._)(function () {
                var that = this;
                var { gangaotai: c } = that.$gray;
                var l = {};
                return (0, t.f)(t.dH.getRegionsData().catch(t.e), function () {
                    that.regionsDatas = t.dH.getRegions();
                    if (!that.regionsDatas) {
                        that.$showToast({
                            title: '获取地址失败，请稍后重试'
                        });
                        return void (0, t.dy)();
                    }
                    c || (that.regionsDatas = that.regionsDatas.filter((e) => r.B.indexOf(e.id) < 0));
                    that.regionsDatas.forEach((e) => {
                        e.cityNum = e.children.length;
                        l[e.id] = e;
                    });
                    that.setRelateCities(l);
                    var h = {};
                    that.metaRegions = (0, t.dB)(a.M);
                    c
                        ? (that.regions = (0, t.dB)(s.R))
                        : ((that.regions = (0, t.dB)(s.R).filter((e) => r.B.indexOf(e.regionId) < 0)),
                          n.B.forEach((e) => {
                              delete that.metaRegions[e];
                          }));
                    that.regions.forEach((t) => {
                        var a = e(
                            e({}, t),
                            {},
                            {
                                cityList: l[t.regionId].children.map((e) => {
                                    var t = o.UNSELECT;
                                    that.disabledCities.indexOf(e.id) >= 0 ? (t = o.DISABLED) : that.selectedCities.indexOf(e.id) >= 0 && (t = o.SELECTED);
                                    return {
                                        id: e.id,
                                        regionName: e.region_name,
                                        checkStatus: t
                                    };
                                }),
                                cityNum: l[t.regionId].cityNum
                            }
                        );
                        a.checkStatus = d(a.cityList);
                        h[t.regionId] = a;
                    });
                    var g = {};
                    Object.keys(that.metaRegions).forEach((e) => {
                        var t = o.UNSELECT;
                        var a = that.metaRegions[e].regions.filter((e) => h[e].checkStatus === o.SELECTED).length;
                        that.metaRegions[e].regions.filter((e) => h[e].checkStatus === o.DISABLED).length >= that.metaRegions[e].regions.length
                            ? (t = o.DISABLED)
                            : a > 0 && (t = o.SELECTED);
                        g[e] = {
                            metaId: that.metaRegions[e].id,
                            metaName: that.metaRegions[e].name,
                            metaRegions: that.metaRegions[e].regions,
                            checkStatus: t
                        };
                    });
                    that.setData(
                        {
                            regionMap: h,
                            metaMap: g,
                            metaList: Object.keys(that.metaRegions)
                        },
                        () => {
                            that.updateSelectAllStatus();
                        }
                    );
                });
            }),
            setRelateCities(e) {
                this.disabledCities = this.disabledRegions.reduce((t, i) => {
                    var a;
                    a = i.allSelect ? e[i.provinceId].children.map((e) => e.id) : i.cityIds;
                    return t.concat(a);
                }, []);
                this.selectedCities = this.selectedRegions.reduce((t, i) => {
                    var a;
                    a = i.allSelect ? e[i.provinceId].children.map((e) => e.id) : i.cityIds;
                    return t.concat(a);
                }, []);
            },
            handleTapMeta(e) {
                if (this.disableModify) {
                    this.$showToast({
                        title: '不可修改'
                    });
                } else {
                    var { metaId: i } = (0, t.g)(e);
                    var { regionMap: a, metaMap: s } = this;
                    if (s[i].checkStatus !== o.DISABLED) {
                        var n = s[i].checkStatus === o.SELECTED;
                        s[i].checkStatus = n ? o.UNSELECT : o.SELECTED;
                        s[i].metaRegions.forEach((e) => {
                            if (a[e].checkStatus !== o.DISABLED) {
                                a[e] = l({
                                    nextSelect: !n,
                                    region: a[e]
                                });
                            }
                        });
                        this.setData(
                            {
                                regionMap: a,
                                metaMap: s
                            },
                            () => {
                                this.updateSelectAllStatus();
                            }
                        );
                    }
                }
            },
            handleTapRegion(e) {
                if (this.disableModify) {
                    this.$showToast({
                        title: '不可修改'
                    });
                } else {
                    var { regionId: i, metaId: a } = (0, t.g)(e);
                    var { regionMap: s, metaMap: n } = this;
                    if (s[i].checkStatus !== o.DISABLED) {
                        var r = s[i].checkStatus === o.SELECTED;
                        s[i] = l({
                            nextSelect: !r,
                            region: s[i]
                        });
                        var c = n[a].metaRegions.filter((e) => s[e].checkStatus === o.SELECTED).length > 0;
                        n[a].checkStatus = c ? o.SELECTED : o.UNSELECT;
                        this.setData(
                            {
                                regionMap: s,
                                metaMap: n
                            },
                            () => {
                                this.updateSelectAllStatus();
                            }
                        );
                    }
                }
            },
            handleTapRegionName(e) {
                if (this.disableModify) {
                    this.$showToast({
                        title: '不可修改'
                    });
                } else {
                    var { noMultiFreight: i, $gray: a } = this;
                    var { useMultiFreight: s } = a;
                    if (s && !i) {
                        var { regionId: n, metaId: r } = (0, t.g)(e);
                        var { regionMap: c } = this;
                        this.$eventChannel.emitPromise(79, {
                            region: c[n]
                        });
                        this.$eventChannel.cancel(80);
                        this.$eventChannel.once(80, (e) => {
                            this.handleReceiveRegionCity(e, r);
                        });
                        (0, t.O)({
                            url: t.L.deliverManageCity
                        });
                    } else {
                        this.handleTapRegion(e);
                    }
                }
            },
            handleReceiveRegionCity(e, t) {
                var { region: i } = e;
                var { regionMap: a, metaMap: s } = this;
                i.checkStatus = d(i.cityList);
                a[i.regionId] = i;
                var n = s[t].metaRegions.filter((e) => a[e].checkStatus === o.SELECTED).length > 0;
                s[t].checkStatus = n ? o.SELECTED : o.UNSELECT;
                this.setData(
                    {
                        regionMap: a,
                        metaMap: s
                    },
                    () => {
                        this.updateSelectAllStatus();
                    }
                );
            },
            handleTapAll() {
                if (this.disableModify) {
                    this.$showToast({
                        title: '不可修改'
                    });
                } else {
                    var { regionMap: e, metaMap: t } = this;
                    var i = Object.keys(e).filter((t) => e[t].checkStatus === o.UNSELECT).length <= 0;
                    Object.keys(e).forEach((t) => {
                        if (e[t].checkStatus !== o.DISABLED) {
                            e[t] = l({
                                nextSelect: !i,
                                region: e[t]
                            });
                        }
                    });
                    Object.keys(t).forEach((e) => {
                        if (t[e].checkStatus !== o.DISABLED) {
                            t[e].checkStatus = i ? o.UNSELECT : o.SELECTED;
                        }
                    });
                    this.setData({
                        regionMap: e,
                        metaMap: t,
                        selectedAll: !i
                    });
                }
            },
            updateSelectAllStatus() {
                var { regionMap: e } = this;
                var t = Object.keys(e).map((t) => e[t]);
                this.setData({
                    disabledAll: t.filter((e) => e.checkStatus !== o.DISABLED).length <= 0,
                    selectedAll: t.filter((e) => e.checkStatus === o.UNSELECT).length <= 0
                });
            },
            handleSubmit() {
                if (this.disableModify) {
                    this.$showToast({
                        title: '不可修改'
                    });
                } else {
                    var e = [];
                    var { regionMap: i } = this;
                    Object.keys(i).forEach((t) => {
                        if (i[t].checkStatus === o.SELECTED) {
                            var a = i[t];
                            var s = a.cityList.filter((e) => e.checkStatus === o.SELECTED).map((e) => e.id);
                            var n = s.length === a.cityList.length;
                            var r = {
                                provinceId: a.regionId,
                                allSelect: n,
                                cityIds: n ? [] : s
                            };
                            e.push(r);
                        }
                    });
                    t.J.trigger(78, {
                        mode: this.mode,
                        modeIndex: this.modeIndex,
                        selectedRegions: e
                    });
                    (0, t.dy)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/deliverManageLocation/deliverManageLocation.js'
    }
);
require('./packageCreate/pages/deliverManageLocation/deliverManageLocation.js');
