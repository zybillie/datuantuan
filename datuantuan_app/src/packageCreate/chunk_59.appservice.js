$gwx10_XC_55 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_55 || [];
        function gz$gwx10_XC_55_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置配送运费']);
                Z([3, 'be5']);
                Z([3, 'handleChargeTypeSelect']);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'chargeTypeList']]);
                Z([3, 'd6l']);
                Z([
                    [2, '?:'],
                    [[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'onlyFirstCharge']],
                    [1, 1],
                    [1, 0]
                ]);
                Z([3, 'ctr']);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentTabType']],
                    [[6], [[7], [3, 'distributionFreeType']], [3, 'NOT_FREE']]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'onlyFirstCharge']]
                ]);
                Z([3, 'handleSetDefault']);
                Z([[4], [[5], [[5], [[9], [[8], 'value', [1, 0]], [[8], 'label', [1, '固定运费']]]], [[9], [[8], 'value', [1, 1]], [[8], 'label', [1, '按件计费']]]]]);
                Z(z[5]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'switchStatus']],
                    [1, 1],
                    [1, 0]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'switchStatus']],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'onlyFirstCharge']]
                    ]
                ]);
                Z([3, 'dd']);
                Z([3, 'd6n']);
                Z([3, 'handleInput']);
                Z([3, 'v5 ah0']);
                Z([a, [3, 'distributionTabMap.'], [[7], [3, 'currentTabType']], [3, '.startStand']]);
                Z([3, 'an6']);
                Z([3, '件']);
                Z([3, 'number']);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'startStand']]);
                Z(z[17]);
                Z(z[18]);
                Z([a, z[19][1], z[19][2], [3, '.startFeeYuan']]);
                Z(z[20]);
                Z([3, '元']);
                Z([3, 'digit']);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'startFeeYuan']]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([a, z[19][1], z[19][2], [3, '..addStand']]);
                Z(z[20]);
                Z(z[21]);
                Z(z[22]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'addStand']]);
                Z(z[17]);
                Z(z[18]);
                Z([a, z[19][1], z[19][2], [3, '.addFeeYuan']]);
                Z(z[20]);
                Z(z[28]);
                Z(z[29]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'addFeeYuan']]);
                Z([3, 'handleInputBaseCost']);
                Z([3, 'v5']);
                Z(z[19][2]);
                Z(z[20]);
                Z(z[28]);
                Z(z[29]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'baseCostYuan']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentTabType']],
                    [[6], [[7], [3, 'distributionFreeType']], [3, 'AMOUNT']]
                ]);
                Z([3, 'dd ctp']);
                Z([3, 'handleInputFreeStandard']);
                Z(z[47]);
                Z(z[19][2]);
                Z(z[20]);
                Z(z[28]);
                Z(z[22]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'freeStandardYuan']]);
                Z(z[46]);
                Z(z[47]);
                Z(z[19][2]);
                Z(z[20]);
                Z(z[28]);
                Z(z[29]);
                Z(z[52]);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentTabType']],
                    [[6], [[7], [3, 'distributionFreeType']], [3, 'NUM']]
                ]);
                Z(z[54]);
                Z(z[55]);
                Z(z[47]);
                Z(z[19][2]);
                Z(z[20]);
                Z(z[21]);
                Z(z[22]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'freeStandard']]);
                Z(z[46]);
                Z(z[47]);
                Z(z[19][2]);
                Z(z[20]);
                Z(z[28]);
                Z(z[29]);
                Z(z[52]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_55 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_55 = true;
        var x = ['./packageCreate/pages/localDistribution/localDistribution.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_55_1();
            var xC9B = _n('r');
            _rz(z, xC9B, 'style', 0, e, s, gg);
            var oD9B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xC9B, oD9B);
            var fE9B = _n('v');
            _rz(z, fE9B, 'class', 2, e, s, gg);
            var cF9B = _mz(z, 'mh', ['bind:select', 3, 'items', 1, 'radioClass', 2, 'value', 3], [], e, s, gg);
            _(fE9B, cF9B);
            var hG9B = _n('v');
            _rz(z, hG9B, 'class', 7, e, s, gg);
            var oH9B = _v();
            _(hG9B, oH9B);
            if (_oz(z, 8, e, s, gg)) {
                oH9B.wxVkey = 1;
                var cI9B = _v();
                _(oH9B, cI9B);
                if (_oz(z, 9, e, s, gg)) {
                    cI9B.wxVkey = 1;
                    var lK9B = _mz(z, 'mh', ['bind:select', 10, 'items', 1, 'radioClass', 2, 'value', 3], [], e, s, gg);
                    _(cI9B, lK9B);
                }
                var oJ9B = _v();
                _(oH9B, oJ9B);
                if (_oz(z, 14, e, s, gg)) {
                    oJ9B.wxVkey = 1;
                    var aL9B = _n('v');
                    _rz(z, aL9B, 'class', 15, e, s, gg);
                    var tM9B = _n('v');
                    _rz(z, tM9B, 'class', 16, e, s, gg);
                    var eN9B = _mz(z, 'mi', ['bind:input', 17, 'class', 1, 'data-key', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(tM9B, eN9B);
                    var bO9B = _mz(z, 'mi', ['bind:input', 24, 'class', 1, 'data-key', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(tM9B, bO9B);
                    _(aL9B, tM9B);
                    var oP9B = _n('v');
                    _rz(z, oP9B, 'class', 31, e, s, gg);
                    var xQ9B = _mz(z, 'mi', ['bind:input', 32, 'class', 1, 'data-key', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(oP9B, xQ9B);
                    var oR9B = _mz(z, 'mi', ['bind:input', 39, 'class', 1, 'data-key', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(oP9B, oR9B);
                    _(aL9B, oP9B);
                    _(oJ9B, aL9B);
                } else {
                    oJ9B.wxVkey = 2;
                    var fS9B = _mz(z, 'mi', ['bind:input', 46, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(oJ9B, fS9B);
                }
                cI9B.wxXCkey = 1;
                cI9B.wxXCkey = 3;
                oJ9B.wxXCkey = 1;
                oJ9B.wxXCkey = 3;
                oJ9B.wxXCkey = 3;
            } else if (_oz(z, 53, e, s, gg)) {
                oH9B.wxVkey = 2;
                var cT9B = _n('v');
                _rz(z, cT9B, 'class', 54, e, s, gg);
                var hU9B = _mz(z, 'mi', ['bind:input', 55, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(cT9B, hU9B);
                var oV9B = _mz(z, 'mi', ['bind:input', 62, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(cT9B, oV9B);
                _(oH9B, cT9B);
            } else if (_oz(z, 69, e, s, gg)) {
                oH9B.wxVkey = 3;
                var cW9B = _n('v');
                _rz(z, cW9B, 'class', 70, e, s, gg);
                var oX9B = _mz(z, 'mi', ['bind:input', 71, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(cW9B, oX9B);
                var lY9B = _mz(z, 'mi', ['bind:input', 78, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(cW9B, lY9B);
                _(oH9B, cW9B);
            }
            oH9B.wxXCkey = 1;
            oH9B.wxXCkey = 3;
            oH9B.wxXCkey = 3;
            oH9B.wxXCkey = 3;
            _(fE9B, hG9B);
            var aZ9B = _n('t');
            _(fE9B, aZ9B);
            _(xC9B, fE9B);
            var t19B = _n('t');
            _(xC9B, t19B);
            _(r, xC9B);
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
                g = '$gwx10_XC_55';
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
    $gwx10_XC_55();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/localDistribution/localDistribution.wxml'] = [$gwx10_XC_55, './packageCreate/pages/localDistribution/localDistribution.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/localDistribution/localDistribution.wxml'] = $gwx10_XC_55('./packageCreate/pages/localDistribution/localDistribution.wxml');
}
__wxRoute = 'packageCreate/pages/localDistribution/localDistribution';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/localDistribution/localDistribution.js';
define(
    'packageCreate/pages/localDistribution/localDistribution.js',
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
        var a = require('../../../@babel/runtime/a');
        var e = require('../../$/a5');
        var i = require('../../../c');
        var s = require('../../c');
        require('../../../n/bh/a');
        var r = [
            {
                value: 0,
                label: '每笔订单均需满足'
            },
            {
                value: 1,
                label: '仅首笔订单需满足'
            }
        ];
        var d = a(
            a(
                a({}, s.cZ.NOT_FREE, {
                    isSelected: true,
                    freeType: s.cZ.NOT_FREE,
                    value: '基础运费',
                    order: 0,
                    onlyFirstCharge: false,
                    chargeTypeList: [
                        {
                            value: 0,
                            label: '每笔订单均需支付'
                        },
                        {
                            value: 1,
                            label: '仅首笔订单需支付'
                        }
                    ],
                    intraCityTemplateDesc: '',
                    baseCost: '',
                    baseCostYuan: '',
                    valuation: 0,
                    startStand: '',
                    startFeeYuan: '',
                    addStand: '',
                    addFeeYuan: ''
                }),
                s.cZ.AMOUNT,
                {
                    isSelected: false,
                    freeType: s.cZ.AMOUNT,
                    value: '满额包配送',
                    order: 1,
                    onlyFirstCharge: false,
                    chargeTypeList: r,
                    intraCityTemplateDesc: '',
                    baseCost: '',
                    baseCostYuan: '',
                    freeStandard: '',
                    freeStandardYuan: ''
                }
            ),
            s.cZ.NUM,
            {
                isSelected: false,
                freeType: s.cZ.NUM,
                value: '满多件包配送',
                order: 2,
                onlyFirstCharge: false,
                chargeTypeList: r,
                intraCityTemplateDesc: '',
                baseCost: '',
                baseCostYuan: '',
                freeStandard: ''
            }
        );
        (0, e.p)({
            pageProperties: s.cY,
            data: {
                distributionFreeType: t({}, s.cZ),
                distributionTabList: [],
                distributionTabMap: t({}, d),
                currentTabType: s.cZ.NOT_FREE,
                LOCAL_BILL_PIECE: s.c_,
                switchStatus: false
            },
            staticData: {},
            onLoad() {
                if (this.cancelSetLocalDistributionInfo) {
                    this.cancelSetLocalDistributionInfo();
                }
                this.cancelSetLocalDistributionInfo = i.J.listenOnce(75, (a) => {
                    var { intraCityCostInfo: e = {} } = a;
                    var { freeType: i, valuation: r } = e;
                    if (void 0 !== i) {
                        var { distributionTabMap: n } = this;
                        Object.values(n).forEach((t) => {
                            t.isSelected = false;
                        });
                        n[i] = t(
                            t(t({}, d[i]), e),
                            {},
                            {
                                isSelected: true
                            }
                        );
                        this.setData({
                            distributionTabMap: n,
                            switchStatus: i === s.cZ.NOT_FREE && r === s.c_.BILL
                        });
                    }
                });
                this.updateTabData();
            },
            onUnload() {
                if (this.cancelSetLocalDistributionInfo) {
                    this.cancelSetLocalDistributionInfo();
                }
            },
            showToast(t) {
                var { title: a = '', icon: e = 'none', duration: s = 2000 } = t;
                (0, i.h)({
                    title: a,
                    icon: e,
                    duration: s
                });
            },
            handleChangeTabType(t) {
                var { tabType: a } = (0, i.g)(t);
                var { distributionTabMap: e } = this;
                Object.values(e).forEach((t) => {
                    t.isSelected = false;
                });
                e[a].isSelected = true;
                this.setData({
                    distributionTabMap: e
                });
                this.updateTabData();
            },
            updateTabData() {
                var { distributionTabMap: t } = this;
                var { currentTabType: a } = this;
                var e = [];
                Object.values(t)
                    .sort((t, a) => t.order - a.order)
                    .forEach((t) => {
                        var { freeType: i, isSelected: s, value: r } = t;
                        if (true === s) {
                            a = i;
                        }
                        e.push({
                            freeType: i,
                            isSelected: s,
                            value: r
                        });
                    });
                this.setData({
                    distributionTabList: e,
                    currentTabType: a
                });
            },
            handleChargeTypeSelect(t) {
                var { value: e } = (0, i.g)(t);
                var { currentTabType: s } = this;
                this.setData(a({}, 'distributionTabMap.' + s + '.onlyFirstCharge', !!e));
            },
            handleInputDesc(t) {
                var { value: e = '' } = (0, i.g)(t);
                var { currentTabType: s } = this;
                this.setData(a({}, 'distributionTabMap.' + s + '.intraCityTemplateDesc', e.trim()));
            },
            handleInputBaseCost(t) {
                var { value: e, freeType: s } = (0, i.g)(t);
                this.setData(a(a({}, 'distributionTabMap.' + s + '.baseCostYuan', e), 'distributionTabMap.' + s + '.baseCost', Math.round(100 * parseFloat(e))));
            },
            handleInput(t) {
                var { value: e, key: s } = (0, i.g)(t);
                this.setData(a({}, s, e));
            },
            handleInputFreeStandard(t) {
                var { value: e, freeType: s } = (0, i.g)(t);
                var { distributionFreeType: r } = this;
                if (s === r.AMOUNT) {
                    this.setData(a(a({}, 'distributionTabMap.' + s + '.freeStandardYuan', e), 'distributionTabMap.' + s + '.freeStandard', Math.round(100 * parseFloat(e))));
                } else {
                    if (s === r.NUM) {
                        this.setData(a({}, 'distributionTabMap.' + s + '.freeStandard', e));
                    }
                }
            },
            validateIntraCityCostInfo() {
                var { distributionTabMap: t, currentTabType: a, distributionFreeType: e, switchStatus: s } = this;
                var r = t[a];
                var { baseCost: d, baseCostYuan: n, freeStandard: o, freeStandardYuan: u, startFeeYuan: l = '', addFeeYuan: h = '', startStand: T, addStand: b } = r;
                var c = /^(([1-9][0-9]*))$/;
                if (a === e.NOT_FREE && s && !t[a].onlyFirstCharge) {
                    var p = new i.bN();
                    p.add('strictRequired', T, '订单件数不能为空');
                    p.add('onlyNumber', T, '订单件数必须为整数');
                    p.add('maxValue', T, 1000, '订单件数不能大于1000件');
                    p.add('moreThan', T, 0, '订单件数需大于0');
                    p.add('strictRequired', l, '配送运费不能为空');
                    p.add('strictPrice', l, '配送运费输入不对');
                    p.add('maxValue', l, 1000, '配送运费不能大于1000元');
                    p.add('moreThan', l, 0, '配送运费需大于0元');
                    p.add('strictRequired', b, '订单增加件数不能为空');
                    p.add('onlyNumber', b, '订单增加件数必须为整数');
                    p.add('maxValue', b, 1000, '订单增加件数不能大于1000件');
                    p.add('strictRequired', h, '增加运费不能为空');
                    p.add('strictPrice', h, '增加运费输入不对');
                    p.add('maxValue', h, 1000, '增加运费不能大于1000元');
                    var y = p.validate();
                    return (
                        !y ||
                        (this.showToast({
                            title: y
                        }),
                        false)
                    );
                }
                return (a === e.AMOUNT && !u) || (a === e.NUM && !o)
                    ? (this.showToast({
                          title: '包配送门槛不得为空'
                      }),
                      false)
                    : n
                    ? /^(0|([1-9][0-9]*)|(([0]\.\d{1,2}|[1-9][0-9]*\.\d{1,2})))$/.test(n)
                        ? d > 100000
                            ? (this.showToast({
                                  title: '运费不得大于1000元'
                              }),
                              false)
                            : a !== e.AMOUNT || c.test(u)
                            ? a === e.AMOUNT && parseInt(u, 10) > 10000
                                ? (this.showToast({
                                      title: '满额包配送时金额必须在1-10000元内'
                                  }),
                                  false)
                                : a !== e.NUM || c.test(o)
                                ? !(
                                      a === e.NUM &&
                                      parseInt(o, 10) > 1000 &&
                                      (this.showToast({
                                          title: '满多件包配送时件数必须在1-1000件内'
                                      }),
                                      1)
                                  )
                                : (this.showToast({
                                      title: '数量需为正整数'
                                  }),
                                  false)
                            : (this.showToast({
                                  title: '包配送门槛需为正整数'
                              }),
                              false)
                        : (this.showToast({
                              title: '运费最多只能为两位小数'
                          }),
                          false)
                    : (this.showToast({
                          title: '配送费不得为空'
                      }),
                      false);
            },
            handleSubmit() {
                var { distributionTabMap: a, currentTabType: e, switchStatus: r, distributionFreeType: d } = this;
                if (this.validateIntraCityCostInfo()) {
                    var n = a[e];
                    if (e === d.NOT_FREE) {
                        var {
                            isSelected: o,
                            freeType: u,
                            value: l,
                            order: h,
                            onlyFirstCharge: T,
                            intraCityTemplateDesc: b,
                            baseCost: c,
                            baseCostYuan: p,
                            startStand: y,
                            startFeeYuan: v,
                            addStand: C,
                            addFeeYuan: S
                        } = n;
                        var f = {
                            isSelected: o,
                            freeType: u,
                            value: l,
                            order: h,
                            onlyFirstCharge: T,
                            intraCityTemplateDesc: b
                        };
                        n = f =
                            r && !a[d.NOT_FREE].onlyFirstCharge
                                ? t(
                                      t({}, f),
                                      {},
                                      {
                                          startFee: Math.round(100 * parseFloat(v)),
                                          addFee: Math.round(100 * parseFloat(S)),
                                          valuation: s.c_.BILL,
                                          baseCost: 0,
                                          startStand: y,
                                          startFeeYuan: v,
                                          addStand: C,
                                          addFeeYuan: S
                                      }
                                  )
                                : t(
                                      t({}, f),
                                      {},
                                      {
                                          valuation: s.c_.NORMAL,
                                          baseCost: c,
                                          baseCostYuan: p
                                      }
                                  );
                    }
                    i.J.triggerOnce(74, {
                        intraCityCostInfo: n
                    });
                    (0, i.dy)().then(() => {
                        this.showToast({
                            title: '配送运费已设置'
                        });
                    });
                }
            },
            handleSetDefault() {
                this.setData({
                    switchStatus: !this.switchStatus
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/localDistribution/localDistribution.js'
    }
);
require('./packageCreate/pages/localDistribution/localDistribution.js');
