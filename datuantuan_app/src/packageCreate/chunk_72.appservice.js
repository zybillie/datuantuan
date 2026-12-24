$gwx10_XC_70 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_70 || [];
        function gz$gwx10_XC_70_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团购服务承诺']);
                Z([3, 'list-container']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([1, 200]);
                Z([[7], [3, 'list']]);
                Z([3, 'dd']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'item']], [3, 'deliveryAddress']],
                            [[6], [[6], [[7], [3, 'item']], [3, 'deliveryAddress']], [3, 'provinceName']]
                        ],
                        [[6], [[7], [3, 'item']], [3, 'deliveryExpress']]
                    ],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'item']], [3, 'deliveryTimeType']],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'item']], [3, 'deliveryTimeType']],
                            [[6], [[7], [3, 'ExpressTypeEnum']], [3, 'None']]
                        ]
                    ]
                ]);
                Z([3, 'dl']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'deliveryTimeType']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'deliveryTimeType']],
                        [[6], [[7], [3, 'ExpressTypeEnum']], [3, 'None']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'deliveryAddress']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'deliveryAddress']], [3, 'provinceName']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'deliveryExpress']]);
                Z([[6], [[7], [3, 'item']], [3, 'afterSaleService']]);
                Z([[6], [[7], [3, 'item']], [3, 'otherInfo']]);
                Z([1, 138]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_70 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_70 = true;
        var x = ['./packageCreate/pages/servicePromiseList/servicePromiseList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_70_1();
            var oTIC = _n('r');
            _rz(z, oTIC, 'style', 0, e, s, gg);
            var xUIC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oTIC, xUIC);
            var oVIC = _n('v');
            _rz(z, oVIC, 'class', 2, e, s, gg);
            var fWIC = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'rootMargin', 4], [], e, s, gg);
            var cXIC = _v();
            _(fWIC, cXIC);
            var hYIC = function (c1IC, oZIC, o2IC, gg) {
                var a4IC = _n('v');
                _rz(z, a4IC, 'class', 9, c1IC, oZIC, gg);
                var t5IC = _v();
                _(a4IC, t5IC);
                if (_oz(z, 10, c1IC, oZIC, gg)) {
                    t5IC.wxVkey = 1;
                    var o8IC = _n('v');
                    _rz(z, o8IC, 'class', 11, c1IC, oZIC, gg);
                    var o0IC = _n('v');
                    var fAJC = _v();
                    _(o0IC, fAJC);
                    if (_oz(z, 12, c1IC, oZIC, gg)) {
                        fAJC.wxVkey = 1;
                    }
                    var cBJC = _v();
                    _(o0IC, cBJC);
                    if (_oz(z, 13, c1IC, oZIC, gg)) {
                        cBJC.wxVkey = 1;
                    }
                    fAJC.wxXCkey = 1;
                    cBJC.wxXCkey = 1;
                    _(o8IC, o0IC);
                    var x9IC = _v();
                    _(o8IC, x9IC);
                    if (_oz(z, 14, c1IC, oZIC, gg)) {
                        x9IC.wxVkey = 1;
                    }
                    x9IC.wxXCkey = 1;
                    _(t5IC, o8IC);
                }
                var e6IC = _v();
                _(a4IC, e6IC);
                if (_oz(z, 15, c1IC, oZIC, gg)) {
                    e6IC.wxVkey = 1;
                }
                var b7IC = _v();
                _(a4IC, b7IC);
                if (_oz(z, 16, c1IC, oZIC, gg)) {
                    b7IC.wxVkey = 1;
                }
                t5IC.wxXCkey = 1;
                e6IC.wxXCkey = 1;
                b7IC.wxXCkey = 1;
                _(o2IC, a4IC);
                return o2IC;
            };
            cXIC.wxXCkey = 2;
            _2z(z, 8, hYIC, e, s, gg, cXIC, 'item', 'index', '');
            _(oVIC, fWIC);
            var hCJC = _n('t');
            _rz(z, hCJC, 'deltaHeight', 17, e, s, gg);
            _(oVIC, hCJC);
            _(oTIC, oVIC);
            var oDJC = _n('t');
            _(oTIC, oDJC);
            var cEJC = _n('an');
            _rz(z, cEJC, 'id', 18, e, s, gg);
            _(oTIC, cEJC);
            _(r, oTIC);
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
                g = '$gwx10_XC_70';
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
    $gwx10_XC_70();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/servicePromiseList/servicePromiseList.wxml'] = [$gwx10_XC_70, './packageCreate/pages/servicePromiseList/servicePromiseList.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/servicePromiseList/servicePromiseList.wxml'] = $gwx10_XC_70('./packageCreate/pages/servicePromiseList/servicePromiseList.wxml');
}
__wxRoute = 'packageCreate/pages/servicePromiseList/servicePromiseList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/servicePromiseList/servicePromiseList.js';
define(
    'packageCreate/pages/servicePromiseList/servicePromiseList.js',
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

        var e = require('../../../@babel/runtime/a');
        var i = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var r = require('../../$/a5');
        var a = require('../../c');
        var d = require('../../$/ht');
        var l = require('../../$/hu');
        var o = require('../../$/k7');
        require('../../../n/bh/a');
        var n = (e, i) => {
            var t;
            var r;
            var a;
            var d;
            var l;
            var o;
            return (
                (null == e ? void 0 : e.afterSaleService) === (null == i ? void 0 : i.afterSaleService) &&
                (null == e ? void 0 : e.deliveryExpress) === (null == i ? void 0 : i.deliveryExpress) &&
                (null == e ? void 0 : e.deliveryTimeType) === (null == i ? void 0 : i.deliveryTimeType) &&
                (null == e ? void 0 : e.otherInfo) === (null == i ? void 0 : i.otherInfo) &&
                (null === (t = null == e ? void 0 : e.deliveryAddress) || void 0 === t ? void 0 : t.provinceId) ===
                    (null === (r = null == i ? void 0 : i.deliveryAddress) || void 0 === r ? void 0 : r.provinceId) &&
                (null === (a = null == e ? void 0 : e.deliveryAddress) || void 0 === a ? void 0 : a.cityId) ===
                    (null === (d = null == i ? void 0 : i.deliveryAddress) || void 0 === d ? void 0 : d.cityId) &&
                (null === (l = null == e ? void 0 : e.deliveryAddress) || void 0 === l ? void 0 : l.districtId) ===
                    (null === (o = null == i ? void 0 : i.deliveryAddress) || void 0 === o ? void 0 : o.districtId)
            );
        };
        function s(e, t) {
            return e.map((e) =>
                i(
                    i({}, e),
                    {},
                    {
                        isInUse: n(e, t),
                        serviceRichText: (0, o.g)(null == e ? void 0 : e.afterSaleService),
                        richText: (0, o.g)(null == e ? void 0 : e.otherInfo)
                    }
                )
            );
        }
        function v(t) {
            return t.reduce((t, r) => i(i({}, t), {}, e({}, r.promiseTemplateId, i({}, r))), {});
        }
        (0, r.p)({
            mixins: [t.gf],
            pageProperties: a.dK,
            data: {
                list: [],
                ExpressTypeEnum: d.E,
                ExpressTypeMap: l.E,
                hasMore: true,
                loadMoreError: false,
                isLoading: true
            },
            activeProjectTemplate: {},
            map: {},
            onLoad: function () {
                t.J.listen(8, (e) => {
                    this.activeProjectTemplate = e;
                });
                this.initData();
            },
            onUnload() {
                t.J.cancel(8);
            },
            pageNumber: 1,
            initData: (0, t._)(function () {
                var that = this;
                that.$showLoading();
                that.pageNumber = 1;
                return (0, t.f)(
                    (0, a.bk)({
                        pageNumber: that.pageNumber,
                        pageSize: 20
                    }),
                    function (i) {
                        var t = i.length > 0;
                        if (t) {
                            that.pageNumber++;
                        }
                        that.map = v(i);
                        var r = that.activeProjectTemplate;
                        that.setData({
                            list: s(i, r).filter((e) => !(0, a.bi)(e)),
                            hasMore: t,
                            isLoading: false
                        });
                        that.$hideLoading();
                    }
                );
            }),
            loadMore() {
                var { isLoading: e } = this;
                if (!e) {
                    this.setData({
                        isLoading: true
                    });
                    var t = this.activeProjectTemplate;
                    (0, a.bk)({
                        pageNumber: this.pageNumber,
                        pageSize: 20
                    })
                        .then((e) => {
                            var r = {
                                isLoading: false
                            };
                            if (e && e.length > 0) {
                                var { list: d } = this;
                                this.pageNumber++;
                                var l = s(e, t) || [];
                                this.map = i(i({}, this.map), v(e));
                                r.list = d.concat(l).filter((e) => !(0, a.bi)(e));
                                r.hasMore = true;
                            } else {
                                r.hasMore = false;
                            }
                            this.setData(r);
                        })
                        .catch(() => {
                            this.setData({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                }
            },
            edit(e) {
                var { id: i } = (0, t.g)(e);
                var { list: r } = this;
                t.J.trigger(6, {
                    promiseTemplate: this.map[i]
                });
                this.$addNextShowCallback(() => {
                    this.initData();
                });
                (0, t.O)({
                    url: t.L.addServicePromise,
                    params: {
                        index: r.length + 1,
                        id: i
                    }
                });
            },
            delete: (0, t._)(function (e) {
                var that = this;
                var { id: r } = (0, t.g)(e);
                return (0, t.f)(
                    that.$showModal({
                        isInPage: true,
                        title: '确定删除此服务承诺吗？',
                        content: ''
                    }),
                    function (e) {
                        return (0, t.D)(function () {
                            if (e.confirm) {
                                that.$showLoading();
                                return (0, t.f)((0, a.dL)(r), function (e) {
                                    if (e) {
                                        that.setData({
                                            list: that.list.filter((e) => (null == e ? void 0 : e.promiseTemplateId) !== r)
                                        });
                                        that.$hideLoading();
                                        that.$showToast({
                                            title: '删除成功'
                                        });
                                    }
                                    that.$hideLoading();
                                });
                            }
                        });
                    }
                );
            }),
            active(e) {
                var { id: i } = (0, t.g)(e);
                t.J.trigger(9, this.map[i]);
                (0, t.dy)();
            },
            create() {
                var { list: e } = this;
                this.$addNextShowCallback(() => {
                    this.initData();
                });
                (0, t.O)({
                    url: t.L.addServicePromise,
                    params: {
                        index: e.length + 1
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/servicePromiseList/servicePromiseList.js'
    }
);
require('./packageCreate/pages/servicePromiseList/servicePromiseList.js');
