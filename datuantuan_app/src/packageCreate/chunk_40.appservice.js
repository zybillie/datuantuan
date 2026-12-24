$gwx10_XC_35 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_35 || [];
        function gz$gwx10_XC_35_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, 'isBackModalShow']);
                Z([[6], [[7], [3, 'context']], [3, 'pageTitle']]);
                Z([3, 'be5']);
                Z([3, 'aiy']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'selectGoodsCount']],
                    [[6], [[7], [3, 'goodsList']], [3, 'length']]
                ]);
                Z([[7], [3, 'canModifyMultipleDiscount']]);
                Z([[7], [3, 'discountItemList']]);
                Z([3, 'index']);
                Z(z[7]);
                Z([3, '162']);
                Z(z[7]);
                Z([[7], [3, 'isBackModalShow']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'handleConfirmBack']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'd5g']);
                Z(z[2]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_35 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_35 = true;
        var x = ['./packageCreate/pages/createDiscountAdd/createDiscountAdd.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_35_1();
            var aRVB = _n('r');
            _rz(z, aRVB, 'style', 0, e, s, gg);
            var bUVB = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'data-path', 1, 'title', 2], [], e, s, gg);
            _(aRVB, bUVB);
            var oVVB = _n('v');
            _rz(z, oVVB, 'class', 4, e, s, gg);
            var xWVB = _n('v');
            _rz(z, xWVB, 'class', 5, e, s, gg);
            var oXVB = _v();
            _(xWVB, oXVB);
            if (_oz(z, 6, e, s, gg)) {
                oXVB.wxVkey = 1;
            }
            var fYVB = _v();
            _(xWVB, fYVB);
            if (_oz(z, 7, e, s, gg)) {
                fYVB.wxVkey = 1;
            }
            oXVB.wxXCkey = 1;
            fYVB.wxXCkey = 1;
            _(oVVB, xWVB);
            var cZVB = _v();
            _(oVVB, cZVB);
            var h1VB = function (c3VB, o2VB, o4VB, gg) {
                var a6VB = _v();
                _(o4VB, a6VB);
                if (_oz(z, 10, c3VB, o2VB, gg)) {
                    a6VB.wxVkey = 1;
                }
                a6VB.wxXCkey = 1;
                return o4VB;
            };
            cZVB.wxXCkey = 2;
            _2z(z, 8, h1VB, e, s, gg, cZVB, 'item', 'index', 'index');
            var t7VB = _n('t');
            _rz(z, t7VB, 'deltaHeight', 11, e, s, gg);
            _(oVVB, t7VB);
            _(aRVB, oVVB);
            var tSVB = _v();
            _(aRVB, tSVB);
            if (_oz(z, 12, e, s, gg)) {
                tSVB.wxVkey = 1;
                var e8VB = _n('t');
                _(tSVB, e8VB);
            }
            var eTVB = _v();
            _(aRVB, eTVB);
            if (_oz(z, 13, e, s, gg)) {
                eTVB.wxVkey = 1;
                var b9VB = _mz(z, 'i', ['overHeader', -1, 'bindcancel', 14, 'bindconfirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4, 'data-path', 5], [], e, s, gg);
                _(eTVB, b9VB);
            }
            tSVB.wxXCkey = 1;
            tSVB.wxXCkey = 3;
            eTVB.wxXCkey = 1;
            eTVB.wxXCkey = 3;
            _(r, aRVB);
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
                g = '$gwx10_XC_35';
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
    $gwx10_XC_35();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/createDiscountAdd/createDiscountAdd.wxml'] = [$gwx10_XC_35, './packageCreate/pages/createDiscountAdd/createDiscountAdd.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/createDiscountAdd/createDiscountAdd.wxml'] = $gwx10_XC_35('./packageCreate/pages/createDiscountAdd/createDiscountAdd.wxml');
}
__wxRoute = 'packageCreate/pages/createDiscountAdd/createDiscountAdd';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/createDiscountAdd/createDiscountAdd.js';
define(
    'packageCreate/pages/createDiscountAdd/createDiscountAdd.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../$/a5');
        var i = require('../../../c');
        var s = require('../../c');
        var o = require('../../$/ky');
        var n = (t) =>
            t === s.b0.multiple
                ? {
                      goodsMinNumber: 0,
                      percent: 0
                  }
                : {
                      minAmount: 0,
                      discountAmount: 0
                  };
        var u = (t) =>
            t === s.b0.multiple
                ? {
                      sourceToView: (t) => {
                          var { goodsMinNumber: e, percent: i } = t;
                          return {
                              goodsMinNumber: e || 0,
                              percent: i / 10 || 0
                          };
                      },
                      viewToSource(t) {
                          var { goodsMinNumber: e, percent: i } = t;
                          return {
                              goodsMinNumber: parseInt(e || 0),
                              percent: parseFloat(10 * i || 0)
                          };
                      }
                  }
                : {
                      sourceToView(t) {
                          var { minAmount: e, discountAmount: s } = t;
                          return {
                              minAmount: +i.N.price(e, 100),
                              discountAmount: +i.N.price(s, 100)
                          };
                      },
                      viewToSource(t) {
                          var { minAmount: e, discountAmount: i } = t;
                          return {
                              minAmount: Math.round(100 * parseFloat(e || 0)),
                              discountAmount: Math.round(100 * parseFloat(i || 0))
                          };
                      }
                  };
        (0, e.p)({
            mixins: [i.gl],
            pageProperties: s.cc,
            data: {
                DISCOUNT_PAGE_TYPE: s.b0,
                discountType: s.b0.discount,
                canModifyMultipleDiscount: true,
                context: {
                    ignoreKey: 'ignoreFullReduction',
                    pageTitle: '创建满减优惠',
                    discountName: '满减优惠',
                    settingName: '金额',
                    maxDiscountItemNum: 5
                },
                discountItemList: [n()],
                hasInputCount: 0,
                selectGoodsCount: 0,
                goodsList: []
            },
            onLoad() {
                this.setup();
                this.unsubscribeReqSetItem = i.J.listen(87, this.onReqSetItem.bind(this));
                i.J.listen(104, this.onReqDiscountGoods.bind(this));
            },
            setup() {
                var t = {
                    discountType: this.$query.show_coupon || ''
                };
                if (t.discountType === s.b0.multiple) {
                    Object.assign(t, {
                        context: {
                            ignoreKey: 'ignoreQuantityDiscount',
                            pageTitle: '多件多折',
                            discountName: '多件多折优惠',
                            settingName: '折扣',
                            maxDiscountItemNum: 3
                        },
                        discountItemList: [n(t.discountType)]
                    });
                }
                this.setData(t);
            },
            onUnload() {
                if (this.unsubscribeReqSetItem) {
                    this.unsubscribeReqSetItem();
                }
                i.J.cancel(104);
            },
            onReqSetItem(t) {
                var { list: e = [] } = t;
                var { discountType: s } = this;
                this.setData({
                    discountItemList: e.map(u(s).sourceToView),
                    hasInputCount: e.length
                });
                i.J.cancelEvent(87);
            },
            onReqDiscountGoods(t) {
                var { goodsList: e = [], canModifyMultipleDiscount: i = true } = t || {};
                var {
                    context: { ignoreKey: s }
                } = this;
                this.setData({
                    goodsList: e,
                    canModifyMultipleDiscount: i,
                    selectGoodsCount: e.filter((t) => t[s]).length
                });
            },
            handleInput(e) {
                var { value: s, path: o } = (0, i.g)(e);
                this.setData(t({}, o, ('' + s).trim()));
                this.calcHasInputItemCount();
            },
            handlePriceBlur(e) {
                var { value: s, path: o } = (0, i.g)(e);
                this.setData(t({}, o, +i.N.price(s)));
                this.calcHasInputItemCount();
            },
            handleNumberBlur(e) {
                var { value: s, path: o } = (0, i.g)(e);
                this.setData(t({}, o, parseInt(s) || 0));
                this.calcHasInputItemCount();
            },
            handleDiscountBlur(e) {
                var { value: s, path: o } = (0, i.g)(e);
                this.setData(t({}, o, +i.N.price(10 * parseInt(10 * s), 100)));
                this.calcHasInputItemCount();
            },
            addItem() {
                var {
                    discountItemList: t,
                    context: { maxDiscountItemNum: e, discountName: i },
                    discountType: s
                } = this;
                t.length >= e
                    ? this.$showToast({
                          title: '最多只能添加' + e + '个' + i
                      })
                    : (t.push(n(s)),
                      this.setData({
                          discountItemList: t
                      }));
            },
            delItem(t) {
                var { index: e } = (0, i.g)(t);
                var { discountItemList: s } = this;
                s.splice(e, 1);
                this.setData({
                    discountItemList: s
                });
                this.calcHasInputItemCount();
            },
            handleConfirmBack(t) {
                this.setDataBooleanChange(t);
                (0, i.dy)();
            },
            gotoSelectGoods() {
                var { goodsList: t = [], discountType: e } = this;
                if (t.length) {
                    i.J.cancel(105);
                    i.J.listen(105, this.onReqDiscountGoods.bind(this));
                    i.J.trigger(104, {
                        goodsList: t
                    });
                    (0, i.O)({
                        url: i.L.createDiscountBindGoods,
                        params: {
                            show_coupon: e
                        }
                    });
                }
            },
            calcHasInputItemCount() {
                var { discountItemList: t = [], discountType: e } = this;
                var i = t.reduce(
                    ((t) =>
                        function (e, i) {
                            if (void 0 === e) {
                                e = 0;
                            }
                            if (t === s.b0.multiple) {
                                var { goodsMinNumber: o, percent: n } = i;
                                return o && n ? e + 1 : e;
                            }
                            var { minAmount: u, discountAmount: a } = i;
                            return u && a ? e + 1 : e;
                        })(e),
                    0
                );
                this.setData({
                    hasInputCount: i
                });
            },
            submit() {
                var { discountItemList: t = [], goodsList: e = [], discountType: n } = this;
                var a = ((t) => (t === s.b0.multiple ? o.v : o.a))(n)({
                    items: t
                });
                if (a) {
                    this.$showToast({
                        title: a
                    });
                } else {
                    var c = t.map(u(n).viewToSource).sort(
                        (
                            (t) => (e, i) =>
                                t === s.b0.multiple ? e.goodsMinNumber - i.goodsMinNumber : e.minAmount - i.minAmount
                        )(n)
                    );
                    i.J.trigger(88, {
                        list: c,
                        goodsList: e
                    });
                    n !== s.b0.discount
                        ? (0, i.dy)()
                        : (0, i.dz)({
                              url: i.L.createDiscount,
                              params: {
                                  show_coupon: n
                              }
                          });
                }
            },
            handleBack(t) {
                if (!this.canModifyMultipleDiscount) {
                    return (0, i.dy)();
                }
                this.setDataBooleanChange(t);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/createDiscountAdd/createDiscountAdd.js'
    }
);
require('./packageCreate/pages/createDiscountAdd/createDiscountAdd.js');
