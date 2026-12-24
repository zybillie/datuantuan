$gwx10_XC_41 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_41 || [];
        function gz$gwx10_XC_41_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '运费规则']);
                Z([3, 'b6p']);
                Z([3, 'ctr']);
                Z([3, 'handleDeliverTypeDisabled']);
                Z([3, 'handleDeliverTypeSelect']);
                Z([[7], [3, 'disabledType']]);
                Z([[7], [3, 'deliverTypeList']]);
                Z([3, 'd6l']);
                Z([[7], [3, 'deliverType']]);
                Z([3, 'dd']);
                Z([
                    [2, '==='],
                    [[7], [3, 'deliverType']],
                    [[6], [[7], [3, 'DELIVER_FIXED_CHARGE']], [3, 'value']]
                ]);
                Z([3, 'handleInput']);
                Z(z[12]);
                Z([3, 'v5 a47']);
                Z([3, 'fixedCost']);
                Z([3, 'an6']);
                Z([3, '元']);
                Z([3, 'digit']);
                Z([[7], [3, 'fixedCost']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'deliverType']],
                    [[6], [[7], [3, 'DELIVER_PIECE_CHARGE']], [3, 'value']]
                ]);
                Z([[9], [[9], [[9], [[10], [[7], [3, 'pieceData']]], [[8], 'prePath', [1, 'pieceData']]], [[8], 'inputType', [1, 'number']]], [[8], 'suffixText', [1, '件']]]);
                Z([3, 'MultiInputs']);
                Z([
                    [2, '==='],
                    [[7], [3, 'deliverType']],
                    [[6], [[7], [3, 'DELIVER_WEIGHT_CHARGE']], [3, 'value']]
                ]);
                Z([[9], [[9], [[9], [[10], [[7], [3, 'weightData']]], [[8], 'prePath', [1, 'weightData']]], [[8], 'inputType', [1, 'digit']]], [[8], 'suffixText', [1, 'kg']]]);
                Z(z[22]);
                Z([[7], [3, 'enableFree']]);
                Z(z[3]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'deliverType']],
                    [[6], [[7], [3, 'DELIVER_WEIGHT_CHARGE']], [3, 'value']]
                ]);
                Z([3, 'handleFreeTypeSelect']);
                Z([[7], [3, 'freeTypeList']]);
                Z(z[8]);
                Z([[7], [3, 'freeType']]);
                Z([3, 'd6o']);
                Z([
                    [2, '==='],
                    [[7], [3, 'freeType']],
                    [[6], [[7], [3, 'DELIVER_FREE_COUNT']], [3, 'value']]
                ]);
                Z(z[12]);
                Z(z[12]);
                Z([3, 'v5 ah0']);
                Z([3, 'freeShippingGoodsNumStandard']);
                Z([3, '件']);
                Z([3, 'number']);
                Z([[7], [3, 'freeShippingGoodsNumStandard']]);
                Z(z[12]);
                Z(z[12]);
                Z(z[37]);
                Z([3, 'freeShippingPriceStandard']);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([[7], [3, 'freeShippingPriceStandard']]);
                Z(z[22]);
                Z([3, 'd6n']);
                Z(z[12]);
                Z(z[12]);
                Z(z[37]);
                Z([a, [[7], [3, 'prePath']], [3, '.basicShippingStandard']]);
                Z([[7], [3, 'suffixText']]);
                Z([[7], [3, 'inputType']]);
                Z([[7], [3, 'basicShippingStandard']]);
                Z(z[12]);
                Z(z[12]);
                Z(z[37]);
                Z([a, z[55][1], [3, '.basicShippingCost']]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([[7], [3, 'basicShippingCost']]);
                Z(z[51]);
                Z(z[12]);
                Z(z[12]);
                Z(z[37]);
                Z([a, z[55][1], [3, '.addShippingStandard']]);
                Z(z[56]);
                Z(z[57]);
                Z([[7], [3, 'addShippingStandard']]);
                Z(z[12]);
                Z(z[12]);
                Z(z[37]);
                Z([a, z[55][1], [3, '.addShippingCost']]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([[7], [3, 'addShippingCost']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_41 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_41 = true;
        var x = ['./packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['MultiInputs'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_41_1();
            var b = x[0] + ':MultiInputs';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 51, e, s, gg);
                var xC = _mz(z, 'mi', ['bind:blur', 52, 'bind:input', 1, 'class', 2, 'data-key', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(oB, xC);
                var oD = _mz(z, 'mi', ['bind:blur', 59, 'bind:input', 1, 'class', 2, 'data-key', 3, 'inputClass', 4, 'suffixText', 5, 'type', 6, 'value', 7], [], e, s, gg);
                _(oB, oD);
                _(r, oB);
                var fE = _n('v');
                _rz(z, fE, 'class', 67, e, s, gg);
                var cF = _mz(z, 'mi', ['bind:blur', 68, 'bind:input', 1, 'class', 2, 'data-key', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(fE, cF);
                var hG = _mz(z, 'mi', ['bind:blur', 75, 'bind:input', 1, 'class', 2, 'data-key', 3, 'inputClass', 4, 'suffixText', 5, 'type', 6, 'value', 7], [], e, s, gg);
                _(fE, hG);
                _(r, fE);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_41_1();
            var aF1B = _n('r');
            _rz(z, aF1B, 'style', 0, e, s, gg);
            var tG1B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aF1B, tG1B);
            var eH1B = _n('v');
            _rz(z, eH1B, 'class', 2, e, s, gg);
            var oJ1B = _n('v');
            _rz(z, oJ1B, 'class', 3, e, s, gg);
            var xK1B = _mz(z, 'mh', ['bind:disabled', 4, 'bind:select', 1, 'disableItem', 2, 'items', 3, 'radioClass', 4, 'value', 5], [], e, s, gg);
            _(oJ1B, xK1B);
            var oL1B = _n('v');
            _rz(z, oL1B, 'class', 10, e, s, gg);
            var fM1B = _v();
            _(oL1B, fM1B);
            if (_oz(z, 11, e, s, gg)) {
                fM1B.wxVkey = 1;
                var cN1B = _mz(z, 'mi', ['bind:blur', 12, 'bind:input', 1, 'class', 2, 'data-key', 3, 'inputClass', 4, 'suffixText', 5, 'type', 6, 'value', 7], [], e, s, gg);
                _(fM1B, cN1B);
            } else if (_oz(z, 20, e, s, gg)) {
                fM1B.wxVkey = 2;
                var hO1B = _v();
                _(fM1B, hO1B);
                var oP1B = _oz(z, 22, e, s, gg);
                var cQ1B = _gd(x[0], oP1B, e_, d_);
                if (cQ1B) {
                    var oR1B = _1z(z, 21, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    hO1B.wxXCkey = 3;
                    cQ1B(oR1B, oR1B, hO1B, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(oP1B, x[0], 3, 716);
                }
            } else if (_oz(z, 23, e, s, gg)) {
                fM1B.wxVkey = 3;
                var lS1B = _v();
                _(fM1B, lS1B);
                var aT1B = _oz(z, 25, e, s, gg);
                var tU1B = _gd(x[0], aT1B, e_, d_);
                if (tU1B) {
                    var eV1B = _1z(z, 24, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    lS1B.wxXCkey = 3;
                    tU1B(eV1B, eV1B, lS1B, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(aT1B, x[0], 3, 909);
                }
            }
            fM1B.wxXCkey = 1;
            fM1B.wxXCkey = 3;
            _(oJ1B, oL1B);
            _(eH1B, oJ1B);
            var bI1B = _v();
            _(eH1B, bI1B);
            if (_oz(z, 26, e, s, gg)) {
                bI1B.wxVkey = 1;
                var bW1B = _n('v');
                _rz(z, bW1B, 'class', 27, e, s, gg);
                var oX1B = _v();
                _(bW1B, oX1B);
                if (_oz(z, 28, e, s, gg)) {
                    oX1B.wxVkey = 1;
                    var xY1B = _mz(z, 'mh', ['bind:select', 29, 'items', 1, 'radioClass', 2, 'value', 3], [], e, s, gg);
                    _(oX1B, xY1B);
                }
                var oZ1B = _n('v');
                _rz(z, oZ1B, 'class', 33, e, s, gg);
                var f11B = _v();
                _(oZ1B, f11B);
                if (_oz(z, 34, e, s, gg)) {
                    f11B.wxVkey = 1;
                    var c21B = _mz(z, 'mi', ['bind:blur', 35, 'bind:input', 1, 'class', 2, 'data-key', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(f11B, c21B);
                } else {
                    f11B.wxVkey = 2;
                    var h31B = _mz(z, 'mi', ['bind:blur', 42, 'bind:input', 1, 'class', 2, 'data-key', 3, 'inputClass', 4, 'suffixText', 5, 'type', 6, 'value', 7], [], e, s, gg);
                    _(f11B, h31B);
                }
                f11B.wxXCkey = 1;
                f11B.wxXCkey = 3;
                f11B.wxXCkey = 3;
                _(bW1B, oZ1B);
                oX1B.wxXCkey = 1;
                oX1B.wxXCkey = 3;
                _(bI1B, bW1B);
            }
            var o41B = _n('t');
            _(eH1B, o41B);
            bI1B.wxXCkey = 1;
            bI1B.wxXCkey = 3;
            _(aF1B, eH1B);
            var c51B = _n('t');
            _(aF1B, c51B);
            _(r, aF1B);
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
                g = '$gwx10_XC_41';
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
    $gwx10_XC_41();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'] = [$gwx10_XC_41, './packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'] = $gwx10_XC_41('./packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml');
}
__wxRoute = 'packageCreate/pages/deliverRuleManage/deliverRuleManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/deliverRuleManage/deliverRuleManage.js';
define(
    'packageCreate/pages/deliverRuleManage/deliverRuleManage.js',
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
        var i = require('../../../c');
        var a = require('../../$/a5');
        require('../../../n/bh/a');
        var p = require('../../$/ai');
        var n = require('../../c');
        var d = {
            value: 0,
            label: '固定运费'
        };
        var t = {
            value: 1,
            label: '按件计费',
            shippingCostType: p.S.PIECE_CHARGE
        };
        var r = {
            value: 2,
            label: '按重量计费',
            shippingCostType: p.S.WEIGHT_CHARGE
        };
        var l = {
            value: 0,
            label: '满足件数'
        };
        var s = {
            value: 1,
            label: '满足金额'
        };
        (0, a.p)({
            pageProperties: n.cn,
            index: -1,
            data: {
                DELIVER_FIXED_CHARGE: d,
                DELIVER_PIECE_CHARGE: t,
                DELIVER_WEIGHT_CHARGE: r,
                DELIVER_FREE_COUNT: l,
                DELIVER_FREE_AMOUNT: s,
                deliverTypeList: [d, t, r],
                deliverType: d.value,
                disabledType: null,
                fixedCost: null,
                pieceData: {
                    basicShippingStandard: null,
                    basicShippingCost: null,
                    addShippingStandard: null,
                    addShippingCost: null
                },
                weightData: {
                    basicShippingStandard: null,
                    basicShippingCost: null,
                    addShippingStandard: null,
                    addShippingCost: null
                },
                enableFree: false,
                freeTypeList: [l, s],
                freeType: l.value,
                freeShippingGoodsNumStandard: null,
                freeShippingPriceStandard: null
            },
            onLoad: (0, i._)(function () {
                var that = this;
                i.J.listen(83, (i) => {
                    var { index: a, shippingCostType: p = null, shippingRule: n = {}, freeShippingConditionRule: S = {}, canSelectPieceOrWeight: h = false } = i;
                    var { isFixCost: g, basicShippingStandard: u = null, basicShippingCost: o = null, addShippingStandard: c = null, addShippingCost: v = null } = n || {};
                    var { freeShippingGoodsNumStandard: C = null, freeShippingPriceStandard: b = null } = S || {};
                    that.index = a;
                    var f = {
                        disabledType: h ? null : p === r.shippingCostType ? t : p === t.shippingCostType ? r : null
                    };
                    if (o) {
                        if (g)
                            Object.assign(f, {
                                deliverType: d.value,
                                fixedCost: o
                            });
                        else if (u) {
                            var T = {
                                isFixCost: g,
                                basicShippingStandard: u,
                                basicShippingCost: o,
                                addShippingStandard: c,
                                addShippingCost: v
                            };
                            p === r.shippingCostType
                                ? Object.assign(f, {
                                      deliverType: r.value,
                                      weightData: T
                                  })
                                : Object.assign(f, {
                                      deliverType: t.value,
                                      pieceData: T
                                  });
                        }
                        C
                            ? Object.assign(f, {
                                  enableFree: true,
                                  freeType: l.value,
                                  freeShippingGoodsNumStandard: C
                              })
                            : b &&
                              Object.assign(f, {
                                  enableFree: true,
                                  freeType: s.value,
                                  freeShippingPriceStandard: b
                              });
                    }
                    that.setData(f);
                });
                return (0, i.f)();
            }),
            onUnload() {
                i.J.cancel(83);
            },
            handleDeliverTypeDisabled(e) {
                var { value: a } = (0, i.g)(e);
                var p = ['按重量计费', '按件计费'];
                if (a === r.value) {
                    p.reverse();
                }
                (0, i.h)({
                    title: '当前模板已添加' + p[0] + '规则，不支持继续' + p[1],
                    icon: 'none'
                });
            },
            handleDeliverTypeSelect(e) {
                var { value: a } = (0, i.g)(e);
                var p = {
                    deliverType: a
                };
                if (a === r.value) {
                    p.freeType = s.value;
                }
                this.setData(p);
            },
            handleFreeSwitchChange() {
                var { deliverType: e } = this;
                this.setData({
                    enableFree: !this.enableFree,
                    freeType: e === r.value ? s.value : l.value
                });
            },
            handleFreeTypeSelect(e) {
                var { value: a } = (0, i.g)(e);
                this.setData({
                    freeType: a
                });
            },
            handleInput(a) {
                var { key: p, value: n } = (0, i.g)(a);
                this.setData(e({}, p, n));
            },
            handleSubmitTap() {
                if (this.validate()) {
                    var {
                        deliverType: e,
                        fixedCost: a,
                        pieceData: p = {},
                        weightData: S = {},
                        enableFree: h,
                        freeType: g,
                        freeShippingGoodsNumStandard: u,
                        freeShippingPriceStandard: o
                    } = this;
                    var c = {
                        index: this.index,
                        isFixCost: false,
                        shippingCostType: null,
                        basicShippingStandard: null,
                        basicShippingCost: null,
                        addShippingStandard: null,
                        addShippingCost: null,
                        freeShippingGoodsNumStandard: null,
                        freeShippingPriceStandard: null
                    };
                    if (e === d.value) {
                        c.basicShippingCost = (0, n.cr)(a, 100);
                        c.isFixCost = true;
                    } else {
                        var [v, C, b] = e === r.value ? [r.shippingCostType, 1000, S] : [t.shippingCostType, 1, p];
                        var { basicShippingStandard: f, basicShippingCost: T, addShippingStandard: y, addShippingCost: E } = b;
                        c.shippingCostType = v;
                        c.basicShippingStandard = (0, n.cr)(f, C);
                        c.basicShippingCost = (0, n.cr)(T, 100);
                        c.addShippingStandard = (0, n.cr)(y, C);
                        c.addShippingCost = (0, n.cr)(E, 100);
                    }
                    if (h) {
                        g === l.value && u ? (c.freeShippingGoodsNumStandard = (0, n.cr)(u)) : g === s.value && o && (c.freeShippingPriceStandard = (0, n.cr)(o, 100));
                    }
                    var D = {
                        index: c.index,
                        shippingCostType: c.shippingCostType,
                        freeShippingConditionRule:
                            c.freeShippingPriceStandard || c.freeShippingGoodsNumStandard
                                ? {
                                      freeShippingPriceStandard: c.freeShippingPriceStandard,
                                      freeShippingGoodsNumStandard: c.freeShippingGoodsNumStandard
                                  }
                                : null,
                        shippingRule: {
                            isFixCost: c.isFixCost,
                            basicShippingCost: c.basicShippingCost,
                            basicShippingStandard: c.basicShippingStandard,
                            addShippingCost: c.addShippingCost,
                            addShippingStandard: c.addShippingStandard
                        }
                    };
                    i.J.trigger(84, D);
                    (0, i.dy)();
                }
            },
            validate() {
                var {
                    deliverType: e,
                    fixedCost: a,
                    pieceData: p = {},
                    weightData: S = {},
                    enableFree: h,
                    freeType: g,
                    freeShippingGoodsNumStandard: u,
                    freeShippingPriceStandard: o
                } = this;
                var c = new i.bN();
                e === d.value
                    ? (0, n.co)(c, a, '固定运费')
                    : e === t.value
                    ? ((0, n.cp)(c, p.basicShippingStandard, '订单件数'),
                      (0, n.co)(c, p.basicShippingCost, '配送运费'),
                      (0, n.cp)(c, p.addShippingStandard, '增加件数'),
                      (0, n.co)(c, p.addShippingCost, '增加运费'))
                    : e === r.value &&
                      ((0, n.cq)({
                          validator: c,
                          value: S.basicShippingStandard,
                          text: '订单重量'
                      }),
                      (0, n.co)(c, S.basicShippingCost, '配送运费'),
                      (0, n.cq)({
                          validator: c,
                          value: S.addShippingStandard,
                          text: '增加重量'
                      }),
                      (0, n.co)(c, S.addShippingCost, '增加运费'));
                if (h) {
                    g === l.value && u ? (0, n.cp)(c, u, '包邮订单件数') : g === s.value && o && (0, n.co)(c, o, '包邮订单金额', 10000, 1, true);
                }
                var v = c.validate();
                if (v) {
                    (0, i.h)({
                        title: v,
                        icon: 'none'
                    });
                }
                return !v;
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/deliverRuleManage/deliverRuleManage.js'
    }
);
require('./packageCreate/pages/deliverRuleManage/deliverRuleManage.js');
