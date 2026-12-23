$gwx4_XC_35 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_35 || [];
        function gz$gwx4_XC_35_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
                Z([[7], [3, 'aggregationList']]);
                Z([3, 'index']);
                Z([3, 'i7']);
                Z([[7], [3, 'receivedAggregateCoupon']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'receivedAggregateCoupon']],
                    [
                        [2, '!='],
                        [[6], [[7], [3, 'item']], [3, 'usableRange']],
                        [1, null]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_35 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_35 = true;
        var x = ['./activityAsy/a/3.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_35_1();
            var o2P = _n('c');
            _rz(z, o2P, 'showClose', 0, e, s, gg);
            var c3P = _v();
            _(o2P, c3P);
            var o4P = function (a6P, l5P, t7P, gg) {
                var b9P = _n('v');
                _rz(z, b9P, 'class', 3, a6P, l5P, gg);
                var o0P = _v();
                _(b9P, o0P);
                if (_oz(z, 4, a6P, l5P, gg)) {
                    o0P.wxVkey = 1;
                }
                var xAQ = _v();
                _(b9P, xAQ);
                if (_oz(z, 5, a6P, l5P, gg)) {
                    xAQ.wxVkey = 1;
                }
                o0P.wxXCkey = 1;
                xAQ.wxXCkey = 1;
                _(t7P, b9P);
                return t7P;
            };
            c3P.wxXCkey = 2;
            _2z(z, 1, o4P, e, s, gg, c3P, 'item', 'index', 'index');
            _(r, o2P);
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
                g = '$gwx4_XC_35';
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
    $gwx4_XC_35();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/3.wxml'] = [$gwx4_XC_35, './activityAsy/a/3.wxml'];
} else {
    __wxAppCode__['activityAsy/a/3.wxml'] = $gwx4_XC_35('./activityAsy/a/3.wxml');
}
__wxRoute = 'activityAsy/a/3';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/3.js';
define(
    'activityAsy/a/3.js',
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
        (0, e.p)({
            p: {
                aggregationList: [
                    3,
                    {},
                    function (e) {
                        if (e && e.length > 1) {
                            this.lA(e);
                        }
                    }
                ],
                userName: [
                    0,
                    '',
                    function (e) {
                        this.s({
                            name: e.length > 4 ? e.slice(0, 3) + '…' : e
                        });
                    }
                ],
                receivedAggregateCoupon: [2, false]
            },
            d: {
                PROMOTION_TYPE: e.ak,
                isAllFail: false,
                name: ''
            },
            m: {
                lA(t) {
                    var a = t.filter((e) => !e.receiveSuccess).length === t.length;
                    t.forEach((t) => {
                        var { aggregateResult: a = {} } = t;
                        t.itemfail = this.receivedAggregateCoupon && !t.receiveSuccess;
                        if (t.type === e.ak.NEW_COMMER) {
                            var { mallCouponEventInfo: i, mallCouponVO: o, globalDiscountInfo: s } = a;
                            t.classIcon = t.itemfail ? 'first-discount-gray' : 'first-discount-icon';
                            t.title = '新人首单优惠';
                            t.usableRange = i.usableRange;
                            var n = '';
                            var l = '';
                            if (o) {
                                n = o.duration;
                                l = i.couponAmountDesc;
                            } else if (s) {
                                var { couponAmount: c, period: r } = s || {};
                                l = e.N.price(c || 0, 100);
                                n = r ? '有效期' + r + '天' : '';
                            }
                            t.text = n;
                            t.amount = l;
                            t.amountExplain = '无门槛';
                            var g = (t.amount || '').length;
                            var u = Math.max(g - 3, 0);
                            t.fontSize = 52 - 6 * u;
                            t.subFontSize = Math.ceil(34.32) - 4 * u;
                        } else if (t.type === e.ak.SUPERISE_COUPON) {
                            var { redPacketInfo: m } = a;
                            t.classIcon = t.itemfail ? 'surprie-red-gray' : 'surprie-red-icon';
                            t.title = '团购惊喜红包';
                            t.text = t.receiveSuccess ? (m.usableRange ? '本团购内可用' : this.name + '团购内可用') : '红包剩余可领' + m.remainNum + '/' + m.totalNum;
                            t.amount = t.receiveSuccess ? t.couponDesc : '随机';
                            t.amountExplain = '惊喜红包';
                        } else if (t.type === e.ak.ASSIST_HELP) {
                            var { goodsInfo: p, aidBuyDetail: f } = a;
                            t.itemfail = false;
                            t.classIcon = t.itemfail ? 'assist-help-gray' : 'assist-help-icon';
                            t.title = p.goodsName;
                            t.text = '恭喜您助力成功';
                            t.amount = e.N.price(f.batchDiscountAmount, 100);
                            t.goodsUrl = p.picUrlList && p.picUrlList[0];
                            t.amountExplain = '商品抵扣券';
                            t.receiveSuccess = true;
                        }
                    });
                    this.s({
                        aggregationList: t,
                        isAllFail: a
                    });
                },
                closeDialog() {
                    this.t('closeAggregationDialog');
                },
                lB() {
                    var e = this.receivedAggregateCoupon ? 'closeAggregationDialog' : 'getAggregationPacket';
                    this.t(e);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/3.js'
    }
);
require('./activityAsy/a/3.js');
