$gwx14_XC_35 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_35 || [];
        function gz$gwx14_XC_35_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showPageData']],
                        [[7], [3, 'couponSceneId']]
                    ],
                    [1, '扫码领优惠'],
                    [1, '超值优惠券']
                ]);
                Z([[7], [3, 'showPageData']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'receiveStatus']],
                        [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'canReceive']]
                    ],
                    [[7], [3, 'couponSceneId']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'receiveStatus']],
                    [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'canReceive']]
                ]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'receiveEleImpr']]);
                Z([3, 'dcq']);
                Z([3, 'handleToCaptain']);
                Z([3, 'ahj']);
                Z([3, 'h']);
                Z([[7], [3, 'ownerAvatar']]);
                Z([[7], [3, 'isDc']]);
                Z([3, 'c1_']);
                Z([3, 'g0z']);
                Z(z[9]);
                Z(z[10]);
                Z([[7], [3, 'resCouponVolist']]);
                Z([3, 'index']);
                Z([3, 'right']);
                Z([[6], [[7], [3, 'item']], [3, 'expireTime']]);
                Z([3, 'm']);
                Z([
                    [2, '==='],
                    [[7], [3, 'receiveStatus']],
                    [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'received']]
                ]);
                Z([3, 'wx/4e4f']);
                Z([3, 'g03']);
                Z([3, 'wx/12c9']);
                Z(z[23]);
                Z(z[21]);
                Z([[7], [3, 'ownerUserNo']]);
                Z([3, 'handleHotSellLoaded']);
                Z([3, 'g05']);
                Z(z[27]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hotSellLoaded']],
                    [
                        [2, '!'],
                        [[7], [3, 'hasHotSellActs']]
                    ]
                ]);
                Z([3, '暂无团购']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_35 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_35 = true;
        var x = ['./packageToC/pages/inputCouponToC/inputCouponToC.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_35_1();
            var eV1B = _n('r');
            _rz(z, eV1B, 'style', 0, e, s, gg);
            var oX1B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eV1B, oX1B);
            var bW1B = _v();
            _(eV1B, bW1B);
            if (_oz(z, 2, e, s, gg)) {
                bW1B.wxVkey = 1;
                var xY1B = _v();
                _(bW1B, xY1B);
                if (_oz(z, 3, e, s, gg)) {
                    xY1B.wxVkey = 1;
                } else if (_oz(z, 4, e, s, gg)) {
                    xY1B.wxVkey = 2;
                    var oZ1B = _mz(z, 'e', ['useNew', -1, 'log', 5], [], e, s, gg);
                    var f11B = _n('v');
                    _rz(z, f11B, 'class', 6, e, s, gg);
                    var h31B = _mz(z, 'v', ['bindtap', 7, 'class', 1], [], e, s, gg);
                    var o41B = _mz(z, 'j', ['externalClass', 9, 'src', 1], [], e, s, gg);
                    _(h31B, o41B);
                    _(f11B, h31B);
                    var c21B = _v();
                    _(f11B, c21B);
                    if (_oz(z, 11, e, s, gg)) {
                        c21B.wxVkey = 1;
                    }
                    c21B.wxXCkey = 1;
                    _(oZ1B, f11B);
                    _(xY1B, oZ1B);
                } else {
                    xY1B.wxVkey = 3;
                    var c51B = _n('v');
                    _rz(z, c51B, 'class', 12, e, s, gg);
                    var l71B = _n('v');
                    _rz(z, l71B, 'class', 13, e, s, gg);
                    var a81B = _mz(z, 'j', ['externalClass', 14, 'src', 1], [], e, s, gg);
                    _(l71B, a81B);
                    var t91B = _v();
                    _(l71B, t91B);
                    var e01B = function (oB2B, bA2B, xC2B, gg) {
                        var fE2B = _n('v');
                        _rz(z, fE2B, 'class', 18, oB2B, bA2B, gg);
                        var cF2B = _v();
                        _(fE2B, cF2B);
                        if (_oz(z, 19, oB2B, bA2B, gg)) {
                            cF2B.wxVkey = 1;
                        }
                        var hG2B = _n('v');
                        _rz(z, hG2B, 'class', 20, oB2B, bA2B, gg);
                        var oH2B = _v();
                        _(hG2B, oH2B);
                        if (_oz(z, 21, oB2B, bA2B, gg)) {
                            oH2B.wxVkey = 1;
                            var oJ2B = _mz(z, 'a', ['src', 22, 'vClass', 1], [], oB2B, bA2B, gg);
                            _(oH2B, oJ2B);
                        } else {
                            oH2B.wxVkey = 2;
                            var lK2B = _mz(z, 'a', ['src', 24, 'vClass', 1], [], oB2B, bA2B, gg);
                            _(oH2B, lK2B);
                        }
                        var cI2B = _v();
                        _(hG2B, cI2B);
                        if (_oz(z, 26, oB2B, bA2B, gg)) {
                            cI2B.wxVkey = 1;
                        }
                        oH2B.wxXCkey = 1;
                        oH2B.wxXCkey = 3;
                        oH2B.wxXCkey = 3;
                        cI2B.wxXCkey = 1;
                        _(fE2B, hG2B);
                        cF2B.wxXCkey = 1;
                        _(xC2B, fE2B);
                        return xC2B;
                    };
                    t91B.wxXCkey = 4;
                    _2z(z, 16, e01B, e, s, gg, t91B, 'item', 'index', 'index');
                    _(c51B, l71B);
                    var o61B = _v();
                    _(c51B, o61B);
                    if (_oz(z, 27, e, s, gg)) {
                        o61B.wxVkey = 1;
                        var tM2B = _mz(z, 'f6', ['customHotFeedsHeader', -1, 'bind:loaded', 28, 'externalClass', 1, 'ownerUserNo', 2], [], e, s, gg);
                        _(o61B, tM2B);
                        var aL2B = _v();
                        _(o61B, aL2B);
                        if (_oz(z, 31, e, s, gg)) {
                            aL2B.wxVkey = 1;
                            var eN2B = _n('bw');
                            _rz(z, eN2B, 'hintText', 32, e, s, gg);
                            _(aL2B, eN2B);
                        }
                        aL2B.wxXCkey = 1;
                        aL2B.wxXCkey = 3;
                    }
                    o61B.wxXCkey = 1;
                    o61B.wxXCkey = 3;
                    _(xY1B, c51B);
                }
                xY1B.wxXCkey = 1;
                xY1B.wxXCkey = 3;
                xY1B.wxXCkey = 3;
            }
            var bO2B = _n('t');
            _(eV1B, bO2B);
            bW1B.wxXCkey = 1;
            bW1B.wxXCkey = 3;
            _(r, eV1B);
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
                g = '$gwx14_XC_35';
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
    $gwx14_XC_35();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/inputCouponToC/inputCouponToC.wxml'] = [$gwx14_XC_35, './packageToC/pages/inputCouponToC/inputCouponToC.wxml'];
} else {
    __wxAppCode__['packageToC/pages/inputCouponToC/inputCouponToC.wxml'] = $gwx14_XC_35('./packageToC/pages/inputCouponToC/inputCouponToC.wxml');
}
__wxRoute = 'packageToC/pages/inputCouponToC/inputCouponToC';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/inputCouponToC/inputCouponToC.js';
define(
    'packageToC/pages/inputCouponToC/inputCouponToC.js',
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

        var e = require('../../../@babel/runtime/w');
        var o = require('../../../c');
        var t = require('../../$/a5');
        var n = require('../../c');
        var a = {
            canReceive: 1,
            received: 2,
            noCoupon: 3
        };
        var r = {
            receiveEleImpr: 5987016,
            receiveBtn: 5987017,
            resultEleImpr: 5987018,
            feedsClick: 5987019
        };
        var i = {
            mmxc_input: 100101,
            qy_wechat: 100102
        };
        var c = {
            message: 100104,
            shortLink: 100106,
            poster: 100105
        };
        (0, t.p)({
            pageProperties: n.L,
            withTicket: true,
            data: {
                couponAmountYuan: '',
                isNormal: true,
                couponThresholdYuan: '',
                couponPeriod: '',
                ownerNickName: '',
                ownerAvatar: '',
                showPageData: false,
                expireTime: '',
                receiveStatus: a.canReceive,
                RECEIVE_STATUS: a,
                fontSize: 72,
                subFontSize: Math.ceil(36),
                trackingData: r,
                resCouponVolist: [],
                isDc: false,
                hotSellLoaded: false,
                hasHotSellActs: false,
                TRACKING_INFO: {
                    HOT_FEED_ITEM_CLICK: r.feedsClick
                },
                $gray: {
                    doubleEleActivitiesRedPacket: false
                }
            },
            onLoad() {
                var { event_no: e, owner_user_no: o, _x_ext_src: t, ref_share_channel: n, activity_style: a } = this.$query;
                this.refShareChannel = n;
                var r = this.$query.coupon_scene_id || this.$query.couponSceneId;
                if (o && o.includes('m4Mgme7zkj6qt+d0o+UpfQ') && '1' === r && 'mqfyaxq' === t) {
                    o = '28K5V0asJpjIw+CJrwy8Fw==';
                }
                this.setData({
                    eventNo: e,
                    couponSceneId: r,
                    ownerUserNo: o,
                    showHotFeedsHeader: false,
                    xExtSrc: t,
                    isDc: 'dc' === a || this.$gray.doubleEleActivitiesRedPacket
                });
                this.getSceneGray();
                this.queryInputCoupon();
                this.i({
                    _x_rec_universal_src: '103'
                });
            },
            onLoadNoLogin() {
                this.handleReceive = (0, o.bM)(this.handleReceive);
            },
            queryInputCoupon: (0, o._)(function () {
                var that = this;
                var { eventNo: a, ownerUserNo: r, couponSceneId: i } = that;
                var c = i ? n.O : n.P;
                var s = i
                    ? {
                          couponSceneId: i
                      }
                    : {
                          eventNo: a
                      };
                (0, o.i)({
                    title: '加载中'
                });
                return (0, o.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, c),
                                {},
                                {
                                    data: e(
                                        e({}, s),
                                        {},
                                        {
                                            ownerUserNo: r
                                        }
                                    )
                                }
                            )
                        )
                        .catch(() => {
                            that.setData({
                                showPageData: true
                            });
                        }),
                    function (e) {
                        var { result: n } = e || {};
                        (0, o.j)();
                        if (n) {
                            var { receiveStatus: a, couponAmount: r, eventType: i, couponThreshold: c, couponPeriod: s, ownerNickName: u, ownerAvatar: d, expireTime: h } = n;
                            that.setData({
                                receiveStatus: a,
                                ownerNickName: u,
                                ownerAvatar: d,
                                showPageData: true
                            });
                            var p = [];
                            n.codeCouponVolist
                                ? n.codeCouponVolist.forEach((e) => {
                                      p.push({
                                          couponAmountYuan: e.couponAmount,
                                          isNormal: 29 === e.eventType,
                                          couponThresholdYuan: e.couponThreshold,
                                          couponPeriod: e.couponPeriod,
                                          expireTime: e.expireTime ? o.N.formatTime(e.expireTime / 1000, 'YYYY/M/d hh:mm') : ''
                                      });
                                  })
                                : (p = [
                                      {
                                          couponAmountYuan: r,
                                          isNormal: 29 === i,
                                          couponThresholdYuan: c,
                                          couponPeriod: s,
                                          expireTime: h ? o.N.formatTime(h / 1000, 'YYYY/M/d hh:mm') : ''
                                      }
                                  ]);
                            that.setData({
                                resCouponVolist: p
                            });
                            that.computedFontSize(r || (0, o.k)(p, '0.couponAmount'));
                        }
                    }
                );
            }),
            getSceneGray: (0, o._)(function () {
                var that = this;
                var t = ['coupon_scene_bg'];
                return (0, o.G)(
                    (0, o.o)(function () {
                        return (0, o.f)(
                            that.n({
                                userNo: that.ownerUserNo,
                                keyList: t
                            }),
                            function (o) {
                                o = o || {};
                                var { couponSceneBg: t } = o || {};
                                that.setData({
                                    couponSceneBg: t
                                });
                            }
                        );
                    }, o.q)
                );
            }),
            handleToCaptain() {
                (0, o.O)({
                    url: o.L.captain,
                    params: {
                        user_no: this.ownerUserNo
                    }
                });
            },
            bindCodeChange(e) {
                var { value: o } = e.detail;
                this.setData({
                    inputCode: o
                });
            },
            bindCodeInputBlur(e) {
                var { value: o } = e.detail;
                this.setData({
                    inputCode: o
                });
            },
            computedFontSize(e) {
                var o = String(e).length;
                var t = Math.min(Math.max(o - 4, 0), 2);
                this.setData({
                    fontSize: 72 - 14 * t,
                    subFontSize: Math.ceil(36) - 6 * t
                });
            },
            handleReceive: (0, o._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: r.receiveBtn
                });
                var { eventNo: a, ownerUserNo: s, xExtSrc: u, couponSceneId: d } = that;
                var h = '';
                return (0, o.d)(
                    function () {
                        if (d) {
                            return (0, o.f)((0, o.cP)(100), function () {
                                h = (h = that.inputCode || '').trim().toUpperCase();
                            });
                        }
                    },
                    function () {
                        (0, o.i)({
                            title: '加载中'
                        });
                        var r = d
                            ? {
                                  exchangeCode: h,
                                  couponSceneId: d
                              }
                            : {
                                  eventNo: a
                              };
                        return (0, o.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, d ? n.M : n.N),
                                        {},
                                        {
                                            data: e(
                                                e(
                                                    {
                                                        ownerUserNo: s
                                                    },
                                                    r
                                                ),
                                                {},
                                                {
                                                    sceneType: u ? i[u] : c[that.refShareChannel]
                                                }
                                            )
                                        }
                                    )
                                )
                                .catch((e) => {}),
                            function (e) {
                                var { result: n } = e || {};
                                n && n.sendSuccess
                                    ? setTimeout(() => {
                                          (0, o.j)();
                                          that.queryInputCoupon();
                                      }, 100)
                                    : n &&
                                      false === n.sendSuccess &&
                                      that.$showToast({
                                          title: '请稍后重试'
                                      });
                                (0, o.j)();
                            }
                        );
                    }
                );
            }),
            handleHotSellLoaded(e) {
                var { hasHotSellActs: t } = (0, o.g)(e);
                this.setData({
                    hotSellLoaded: true,
                    hasHotSellActs: !!t
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/inputCouponToC/inputCouponToC.js'
    }
);
require('./packageToC/pages/inputCouponToC/inputCouponToC.js');
