$gwx10_XC_77 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_77 || [];
        function gz$gwx10_XC_77_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1;
        }
        function gz$gwx10_XC_77_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '设置阶梯价']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'goodsInfo']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'unique']]
                ]);
                Z([[7], [3, 'goodsInfo']]);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'stepList']], [3, 'length']],
                    [[7], [3, 'MAX_STEP_NUM']]
                ]);
                Z([[7], [3, 'showBackConfirmDialog']]);
                Z([3, 'handleBackConfirm']);
                Z([3, '']);
                Z([3, 'handleBackCancel']);
                Z([3, '确认退出']);
                Z([3, '返回保存']);
                Z([3, '您还未保存编辑，退出后本次修改不会保存']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_77 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_77 = true;
        var x = ['./packageCreate/pages/stepPriceSetting/a/a.wxml', './packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_77_1();
            var oDQC = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            _(r, oDQC);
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
            var z = gz$gwx10_XC_77_2();
            var oFQC = _n('r');
            _rz(z, oFQC, 'style', 0, e, s, gg);
            var eJQC = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(oFQC, eJQC);
            var lGQC = _v();
            _(oFQC, lGQC);
            if (_oz(z, 3, e, s, gg)) {
                lGQC.wxVkey = 1;
                var bKQC = _mz(z, 'm2', ['onlyDisplay', -1, 'goodsInfo', 4], [], e, s, gg);
                _(lGQC, bKQC);
            }
            var aHQC = _v();
            _(oFQC, aHQC);
            if (_oz(z, 5, e, s, gg)) {
                aHQC.wxVkey = 1;
            }
            var oLQC = _n('t');
            _(oFQC, oLQC);
            var xMQC = _n('t');
            _(oFQC, xMQC);
            var tIQC = _v();
            _(oFQC, tIQC);
            if (_oz(z, 6, e, s, gg)) {
                tIQC.wxVkey = 1;
                var oNQC = _mz(z, 'm3', ['bindcancel', 7, 'bindclose', 1, 'bindconfirm', 2, 'cancelText', 3, 'confirmText', 4, 'title', 5], [], e, s, gg);
                _(tIQC, oNQC);
            }
            lGQC.wxXCkey = 1;
            lGQC.wxXCkey = 3;
            aHQC.wxXCkey = 1;
            tIQC.wxXCkey = 1;
            tIQC.wxXCkey = 3;
            _(r, oFQC);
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
                g = '$gwx10_XC_77';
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
    $gwx10_XC_77();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/a/a.wxml'] = [$gwx10_XC_77, './packageCreate/pages/stepPriceSetting/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/a/a.wxml'] = $gwx10_XC_77('./packageCreate/pages/stepPriceSetting/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml'] = [$gwx10_XC_77, './packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml'] = $gwx10_XC_77('./packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml');
}
__wxRoute = 'packageCreate/pages/stepPriceSetting/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/stepPriceSetting/a/a.js';
define(
    'packageCreate/pages/stepPriceSetting/a/a.js',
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
                confirmText: [0, '确认']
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
        currentFile: 'packageCreate/pages/stepPriceSetting/a/a.js'
    }
);
require('./packageCreate/pages/stepPriceSetting/a/a.js');
__wxRoute = 'packageCreate/pages/stepPriceSetting/stepPriceSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/stepPriceSetting/stepPriceSetting.js';
define(
    'packageCreate/pages/stepPriceSetting/stepPriceSetting.js',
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
        var t = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var a = require('../../$/a5');
        var n = require('../../c');
        var r = {
            priceYuan: null,
            buyNum: null
        };
        var s = (e) => {
            try {
                var t = parseFloat(e, 10).toString();
                var a = (t.split('.')[1] || '').length;
                return parseInt(Number(t.replace('.', '')) / Math.pow(10, a - 2), 10);
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                (0, i.aJ)({
                    e: e,
                    msg: 'yuanToCent err'
                });
            }
            return 0;
        };
        var u = (e) => {
            var t = String(e || '');
            var i = t.indexOf('.');
            var a = '';
            if (i >= 0) {
                a = t.slice(i + 1);
            }
            return t ? (/^(0|[1-9]\d*)($|\.\d+$)/.test(t) ? (a.length > 2 ? '金额小数点后最多输入两位' : s(e) <= 0 ? '金额需要大于0' : void 0) : '金额格式不正确') : '金额必填';
        };
        var o = (e) => {
            var t = new i.bN();
            t.add('onlyNumber', e, '跟团数量需为整数');
            return t.validate() || ((parseInt(e) || 0) < 2 ? '跟团数量需≥2' : void 0);
        };
        var c = (e, t, i) => {
            var { skuList: a } = i || {};
            var { priceInYuan: n } = a[0];
            return t
                ? e.price >= t.price
                    ? '阶梯价需要逐渐递减'
                    : e.buyNum <= t.buyNum
                    ? '阶梯数量要逐渐递增'
                    : void 0
                : e.price >= s(n)
                ? '阶梯价格需小于商品价格' + n + '元'
                : void 0;
        };
        (0, a.p)({
            pageProperties: n.dV,
            data: {
                goodsInfo: {},
                stepList: [],
                MAX_STEP_NUM: 30,
                isSettedBefore: false,
                hasEdit: false,
                showBackConfirmDialog: false,
                defaultStepList: []
            },
            cancelStepPriceGoodsInfoListener: null,
            onLoad() {
                if (this.cancelStepPriceGoodsInfoListener) {
                    this.cancelStepPriceGoodsInfoListener();
                }
                this.cancelStepPriceGoodsInfoListener = i.J.listenOnce(203, (e) => {
                    var { goodsInfo: i = {} } = e;
                    var { goodsStepPrice: a } = i;
                    this.setData({
                        goodsInfo: i,
                        stepList: a
                            ? a.goodsStepPriceItemList.map((e) => ({
                                  priceYuan: parseFloat(((e.price || 0) / 100).toFixed(2) || 0),
                                  buyNum: e.buyNum || 0
                              }))
                            : [t({}, r)],
                        isSettedBefore: !!a,
                        hasEdit: false
                    });
                });
            },
            onUnload() {
                if (this.cancelStepPriceGoodsInfoListener) {
                    this.cancelStepPriceGoodsInfoListener();
                }
            },
            getGoodsStepPriceConfig: (0, i._)(function () {
                var { goodsInfo: e = {} } = this;
                var { skuList: t = [] } = e;
                return (0, i.f)(
                    (0, n.dW)({
                        data: {
                            skuPriceList: this.getSkuPriceList(t)
                        }
                    }).catch(i.e),
                    function (e) {
                        if (e && e.success) {
                            var { minRecommendPriceLimit: t, recommendConfigList: i = [] } = e.result || {};
                            return {
                                minRecommendPriceLimit: t,
                                recommendConfigList: i
                            };
                        }
                    }
                );
            }),
            getSkuPriceList: (e) => (e || []).map((e) => (0, n.z)(e.priceInYuan || 0)),
            handleUseTemplate: (0, i._)(function () {
                var e = false;
                var that = this;
                that.$click({
                    page_el_sn: 4737101
                });
                return (0, i.d)(
                    function () {
                        if (!that.isStepListEmpty()) {
                            return (function () {
                                if (!that.isEqualDefaultStepList()) {
                                    return (0, i.f)(
                                        (0, i.eQ)({
                                            title: '确认使用推荐模板吗？',
                                            content: '使用后已填写的内容将被覆盖且无法恢复',
                                            cancelText: '再想想',
                                            confirmText: '确认'
                                        }),
                                        function (t) {
                                            if (t.cancel) {
                                                e = true;
                                            }
                                        }
                                    );
                                }
                                (0, i.h)({
                                    title: '已使用推荐模版'
                                });
                                e = true;
                            })();
                        }
                    },
                    function (a) {
                        return e
                            ? a
                            : (0, i.f)(that.getGoodsStepPriceConfig(), function (e) {
                                  if (e) {
                                      var { minRecommendPriceLimit: a, recommendConfigList: n = [] } = e || {};
                                      if (n && n.length && n[0]) {
                                          var { stepPriceItemList: r = [] } = n[0] || {};
                                          if (r && r.length) {
                                              var s = (r || []).map((e) => ({
                                                  priceYuan: i.N.price(e.price, 100),
                                                  buyNum: (e.buyNum || '').toString()
                                              }));
                                              that.setData({
                                                  hasEdit: true,
                                                  stepList: s,
                                                  defaultStepList: (0, i.dB)(s)
                                              });
                                          }
                                      } else {
                                          var u = i.N.price(a, 100);
                                          (0, i.h)({
                                              title: '推荐模板需在团购价格≧¥' + u + '时使用'
                                          });
                                      }
                                  }
                              });
                    }
                );
            }),
            isStepListEmpty() {
                var { stepList: e = [] } = this;
                return !e || !e.length || e.every((e) => !e.priceYuan && !e.buyNum);
            },
            isEqualDefaultStepList() {
                var { stepList: e = [], defaultStepList: t = [] } = this;
                return e.length === t.length && e.every((e, i) => e.priceYuan === t[i].priceYuan && e.buyNum === t[i].buyNum);
            },
            handleAllClear() {
                var { stepList: e } = this;
                if (1 !== e.length || e[0].priceYuan || e[0].buyNum) {
                    this.setData({
                        hasEdit: true,
                        stepList: [t({}, r)]
                    });
                }
            },
            handleAddStep() {
                this.setData({
                    hasEdit: true,
                    stepList: this.stepList.concat([t({}, r)])
                });
            },
            handleStepDelete(e) {
                var { stepIdx: a } = (0, i.g)(e);
                var { stepList: n } = this;
                if (1 !== n.length || n[0].priceYuan || n[0].buyNum) {
                    1 !== n.length
                        ? (n.splice(a, 1),
                          this.setData({
                              hasEdit: true,
                              stepList: n
                          }))
                        : this.setData({
                              hasEdit: true,
                              stepList: [t({}, r)]
                          });
                }
            },
            handlePriceChange: (0, i.bV)(function (t) {
                var { value: a, stepIdx: n } = (0, i.g)(t);
                this.setData(
                    e(
                        {
                            hasEdit: true
                        },
                        'stepList[' + n + '].priceYuan',
                        a
                    )
                );
            }),
            handlePriceBlur(e) {
                var { value: t } = (0, i.g)(e);
                var a = u(t);
                if (a) {
                    (0, i.h)({
                        title: a
                    });
                }
            },
            handleBuyNumChange: (0, i.bV)(function (t) {
                var { value: a, stepIdx: n } = (0, i.g)(t);
                this.setData(
                    e(
                        {
                            hasEdit: true
                        },
                        'stepList[' + n + '].buyNum',
                        a
                    )
                );
            }),
            handleBuyNumBlur(e) {
                var { value: t } = (0, i.g)(e);
                var a = o(t);
                if (a) {
                    (0, i.h)({
                        title: a
                    });
                }
            },
            handleConfirm: (0, i.bV)(
                (0, i._)(function () {
                    var e = false;
                    var { isSettedBefore: a, hasEdit: n, stepList: r, goodsInfo: d } = this;
                    if (a || n) {
                        var { goodsStepPrice: l } = d;
                        var p = [];
                        return (0, i.d)(
                            function () {
                                if (1 === r.length && !r[0].priceYuan && !r[0].buyNum) {
                                    return (0, i.D)(function () {
                                        if (l && l.goodsStepPriceItemList.length > 0) {
                                            (0, i.h)({
                                                title: '阶梯价已清空'
                                            });
                                            return (0, i.a8)((0, i.cP)(1000));
                                        }
                                    });
                                }
                                for (var t = 0; t < r.length; t++) {
                                    var { priceYuan: a, buyNum: n } = r[t];
                                    var h = t > 0 ? p[t - 1] : null;
                                    var f = {
                                        price: s(a),
                                        buyNum: parseInt(n) || 0
                                    };
                                    var m = u(a) || o(n) || c(f, h, d);
                                    if (m) {
                                        (0, i.h)({
                                            title: '阶梯价' + (t + 1) + '的' + m
                                        });
                                        return void (e = true);
                                    }
                                    p.push(f);
                                }
                            },
                            function (a) {
                                if (e) {
                                    return a;
                                }
                                i.J.cancelEvent(207);
                                i.J.trigger(207, {
                                    goodsInfo: t(
                                        t({}, d),
                                        {},
                                        {
                                            goodsStepPrice:
                                                p.length > 0
                                                    ? {
                                                          goodsStepPriceItemList: p
                                                      }
                                                    : null
                                        }
                                    )
                                });
                                (0, i.dy)();
                            }
                        );
                    }
                    (0, i.h)({
                        title: '请设置阶梯价'
                    });
                })
            ),
            handleBack() {
                var { hasEdit: e } = this;
                e
                    ? this.setData({
                          showBackConfirmDialog: true
                      })
                    : (0, i.dy)();
            },
            handleBackConfirm() {
                (0, i.dy)();
            },
            handleBackCancel() {
                this.setData({
                    showBackConfirmDialog: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/stepPriceSetting/stepPriceSetting.js'
    }
);
require('./packageCreate/pages/stepPriceSetting/stepPriceSetting.js');
