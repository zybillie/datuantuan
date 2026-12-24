$gwx10_XC_51 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_51 || [];
        function gz$gwx10_XC_51_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '会员折扣范围设置']);
                Z([3, 'd8s']);
                Z([3, 'handleChangeType']);
                Z([3, 'h9']);
                Z([[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'ALL']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'vipDiscountGoodsRangeType']],
                    [[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'ALL']]
                ]);
                Z(z[3]);
                Z(z[4]);
                Z([[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'NO']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'vipDiscountGoodsRangeType']],
                    [[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'NO']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLotteryChain']]
                ]);
                Z([3, 'handleAddGoods']);
                Z(z[4]);
                Z([
                    [2, '==='],
                    [[7], [3, 'vipDiscountGoodsRangeType']],
                    [[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'PART']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_51 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_51 = true;
        var x = ['./packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_51_1();
            var oZ6B = _n('r');
            _rz(z, oZ6B, 'style', 0, e, s, gg);
            var x16B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oZ6B, x16B);
            var o26B = _n('v');
            _rz(z, o26B, 'class', 2, e, s, gg);
            var c46B = _mz(z, 'v', ['bindtap', 3, 'class', 1, 'data-type', 2], [], e, s, gg);
            var h56B = _v();
            _(c46B, h56B);
            if (_oz(z, 6, e, s, gg)) {
                h56B.wxVkey = 1;
            }
            h56B.wxXCkey = 1;
            _(o26B, c46B);
            var o66B = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-type', 2], [], e, s, gg);
            var c76B = _v();
            _(o66B, c76B);
            if (_oz(z, 10, e, s, gg)) {
                c76B.wxVkey = 1;
            }
            c76B.wxXCkey = 1;
            _(o26B, o66B);
            var f36B = _v();
            _(o26B, f36B);
            if (_oz(z, 11, e, s, gg)) {
                f36B.wxVkey = 1;
                var o86B = _mz(z, 'v', ['bindtap', 12, 'class', 1], [], e, s, gg);
                var l96B = _v();
                _(o86B, l96B);
                if (_oz(z, 14, e, s, gg)) {
                    l96B.wxVkey = 1;
                }
                l96B.wxXCkey = 1;
                _(f36B, o86B);
            }
            var a06B = _n('t');
            _(o26B, a06B);
            var tA7B = _n('t');
            _(o26B, tA7B);
            f36B.wxXCkey = 1;
            _(oZ6B, o26B);
            _(r, oZ6B);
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
                g = '$gwx10_XC_51';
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
    $gwx10_XC_51();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml'] = [$gwx10_XC_51, './packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml'] = $gwx10_XC_51('./packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml');
}
__wxRoute = 'packageCreate/pages/ignoreVipSetting/ignoreVipSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/ignoreVipSetting/ignoreVipSetting.js';
define(
    'packageCreate/pages/ignoreVipSetting/ignoreVipSetting.js',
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

        var t = require('../../$/a5');
        var e = require('../../../c');
        require('../../../n/bh/a');
        var s = require('../../c');
        (0, t.p)({
            pageProperties: s.cR,
            data: {
                selectedGoodsList: [],
                deleteedGoodsList: [],
                VIP_DISCOUNT_GOODS_RANGE_TYPE: s.bO,
                vipDiscountGoodsRangeType: s.bO.ALL,
                isLotteryChain: false
            },
            staticData: {
                allGoodsList: [],
                selectedIdxs: []
            },
            onLoad() {
                if (this.cancelGroupBuySetting) {
                    this.cancelGroupBuySetting();
                }
                this.cancelGroupBuySetting = e.J.listenOnce(133, (t) => {
                    var { allGoodsList: s, settedIdxs: i, selectedIdxs: a = [], activityInfo: o = {}, vipDiscountGoodsRangeType: c, isLotteryChain: d } = t;
                    (s = (0, e.dB)(s)).forEach((t) => {
                        delete t.goodsActivityType;
                    });
                    this.staticData.allGoodsList = s;
                    this.staticData.selectedIdxs = i.concat(a);
                    this.staticData.activityInfo = o;
                    this.setData({
                        selectedGoodsList: this.staticData.selectedIdxs.map((t, e) => ({
                            goods: s[t],
                            idx: e
                        })),
                        vipDiscountGoodsRangeType: c,
                        isLotteryChain: d
                    });
                    e.J.cancelEvent(133);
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
            handleChangeType(t) {
                var { type: s } = (0, e.g)(t);
                this.setData({
                    vipDiscountGoodsRangeType: parseInt(s, 10)
                });
            },
            addPickerListener() {
                if (this.cancelGroupBuyPickerSave) {
                    this.cancelGroupBuyPickerSave();
                }
                this.cancelGroupBuyPickerSave = e.J.listenOnce(137, (t) => {
                    var { allGoodsList: i, addedIdxs: a, activityInfo: o, deleteIdxs: c } = t;
                    this.staticData.allGoodsList = i;
                    this.staticData.activityInfo = o;
                    var { selectedGoodsList: d } = this;
                    var n = d
                        .filter((t) => -1 === c.indexOf(t.idx))
                        .concat(
                            a.map((t) => ({
                                goods: i[t],
                                idx: t
                            }))
                        );
                    var r = c.map((t) => ({
                        goods: i[t],
                        idx: t
                    }));
                    this.staticData.selectedIdxs = n.map((t) => t.idx);
                    this.setData({
                        selectedGoodsList: n,
                        deleteedGoodsList: r,
                        vipDiscountGoodsRangeType: s.bO.PART
                    });
                    e.J.cancelEvent(137);
                });
            },
            handleAddGoods() {
                e.J.trigger(136, {
                    allGoodsList: this.staticData.allGoodsList,
                    selectedIdxs: this.staticData.selectedIdxs,
                    activityInfo: this.staticData.activityInfo
                });
                this.addPickerListener();
                (0, e.O)({
                    url: e.L.goodsPicker,
                    params: {
                        need_back: 1,
                        can_remove: 1,
                        goods_pick_type: s.b2.IGNORE_VIP_DISCOUNT
                    }
                });
            },
            onConfirm() {
                var { selectedGoodsList: t, deleteedGoodsList: i, vipDiscountGoodsRangeType: a } = this;
                if (a === s.bO.PART && !t.length) {
                    return this.$showToast({
                        title: '请先选择商品'
                    });
                }
                e.J.triggerOnce(135, {
                    selectedGoodsList: t,
                    deleteedGoodsList: i,
                    vipDiscountGoodsRangeType: a
                });
                (0, e.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/ignoreVipSetting/ignoreVipSetting.js'
    }
);
require('./packageCreate/pages/ignoreVipSetting/ignoreVipSetting.js');
