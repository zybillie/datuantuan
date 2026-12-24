$gwx7_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_39 || [];
        function gz$gwx7_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'isSmsRechargePage']]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'showExceptCnt', [1, true]], [[8], 'smsBalanceInfo', [[7], [3, 'smsBalanceInfo']]]], [[8], 'buyNum', [[7], [3, 'buyNum']]]],
                        [[8], 'buyNumErrTip', [[7], [3, 'buyNumErrTip']]]
                    ],
                    [[8], 'totalCostYuan', [[7], [3, 'totalCostYuan']]]
                ]);
                Z([3, 'formArea']);
                Z([3, 'fe']);
                Z([[8], 'protocolSelected', [[7], [3, 'protocolSelected']]]);
                Z([3, 'protocol']);
                Z([3, 'handleConfirm']);
                Z([
                    a,
                    [3, 'ban '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [[7], [3, 'buyNumErr']],
                            [
                                [2, '!'],
                                [[7], [3, 'protocolSelected']]
                            ]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'tracking']],
                    [[6], [[7], [3, 'tracking']], [3, 'confirmBtn']]
                ]);
                Z([3, 'ak3']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isDirectRecharge']],
                        [
                            [2, '!'],
                            [[7], [3, 'smsNoticeNeedFee']]
                        ]
                    ],
                    [[7], [3, 'smsNoticeNeedFeeStartTimeStr']]
                ]);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [9],
                                [
                                    [8],
                                    'showExceptCnt',
                                    [
                                        [2, '!'],
                                        [[7], [3, 'isDirectRecharge']]
                                    ]
                                ],
                                [[8], 'smsBalanceInfo', [[7], [3, 'smsBalanceInfo']]]
                            ],
                            [[8], 'buyNum', [[7], [3, 'buyNum']]]
                        ],
                        [[8], 'buyNumErrTip', [[7], [3, 'buyNumErrTip']]]
                    ],
                    [[8], 'totalCostYuan', [[7], [3, 'totalCostYuan']]]
                ]);
                Z(z[2]);
                Z(z[4]);
                Z(z[5]);
                Z(z[2]);
                Z([3, 'dt3']);
                Z([[7], [3, 'showExceptCnt']]);
                Z([[7], [3, 'buyNumErrTip']]);
                Z(z[5]);
                Z([3, 'toggleProtocol']);
                Z([3, 'gg9']);
                Z([[7], [3, 'protocolSelected']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_39 = true;
        var x = ['./packageToB/a/w/a.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['formArea'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_39_1();
            var b = x[0] + ':formArea';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/a/w/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 16, e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 17, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 18, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                xC.wxXCkey = 1;
                oD.wxXCkey = 1;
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
        d_[x[0]]['protocol'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_39_1();
            var b = x[0] + ':protocol';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/a/w/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'v', ['catchtap', 20, 'class', 1], [], e, s, gg);
                var xC = _n('m');
                _rz(z, xC, 'select', 22, e, s, gg);
                _(oB, xC);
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
            var z = gz$gwx7_XC_39_1();
            var cLOB = _v();
            _(r, cLOB);
            if (_oz(z, 0, e, s, gg)) {
                cLOB.wxVkey = 1;
                var hMOB = _v();
                _(cLOB, hMOB);
                var oNOB = _oz(z, 2, e, s, gg);
                var cOOB = _gd(x[0], oNOB, e_, d_);
                if (cOOB) {
                    var oPOB = _1z(z, 1, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    hMOB.wxXCkey = 3;
                    cOOB(oPOB, oPOB, hMOB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(oNOB, x[0], 1, 67);
                }
                var lQOB = _n('t');
                _(cLOB, lQOB);
                var aROB = _n('v');
                _rz(z, aROB, 'class', 3, e, s, gg);
                var tSOB = _v();
                _(aROB, tSOB);
                var eTOB = _oz(z, 5, e, s, gg);
                var bUOB = _gd(x[0], eTOB, e_, d_);
                if (bUOB) {
                    var oVOB = _1z(z, 4, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    tSOB.wxXCkey = 3;
                    bUOB(oVOB, oVOB, tSOB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(eTOB, x[0], 1, 222);
                }
                var xWOB = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
                var oXOB = _mz(z, 'e', ['useNew', -1, 'log', 8], [], e, s, gg);
                _(xWOB, oXOB);
                _(aROB, xWOB);
                var fYOB = _n('t');
                _(aROB, fYOB);
                _(cLOB, aROB);
            } else {
                cLOB.wxVkey = 2;
                var cZOB = _n('v');
                _rz(z, cZOB, 'class', 9, e, s, gg);
                var h1OB = _v();
                _(cZOB, h1OB);
                if (_oz(z, 10, e, s, gg)) {
                    h1OB.wxVkey = 1;
                }
                var o2OB = _v();
                _(cZOB, o2OB);
                var c3OB = _oz(z, 12, e, s, gg);
                var o4OB = _gd(x[0], c3OB, e_, d_);
                if (o4OB) {
                    var l5OB = _1z(z, 11, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    o2OB.wxXCkey = 3;
                    o4OB(l5OB, l5OB, o2OB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(c3OB, x[0], 3, 335);
                }
                var a6OB = _v();
                _(cZOB, a6OB);
                var t7OB = _oz(z, 14, e, s, gg);
                var e8OB = _gd(x[0], t7OB, e_, d_);
                if (e8OB) {
                    var b9OB = _1z(z, 13, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    a6OB.wxXCkey = 3;
                    e8OB(b9OB, b9OB, a6OB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(t7OB, x[0], 3, 458);
                }
                h1OB.wxXCkey = 1;
                _(cLOB, cZOB);
            }
            cLOB.wxXCkey = 1;
            cLOB.wxXCkey = 3;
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
                g = '$gwx7_XC_39';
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
    $gwx7_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/w/a.wxml'] = [$gwx7_XC_39, './packageToB/a/w/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/w/a.wxml'] = $gwx7_XC_39('./packageToB/a/w/a.wxml');
}
__wxRoute = 'packageToB/a/w/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/a/w/a.js';
define(
    'packageToB/a/w/a.js',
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

        var e = require('../../../c');
        (0, e.p)({
            options: {
                virtualHost: true
            },
            p: {
                isSmsRechargePage: [2, false],
                smsBalanceInfo: [3, {}],
                isDirectRecharge: [2, false],
                smsNoticeNeedFee: [2, false],
                smsNoticeNeedFeeStartTimeStr: [0, ''],
                tracking: [3, {}]
            },
            d: {
                buyNum: '',
                buyNumErrTip: '',
                buyNumErr: false,
                totalCostYuan: '0',
                protocolSelected: false
            },
            lifetimes: {
                attached() {
                    this.handleConfirm = (0, e.bV)(this.handleConfirm);
                    if (this.isSmsRechargePage || !this.isDirectRecharge) {
                        var t = this.smsBalanceInfo.rechargeSmsCnt;
                        this.s({
                            buyNum: t
                        });
                        this.checkBuyNum(t);
                    } else {
                        this.checkBuyNum('');
                    }
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                openBalanceExplainModal() {
                    this.$showModal({
                        content: '历史发送失败的短信条数会归还到账户余额',
                        showCancel: false,
                        confirmText: '我知道了',
                        isInPage: true
                    });
                },
                Ul(t) {
                    var { value: a } = (0, e.g)(t);
                    this.checkBuyNum(a);
                },
                handleBuyNumBlur(t) {
                    var { value: a } = (0, e.g)(t);
                    this.s({
                        buyNum: a
                    });
                    this.checkBuyNum(a);
                },
                toggleProtocol() {
                    this.s({
                        protocolSelected: !this.protocolSelected
                    });
                },
                read() {
                    (0, e.eA)(e.a6.KTT_SMS_PROTOCOL);
                },
                checkBuyNum(t) {
                    var { smsBalanceInfo: a } = this;
                    var s = new e.bN();
                    s.add('required', t, '请填写购买条数');
                    s.add('onlyNumber', t, '请输入整数');
                    var r = s.validate();
                    var i = '';
                    if (!r) {
                        var c = new e.bN();
                        c.add('moreThan', t, a.rechargeSmsCnt - 1, '至少购买' + a.rechargeSmsCnt + '条');
                        c.add('lessThan', t, 10001, '单次最多购买1万条');
                        i = c.validate();
                    }
                    this.s({
                        buyNumErrTip: i || '',
                        buyNumErr: !(!r && !i),
                        totalCostYuan: r ? '0' : (Math.round((a.smsUnitPriceCenti * t) / 10) / 100).toFixed(2)
                    });
                },
                handleConfirm() {
                    var { protocolSelected: e, buyNumErr: t, buyNum: a } = this;
                    if (this.tracking.confirmBtn) {
                        this.$click({
                            page_el_sn: this.tracking.confirmBtn
                        });
                    }
                    if (!t && e) {
                        this.t('confirm', {
                            buyNum: a
                        });
                    }
                },
                frowardSmsLog() {
                    (0, e.O)({
                        url: e.L.smsRechargeLog
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/a/w/a.js'
    }
);
require('./packageToB/a/w/a.js');
