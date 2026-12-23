$gwx14_XC_46 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_46 || [];
        function gz$gwx14_XC_46_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, '']);
                Z([3, 'handleCheckProtocol']);
                Z([3, 'wx/0722']);
                Z([3, 'g6h']);
                Z([[6], [[7], [3, '$gray']], [3, 'supplySupportStarApply']]);
                Z([3, 'handleStarApply']);
                Z([3, 'g5y']);
                Z([3, 'wx/da4fbd.jpeg.slim.jpeg']);
                Z([3, 'g5z']);
                Z([3, 'g56']);
                Z([3, 'wx/85cf']);
                Z([3, 'g57']);
                Z([3, 'switchDataIntroDialog']);
                Z([3, 'wx/5cc1']);
                Z([3, 'g58']);
                Z([3, 'g59']);
                Z(z[12]);
                Z(z[13]);
                Z([[7], [3, 'rankList']]);
                Z([3, 'rank']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[7], [3, 'rank']],
                        [1, 21]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'isSelf']]
                ]);
                Z([3, 'mk g6b']);
                Z([3, 'dot']);
                Z(z[24]);
                Z([[6], [[7], [3, 'item']], [3, 'isSelf']]);
                Z(z[24]);
                Z([3, 'wx/c84b']);
                Z([3, 'g6e']);
                Z([[7], [3, 'showContactModal']]);
                Z(z[1]);
                Z([3, 'wx/a710']);
                Z([3, 'm1']);
                Z([[7], [3, 'showDataIntroDialog']]);
                Z(z[14]);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_46 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_46 = true;
        var x = ['./packageToC/pages/officialAidStatLand/officialAidStatLand.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['dot'] = function (e, s, r, gg) {
            var z = gz$gwx14_XC_46_1();
            var b = x[0] + ':dot';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToC/pages/officialAidStatLand/officialAidStatLand.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'a', ['src', 28, 'vClass', 1], [], e, s, gg);
                _(r, oB);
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
            var z = gz$gwx14_XC_46_1();
            var oB0B = _n('r');
            _rz(z, oB0B, 'style', 0, e, s, gg);
            var eF0B = _mz(z, 'el', ['usePlace', -1, 'v2', -1, 'showHeader', 1, 'title', 1], [], e, s, gg);
            var bG0B = _mz(z, 'a', ['bindtap', 3, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(eF0B, bG0B);
            _(oB0B, eF0B);
            var lC0B = _v();
            _(oB0B, lC0B);
            if (_oz(z, 6, e, s, gg)) {
                lC0B.wxVkey = 1;
                var oH0B = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
                var xI0B = _mz(z, 'a', ['lazyLoad', -1, 'src', 9, 'vClass', 1], [], e, s, gg);
                _(oH0B, xI0B);
                _(lC0B, oH0B);
            }
            var oJ0B = _n('v');
            _rz(z, oJ0B, 'class', 11, e, s, gg);
            var fK0B = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
            _(oJ0B, fK0B);
            var cL0B = _mz(z, 'a', ['lazyLoad', -1, 'bind:tap', 14, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(oJ0B, cL0B);
            _(oB0B, oJ0B);
            var hM0B = _n('v');
            _rz(z, hM0B, 'class', 17, e, s, gg);
            var oN0B = _mz(z, 'a', ['src', 18, 'vClass', 1], [], e, s, gg);
            _(hM0B, oN0B);
            var cO0B = _v();
            _(hM0B, cO0B);
            var oP0B = function (aR0B, lQ0B, tS0B, gg) {
                var bU0B = _v();
                _(tS0B, bU0B);
                if (_oz(z, 22, aR0B, lQ0B, gg)) {
                    bU0B.wxVkey = 1;
                    var xW0B = _n('v');
                    _rz(z, xW0B, 'class', 23, aR0B, lQ0B, gg);
                    var oX0B = _v();
                    _(xW0B, oX0B);
                    var fY0B = _oz(z, 24, aR0B, lQ0B, gg);
                    var cZ0B = _gd(x[0], fY0B, e_, d_);
                    if (cZ0B) {
                        var h10B = {};
                        var cur_globalf = gg.f;
                        oX0B.wxXCkey = 3;
                        cZ0B(h10B, h10B, oX0B, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(fY0B, x[0], 28, 432);
                    }
                    var o20B = _v();
                    _(xW0B, o20B);
                    var c30B = _oz(z, 25, aR0B, lQ0B, gg);
                    var o40B = _gd(x[0], c30B, e_, d_);
                    if (o40B) {
                        var l50B = {};
                        var cur_globalf = gg.f;
                        o20B.wxXCkey = 3;
                        o40B(l50B, l50B, o20B, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(c30B, x[0], 28, 473);
                    }
                    _(bU0B, xW0B);
                }
                var oV0B = _v();
                _(tS0B, oV0B);
                if (_oz(z, 26, aR0B, lQ0B, gg)) {
                    oV0B.wxVkey = 1;
                }
                bU0B.wxXCkey = 1;
                oV0B.wxXCkey = 1;
                return tS0B;
            };
            cO0B.wxXCkey = 2;
            _2z(z, 20, oP0B, e, s, gg, cO0B, 'item', 'index', 'rank');
            _(oB0B, hM0B);
            var a60B = _n('t');
            _(oB0B, a60B);
            var aD0B = _v();
            _(oB0B, aD0B);
            if (_oz(z, 30, e, s, gg)) {
                aD0B.wxVkey = 1;
                var t70B = _n('c');
                _rz(z, t70B, 'showClose', 31, e, s, gg);
                var e80B = _mz(z, 'a', ['showMenuByLongpress', -1, 'src', 32, 'vClass', 1], [], e, s, gg);
                _(t70B, e80B);
                _(aD0B, t70B);
            }
            var tE0B = _v();
            _(oB0B, tE0B);
            if (_oz(z, 34, e, s, gg)) {
                tE0B.wxVkey = 1;
                var b90B = _mz(z, 'c', ['bind:close', 35, 'closeType', 1], [], e, s, gg);
                _(tE0B, b90B);
            }
            lC0B.wxXCkey = 1;
            lC0B.wxXCkey = 3;
            aD0B.wxXCkey = 1;
            aD0B.wxXCkey = 3;
            tE0B.wxXCkey = 1;
            tE0B.wxXCkey = 3;
            _(r, oB0B);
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
                g = '$gwx14_XC_46';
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
    $gwx14_XC_46();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/officialAidStatLand/officialAidStatLand.wxml'] = [$gwx14_XC_46, './packageToC/pages/officialAidStatLand/officialAidStatLand.wxml'];
} else {
    __wxAppCode__['packageToC/pages/officialAidStatLand/officialAidStatLand.wxml'] = $gwx14_XC_46('./packageToC/pages/officialAidStatLand/officialAidStatLand.wxml');
}
__wxRoute = 'packageToC/pages/officialAidStatLand/officialAidStatLand';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/officialAidStatLand/officialAidStatLand.js';
define(
    'packageToC/pages/officialAidStatLand/officialAidStatLand.js',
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

        var t = require('../../../c');
        var a = require('../../$/a5');
        var e = require('../../c');
        var r = (t) => (t || '').replace(/\-/g, '/');
        (0, a.p)({
            pageProperties: e.a9,
            data: {
                userInfo: {},
                hasProtocol: false,
                showContactModal: false,
                taskSchedule: 0,
                startTime: '',
                endTime: '',
                newHsellCaptCnt: 0,
                supplyImprCnt: 0,
                orderAmt: 0,
                rankList: [],
                WomLvl_Map: {
                    0: '未解锁',
                    1: '黄金口碑',
                    2: '铂金口碑',
                    3: '黑金口碑'
                },
                rank: 0,
                targetOrderAmt: 0,
                womLvl: 0,
                pt: '',
                showDataIntroDialog: false,
                DATA_INTRO: [
                    {
                        name: '数据更新周期：',
                        content: '当日数据次日更新'
                    },
                    {
                        name: '目标完成度：',
                        content: '当前累计供货交易额/目标供货交易额'
                    },
                    {
                        name: '目标供货交易额：',
                        content: '扶持期间的目标供货交易额'
                    },
                    {
                        name: '供货交易额：',
                        content: '扶持开始到昨日的累积供货交易额'
                    },
                    {
                        name: '供货团曝光次数：',
                        content: '扶持开始到昨日供货团长的供货团的累计曝光次数'
                    },
                    {
                        name: '新增有效帮卖关系数：',
                        content: '扶持开始到昨日新增且产生订单的帮卖团长数'
                    }
                ],
                $gray: {
                    supplySupportStarApply: false
                }
            },
            onLoad() {
                this.queryStatisticData();
            },
            queryStatisticData: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/supply_support/v2/data',
                            $c: true
                        })
                        .catch((a) => {
                            if (35013 === (null == a ? void 0 : a.error_code)) {
                                setTimeout(() => {
                                    (0, t.bk)({
                                        url: t.L.index
                                    });
                                }, 2000);
                            }
                        }),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var {
                                startTime: n,
                                endTime: o,
                                supplyImprCnt: s,
                                newHsellCaptCnt: l,
                                taskSchedule: p,
                                targetOrderAmt: i,
                                orderAmt: u,
                                supportRankVolist: c,
                                rank: d,
                                womLvl: m,
                                pt: h
                            } = e.result;
                            that.setData({
                                taskSchedule: +(100 * (p || 0)).toFixed(2),
                                startTime: r(n),
                                endTime: r(o),
                                supplyImprCnt: s,
                                newHsellCaptCnt: l,
                                targetOrderAmt: t.N.price(i || 0, 100),
                                orderAmt: t.N.price(u || 0, 100),
                                rankList: c || [],
                                rank: d,
                                womLvl: m,
                                pt: r(h)
                            });
                        }
                    }
                );
            }),
            showQrcode() {
                this.setData({
                    showContactModal: true
                });
            },
            switchDataIntroDialog() {
                this.setData({
                    showDataIntroDialog: !this.showDataIntroDialog
                });
            },
            handleCheckProtocol() {
                (0, t.a5)(t.a6.ktt_supply_support);
            },
            handleStarApply() {
                (0, t.O)({
                    url: t.L.starApplyLanding
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/officialAidStatLand/officialAidStatLand.js'
    }
);
require('./packageToC/pages/officialAidStatLand/officialAidStatLand.js');
