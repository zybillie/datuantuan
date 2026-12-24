$gwx3_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_20 || [];
        function gz$gwx3_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'ak3']);
                Z([3, 'tX']);
                Z([[6], [[7], [3, 'fmtOrderInfo']], [3, 'parentOrderSn']]);
                Z([3, 'a6h']);
                Z([
                    [2, '<='],
                    [[6], [[6], [[7], [3, 'fmtOrderInfo']], [3, 'subOrderList']], [3, 'length']],
                    [1, 2]
                ]);
                Z([[8], 'orderInfo', [[7], [3, 'fmtOrderInfo']]]);
                Z([3, 'orderInfo']);
                Z(z[8]);
                Z(z[9]);
                Z([[7], [3, 'OPTIONS']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'a6o']);
                Z([[6], [[7], [3, 'item']], [3, 'val']]);
                Z([1, 30]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedVal']],
                    [[6], [[7], [3, 'item']], [3, 'val']]
                ]);
                Z(z[17]);
                Z([[6], [[7], [3, 'fmtOrderInfo']], [3, 'submitBtn']]);
                Z(z[9]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'subOrderList']]);
                Z(z[13]);
                Z([3, 'm4']);
                Z([3, 'aspectFill']);
                Z([3, '76']);
                Z([[6], [[7], [3, 'item']], [3, 'thumbUrl']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_20 = true;
        var x = ['./mainAsy/a/bd.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['orderInfo'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_20_1();
            var b = x[0] + ':orderInfo';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/bd.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                var xC = function (fE, oD, cF, gg) {
                    var oH = _mz(z, 'g', ['externalClass', 24, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], fE, oD, gg);
                    _(cF, oH);
                    return cF;
                };
                oB.wxXCkey = 4;
                _2z(z, 22, xC, e, s, gg, oB, 'item', 'index', 'index');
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
            var z = gz$gwx3_XC_20_1();
            var cQG = _v();
            _(r, cQG);
            if (_oz(z, 0, e, s, gg)) {
                cQG.wxVkey = 1;
                var oRG = _mz(z, 'c', ['overHeader', -1, 'bind:close', 1, 'closeType', 1], [], e, s, gg);
                var lSG = _n('v');
                _rz(z, lSG, 'class', 3, e, s, gg);
                var aTG = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 4, 'data-order-sn', 1], [], e, s, gg);
                var tUG = _n('v');
                _rz(z, tUG, 'class', 6, e, s, gg);
                var eVG = _v();
                _(tUG, eVG);
                if (_oz(z, 7, e, s, gg)) {
                    eVG.wxVkey = 1;
                    var bWG = _v();
                    _(eVG, bWG);
                    var oXG = _oz(z, 9, e, s, gg);
                    var xYG = _gd(x[0], oXG, e_, d_);
                    if (xYG) {
                        var oZG = _1z(z, 8, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        bWG.wxXCkey = 3;
                        xYG(oZG, oZG, bWG, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oXG, x[0], 1, 293);
                    }
                } else {
                    eVG.wxVkey = 2;
                    var f1G = _v();
                    _(eVG, f1G);
                    var c2G = _oz(z, 11, e, s, gg);
                    var h3G = _gd(x[0], c2G, e_, d_);
                    if (h3G) {
                        var o4G = _1z(z, 10, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        f1G.wxXCkey = 3;
                        h3G(o4G, o4G, f1G, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(c2G, x[0], 1, 411);
                    }
                }
                eVG.wxXCkey = 1;
                _(aTG, tUG);
                var c5G = _v();
                _(aTG, c5G);
                var o6G = function (a8G, l7G, t9G, gg) {
                    var bAH = _mz(z, 'v', ['bindtap', 14, 'class', 1, 'data-val', 2], [], a8G, l7G, gg);
                    var oBH = _mz(z, 'm', ['height', 17, 'select', 1, 'width', 2], [], a8G, l7G, gg);
                    _(bAH, oBH);
                    _(t9G, bAH);
                    return t9G;
                };
                c5G.wxXCkey = 4;
                _2z(z, 12, o6G, e, s, gg, c5G, 'item', 'index', 'index');
                _(lSG, aTG);
                var xCH = _mz(z, 'e', ['useNew', -1, 'log', 20], [], e, s, gg);
                _(lSG, xCH);
                _(oRG, lSG);
                _(cQG, oRG);
            }
            cQG.wxXCkey = 1;
            cQG.wxXCkey = 3;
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
                g = '$gwx3_XC_20';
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
    $gwx3_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bd.wxml'] = [$gwx3_XC_20, './mainAsy/a/bd.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bd.wxml'] = $gwx3_XC_20('./mainAsy/a/bd.wxml');
}
__wxRoute = 'mainAsy/a/bd';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bd.js';
define(
    'mainAsy/a/bd.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../../c');
        var r = {
            url: '/api/ktt_order/customer/survey/received_order_submit',
            $c: true,
            $s: true
        };
        (0, t.p)({
            p: {
                orderData: [3, {}]
            },
            d: {
                show: false,
                fmtOrderInfo: {},
                selectedVal: null,
                OPTIONS: [
                    {
                        val: 1,
                        desc: '我已获得会员权益，并能正常使用'
                    },
                    {
                        val: 2,
                        desc: '我未获得团购承诺的会员权益'
                    }
                ]
            },
            submiting: false,
            lifetimes: {
                attached() {
                    this.handleSubmit = (0, t.bM)(this.handleSubmit);
                    this.t('onConfirmCommonToast');
                    this.initData();
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                initData() {
                    var e;
                    var r;
                    var { orderData: i } = this;
                    if ((null == i ? void 0 : i.parentOrderSn) && (null === (e = null == i ? void 0 : i.orderGoodsList) || void 0 === e ? void 0 : e.length)) {
                        this.s({
                            show: true,
                            fmtOrderInfo:
                                ((r = i),
                                {
                                    activityTitle: (null == r ? void 0 : r.activityTitle) || '',
                                    goodsNumber: (null == r ? void 0 : r.goodsNumber) || 0,
                                    parentOrderSn: (null == r ? void 0 : r.parentOrderSn) || '',
                                    orderAmountYuan: t.N.price(null == r ? void 0 : r.parentGoodsAmount, 100),
                                    confirmAtStr: t.N.formatTime(null == r ? void 0 : r.fulfillTime, 'YYYY/MM/dd hh:mm'),
                                    subOrderList: ((null == r ? void 0 : r.orderGoodsList) || []).map((e) => ({
                                        goodsName: e.goodsName || '',
                                        goodsNumber: e.skuNumber || 0,
                                        thumbUrl: e.thumbUrl || (0, t.ed)(),
                                        goodsAmountYuan: t.N.price(e.goodsAmount, 100)
                                    }))
                                })
                        });
                    }
                },
                handleSelect(e) {
                    var r;
                    var { val: i } = (0, t.g)(e);
                    this.$click({
                        page_el_sn: 8568943,
                        extParams: {
                            order_sn: null === (r = this.fmtOrderInfo) || void 0 === r ? void 0 : r.parentOrderSn,
                            operation_type: i
                        }
                    });
                    if (this.selectedVal !== i) {
                        this.s({
                            selectedVal: i
                        });
                    }
                },
                handleSubmit: (0, t._)(function () {
                    var that = this;
                    var { fmtOrderInfo: o, selectedVal: a } = that;
                    that.$click({
                        page_el_sn: 8568839,
                        extParams: {
                            order_operation: JSON.stringify({
                                order_sn: o.parentOrderSn,
                                operation_type: a
                            })
                        }
                    });
                    if (a) {
                        if (!that.submiting) {
                            that.submiting = true;
                            that.$showLoading({
                                mask: true
                            });
                            return (0, t.f)(
                                that
                                    .$baseRequest(
                                        e(
                                            e({}, r),
                                            {},
                                            {
                                                noErrorToast: true,
                                                data: {
                                                    orderEvaluationList: [
                                                        {
                                                            parentOrderSn: o.parentOrderSn || '',
                                                            evaluationResult: a
                                                        }
                                                    ],
                                                    confirmType: 2
                                                }
                                            }
                                        )
                                    )
                                    .catch(() => {}),
                                function () {
                                    that.$hideLoading();
                                    that.submiting = false;
                                    return (0, t.f)(
                                        (0, t.aj)({
                                            title: '提交成功'
                                        }),
                                        function () {
                                            that.close();
                                        }
                                    );
                                }
                            );
                        }
                    } else {
                        that.$showToast({
                            title: '尚未选择，暂不可提交'
                        });
                    }
                }),
                tX(e) {
                    var { orderSn: r } = (0, t.g)(e);
                    this.$impr({
                        page_el_sn: 8568837,
                        extParams: {
                            order_sn: r
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bd.js'
    }
);
require('./mainAsy/a/bd.js');
