$gwx4_XC_18 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_18 || [];
        function gz$gwx4_XC_18_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'ck']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'displayList']],
                    [[6], [[7], [3, 'displayList']], [3, 'length']]
                ]);
                Z([[7], [3, 'displayList']]);
                Z([3, 'index']);
                Z([3, 'cp']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LW_PRIZE_TYPE']], [3, 'CUSTOM_PRIZE']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'NORMAL']]
                    ],
                    [1, 'cr'],
                    [1, 'cs']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'displayList']], [3, 'length']],
                            [1, 1]
                        ]
                    ],
                    [1, 'margin-bottom: 0rpx;'],
                    [1, '']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                    [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'EXPIRED']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                    [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'USED']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LW_PRIZE_TYPE']], [3, 'PHYSICAL_PRIZE']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'item']], [3, 'isAfterSale']],
                        [[6], [[7], [3, 'item']], [3, 'orderStatus']]
                    ],
                    [1, 'cq'],
                    [1, 'co']
                ]);
                Z(z[9]);
                Z([[6], [[7], [3, 'item']], [3, 'orderStatus']]);
                Z([3, 'c2']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PHYSICAL_PRIZE_STATUS']], [3, 'LOGISTICS']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PHYSICAL_PRIZE_STATUS']], [3, 'SUCCESS']]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                    [[6], [[7], [3, 'PHYSICAL_PRIZE_STATUS']], [3, 'LOGISTICS']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'NORMAL']]
                    ],
                    [1, 'co'],
                    [1, 'cq']
                ]);
                Z(z[9]);
                Z(z[10]);
                Z(z[11]);
                Z([[7], [3, 'showExplainTip']]);
                Z([[7], [3, 'showRedeemMethodDialog']]);
                Z([3, 'aeE']);
                Z([3, '知道了']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_18 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_18 = true;
        var x = ['./activityAsy/a/l.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_18_1();
            var e4F = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var b5F = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 2], [], e, s, gg);
            var o6F = _v();
            _(b5F, o6F);
            if (_oz(z, 3, e, s, gg)) {
                o6F.wxVkey = 1;
                var o8F = _v();
                _(o6F, o8F);
                var f9F = function (hAG, c0F, oBG, gg) {
                    var oDG = _n('v');
                    _rz(z, oDG, 'class', 6, hAG, c0F, gg);
                    var lEG = _v();
                    _(oDG, lEG);
                    if (_oz(z, 7, hAG, c0F, gg)) {
                        lEG.wxVkey = 1;
                        var aFG = _mz(z, 'v', ['class', 8, 'style', 1], [], hAG, c0F, gg);
                        var tGG = _v();
                        _(aFG, tGG);
                        if (_oz(z, 10, hAG, c0F, gg)) {
                            tGG.wxVkey = 1;
                        }
                        var eHG = _v();
                        _(aFG, eHG);
                        if (_oz(z, 11, hAG, c0F, gg)) {
                            eHG.wxVkey = 1;
                        }
                        tGG.wxXCkey = 1;
                        eHG.wxXCkey = 1;
                        _(lEG, aFG);
                    } else if (_oz(z, 12, hAG, c0F, gg)) {
                        lEG.wxVkey = 2;
                        var bIG = _mz(z, 'v', ['class', 13, 'style', 1], [], hAG, c0F, gg);
                        var oJG = _v();
                        _(bIG, oJG);
                        if (_oz(z, 15, hAG, c0F, gg)) {
                            oJG.wxVkey = 1;
                        }
                        var xKG = _n('v');
                        _rz(z, xKG, 'class', 16, hAG, c0F, gg);
                        var oLG = _v();
                        _(xKG, oLG);
                        if (_oz(z, 17, hAG, c0F, gg)) {
                            oLG.wxVkey = 1;
                            var fMG = _v();
                            _(oLG, fMG);
                            if (_oz(z, 18, hAG, c0F, gg)) {
                                fMG.wxVkey = 1;
                            }
                            fMG.wxXCkey = 1;
                        } else {
                            oLG.wxVkey = 2;
                        }
                        oLG.wxXCkey = 1;
                        _(bIG, xKG);
                        oJG.wxXCkey = 1;
                        _(lEG, bIG);
                    } else {
                        lEG.wxVkey = 3;
                        var cNG = _mz(z, 'v', ['class', 19, 'style', 1], [], hAG, c0F, gg);
                        var hOG = _v();
                        _(cNG, hOG);
                        if (_oz(z, 21, hAG, c0F, gg)) {
                            hOG.wxVkey = 1;
                        }
                        var oPG = _v();
                        _(cNG, oPG);
                        if (_oz(z, 22, hAG, c0F, gg)) {
                            oPG.wxVkey = 1;
                        }
                        hOG.wxXCkey = 1;
                        oPG.wxXCkey = 1;
                        _(lEG, cNG);
                    }
                    lEG.wxXCkey = 1;
                    _(oBG, oDG);
                    return oBG;
                };
                o8F.wxXCkey = 2;
                _2z(z, 4, f9F, e, s, gg, o8F, 'item', 'index', 'index');
                var x7F = _v();
                _(o6F, x7F);
                if (_oz(z, 23, e, s, gg)) {
                    x7F.wxVkey = 1;
                }
                x7F.wxXCkey = 1;
            } else {
                o6F.wxVkey = 2;
            }
            o6F.wxXCkey = 1;
            _(e4F, b5F);
            _(r, e4F);
            var t3F = _v();
            _(r, t3F);
            if (_oz(z, 24, e, s, gg)) {
                t3F.wxVkey = 1;
                var cQG = _mz(z, 'i', ['overDialog', -1, 'bind:confirm', 25, 'confirmText', 1], [], e, s, gg);
                _(t3F, cQG);
            }
            t3F.wxXCkey = 1;
            t3F.wxXCkey = 3;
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
                g = '$gwx4_XC_18';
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
    $gwx4_XC_18();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/l.wxml'] = [$gwx4_XC_18, './activityAsy/a/l.wxml'];
} else {
    __wxAppCode__['activityAsy/a/l.wxml'] = $gwx4_XC_18('./activityAsy/a/l.wxml');
}
__wxRoute = 'activityAsy/a/l';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/l.js';
define(
    'activityAsy/a/l.js',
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

        var e = require('../../c');
        var r = require('../$/g4');
        var i = require('../$/g5');
        require('../../n/bh/a');
        var t = {
            NORMAL: 0,
            EXPIRED: 1,
            USED: 2
        };
        (0, e.p)({
            p: {
                prizeList: [
                    4,
                    [],
                    function (e) {
                        if (e.length && this.currentIndex < 0) {
                            this.formatPrizeList(e);
                        }
                    }
                ],
                fromOrderChance: [2, false]
            },
            lifetimes: {
                detached() {
                    e.J.cancel(209);
                }
            },
            d: {
                LW_PRIZE_TYPE: r.L,
                PRIZE_STATUS: t,
                PHYSICAL_PRIZE_STATUS: i.P,
                displayList: [],
                showExplainTip: false,
                currentIndex: -1,
                showRedeemMethodDialog: false
            },
            m: {
                formatPrizeList(i) {
                    var o;
                    var s = !!i.find((e) => e.prizeType === r.L.DISCOUNT_COUPON || e.prizeType === r.L.CASH_COUPON);
                    o = i.map((i) => {
                        var o;
                        var s;
                        var d;
                        var a;
                        var n;
                        var c;
                        var u;
                        var p;
                        var P;
                        var m = e.N.price(i.couponPrize && i.couponPrize.minAmount, 100);
                        var z = e.N.price(i.couponPrize && i.couponPrize.discountAmount, 100);
                        var S = e.N.formatTime(Math.floor(i.couponPrize && i.couponPrize.endTime / 1000), 'YYYY/MM/dd hh:mm') + '后过期';
                        if (i.prizeType === r.L.DISCOUNT_COUPON) {
                            (s = '满' + m + '可用'), (c = i.couponPrize.prizeStatus);
                        } else {
                            i.prizeType === r.L.CASH_COUPON
                                ? ((s = '无门槛优惠券'), (c = i.couponPrize.prizeStatus))
                                : i.prizeType === r.L.PHYSICAL_PRIZE
                                ? ((o = i.goodsPrize && i.goodsPrize.goodsPrizeName),
                                  (c = i.goodsPrize.prizeStatus),
                                  (p = i.goodsPrize.orderAggregateStatus || ''),
                                  (u = e.V[p] || ''),
                                  (P = !(p === e.U.PAY || p === e.U.SHIP)))
                                : ((c = i.customPrize.prizeStatus),
                                  (o = i.customPrize && i.customPrize.customPrizeName),
                                  (s = '兑换码:' + (d = i.customPrize && i.customPrize.redeemCode)),
                                  (a = e.N.formatTime(Math.floor(i.customPrize && i.customPrize.redeemDeadline / 1000), 'YYYY/MM/dd hh:mm') + '后过期'),
                                  (n = i.customPrize && i.customPrize.redeemWxId));
                        }
                        return {
                            discountAmount: z,
                            titleText: o,
                            timeText: S,
                            prizeType: i.prizeType,
                            prizeStatus: c || t.NORMAL,
                            discountText: s,
                            redeemCode: d,
                            redeemDeadline: a,
                            redeemWxId: n,
                            recordSn: i.recordSn,
                            orderSn: i.goodsPrize && i.goodsPrize.orderSn,
                            collectionActivityNo: i.shadowActivityNo,
                            orderStatus: p,
                            orderStatusText: u,
                            isAfterSale: P
                        };
                    });
                    this.s({
                        displayList: o,
                        showExplainTip: s
                    });
                },
                k2(r) {
                    var { wxid: i } = (0, e.g)(r);
                    (0, e.P)({
                        data: i
                    });
                },
                closeDialog() {
                    var e = {};
                    if (this.fromOrderChance) {
                        e.fromOrderChance = true;
                    }
                    this.t('close', e);
                },
                aeD() {
                    this.s({
                        showRedeemMethodDialog: true
                    });
                },
                aeE() {
                    this.s({
                        showRedeemMethodDialog: false
                    });
                },
                aeF() {
                    (0, e.T)({
                        pageName: 'ktt_point_rule',
                        params: {
                            is_lw_coupon: true
                        }
                    });
                },
                k0(r) {
                    var { currentPrize: t, currentIndex: o } = (0, e.g)(r);
                    var s = e.L.orderDetail;
                    if (t.prizeStatus === i.P.LOGISTICS) {
                        s = e.L.logisticsInfo;
                        this.s({
                            currentIndex: o
                        });
                        e.J.cancel(209);
                        e.J.listen(209, (r) => {
                            var { currentIndex: t, displayList: o } = this;
                            o[t].orderSn = r.orderSn;
                            o[t].prizeStatus = i.P.SUCCESS;
                            o[t].orderStatus = e.U.PAY;
                            o[t].orderStatusText = e.V[e.U.PAY];
                            o[t].isAfterSale = false;
                            this.s({
                                displayList: o,
                                currentIndex: t
                            });
                        });
                    }
                    (0, e.O)({
                        url: s,
                        params: {
                            lw_record_sn: t.recordSn,
                            order_sn: t.orderSn,
                            collection_activity_no: t.collectionActivityNo
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/l.js'
    }
);
require('./activityAsy/a/l.js');
