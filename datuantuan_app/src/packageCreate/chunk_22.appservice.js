$gwx10_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_15 || [];
        function gz$gwx10_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'b69']);
                Z([3, 'ai1']);
                Z([[6], [[7], [3, 'shippingCostRegions']], [3, 'length']]);
                Z([[6], [[7], [3, 'freeShippingRegions']], [3, 'length']]);
                Z([[7], [3, 'isEdit']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isCreateOrEdit']]
                ]);
                Z([[7], [3, 'isNeedSave']]);
                Z([3, 'handleConfirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isCreateOrEdit']],
                    [1, '保存'],
                    [1, '确定']
                ]);
                Z([3, 'confirm']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_15 = true;
        var x = ['./packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_15_1();
            var oP4 = _n('r');
            _rz(z, oP4, 'style', 0, e, s, gg);
            var lQ4 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oP4, lQ4);
            var aR4 = _n('v');
            _rz(z, aR4, 'class', 2, e, s, gg);
            var eT4 = _n('v');
            _rz(z, eT4, 'class', 3, e, s, gg);
            var bU4 = _v();
            _(eT4, bU4);
            if (_oz(z, 4, e, s, gg)) {
                bU4.wxVkey = 1;
            }
            var oV4 = _v();
            _(eT4, oV4);
            if (_oz(z, 5, e, s, gg)) {
                oV4.wxVkey = 1;
            }
            bU4.wxXCkey = 1;
            oV4.wxXCkey = 1;
            _(aR4, eT4);
            var tS4 = _v();
            _(aR4, tS4);
            if (_oz(z, 6, e, s, gg)) {
                tS4.wxVkey = 1;
            } else if (_oz(z, 7, e, s, gg)) {
                tS4.wxVkey = 2;
                var xW4 = _v();
                _(tS4, xW4);
                if (_oz(z, 8, e, s, gg)) {
                    xW4.wxVkey = 1;
                }
                xW4.wxXCkey = 1;
            }
            var oX4 = _mz(z, 'hw', ['bindconfirm', 9, 'okText', 1, 'type', 2], [], e, s, gg);
            _(aR4, oX4);
            tS4.wxXCkey = 1;
            _(oP4, aR4);
            var fY4 = _n('an');
            _rz(z, fY4, 'id', 12, e, s, gg);
            _(oP4, fY4);
            _(r, oP4);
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
                g = '$gwx10_XC_15';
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
    $gwx10_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'] = [
        $gwx10_XC_15,
        './packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'] = $gwx10_XC_15(
        './packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'
    );
}
__wxRoute = 'packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.js';
define(
    'packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.js',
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

        var i = require('../../../c');
        var e = require('../../$/hs');
        var t = require('../../$/hq');
        var a = require('../../c');
        var s = {
            shippingCostArea: 1,
            noShippingArea: 2
        };
        var n = {
            regionList: [],
            shippingCostYuan: ''
        };
        (0, i.f_)({
            pageProperties: a.A,
            behaviors: [i.s, i.a],
            initProperties: {
                regions: e.R
            },
            data: {
                shippingCostRegions: [n],
                LOCATION_SELECT_TYPE: s,
                noShippingRegions: [],
                freeShippingRegions: [],
                isNeedSave: false,
                isCreateOrEdit: false,
                isEdit: false,
                materialId: '',
                materialName: '',
                $gray: {
                    gangaotai: false
                },
                materialNum: 0,
                isModifyChain: false,
                title: '设置运费'
            },
            methods: {
                onSign() {
                    var { material_id: i, is_create_new: a } = this.$query;
                    this.$gray.gangaotai || (this.regions = e.R.filter((i) => !t.B.includes(i.regionId)));
                    var s = !!i || !!a;
                    this.s({
                        isCreateOrEdit: s,
                        isEdit: !!i,
                        title: s ? (i ? '编辑运费模版' : '创建运费模版') : '设置运费'
                    });
                    s
                        ? i && this.FI(i)
                        : (this.$eventChannel.on(367, (i) => {
                              var { acgShippingCostTemplateInfo: e, isModify: t } = i;
                              this.s({
                                  isModifyChain: t
                              });
                              (null == e ? void 0 : e.fixedCostShippingRegions) ? this.FK(e) : this.FJ();
                          }),
                          this.queryAcgTemplateList());
                },
                queryAcgTemplateList: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/cet/list',
                                $c: true
                            })
                            .catch(i.e),
                        function (i) {
                            if (null == i ? void 0 : i.result) {
                                var { materialNum: t } = i.result;
                                that.s({
                                    materialNum: t
                                });
                            }
                        }
                    );
                }),
                FI: (0, i._)(function (e) {
                    var t;
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/cet/detail',
                                $c: true,
                                data: {
                                    material_id: e
                                }
                            })
                            .catch(i.e),
                        function (i) {
                            if (null === (t = null == i ? void 0 : i.result) || void 0 === t ? void 0 : t.material) {
                                that.FK(i.result.material);
                            }
                        }
                    );
                }),
                FJ: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/cet/default',
                                $c: true
                            })
                            .catch(i.e),
                        function (i) {
                            if (null == i ? void 0 : i.result) {
                                that.FK(i.result.material);
                            }
                        }
                    );
                }),
                FK(e) {
                    if (e) {
                        var { materialId: t, materialName: a, freeShippingRegions: s, noShippingRegions: n, fixedCostShippingRegions: r, isDefault: o } = e;
                        var p = (r || []).map((e) => {
                            var { shippingCost: t, regionIdList: a } = e;
                            var s = (a || []).map((i) => ({
                                provinceId: i,
                                allSelect: true
                            }));
                            return {
                                shippingCost: t,
                                shippingCostYuan: i.N.price(t, 100),
                                regionList: s
                            };
                        });
                        this.s({
                            materialId: t,
                            materialName: a,
                            isDefault: o,
                            freeShippingRegions: (s || []).map((i) => ({
                                provinceId: i,
                                allSelect: true
                            })),
                            noShippingRegions: (n || []).map((i) => ({
                                provinceId: i,
                                allSelect: true
                            })),
                            shippingCostRegions: p
                        });
                    }
                },
                gotoChooseArea(e) {
                    var { type: t, index: a } = (0, i.g)(e);
                    var { noShippingRegions: n, shippingCostRegions: r, isModifyChain: o } = this;
                    var p = {
                        selectedRegions: [],
                        disabledRegions: [],
                        noMultiFreight: true,
                        disableModify: false
                    };
                    t === s.shippingCostArea
                        ? ((p.selectedRegions = r[a].regionList),
                          (p.disabledRegions = r
                              .filter((i, e) => i && e !== a)
                              .reduce((i, e) => i.concat(e.regionList || []), [])
                              .concat(n)))
                        : t === s.noShippingArea && ((p.selectedRegions = n), (p.disabledRegions = r.reduce((i, e) => i.concat(e.regionList || []), [])), (p.disableModify = o));
                    i.J.cancel(77);
                    i.J.trigger(77, p);
                    i.J.cancel(78);
                    i.J.listen(78, (i) => {
                        var { selectedRegions: e } = i;
                        t === s.shippingCostArea
                            ? ((r[a].regionList = e),
                              this.s({
                                  shippingCostRegions: r
                              }))
                            : t === s.noShippingArea &&
                              this.s({
                                  noShippingRegions: e
                              });
                        this.updateFreeShippingRegions();
                    });
                    (0, i.O)({
                        url: i.L.deliverManageLocation
                    });
                },
                updateFreeShippingRegions() {
                    var { shippingCostRegions: i, noShippingRegions: e } = this;
                    var t = {};
                    i.forEach((i) => {
                        (i.regionList || []).forEach((i) => {
                            var { provinceId: e } = i;
                            t[e] = true;
                        });
                    });
                    e.forEach((i) => {
                        var { provinceId: e } = i;
                        t[e] = true;
                    });
                    var a = this.regions
                        .filter((i) => !t[i.regionId])
                        .map((i) => ({
                            provinceId: i.regionId,
                            allSelect: true
                        }));
                    this.s({
                        freeShippingRegions: a
                    });
                },
                handleDeliverRuleAdd() {
                    var { shippingCostRegions: e } = this;
                    e.length >= 10
                        ? this.$showToast({
                              title: '最多添加10条运费规则'
                          })
                        : (e.push((0, i.dB)(n)),
                          this.s({
                              shippingCostRegions: e
                          }));
                },
                handleDeliverRuleRemove(e) {
                    var { index: t } = (0, i.g)(e);
                    var { shippingCostRegions: a } = this;
                    a.splice(t, 1);
                    this.s({
                        shippingCostRegions: a
                    });
                    this.updateFreeShippingRegions();
                },
                FL: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that.$showModal({
                            title: '确定删除该运费模版吗？'
                        }),
                        function (t) {
                            if (t.confirm) {
                                that.$baseRequest({
                                    url: '/api/ktt_gateway/cet/delete',
                                    $c: true,
                                    data: {
                                        material_id: that.materialId
                                    }
                                })
                                    .then(
                                        (0, i._)(function () {
                                            return (0, i.f)(
                                                (0, i.aj)({
                                                    title: '删除成功'
                                                }),
                                                function () {
                                                    (0, i.dy)();
                                                }
                                            );
                                        })
                                    )
                                    .catch(i.e);
                            }
                        }
                    );
                }),
                FM() {
                    var { isModifyChain: e } = this;
                    e
                        ? this.$showToast({
                              title: '开团后不可更换运费模板'
                          })
                        : (this.$eventChannel.cancel(73),
                          this.$addNextShowCallback(() => {
                              this.$eventChannel.once(73, (i) => {
                                  var { materialId: e } = i;
                                  this.FI(e);
                              });
                              this.queryAcgTemplateList();
                          }),
                          (0, i.O)({
                              url: i.L.deliverManage,
                              params: {
                                  is_from_acg: 1
                              }
                          }));
                },
                FN() {
                    var { isNeedSave: i, materialNum: e } = this;
                    if (!i && e >= 10) {
                        this.s({
                            isNeedSave: false
                        });
                        return void this.$showToast({
                            title: '模版数量已达上限，最多10个'
                        });
                    }
                    this.s({
                        isNeedSave: !i
                    });
                },
                validateTemplate() {
                    var { materialName: e = '', shippingCostRegions: t = [], isNeedSave: a, isCreateOrEdit: s } = this;
                    var n = new i.bN();
                    if (a || s) {
                        n.add('required', e, '请输入模版名称');
                        n.add('maxLength', e, 40, '模版名称最多不超过40字');
                    }
                    for (var r = 0, o = t.length; r < o; r++) {
                        var { regionList: p, shippingCostYuan: g } = t[r] || {};
                        n.add('required', p.length, '请选择第' + (r + 1) + '个规则的省市');
                        n.add('required', g, '请输入第' + (r + 1) + '个规则的运费');
                        n.add('shouldBePrice', g, '请第' + (r + 1) + '个规则运费设置不正确');
                    }
                    var l = n.validate();
                    return (
                        !l ||
                        (this.$showToast({
                            title: l
                        }),
                        false)
                    );
                },
                handleConfirm: (0, i.bM)(
                    (0, i._)(function () {
                        var e = false;
                        var that = this;
                        if (that.validateTemplate()) {
                            var {
                                materialName: a,
                                freeShippingRegions: s,
                                noShippingRegions: n,
                                shippingCostRegions: r,
                                materialId: o,
                                isCreateOrEdit: p,
                                isNeedSave: g,
                                isEdit: l
                            } = that;
                            var d = {
                                materialName: a,
                                freeShippingRegions: s.map((i) => i.provinceId),
                                noShippingRegions: n.map((i) => i.provinceId),
                                fixedCostShippingRegions: r.map((i) => {
                                    var { shippingCostYuan: e, regionList: t } = i;
                                    return {
                                        shippingCost: Math.round(100 * parseFloat(e)),
                                        regionIdList: t.map((i) => i.provinceId)
                                    };
                                })
                            };
                            return (0, i.d)(
                                function () {
                                    if (p || g) {
                                        if (l) {
                                            Object.assign(d, {
                                                materialId: o
                                            });
                                        }
                                        var a = l ? '/api/ktt_gateway/cet/update' : '/api/ktt_gateway/cet/create';
                                        return (0, i.f)(
                                            that
                                                .$baseRequest({
                                                    url: a,
                                                    convertToCamel: true,
                                                    convertRequestToSnake: true,
                                                    data: d
                                                })
                                                .catch(i.e),
                                            function (t) {
                                                if (null == t ? void 0 : t.result) {
                                                    return (0, i.a8)(
                                                        (0, i.aj)({
                                                            title: '保存成功'
                                                        })
                                                    );
                                                }
                                                e = true;
                                            }
                                        );
                                    }
                                },
                                function (a) {
                                    if (e) {
                                        return a;
                                    }
                                    p ||
                                        that.$eventChannel.emitPromise(368, {
                                            templateInfo: d
                                        });
                                    (0, i.dy)();
                                }
                            );
                        }
                    })
                )
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.js'
    }
);
require('./packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.js');
