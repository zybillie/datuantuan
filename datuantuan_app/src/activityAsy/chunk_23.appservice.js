$gwx4_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_16 || [];
        function gz$gwx4_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'showShareImage']]
                ]);
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'bk']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'prizeInfo']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LW_PRIZE_TYPE']], [3, 'CUSTOM_PRIZE']]
                ]);
                Z([3, 'bv']);
                Z([[6], [[6], [[7], [3, 'prizeInfo']], [3, 'customPrize']], [3, 'redeemCode']]);
                Z([[6], [[6], [[6], [[7], [3, 'prizeInfo']], [3, 'customPrize']], [3, 'prizePics']], [1, 0]]);
                Z(z[7]);
                Z([3, 'bm']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'prizeInfo']], [3, 'prizeType']],
                    [[6], [[7], [3, 'LW_PRIZE_TYPE']], [3, 'PHYSICAL_PRIZE']]
                ]);
                Z([[6], [[6], [[6], [[7], [3, 'prizeInfo']], [3, 'goodsPrize']], [3, 'prizePics']], [1, 0]]);
                Z(z[11]);
                Z(z[9]);
                Z([
                    [2, '!'],
                    [[7], [3, 'fillLogistics']]
                ]);
                Z([3, 'b_ b9']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'fillLogistics']],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'prizeInfo']], [3, 'goodsPrize']], [3, 'prizeStatus']],
                        [[6], [[7], [3, 'PHYSICAL_PRIZE_STATUS']], [3, 'LOGISTICS']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'selfMock']]
                ]);
                Z(z[17]);
                Z([3, 'closeShareImage']);
                Z([3, 'saveImage']);
                Z([[7], [3, 'shareImage']]);
                Z([[7], [3, 'showShareImage']]);
                Z([[7], [3, 'showDetainmentModal']]);
                Z([3, 'k3']);
                Z([3, 'k4']);
                Z([3, '再想想']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_16 = true;
        var x = ['./activityAsy/a/j.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_16_1();
            var cHF = _v();
            _(r, cHF);
            if (_oz(z, 0, e, s, gg)) {
                cHF.wxVkey = 1;
                var oJF = _mz(z, 'c', ['bind:close', 1, 'showClose', 1], [], e, s, gg);
                var cKF = _n('v');
                _rz(z, cKF, 'class', 3, e, s, gg);
                var oLF = _v();
                _(cKF, oLF);
                if (_oz(z, 4, e, s, gg)) {
                    oLF.wxVkey = 1;
                    var lMF = _n('v');
                    _rz(z, lMF, 'class', 5, e, s, gg);
                    var aNF = _v();
                    _(lMF, aNF);
                    if (_oz(z, 6, e, s, gg)) {
                        aNF.wxVkey = 1;
                    }
                    var tOF = _v();
                    _(lMF, tOF);
                    if (_oz(z, 7, e, s, gg)) {
                        tOF.wxVkey = 1;
                        var ePF = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
                        _(tOF, ePF);
                    }
                    aNF.wxXCkey = 1;
                    tOF.wxXCkey = 1;
                    tOF.wxXCkey = 3;
                    _(oLF, lMF);
                } else if (_oz(z, 10, e, s, gg)) {
                    oLF.wxVkey = 2;
                    var bQF = _v();
                    _(oLF, bQF);
                    if (_oz(z, 11, e, s, gg)) {
                        bQF.wxVkey = 1;
                        var xSF = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                        _(bQF, xSF);
                    }
                    var oRF = _v();
                    _(oLF, oRF);
                    if (_oz(z, 14, e, s, gg)) {
                        oRF.wxVkey = 1;
                    }
                    var oTF = _n('v');
                    _rz(z, oTF, 'class', 15, e, s, gg);
                    var fUF = _v();
                    _(oTF, fUF);
                    if (_oz(z, 16, e, s, gg)) {
                        fUF.wxVkey = 1;
                    } else {
                        fUF.wxVkey = 2;
                        var cVF = _v();
                        _(fUF, cVF);
                        if (_oz(z, 17, e, s, gg)) {
                            cVF.wxVkey = 1;
                        }
                        cVF.wxXCkey = 1;
                    }
                    fUF.wxXCkey = 1;
                    _(oLF, oTF);
                    bQF.wxXCkey = 1;
                    bQF.wxXCkey = 3;
                    oRF.wxXCkey = 1;
                } else {
                    oLF.wxVkey = 3;
                    var hWF = _v();
                    _(oLF, hWF);
                    if (_oz(z, 18, e, s, gg)) {
                        hWF.wxVkey = 1;
                    }
                    hWF.wxXCkey = 1;
                }
                oLF.wxXCkey = 1;
                oLF.wxXCkey = 3;
                oLF.wxXCkey = 3;
                _(oJF, cKF);
                _(cHF, oJF);
            }
            var oXF = _mz(z, 'h', ['bind:closeShareImage', 19, 'bind:save', 1, 'shareImage', 2, 'show', 3], [], e, s, gg);
            _(r, oXF);
            var hIF = _v();
            _(r, hIF);
            if (_oz(z, 23, e, s, gg)) {
                hIF.wxVkey = 1;
                var cYF = _mz(z, 'i', ['overDialog', -1, 'bind:cancel', 24, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3], [], e, s, gg);
                _(hIF, cYF);
            }
            cHF.wxXCkey = 1;
            cHF.wxXCkey = 3;
            hIF.wxXCkey = 1;
            hIF.wxXCkey = 3;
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
                g = '$gwx4_XC_16';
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
    $gwx4_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/j.wxml'] = [$gwx4_XC_16, './activityAsy/a/j.wxml'];
} else {
    __wxAppCode__['activityAsy/a/j.wxml'] = $gwx4_XC_16('./activityAsy/a/j.wxml');
}
__wxRoute = 'activityAsy/a/j';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/j.js';
define(
    'activityAsy/a/j.js',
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
        var t = require('../$/g4');
        var i = require('../$/g3');
        var a = require('../$/g5');
        (0, e.p)({
            p: {
                prizeInfo: [
                    3,
                    {},
                    function (e) {
                        if (e && e.prizeLevel) {
                            this.kZ(e);
                        }
                    }
                ],
                selfMock: [2, false]
            },
            lifetimes: {
                attached() {
                    var e = 4123627;
                    if (this.prizeInfo.prizeType === t.L.CUSTOM_PRIZE) {
                        e = 4123608;
                    } else {
                        if (this.prizeInfo.prizeType === t.L.PHYSICAL_PRIZE) {
                            e = 4633531;
                        }
                    }
                    this.$impr({
                        page_el_sn: e,
                        extParams: {
                            wheelId: this.wheelId
                        }
                    });
                },
                detached() {
                    e.J.cancel(209);
                }
            },
            d: {
                LW_PRIZE_TYPE: t.L,
                PHYSICAL_PRIZE_STATUS: a.P,
                prizeLevelText: '',
                couponText: '无门槛优惠券',
                amountText: 0,
                wxId: '',
                wheelId: '',
                shelfLife: 0,
                showShareImage: false,
                shareImage: '',
                fillLogistics: true,
                showDetainmentModal: false
            },
            m: {
                kZ(a) {
                    var r = e.N.price(a.couponPrize && a.couponPrize.minAmount, 100);
                    var s = (((a.customPrize && a.customPrize.redeemDeadline) || 0) - new Date().getTime()) / 86400000;
                    this.s({
                        prizeLevelText: i.L[a.prizeLevel],
                        couponText: a.prizeType === t.L.CASH_COUPON ? '无门槛券' : '满' + r + '可用',
                        amountText: e.N.price(a.couponPrize && a.couponPrize.discountAmount, 100),
                        timeText: e.N.formatTime(Math.floor(a.couponPrize && a.couponPrize.endTime / 1000), 'YYYY/MM/dd hh:mm'),
                        wxId: (a.customPrize && a.customPrize.redeemWxId) || '暂无',
                        shelfLife: Math.ceil(s > 0 ? s : 0),
                        shareImage: ''
                    });
                },
                k0(t) {
                    if (this.k5()) {
                        var { prizeInfo: i } = this;
                        if (i.goodsPrize.prizeStatus === a.P.LOGISTICS) {
                            e.J.cancel(209);
                            e.J.listen(209, () => {
                                i.goodsPrize.prizeStatus = a.P.SUCCESS;
                                this.s({
                                    fillLogistics: false,
                                    prizeInfo: i
                                });
                                this.$impr({
                                    page_el_sn: 4633682,
                                    extParams: {
                                        wheelId: this.wheelId
                                    }
                                });
                            });
                            (0, e.O)({
                                url: e.L.logisticsInfo,
                                params: {
                                    lw_record_sn: i.recordSn,
                                    collection_activity_no: i.shadowActivityNo
                                }
                            });
                        }
                    }
                },
                k1: (0, e._)(function () {
                    var that = this;
                    if (that.k5()) {
                        var { prizeInfo: i, shareImage: a } = that;
                        if (!a) {
                            that.$click({
                                page_el_sn: 4123608,
                                extParams: {
                                    wheelId: that.wheelId
                                }
                            });
                            that.$showLoading({
                                title: '图片生成中...'
                            });
                            return (0, e.G)(
                                (0, e.o)(
                                    function () {
                                        return (0, e.f)(
                                            that.$generalSharePoster({
                                                data: {
                                                    shareScene: 29,
                                                    shareType: 1,
                                                    sceneBizSn: i.recordSn
                                                }
                                            }),
                                            function (e) {
                                                var { result: i } = e;
                                                that.$hideLoading();
                                                that.s({
                                                    showShareImage: true,
                                                    shareImage: {
                                                        url: i.imageUrl,
                                                        width: 630,
                                                        height: 1054
                                                    }
                                                });
                                            }
                                        );
                                    },
                                    function () {
                                        that.$hideLoading();
                                    }
                                )
                            );
                        }
                        that.s({
                            showShareImage: true
                        });
                    }
                }),
                saveImage: (0, e._)(function () {
                    var that = this;
                    var { shareImage: i } = that;
                    (0, e.Q)(i.url)
                        .then(() => {
                            that.s({
                                generateFail: false,
                                showShareImage: false
                            });
                        })
                        .catch(e.e);
                    return (0, e.f)();
                }),
                closeShareImage() {
                    this.s({
                        showShareImage: false
                    });
                },
                k2() {
                    (0, e.P)({
                        data: this.wxId
                    });
                },
                rotate() {
                    this.t('success');
                },
                share() {
                    var { prizeInfo: e } = this;
                    var i = e.prizeType === t.L.PHYSICAL_PRIZE ? 4633682 : 4123627;
                    this.$click({
                        page_el_sn: i,
                        extParams: {
                            wheelId: this.wheelId,
                            button: 1
                        }
                    });
                },
                closeDialog() {
                    (0, e.k)(this.prizeInfo, 'goodsPrize.prizeStatus') === a.P.LOGISTICS
                        ? this.s({
                              showDetainmentModal: true
                          })
                        : this.t('success');
                },
                k3() {
                    this.s({
                        showDetainmentModal: false
                    });
                },
                k4() {
                    this.t('success');
                },
                k5() {
                    var t = this.selfMock;
                    if (t) {
                        (0, e.h)({
                            title: '团长体验抽奖效果时不可操作'
                        });
                    }
                    return !t;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/j.js'
    }
);
require('./activityAsy/a/j.js');
