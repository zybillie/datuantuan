$gwx3_XC_91 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_91 || [];
        function gz$gwx3_XC_91_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_91_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_91_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_91_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'inner']);
                Z(z[2]);
                Z([3, 'onImpr']);
                Z([[7], [3, 'orderGoodsList']]);
                Z([3, 'index']);
                Z([3, 'abe']);
                Z([3, 'm4']);
                Z([3, 'aspectFill']);
                Z([3, '130']);
                Z([[6], [[7], [3, 'item']], [3, 'thumbUrl']]);
                Z([3, 'a5_']);
                Z([3, 'handleSelect']);
                Z([3, 'arl a6a']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'CONFIRM_TYPE']], [3, 'RECEIVED']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'selectType']],
                    [[6], [[7], [3, 'CONFIRM_TYPE']], [3, 'RECEIVED']]
                ]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z([[6], [[7], [3, 'CONFIRM_TYPE']], [3, 'NOT_RECEIVED']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'selectType']],
                    [[6], [[7], [3, 'CONFIRM_TYPE']], [3, 'NOT_RECEIVED']]
                ]);
                Z(z[14]);
                Z([3, 'arl']);
                Z(z[16]);
                Z(z[17]);
                Z([[6], [[7], [3, 'CONFIRM_TYPE']], [3, 'REFUND']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'selectType']],
                    [[6], [[7], [3, 'CONFIRM_TYPE']], [3, 'REFUND']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_91_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_91_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_91 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_91 = true;
        var x = ['./mainAsy/a/9.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_91_1();
            var c01 = _v();
            _(r, c01);
            if (_oz(z, 0, e, s, gg)) {
                c01.wxVkey = 1;
                var hA2 = _mz(z, 'c', ['overHeader', -1, 'bind:close', 1, 'canBgClose', 1, 'closeType', 2, 'showClose', 3], [], e, s, gg);
                var oB2 = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 5], [], e, s, gg);
                var cC2 = _v();
                _(oB2, cC2);
                var oD2 = function (aF2, lE2, tG2, gg) {
                    var bI2 = _n('v');
                    _rz(z, bI2, 'class', 8, aF2, lE2, gg);
                    var oJ2 = _mz(z, 'g', ['externalClass', 9, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], aF2, lE2, gg);
                    _(bI2, oJ2);
                    var xK2 = _n('v');
                    _rz(z, xK2, 'class', 13, aF2, lE2, gg);
                    var oL2 = _mz(z, 'v', ['catch:tap', 14, 'class', 1, 'data-index', 2, 'data-item', 3, 'data-type', 4], [], aF2, lE2, gg);
                    var fM2 = _n('m');
                    _rz(z, fM2, 'select', 19, aF2, lE2, gg);
                    _(oL2, fM2);
                    _(xK2, oL2);
                    var cN2 = _mz(z, 'v', ['catch:tap', 20, 'class', 1, 'data-index', 2, 'data-item', 3, 'data-type', 4], [], aF2, lE2, gg);
                    var hO2 = _n('m');
                    _rz(z, hO2, 'select', 25, aF2, lE2, gg);
                    _(cN2, hO2);
                    _(xK2, cN2);
                    var oP2 = _mz(z, 'v', ['catch:tap', 26, 'class', 1, 'data-index', 2, 'data-item', 3, 'data-type', 4], [], aF2, lE2, gg);
                    var cQ2 = _n('m');
                    _rz(z, cQ2, 'select', 31, aF2, lE2, gg);
                    _(oP2, cQ2);
                    _(xK2, oP2);
                    _(bI2, xK2);
                    _(tG2, bI2);
                    return tG2;
                };
                cC2.wxXCkey = 4;
                _2z(z, 6, oD2, e, s, gg, cC2, 'item', 'index', 'index');
                _(hA2, oB2);
                _(c01, hA2);
            }
            c01.wxXCkey = 1;
            c01.wxXCkey = 3;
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
                g = '$gwx3_XC_91';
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
    $gwx3_XC_91();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/9.wxml'] = [$gwx3_XC_91, './mainAsy/a/9.wxml'];
} else {
    __wxAppCode__['mainAsy/a/9.wxml'] = $gwx3_XC_91('./mainAsy/a/9.wxml');
}
__wxRoute = 'mainAsy/a/9';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/9.js';
define(
    'mainAsy/a/9.js',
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
        var s = {
            url: '/api/ktt_order/customer/logistics/pop_up_receipt',
            $c: true,
            $s: true,
            $e: true
        };
        var i = (s) => {
            var i = s.skuNumber;
            return e(
                e({}, s),
                {},
                {
                    goodsNameDesc: i > 1 ? s.goodsName + '等' + i + '个商品' : '',
                    parentGoodsAmountStr: t.N.price(s.parentGoodsAmount, 100),
                    isLocalLifeOrder: s.subActivityType === t.S.LOCAL_LIFE
                }
            );
        };
        (0, t.p)({
            p: {
                orderData: [
                    3,
                    {},
                    function (e) {
                        this.initData(e);
                    }
                ],
                isLocalLife: [2, false]
            },
            d: {
                show: false,
                CONFIRM_TYPE: {
                    RECEIVED: 1,
                    NOT_RECEIVED: 2,
                    REFUND: 3
                },
                orderGoodsList: []
            },
            popUpId: '',
            submiting: false,
            lifetimes: {
                attached() {
                    this.handleSubmit = (0, t.bM)(this.handleSubmit);
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                handleClose() {
                    this.$click({
                        page_el_sn: 8060062
                    });
                    this.tW();
                    this.close();
                },
                tW() {
                    var e = (0, t.k)(this, '$currentPage.pageProperties.page_name');
                    if ('ktt_activity' === e) {
                        var s = (0, t.k)(this, '$currentPage.data.organizer.userNo');
                        if (s) {
                            (0, t.cr)(s);
                        }
                    } else {
                        if ('ktt_index' === e) {
                            (0, t.cr)();
                        }
                    }
                },
                onImpr() {
                    this.$impr({
                        page_el_sn: 6687013,
                        extParams: {
                            pop_up_id: this.popUpId,
                            order_sn_list: JSON.stringify(this.orderGoodsList.map((e) => e.parentOrderSn))
                        }
                    });
                },
                initData(e) {
                    var { orderGoodsList: s = [] } = e;
                    if (s.length > 0) {
                        this.s({
                            show: true,
                            orderGoodsList: s.map(i)
                        });
                        this.popUpId = (0, t.bO)();
                    }
                },
                handleSelect(e) {
                    var { item: s, index: i, type: r } = (0, t.g)(e);
                    s.selectType === r ? (s.selectType = '') : (s.selectType = r);
                    var { orderGoodsList: o } = this;
                    o[i] = s;
                    this.s({
                        orderGoodsList: o
                    });
                },
                handleSubmit: (0, t._)(function () {
                    var that = this;
                    var { orderGoodsList: r, orderData: o } = that;
                    that.$click({
                        page_el_sn: 6687014,
                        extParams: {
                            pop_up_id: that.popUpId,
                            order_list: JSON.stringify(
                                r.map((e) => ({
                                    order_sn: e.parentOrderSn,
                                    operate_type: e.selectType || 4
                                }))
                            )
                        }
                    });
                    that.tW();
                    var a = r.some((e) => !!e.selectType);
                    if (r.every((e) => !!e.selectType)) {
                        if (a) {
                            if (!that.submiting) {
                                that.submiting = true;
                                that.$showLoading({
                                    delay: 1000
                                });
                                var p = r
                                    .filter((e) => e.selectType)
                                    .map((e) => ({
                                        parentOrderSn: e.parentOrderSn,
                                        evaluationResult: e.selectType
                                    }));
                                return (0, t.f)(
                                    that
                                        .$baseRequest(
                                            e(
                                                e({}, s),
                                                {},
                                                {
                                                    data: {
                                                        orderEvaluationList: p,
                                                        checkType: o.checkType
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
                            that.close();
                        }
                    } else {
                        that.$showToast({
                            title: '请确认是否收到商品'
                        });
                    }
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/9.js'
    }
);
require('./mainAsy/a/9.js');
