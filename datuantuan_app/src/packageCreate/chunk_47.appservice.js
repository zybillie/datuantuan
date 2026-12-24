$gwx10_XC_42 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_42 || [];
        function gz$gwx10_XC_42_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'move']);
                Z([3, 'v2']);
                Z([[7], [3, 'content']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1;
        }
        function gz$gwx10_XC_42_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '编辑'],
                        [1, '创建']
                    ],
                    [3, '运费模板']
                ]);
                Z([3, 'b6p']);
                Z([3, 'aiy']);
                Z([[6], [[7], [3, 'shippingCostRegions']], [3, 'length']]);
                Z([[7], [3, 'freeShippingRegionsCount']]);
                Z([[7], [3, 'isEdit']]);
                Z([[7], [3, 'showDeleteConfirmDialog']]);
                Z([3, 'setDataBooleanChange']);
                Z(z[8]);
                Z([3, 'handleDeleteConfirmDialogConfirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'goodsCount']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, '该模板已用于'],
                            [[7], [3, 'goodsCount']]
                        ],
                        [1, '个商品；删除后，这些商品将默认包邮']
                    ],
                    [1, '']
                ]);
                Z([3, 'showDeleteConfirmDialog']);
                Z([3, '确定删除该运费模版吗？']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_42 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_42 = true;
        var x = ['./packageCreate/pages/deliverTemplateManage/a/a.wxml', './packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_42_1();
            var l71B = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var a81B = _mz(z, 'v', ['catchtap', 2, 'class', 1], [], e, s, gg);
            var t91B = _v();
            _(a81B, t91B);
            if (_oz(z, 4, e, s, gg)) {
                t91B.wxVkey = 1;
            }
            t91B.wxXCkey = 1;
            _(l71B, a81B);
            _(r, l71B);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_42_2();
            var bA2B = _n('r');
            _rz(z, bA2B, 'style', 0, e, s, gg);
            var xC2B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bA2B, xC2B);
            var oD2B = _n('v');
            _rz(z, oD2B, 'class', 2, e, s, gg);
            var cF2B = _n('v');
            _rz(z, cF2B, 'class', 3, e, s, gg);
            var hG2B = _v();
            _(cF2B, hG2B);
            if (_oz(z, 4, e, s, gg)) {
                hG2B.wxVkey = 1;
            }
            var oH2B = _v();
            _(cF2B, oH2B);
            if (_oz(z, 5, e, s, gg)) {
                oH2B.wxVkey = 1;
            }
            hG2B.wxXCkey = 1;
            oH2B.wxXCkey = 1;
            _(oD2B, cF2B);
            var fE2B = _v();
            _(oD2B, fE2B);
            if (_oz(z, 6, e, s, gg)) {
                fE2B.wxVkey = 1;
            }
            var cI2B = _n('t');
            _(oD2B, cI2B);
            fE2B.wxXCkey = 1;
            _(bA2B, oD2B);
            var oJ2B = _n('t');
            _(bA2B, oJ2B);
            var oB2B = _v();
            _(bA2B, oB2B);
            if (_oz(z, 7, e, s, gg)) {
                oB2B.wxVkey = 1;
                var lK2B = _mz(z, 'mj', ['bind:cancel', 8, 'bind:close', 1, 'bind:confirm', 2, 'content', 3, 'data-path', 4, 'title', 5], [], e, s, gg);
                _(oB2B, lK2B);
            }
            oB2B.wxXCkey = 1;
            oB2B.wxXCkey = 3;
            _(r, bA2B);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx10_XC_42';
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
    $gwx10_XC_42();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/a/a.wxml'] = [$gwx10_XC_42, './packageCreate/pages/deliverTemplateManage/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/a/a.wxml'] = $gwx10_XC_42('./packageCreate/pages/deliverTemplateManage/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml'] = [
        $gwx10_XC_42,
        './packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml'] = $gwx10_XC_42('./packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml');
}
__wxRoute = 'packageCreate/pages/deliverTemplateManage/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/deliverTemplateManage/a/a.js';
define(
    'packageCreate/pages/deliverTemplateManage/a/a.js',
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

        (0, require('../../../../c').p)({
            p: {
                title: [0, '提示'],
                cancelText: [0, '取消'],
                confirmText: [0, '确定'],
                content: [0, '']
            },
            m: {
                move() {},
                close() {
                    this.t('close');
                },
                cancel() {
                    this.t('cancel');
                },
                confirm() {
                    this.t('confirm');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/deliverTemplateManage/a/a.js'
    }
);
require('./packageCreate/pages/deliverTemplateManage/a/a.js');
__wxRoute = 'packageCreate/pages/deliverTemplateManage/deliverTemplateManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/deliverTemplateManage/deliverTemplateManage.js';
define(
    'packageCreate/pages/deliverTemplateManage/deliverTemplateManage.js',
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
        var t = require('../../../@babel/runtime/y');
        var n = require('../../../c');
        var a = require('../../$/a5');
        var s = require('../../c');
        var o = require('../../$/hs');
        var r = require('../../$/hq');
        var g = require('../../$/ai');
        var p = ['index', 'shippingCostRegions'];
        var l = ['index', 'shippingCostType'];
        var d = {
            regionList: [],
            freeShippingConditionRule: {
                freeShippingGoodsNumStandard: null,
                freeShippingPriceStandard: null
            },
            shippingRule: {
                isFixCost: true,
                basicShippingStandard: null,
                basicShippingCost: null,
                addShippingStandard: null,
                addShippingCost: null
            },
            rule: ''
        };
        var h = {
            shippingCostArea: 0,
            noShippingArea: 1,
            freeShippingArea: 2
        };
        (0, a.p)({
            mixins: [n.gl],
            pageProperties: s.cs,
            regions: [],
            regionMap: {},
            index: -1,
            locking: false,
            createMallTemplate: false,
            data: {
                LOCATION_SELECT_TYPE: h,
                $gray: {
                    gangaotai: false
                },
                isEdit: false,
                materialId: '',
                materialName: '',
                shippingCostType: null,
                shippingCostRegions: [(0, n.dB)(d)],
                noShippingRegions: [],
                freeShippingRegions: [],
                showDeleteConfirmDialog: false,
                goodsCount: ''
            },
            onLoad() {
                var { create_mall_template: e } = this.$query;
                this.createMallTemplate = !!e;
                this.regions = o.R;
                this.$gray.gangaotai || (this.regions = o.R.filter((e) => !r.B.includes(e.regionId)));
                this.initRegionMap();
                n.J.listen(81, (e) => {
                    var { index: n, shippingCostRegions: a = [] } = e;
                    var o = t(e, p);
                    this.index = n;
                    this.setData(
                        i(
                            i({}, o),
                            {},
                            {
                                shippingCostRegions: a.map((e) =>
                                    i(
                                        i({}, e),
                                        {},
                                        {
                                            rule: (0, s.ci)(e, o.shippingCostType)
                                        }
                                    )
                                ),
                                isEdit: true
                            }
                        ),
                        this.updateFreeShippingRegions
                    );
                });
                n.J.listen(84, (e) => {
                    var { index: n, shippingCostType: a } = e;
                    var o = t(e, l);
                    var { shippingCostRegions: r } = this;
                    r[n] = i(i({}, r[n]), o);
                    (0, s.ci)(r[n], a);
                    var g = {
                        shippingCostRegions: r
                    };
                    if (null !== a) {
                        g.shippingCostType = a;
                    }
                    this.setData(g);
                });
                n.J.listen(78, (e) => {
                    var { mode: i, modeIndex: t, selectedRegions: n } = e;
                    var { shippingCostRegions: a } = this;
                    if (i === h.shippingCostArea) {
                        a[t].regionList = n;
                        this.setData(
                            {
                                shippingCostRegions: a
                            },
                            this.updateFreeShippingRegions
                        );
                    } else {
                        if (i === h.noShippingArea) {
                            this.setData(
                                {
                                    noShippingRegions: n
                                },
                                this.updateFreeShippingRegions
                            );
                        }
                    }
                });
            },
            onUnload() {
                n.J.cancel(81);
                n.J.cancel(84);
                n.J.cancel(78);
            },
            initRegionMap: (0, n._)(function () {
                var that = this;
                var { gangaotai: i } = that.$gray;
                var t = {};
                return (0, n.o)(function () {
                    return (0, n.f)(n.dH.getRegionsData().catch(n.e), function () {
                        var a = n.dH.getRegions();
                        if (!a) {
                            that.$showToast({
                                title: '获取地址失败，请稍后重试'
                            });
                            return void (0, n.dy)();
                        }
                        i || (a = a.filter((e) => !r.B.includes(e.id)));
                        a.forEach((e) => {
                            t[e.id] = e;
                        });
                        that.regionMap = t;
                        var { shippingCostRegions: s = [], noShippingRegions: o = [] } = that;
                        if (o.length || s.some((e) => e && (e.regionList || []).length)) {
                            that.updateFreeShippingRegions();
                        }
                    });
                }, n.q);
            }),
            handleInput(i) {
                var { key: t, value: a = '' } = (0, n.g)(i);
                this.setData(e({}, t, a.trim()));
            },
            handleDeliverRuleAdd() {
                var { shippingCostRegions: e } = this;
                if (e.length >= 10) {
                    this.$showToast({
                        title: '最多添加10条运费规则'
                    });
                } else {
                    e.push((0, n.dB)(d)),
                        this.setData({
                            shippingCostRegions: e
                        });
                }
            },
            handleDeliverRuleRemove(e) {
                var { index: i } = (0, n.g)(e);
                var { shippingCostRegions: t } = this;
                t.splice(i, 1);
                this.setData(
                    {
                        shippingCostRegions: t
                    },
                    this.updateFreeShippingRegions
                );
            },
            handleSubmitTap: (0, n._)(function () {
                var that = this;
                if (!that.locking && that.validate()) {
                    if (Object.keys(that.regionMap).length) {
                        that.locking = true;
                        var { isEdit: t, materialId: a, materialName: o, shippingCostRegions: r = [], noShippingRegions: g, freeShippingRegions: p, shippingCostType: l } = that;
                        var d = {
                            materialName: o,
                            shippingCostRegions: r.map((e) => i(i({}, e), (0, s.cg)(e, l, true))),
                            noShippingRegions: g,
                            freeShippingRegions: p,
                            shippingCostType: l,
                            materialId: ''
                        };
                        if (t) {
                            d.materialId = a;
                        }
                        return (0, n.f)(that.saveMaterial(d), function (a) {
                            a
                                ? (n.J.trigger(
                                      82,
                                      i(
                                          i({}, d),
                                          {},
                                          {
                                              isEdit: t,
                                              index: that.index
                                          }
                                      )
                                  ),
                                  setTimeout(() => {
                                      that.locking = false;
                                      (0, n.dy)();
                                  }, 1500))
                                : (that.locking = false);
                        });
                    }
                    that.$showToast({
                        title: '省市区数据未加载完成，请稍后重试',
                        icon: 'none'
                    });
                }
            }),
            handleDeleteConfirmDialogConfirm: (0, n._)(function (e) {
                var that = this;
                if (!that.locking) {
                    that.locking = true;
                    var { materialId: t } = that;
                    return (0, n.f)(that.deleteMaterial(t), function (a) {
                        a
                            ? (n.J.trigger(82, {
                                  isDelete: true,
                                  materialId: t,
                                  index: that.index
                              }),
                              that.setDataBooleanChange(e),
                              setTimeout(() => {
                                  that.locking = false;
                                  (0, n.dy)();
                              }, 1500))
                            : (that.locking = false);
                    });
                }
            }),
            gotoManageDeliverRule(e) {
                var { index: t } = (0, n.g)(e);
                var { shippingCostType: a, shippingCostRegions: s, isEdit: o } = this;
                var r = i(
                    i(
                        {
                            index: t
                        },
                        s[t]
                    ),
                    {},
                    {
                        shippingCostType: a,
                        canSelectPieceOrWeight: false
                    }
                );
                (this.createMallTemplate && o) || s.some((e, i) => !(0, n.k)(e, 'shippingRule.isFixCost') && i !== t) || (r.canSelectPieceOrWeight = true);
                n.J.trigger(83, r);
                (0, n.O)({
                    url: n.L.deliverRuleManage
                });
            },
            gotoChooseArea(e) {
                var { type: i, index: t } = (0, n.g)(e);
                var { noShippingRegions: a, shippingCostRegions: s } = this;
                var o = {
                    mode: i,
                    modeIndex: -1,
                    selectedRegions: [],
                    disabledRegions: []
                };
                i === h.shippingCostArea
                    ? ((o.selectedRegions = s[t].regionList),
                      (o.disabledRegions = s
                          .filter((e, i) => e && i !== t)
                          .reduce((e, i) => e.concat(i.regionList || []), [])
                          .concat(a)),
                      (o.modeIndex = t))
                    : i === h.noShippingArea && ((o.selectedRegions = a), (o.disabledRegions = s.reduce((e, i) => e.concat(i.regionList || []), [])));
                n.J.trigger(77, o);
                (0, n.O)({
                    url: n.L.deliverManageLocation
                });
            },
            saveMaterial: (0, n._)(function (e) {
                var t;
                var a = false;
                var that = this;
                var { isEdit: r } = that;
                return (0, n.n)(
                    (0, n.o)(function () {
                        var p = (r ? '修改' : '创建') + '运费模板成功';
                        return (0, n.d)(
                            function () {
                                if (that.createMallTemplate) {
                                    var a = r ? s.ct : s.cu;
                                    var { materialName: l, shippingCostRegions: d, noShippingRegions: h, freeShippingRegions: c, shippingCostType: u, materialId: R } = e;
                                    var f = {
                                        shippingCostRegions: d,
                                        noShippingRegions: h,
                                        freeShippingRegions: c,
                                        shippingCostType: u || g.S.PIECE_CHARGE,
                                        templateId: R,
                                        templateName: l
                                    };
                                    return (0, n.f)(
                                        that
                                            .$baseRequest(
                                                i(
                                                    i({}, a),
                                                    {},
                                                    {
                                                        data: f
                                                    }
                                                )
                                            )
                                            .catch(n.e),
                                        function (e) {
                                            t = (e = e || {}).result;
                                            if (r) {
                                                p = '修改成功，关联商品已同步更新';
                                            }
                                        }
                                    );
                                }
                                var v = r ? s.cv : s.cw;
                                return (0, n.f)(
                                    that
                                        .$baseRequest(
                                            i(
                                                i({}, v),
                                                {},
                                                {
                                                    data: e
                                                }
                                            )
                                        )
                                        .catch(n.e),
                                    function (e) {
                                        var { result: i = {} } = e || {};
                                        t = i.materialOperateResult;
                                    }
                                );
                            },
                            function () {
                                if (t) {
                                    that.$showToast({
                                        title: p
                                    });
                                }
                                a = true;
                                return t;
                            }
                        );
                    }, n.q),
                    function (e) {
                        return !!a && e;
                    }
                );
            }),
            deleteMaterial: (0, n._)(function (e) {
                var t = false;
                var that = this;
                return (0, n.n)(
                    (0, n.o)(function () {
                        var o;
                        return (0, n.d)(
                            function () {
                                return that.createMallTemplate
                                    ? (0, n.f)(
                                          that.$baseRequest(
                                              i(
                                                  i({}, s.cx),
                                                  {},
                                                  {
                                                      data: {
                                                          template_id: e
                                                      }
                                                  }
                                              )
                                          ),
                                          function (e) {
                                              var { result: i = {} } = e || {};
                                              o = i.success;
                                              that.$showToast({
                                                  title: o ? '删除成功' : '删除失败，部分商品已置为默认包邮，请重新删除该运费模版'
                                              });
                                          }
                                      )
                                    : (0, n.f)(
                                          that.$baseRequest(
                                              i(
                                                  i({}, s.cy),
                                                  {},
                                                  {
                                                      data: {
                                                          material_id: e
                                                      }
                                                  }
                                              )
                                          ),
                                          function (e) {
                                              var { result: i = {} } = e || {};
                                              if ((o = i.materialOperateResult)) {
                                                  that.$showToast({
                                                      title: '删除成功'
                                                  });
                                              }
                                          }
                                      );
                            },
                            function () {
                                t = true;
                                return o;
                            }
                        );
                    }, n.q),
                    function (e) {
                        return !!t && e;
                    }
                );
            }),
            updateFreeShippingRegions() {
                var { shippingCostRegions: e, noShippingRegions: i } = this;
                var t = e.reduce(
                    (e, i) =>
                        i && i.regionList.length
                            ? ((e, i) => {
                                  var t = (0, n.dB)([...e, ...i]).reduce((e, i) => {
                                      if (e[i.provinceId]) {
                                          e[i.provinceId].allSelect = e[i.provinceId].allSelect || i.allSelect;
                                          var t = (e[i.provinceId].cityIds || []).concat(i.cityIds || []);
                                          e[i.provinceId].cityIds = Array.from(new Set(t));
                                      } else {
                                          e[i.provinceId] = i;
                                      }
                                      return e;
                                  }, {});
                                  return Object.values(t);
                              })(e, i.regionList)
                            : e,
                    (0, n.dB)(i)
                );
                var a = this.regions
                    .filter((e) => !t.find((i) => e.regionId === i.provinceId))
                    .map((e) => ({
                        provinceId: e.regionId,
                        allSelect: true
                    }));
                var s = t
                    .filter((e) => !e.allSelect)
                    .map((e) => {
                        var i = this.regionMap[e.provinceId];
                        var t = (null == i ? void 0 : i.children) || [];
                        return {
                            provinceId: e.provinceId,
                            allSelect: false,
                            cityIds: t.map((e) => e.id).filter((i) => !e.cityIds.includes(i))
                        };
                    })
                    .filter((e) => e.cityIds.length > 0);
                var o = a.concat(s);
                this.setData({
                    freeShippingRegions: o,
                    freeShippingRegionsCount: a.length
                });
            },
            validate() {
                var { materialName: e = '', shippingCostRegions: i = [] } = this;
                if (!e.trim()) {
                    this.$showToast({
                        title: '请输入模版名称',
                        icon: 'none'
                    });
                    return false;
                }
                if (e.trim().length > 40) {
                    this.$showToast({
                        title: '模版名称最多不超过40字',
                        icon: 'none'
                    });
                    return false;
                }
                for (var t = 0, n = i.length; t < n; t++) {
                    var { regionList: a = [], rule: s = '' } = i[t] || {};
                    if (!s) {
                        this.$showToast({
                            title: '请设置运费规则',
                            icon: 'none'
                        });
                        return false;
                    }
                    if (!a.length) {
                        this.$showToast({
                            title: '运费规则对应的省市不能为空',
                            icon: 'none'
                        });
                        return false;
                    }
                }
                return true;
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/deliverTemplateManage/deliverTemplateManage.js'
    }
);
require('./packageCreate/pages/deliverTemplateManage/deliverTemplateManage.js');
