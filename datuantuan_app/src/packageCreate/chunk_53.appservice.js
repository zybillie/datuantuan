$gwx10_XC_49 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_49 || [];
        function gz$gwx10_XC_49_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '拼团商品设置']);
                Z([3, 'idx']);
                Z([[7], [3, 'selectedGoodsList']]);
                Z([3, 'a61']);
                Z([[7], [3, 'idx']]);
                Z([3, 'd7z']);
                Z([[6], [[7], [3, 'item']], [3, 'goods']]);
                Z([3, 'right']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'groupBuyObj']], [3, 'discount']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'goods']], [3, 'needGoToMulSku']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_49 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_49 = true;
        var x = ['./packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_49_1();
            var t55B = _n('r');
            _rz(z, t55B, 'style', 0, e, s, gg);
            var e65B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(t55B, e65B);
            var b75B = _v();
            _(t55B, b75B);
            var o85B = function (o05B, x95B, fA6B, gg) {
                var hC6B = _mz(z, 'v', ['class', 4, 'data-idx', 1], [], o05B, x95B, gg);
                var oD6B = _mz(z, 'dp', ['class', 6, 'goodsInfo', 1], [], o05B, x95B, gg);
                _(hC6B, oD6B);
                var cE6B = _n('v');
                _rz(z, cE6B, 'class', 8, o05B, x95B, gg);
                var oF6B = _v();
                _(cE6B, oF6B);
                if (_oz(z, 9, o05B, x95B, gg)) {
                    oF6B.wxVkey = 1;
                }
                var lG6B = _v();
                _(cE6B, lG6B);
                if (_oz(z, 10, o05B, x95B, gg)) {
                    lG6B.wxVkey = 1;
                }
                oF6B.wxXCkey = 1;
                lG6B.wxXCkey = 1;
                _(hC6B, cE6B);
                _(fA6B, hC6B);
                return fA6B;
            };
            b75B.wxXCkey = 4;
            _2z(z, 3, o85B, e, s, gg, b75B, 'item', 'idx', '');
            var aH6B = _n('an');
            _rz(z, aH6B, 'id', 11, e, s, gg);
            _(t55B, aH6B);
            _(r, t55B);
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
                g = '$gwx10_XC_49';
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
    $gwx10_XC_49();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml'] = [$gwx10_XC_49, './packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml'] = $gwx10_XC_49('./packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml');
}
__wxRoute = 'packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.js';
define(
    'packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.js',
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
        var t = require('../../../c');
        var s = require('../../$/a5');
        require('../../../n/bh/a');
        var i = require('../../c');
        (0, s.p)({
            pageProperties: i.cP,
            data: {
                selectedGoodsList: [],
                deleteedGoodsList: [],
                defaultSuccess: true
            },
            staticData: {
                allGoodsList: [],
                selectedIdxs: []
            },
            onLoad() {
                if (this.cancelGroupBuySetting) {
                    this.cancelGroupBuySetting();
                }
                this.cancelGroupBuySetting = t.J.listenOnce(132, (e) => {
                    var { allGoodsList: s, settedIdxs: i, selectedIdxs: a, activityInfo: o } = e;
                    this.staticData.allGoodsList = s;
                    this.staticData.selectedIdxs = i.concat(a);
                    this.staticData.activityInfo = o;
                    var c = [];
                    this.staticData.selectedIdxs.forEach((e) => {
                        var i = (0, t.dB)(s[e]);
                        var { price: a, discount: o, hasNewEmptyGroupBuyPrice: r } = this._getPrice(i);
                        if (r) {
                            i.hasNewEmptyGroupBuyPrice = true;
                        }
                        c.push({
                            goods: i,
                            groupBuyObj: {
                                num: (0, t.k)(i, 'goodsGroupPurchase.groupParticipantsNum'),
                                price: a,
                                discount: o
                            },
                            idx: e
                        });
                    });
                    var r = !c.some((e) => {
                        var { goods: s } = e;
                        return false === (0, t.k)(s, 'goodsGroupPurchase.defaultSuccess');
                    });
                    this.setData({
                        selectedGoodsList: c,
                        defaultSuccess: r
                    });
                    t.J.cancelEvent(132);
                });
                this.addPickerListener();
            },
            onUnload() {
                if (this.cancelGroupBuySetting) {
                    this.cancelGroupBuySetting();
                }
                if (this.cancelGroupBuyPickerSave) {
                    this.cancelGroupBuyPickerSave();
                }
                if (this.cancelSetSkuToCreateActivityV2) {
                    this.cancelSetSkuToCreateActivityV2();
                }
            },
            addPickerListener() {
                if (this.cancelGroupBuyPickerSave) {
                    this.cancelGroupBuyPickerSave();
                }
                this.cancelGroupBuyPickerSave = t.J.listenOnce(137, (e) => {
                    var { allGoodsList: s, addedIdxs: i, activityInfo: a } = e;
                    this.staticData.allGoodsList = s;
                    this.staticData.activityInfo = a;
                    var { selectedGoodsList: o, deleteedGoodsList: c } = this;
                    i.forEach((e) => {
                        var i = c.findIndex((t) => t.idx === e);
                        if (-1 !== i) {
                            o.push(c[i]);
                            c.splice(i, 1);
                        } else {
                            var a = (0, t.dB)(s[e]);
                            o.push({
                                goods: a,
                                groupBuyObj: {
                                    num: '',
                                    price: ''
                                },
                                idx: e
                            });
                        }
                    });
                    this.staticData.selectedIdxs = this.staticData.selectedIdxs.concat(i);
                    this.setData({
                        selectedGoodsList: o
                    });
                    t.J.cancelEvent(137);
                });
            },
            handleSwitchChange: (0, t._)(function (e) {
                var that = this;
                var { value: i } = e.detail;
                var a = i;
                return (0, t.d)(
                    function () {
                        if (!i) {
                            return (0, t.f)(
                                that.$showModal({
                                    content: '关闭后若帮卖团长或推荐团长余额不足，无法自动退款'
                                }),
                                function (e) {
                                    if (e.cancel) {
                                        a = true;
                                    }
                                }
                            );
                        }
                    },
                    function () {
                        that.setData({
                            defaultSuccess: a
                        });
                    }
                );
            }),
            handleAddGoods() {
                t.J.trigger(136, {
                    allGoodsList: this.staticData.allGoodsList,
                    selectedIdxs: this.staticData.selectedIdxs,
                    activityInfo: this.staticData.activityInfo
                });
                this.addPickerListener();
                (0, t.O)({
                    url: t.L.goodsPicker,
                    params: {
                        need_back: 1,
                        goods_pick_type: i.b2.GROUP_BUY_GOODS_SETTING
                    }
                });
            },
            handleCheckModify(s) {
                var { idx: a, type: o } = (0, t.g)(s);
                var { groupBuyObj: c, goods: r } = this.selectedGoodsList[a];
                if (r.needGoToMulSku && 'price' === o) {
                    var d = this.staticData.activityInfo.isModify;
                    if (this.cancelSetSkuToCreateActivityV2) {
                        this.cancelSetSkuToCreateActivityV2();
                    }
                    this.cancelSetSkuToCreateActivityV2 = t.J.listen(141, (t) => {
                        var { skuList: s } = t;
                        var { skuList: o, quantityType: u } = (0, i.D)(s);
                        var n = (0, i.bL)(o, {
                            isModify: d,
                            goodsInfo: r
                        });
                        n.quantityType = u;
                        Object.assign(r, n);
                        Object.assign(c, this._getPrice(r));
                        this.setData(e({}, 'selectedGoodsList[' + a + '].groupBuyObj', c));
                    });
                    var { skuInfoList: u, specIdsMapSku: n } = r;
                    var l = (0, t.dB)(u) || [];
                    var p = (0, t.dB)(n) || {};
                    t.J.cancel(123);
                    t.J.trigger(123, {
                        skuInfoList: l,
                        specIdsMapSku: p,
                        isFrom: true,
                        editConfig: {
                            showGroupPrice: true,
                            canEditPrice: false,
                            showBatSetPrice: false,
                            showImage: false,
                            showQuantity: false
                        }
                    });
                    (0, t.O)({
                        url: t.L.addGoodsMultiSpec
                    });
                }
            },
            handleGroupPurchase(e) {
                var { idx: s, value: i } = (0, t.g)(e);
                var { selectedGoodsList: a } = this;
                a[s].groupBuyObj.num = i;
            },
            handleGroupPrice(s) {
                var { idx: a, value: o } = (0, t.g)(s);
                var { goods: c, groupBuyObj: r } = this.selectedGoodsList[a];
                r.price = o;
                r.discount = ((0, i.z)((0, t.k)(c, 'skuList[0].priceInYuan')) - (0, i.z)(o)) / 100;
                this.setData(e({}, 'selectedGoodsList[' + a + '].groupBuyObj.discount', r.discount));
            },
            onDelete(e) {
                var { idx: s } = (0, t.g)(e);
                var { selectedGoodsList: i, deleteedGoodsList: a } = this;
                var o = i[s];
                var { goods: c, idx: r } = o;
                o.groupBuyObj = {
                    num: '',
                    price: ''
                };
                delete c.goodsGroupPurchase;
                c.skuList.forEach((e) => {
                    delete e.groupPrice;
                });
                Object.values(c.specIdsMapSku || {}).forEach((e) => {
                    delete e.groupPrice;
                });
                this.staticData.selectedIdxs = this.staticData.selectedIdxs.filter((e) => e !== r);
                a.push(o);
                i.splice(s, 1);
                this.setData({
                    selectedGoodsList: i
                });
            },
            onConfirm() {
                for (var { selectedGoodsList: e, deleteedGoodsList: s, defaultSuccess: a } = this, o = new t.bN(), c = 0; c < e.length; c++) {
                    var { groupBuyObj: r, goods: d } = e[c];
                    o.add('required', r.num, '请设置第' + (c + 1) + '个商品的拼团人数');
                    o.add('onlyPositiveNumber', r.num, '第' + (c + 1) + '个商品的拼团人数格式错误');
                    o.add('numberRange', r.num, 2, 5, '第' + (c + 1) + '个商品拼团人数不得小于1，大于5');
                    o.add('required', r.price, '请设置第' + (c + 1) + '个商品的拼团价格');
                    d.needGoToMulSku ||
                        (o.add('shouldBePrice', r.price, '第' + (c + 1) + '个商品的拼团价格格式错误'),
                        o.add('lessThan', r.price, +(0, t.k)(d, 'skuList[0].priceInYuan'), '第' + (c + 1) + '个商品拼团价格必须低于商品价格'));
                }
                var u = o.validate();
                if (u) {
                    (0, t.h)({
                        title: u,
                        icon: 'none'
                    });
                } else {
                    e.forEach((e) => {
                        var { groupBuyObj: t, goods: s } = e;
                        s.goodsGroupPurchase = {
                            groupParticipantsNum: +t.num,
                            defaultSuccess: a
                        };
                        s.needGoToMulSku || (s.skuList[0].groupPrice = (0, i.z)(t.price));
                    });
                    t.J.triggerOnce(135, {
                        selectedGoodsList: e,
                        deleteedGoodsList: s
                    });
                    (0, t.dy)();
                }
            },
            _getPrice(e) {
                if (e.needGoToMulSku) {
                    var s = [];
                    var a = [];
                    var o = false;
                    e.skuList.forEach((e) => {
                        s.push(e.groupPrice);
                        a.push((0, i.z)(e.priceInYuan) - e.groupPrice);
                        e.groupPrice || (o = true);
                    });
                    if (o) {
                        return {
                            price: '',
                            discount: '',
                            hasNewEmptyGroupBuyPrice: o
                        };
                    }
                    var c = Math.min(...s) / 100;
                    var r = Math.max(...s) / 100;
                    var d = c === r ? c : c + '-' + r;
                    var u = Math.min(...a) / 100;
                    var n = Math.max(...a) / 100;
                    return {
                        price: d,
                        discount: u === n ? u : u + '~' + n,
                        hasNewEmptyGroupBuyPrice: o
                    };
                }
                return {
                    price: (0, t.k)(e, 'skuList[0].groupPrice') / 100,
                    discount: ((0, i.z)((0, t.k)(e, 'skuList[0].priceInYuan')) - (0, t.k)(e, 'skuList[0].groupPrice')) / 100,
                    hasNewEmptyGroupBuyPrice: false
                };
            },
            handleGotoGuide() {
                (0, t.O)({
                    url: t.L.groupBuyGuide,
                    params: {
                        from_group_buy_setting: 1
                    }
                });
                this.$click({
                    page_el_sn: i.a_.groupBuyGuideTip
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.js'
    }
);
require('./packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.js');
