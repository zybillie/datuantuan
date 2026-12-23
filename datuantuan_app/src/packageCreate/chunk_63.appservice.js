$gwx10_XC_60 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_60 || [];
        function gz$gwx10_XC_60_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置立享免单']);
                Z([3, 'de4']);
                Z([3, 'af- dri']);
                Z([3, 'b0c']);
                Z([3, 'G1']);
                Z([3, 'arl']);
                Z([3, 'couponType']);
                Z([[6], [[7], [3, 'COUPON_TYPE']], [3, 'reduce']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'couponType']],
                    [[6], [[7], [3, 'COUPON_TYPE']], [3, 'reduce']]
                ]);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z([[6], [[7], [3, 'COUPON_TYPE']], [3, 'normal']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'couponType']],
                    [[6], [[7], [3, 'COUPON_TYPE']], [3, 'normal']]
                ]);
                Z([3, 'd_g']);
                Z(z[14]);
                Z(z[9]);
                Z(z[5]);
                Z([3, 'dh d_i']);
                Z([3, 'couponPackAmount']);
                Z([3, '10']);
                Z([
                    [2, '==='],
                    [[7], [3, 'couponPackAmount']],
                    [1, '10']
                ]);
                Z(z[5]);
                Z([3, 'dh']);
                Z(z[20]);
                Z([3, '20']);
                Z([
                    [2, '==='],
                    [[7], [3, 'couponPackAmount']],
                    [1, '20']
                ]);
                Z(z[5]);
                Z(z[24]);
                Z(z[20]);
                Z([3, '30']);
                Z([
                    [2, '==='],
                    [[7], [3, 'couponPackAmount']],
                    [1, '30']
                ]);
                Z(z[4]);
                Z(z[5]);
                Z(z[6]);
                Z([3, 'assistType']);
                Z([[6], [[7], [3, 'ASSIST_TYPE']], [3, 'all']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'assistType']],
                    [[6], [[7], [3, 'ASSIST_TYPE']], [3, 'all']]
                ]);
                Z(z[5]);
                Z(z[6]);
                Z(z[36]);
                Z([[6], [[7], [3, 'ASSIST_TYPE']], [3, 'new']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'assistType']],
                    [[6], [[7], [3, 'ASSIST_TYPE']], [3, 'new']]
                ]);
                Z([3, 'handleCancel']);
                Z([3, 'handleSubmit']);
                Z([3, '取消']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'assistOrderFreeSn']],
                    [1, '确认修改'],
                    [1, '创建']
                ]);
                Z([3, 'cancel-confirm']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_60 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_60 = true;
        var x = ['./packageCreate/pages/luckyOrderSet/luckyOrderSet.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_60_1();
            var oTAC = _n('r');
            _rz(z, oTAC, 'style', 0, e, s, gg);
            var cUAC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oTAC, cUAC);
            var oVAC = _n('v');
            _rz(z, oVAC, 'class', 2, e, s, gg);
            var lWAC = _n('v');
            _rz(z, lWAC, 'class', 3, e, s, gg);
            var aXAC = _n('v');
            _rz(z, aXAC, 'class', 4, e, s, gg);
            var tYAC = _mz(z, 'v', ['bindtap', 5, 'class', 1, 'data-path', 2, 'data-type', 3], [], e, s, gg);
            var eZAC = _n('m');
            _rz(z, eZAC, 'select', 9, e, s, gg);
            _(tYAC, eZAC);
            _(aXAC, tYAC);
            var b1AC = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-path', 2, 'data-type', 3], [], e, s, gg);
            var o2AC = _n('m');
            _rz(z, o2AC, 'select', 14, e, s, gg);
            _(b1AC, o2AC);
            _(aXAC, b1AC);
            _(lWAC, aXAC);
            var x3AC = _n('v');
            _rz(z, x3AC, 'class', 15, e, s, gg);
            var o4AC = _v();
            _(x3AC, o4AC);
            if (_oz(z, 16, e, s, gg)) {
                o4AC.wxVkey = 1;
            }
            var f5AC = _v();
            _(x3AC, f5AC);
            if (_oz(z, 17, e, s, gg)) {
                f5AC.wxVkey = 1;
            }
            var c6AC = _mz(z, 'v', ['bindtap', 18, 'class', 1, 'data-path', 2, 'data-type', 3], [], e, s, gg);
            var h7AC = _n('m');
            _rz(z, h7AC, 'select', 22, e, s, gg);
            _(c6AC, h7AC);
            _(x3AC, c6AC);
            var o8AC = _mz(z, 'v', ['bindtap', 23, 'class', 1, 'data-path', 2, 'data-type', 3], [], e, s, gg);
            var c9AC = _n('m');
            _rz(z, c9AC, 'select', 27, e, s, gg);
            _(o8AC, c9AC);
            _(x3AC, o8AC);
            var o0AC = _mz(z, 'v', ['bindtap', 28, 'class', 1, 'data-path', 2, 'data-type', 3], [], e, s, gg);
            var lABC = _n('m');
            _rz(z, lABC, 'select', 32, e, s, gg);
            _(o0AC, lABC);
            _(x3AC, o0AC);
            o4AC.wxXCkey = 1;
            f5AC.wxXCkey = 1;
            _(lWAC, x3AC);
            _(oVAC, lWAC);
            var aBBC = _n('v');
            _rz(z, aBBC, 'class', 33, e, s, gg);
            var tCBC = _mz(z, 'v', ['bindtap', 34, 'class', 1, 'data-path', 2, 'data-type', 3], [], e, s, gg);
            var eDBC = _n('m');
            _rz(z, eDBC, 'select', 38, e, s, gg);
            _(tCBC, eDBC);
            _(aBBC, tCBC);
            var bEBC = _mz(z, 'v', ['bindtap', 39, 'class', 1, 'data-path', 2, 'data-type', 3], [], e, s, gg);
            var oFBC = _n('m');
            _rz(z, oFBC, 'select', 43, e, s, gg);
            _(bEBC, oFBC);
            _(aBBC, bEBC);
            _(oVAC, aBBC);
            var xGBC = _mz(z, 'hw', ['bind:cancel', 44, 'bind:confirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
            _(oVAC, xGBC);
            _(oTAC, oVAC);
            var oHBC = _n('an');
            _rz(z, oHBC, 'id', 49, e, s, gg);
            _(oTAC, oHBC);
            _(r, oTAC);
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
                g = '$gwx10_XC_60';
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
    $gwx10_XC_60();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyOrderSet/luckyOrderSet.wxml'] = [$gwx10_XC_60, './packageCreate/pages/luckyOrderSet/luckyOrderSet.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyOrderSet/luckyOrderSet.wxml'] = $gwx10_XC_60('./packageCreate/pages/luckyOrderSet/luckyOrderSet.wxml');
}
__wxRoute = 'packageCreate/pages/luckyOrderSet/luckyOrderSet';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyOrderSet/luckyOrderSet.js';
define(
    'packageCreate/pages/luckyOrderSet/luckyOrderSet.js',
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
        var e = require('../../../c');
        var s = require('../../c');
        var n = {
            min_amount: 6200,
            discount_amount: 500,
            coupon_type: 1
        };
        var o = {
            min_amount: 5000,
            discount_amount: 400,
            coupon_type: 1
        };
        var i = {
            min_amount: 3700,
            discount_amount: 300,
            coupon_type: 1
        };
        var r = {
            min_amount: 2500,
            discount_amount: 200,
            coupon_type: 1
        };
        var u = {
            min_amount: 200,
            discount_amount: 200,
            coupon_type: 0
        };
        var d = {
            min_amount: 300,
            discount_amount: 300,
            coupon_type: 0
        };
        var _ = {
            min_amount: 400,
            discount_amount: 400,
            coupon_type: 0
        };
        var c = {
            min_amount: 500,
            discount_amount: 500,
            coupon_type: 0
        };
        var p = {
            10: [n, i, r],
            20: [n, o, i, i, i, r],
            30: [n, n, o, o, i, i, r, r, r]
        };
        var m = {
            10: [d, d, u, u],
            20: [c, _, d, d, d, u],
            30: [c, _, d, d, d, d, d, u, u, u]
        };
        var l = {
            reduce: 1,
            normal: 0
        };
        var y = {
            new: 1,
            all: 0
        };
        (0, e.f_)({
            pageProperties: s.d4,
            behaviors: [],
            initProperties: {},
            data: {
                couponPackAmount: '',
                totalRewards: '',
                durationDays: '',
                assistCnt: 1,
                assistType: y.all,
                couponType: l.normal,
                ASSIST_TYPE: y,
                COUPON_TYPE: l,
                assistOrderFreeSn: ''
            },
            methods: {
                onSign() {
                    var { assist_order_free_sn: t } = this.$query;
                    if (t) {
                        this.$eventChannel.on(185, (t) => {
                            var { assistOrderFreeSn: a, couponPackAmount: e, totalRewards: s, durationDays: n, assistCnt: o, assistType: i, couponType: r } = t;
                            this.s({
                                assistOrderFreeSn: a,
                                couponPackAmount: e,
                                totalRewards: s,
                                durationDays: n,
                                assistCnt: o,
                                assistType: i,
                                couponType: r
                            });
                        });
                    }
                },
                G1(t) {
                    var { type: s, path: n } = (0, e.g)(t);
                    this.s(a({}, n, s));
                },
                G2(t) {
                    var { value: s, path: n } = (0, e.g)(t);
                    this.s(a({}, n, s));
                },
                G3() {
                    var { assistCnt: t } = this;
                    this.s({
                        assistCnt: t < 2 ? 1 : t - 1
                    });
                },
                handleAdd() {
                    var { assistCnt: t } = this;
                    if (t >= 4) {
                        this.$showToast({
                            title: '助力人数最多设置4人'
                        });
                    }
                    this.s({
                        assistCnt: t >= 4 ? 4 : t + 1
                    });
                },
                handleCancel() {
                    (0, e.dy)();
                },
                handleSubmit: (0, e._)(function () {
                    var a = false;
                    var that = this;
                    that.$click({
                        page_el_sn: 9667927
                    });
                    var { couponPackAmount: n, totalRewards: o, durationDays: i, assistCnt: r, assistType: u, couponType: d, assistOrderFreeSn: _ } = that;
                    var c = !!_;
                    var y = new e.bN();
                    y.add('required', n, '请选择免单券金额');
                    y.add('required', o, '请输入免单数量');
                    y.add('maxValue', o, 100, '免单数量最多可设置100个');
                    y.add('required', i, '请输入使用期限');
                    y.add('maxValue', i, 30, '使用期限最多可设置30天');
                    y.add('maxValue', r, 4, '助力人数最多为4人');
                    var h = y.validate();
                    if (!h) {
                        return (0, e.d)(
                            function () {
                                if (!_) {
                                    return (0, e.f)(
                                        that.$showModal({
                                            title: '确认配置【立享免单】吗？',
                                            content: '立享免单随团购发布生效，团购发布后仅可关闭活动，不可修改或删除，请谨慎操作',
                                            cancelText: '我再想想',
                                            confirmText: '确定'
                                        }),
                                        function (t) {
                                            (null == t ? void 0 : t.confirm) || (a = true);
                                        }
                                    );
                                }
                            },
                            function (y) {
                                if (a) {
                                    return y;
                                }
                                var h = d === l.normal ? m[n] : p[n];
                                var f = _ ? '/api/ktt_gameplay/assist_order_free/bis/base_info/update' : '/api/ktt_gameplay/assist_order_free/bis/base_info/create';
                                that.$baseRequest({
                                    url: f,
                                    convertToCamel: true,
                                    data: {
                                        assist_order_free_sn: _ || '',
                                        invite_config: {
                                            coupon_pack: {
                                                coupon_pack_amount: Math.round(100 * parseFloat(n)),
                                                total_rewards: parseFloat(o),
                                                coupon_list: (h || []).map((a) =>
                                                    t(
                                                        t({}, a),
                                                        {},
                                                        {
                                                            duration_days: parseFloat(i)
                                                        }
                                                    )
                                                )
                                            }
                                        },
                                        assist_config: {
                                            assist_cnt: r,
                                            assist_type: u
                                        }
                                    }
                                })
                                    .then(
                                        (0, e._)(function (t) {
                                            var { result: a } = t;
                                            return (0, e.f)(
                                                (0, e.aj)({
                                                    title: c ? '修改成功' : '创建成功'
                                                }),
                                                function () {
                                                    that.$eventChannel.emitPromise(184, {
                                                        assistOrderFreeSn: _ || a.assistOrderFreeSn
                                                    });
                                                    (0, e.dy)();
                                                }
                                            );
                                        })
                                    )
                                    .catch(e.e);
                            }
                        );
                    }
                    that.$showToast({
                        title: h
                    });
                }),
                G0() {
                    (0, e.T)({
                        pageName: 'ktt_lucky_order_intr',
                        params: {
                            is_from_set: 1
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyOrderSet/luckyOrderSet.js'
    }
);
require('./packageCreate/pages/luckyOrderSet/luckyOrderSet.js');
