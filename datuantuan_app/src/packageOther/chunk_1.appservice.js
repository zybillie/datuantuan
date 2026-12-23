$gwx15_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_1 || [];
        function gz$gwx15_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gk container-class']);
                Z([3, 'main']);
                Z([
                    [2, '!'],
                    [[7], [3, 'noBottom']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [1, '']
                    ],
                    [1, ''],
                    [1, 's-']
                ]);
                Z([a, [3, 'z-index: '], [[7], [3, 'zIndex']], [3, ';']]);
                Z([3, 'body']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'type']],
                    [1, 'none']
                ]);
                Z([3, 'z']);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'confirm']
                ]);
                Z([3, 'confirm']);
                Z([
                    a,
                    [3, 'zw confirm-class btn zv '],
                    [
                        [2, '?:'],
                        [[7], [3, 'okDisable']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'okTextTips']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'cancel']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'cancel-confirm']
                ]);
                Z(z[9]);
                Z([a, [3, 'zw confirm-class btn '], z[10][2]]);
                Z(z[11]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1;
        }
        function gz$gwx15_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'refund']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'result']]
                    ]
                ]);
                Z([3, '注销账号']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'networkError']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'submit']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'audit']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'submit']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasConfirmReason']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'curIndex']],
                            [[6], [[7], [3, 'STEPNAME']], [3, 'submit']]
                        ],
                        [[7], [3, 'hasConfirmReason']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'curIndex']],
                        [[6], [[7], [3, 'STEPNAME']], [3, 'audit']]
                    ]
                ]);
                Z([3, 'cIdx']);
                Z([[7], [3, 'CONDITIONS']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'curIndex']],
                    [[6], [[7], [3, 'STEPNAME']], [3, 'audit']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'cIdx']],
                        [1, 5]
                    ],
                    [[6], [[6], [[7], [3, 'conditionRes']], [[7], [3, 'cIdx']]], [3, 'errTips']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'curIndex']],
                    [[6], [[7], [3, 'STEPNAME']], [3, 'refund']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'curIndex']],
                    [[6], [[7], [3, 'STEPNAME']], [3, 'result']]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'curIndex']],
                                [[6], [[7], [3, 'STEPNAME']], [3, 'submit']]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'hasConfirmReason']]
                            ]
                        ],
                        [[7], [3, 'isSyncing']]
                    ],
                    [1, 's-'],
                    [1, '']
                ]);
                Z(z[5]);
                Z([3, 'handleAgree']);
                Z([[7], [3, 'kttIsAgree']]);
                Z([[7], [3, 'isSyncing']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'okText']],
                    [[7], [3, 'cancelText']]
                ]);
                Z([3, 'handleCancel']);
                Z([3, 'handleConfirm']);
                Z([[7], [3, 'cancelText']]);
                Z([
                    a,
                    [3, '__'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSyncing']],
                        [1, 'disable'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'okText']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'okText']],
                        [[7], [3, 'cancelText']]
                    ],
                    [1, 'cancel-confirm'],
                    [
                        [2, '?:'],
                        [[7], [3, 'okText']],
                        [1, 'confirm'],
                        [1, 'cancel']
                    ]
                ]);
                Z([[7], [3, 'networkError']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_1 = true;
        var x = ['./packageOther/$/c0.wxml', './packageOther/pages/mallLogout/mallLogout.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_1_1();
            var e2H = _n('v');
            _rz(z, e2H, 'class', 0, e, s, gg);
            var o4H = _n('slot');
            _rz(z, o4H, 'name', 1, e, s, gg);
            _(e2H, o4H);
            var x5H = _n('t');
            _(e2H, x5H);
            var b3H = _v();
            _(e2H, b3H);
            if (_oz(z, 2, e, s, gg)) {
                b3H.wxVkey = 1;
                var o6H = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var c8H = _n('slot');
                _rz(z, c8H, 'name', 5, e, s, gg);
                _(o6H, c8H);
                var f7H = _v();
                _(o6H, f7H);
                if (_oz(z, 6, e, s, gg)) {
                    f7H.wxVkey = 1;
                    var h9H = _n('v');
                    _rz(z, h9H, 'class', 7, e, s, gg);
                    var o0H = _v();
                    _(h9H, o0H);
                    if (_oz(z, 8, e, s, gg)) {
                        o0H.wxVkey = 1;
                        var cAI = _mz(z, 'v', ['bind:tap', 9, 'class', 1], [], e, s, gg);
                        var oBI = _v();
                        _(cAI, oBI);
                        if (_oz(z, 11, e, s, gg)) {
                            oBI.wxVkey = 1;
                        }
                        oBI.wxXCkey = 1;
                        _(o0H, cAI);
                    } else if (_oz(z, 12, e, s, gg)) {
                        o0H.wxVkey = 2;
                    } else if (_oz(z, 13, e, s, gg)) {
                        o0H.wxVkey = 3;
                        var lCI = _mz(z, 'v', ['bind:tap', 14, 'class', 1], [], e, s, gg);
                        var aDI = _v();
                        _(lCI, aDI);
                        if (_oz(z, 16, e, s, gg)) {
                            aDI.wxVkey = 1;
                        }
                        aDI.wxXCkey = 1;
                        _(o0H, lCI);
                    }
                    o0H.wxXCkey = 1;
                    _(f7H, h9H);
                }
                var tEI = _n('t');
                _(o6H, tEI);
                f7H.wxXCkey = 1;
                _(b3H, o6H);
            }
            b3H.wxXCkey = 1;
            b3H.wxXCkey = 3;
            _(r, e2H);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_1_2();
            var bGI = _n('r');
            _rz(z, bGI, 'style', 0, e, s, gg);
            var oJI = _mz(z, 'el', ['usePlace', -1, 'hideHome', 1, 'title', 1], [], e, s, gg);
            _(bGI, oJI);
            var oHI = _v();
            _(bGI, oHI);
            if (_oz(z, 3, e, s, gg)) {
                oHI.wxVkey = 1;
                var fKI = _v();
                _(oHI, fKI);
                if (_oz(z, 4, e, s, gg)) {
                    fKI.wxVkey = 1;
                }
                var cLI = _v();
                _(oHI, cLI);
                if (_oz(z, 5, e, s, gg)) {
                    cLI.wxVkey = 1;
                } else if (_oz(z, 6, e, s, gg)) {
                    cLI.wxVkey = 2;
                    var hMI = _v();
                    _(cLI, hMI);
                    var oNI = function (oPI, cOI, lQI, gg) {
                        var tSI = _v();
                        _(lQI, tSI);
                        if (_oz(z, 9, oPI, cOI, gg)) {
                            tSI.wxVkey = 1;
                            var eTI = _v();
                            _(tSI, eTI);
                            if (_oz(z, 10, oPI, cOI, gg)) {
                                eTI.wxVkey = 1;
                            }
                            eTI.wxXCkey = 1;
                        }
                        tSI.wxXCkey = 1;
                        return lQI;
                    };
                    hMI.wxXCkey = 2;
                    _2z(z, 8, oNI, e, s, gg, hMI, 'item', 'cIdx', '');
                } else if (_oz(z, 11, e, s, gg)) {
                    cLI.wxVkey = 3;
                } else if (_oz(z, 12, e, s, gg)) {
                    cLI.wxVkey = 4;
                }
                var bUI = _n('v');
                _rz(z, bUI, 'class', 13, e, s, gg);
                var oVI = _v();
                _(bUI, oVI);
                if (_oz(z, 14, e, s, gg)) {
                    oVI.wxVkey = 1;
                    var fYI = _mz(z, 'm', ['bindtap', 15, 'select', 1], [], e, s, gg);
                    _(oVI, fYI);
                }
                var xWI = _v();
                _(bUI, xWI);
                if (_oz(z, 17, e, s, gg)) {
                    xWI.wxVkey = 1;
                }
                var oXI = _v();
                _(bUI, oXI);
                if (_oz(z, 18, e, s, gg)) {
                    oXI.wxVkey = 1;
                    var cZI = _mz(z, 'hw', ['bind:cancel', 19, 'bind:confirm', 1, 'cancelText', 2, 'confirmClass', 3, 'okText', 4, 'type', 5], [], e, s, gg);
                    _(oXI, cZI);
                }
                oVI.wxXCkey = 1;
                oVI.wxXCkey = 3;
                xWI.wxXCkey = 1;
                oXI.wxXCkey = 1;
                oXI.wxXCkey = 3;
                _(oHI, bUI);
                fKI.wxXCkey = 1;
                cLI.wxXCkey = 1;
            }
            var xII = _v();
            _(bGI, xII);
            if (_oz(z, 25, e, s, gg)) {
                xII.wxVkey = 1;
            }
            var h1I = _n('an');
            _rz(z, h1I, 'id', 26, e, s, gg);
            _(bGI, h1I);
            oHI.wxXCkey = 1;
            oHI.wxXCkey = 3;
            xII.wxXCkey = 1;
            _(r, bGI);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx15_XC_1';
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
    $gwx15_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/$/c0.wxml'] = [$gwx15_XC_1, './packageOther/$/c0.wxml'];
} else {
    __wxAppCode__['packageOther/$/c0.wxml'] = $gwx15_XC_1('./packageOther/$/c0.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/mallLogout/mallLogout.wxml'] = [$gwx15_XC_1, './packageOther/pages/mallLogout/mallLogout.wxml'];
} else {
    __wxAppCode__['packageOther/pages/mallLogout/mallLogout.wxml'] = $gwx15_XC_1('./packageOther/pages/mallLogout/mallLogout.wxml');
}
__wxRoute = 'packageOther/$/c0';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/$/c0.js';
define(
    'packageOther/$/c0.js',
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

        (0, require('../../c').p)({
            options: {
                multipleSlots: true
            },
            externalClasses: ['cancel-class', 'confirm-class', 'container-class'],
            p: {
                type: [0, 'confirm'],
                okText: [0, '确定'],
                okTextTips: [0, ''],
                cancelText: [0, '取消'],
                zIndex: [1, 99],
                okDisable: [2, false],
                cancelDisable: [2, false],
                noBottom: [2, false]
            },
            m: {
                confirm() {
                    this.t('confirm');
                },
                cancel() {
                    this.t('cancel');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/$/c0.js'
    }
);
require('./packageOther/$/c0.js');
__wxRoute = 'packageOther/pages/mallLogout/mallLogout';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/mallLogout/mallLogout.js';
define(
    'packageOther/pages/mallLogout/mallLogout.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var n = require('../../$/a5');
        var a = require('../../c');
        var r = {
            submit: 0,
            audit: 1,
            refund: 2,
            result: 3
        };
        var o = {
            notStart: 0,
            ing: 24,
            success: 25,
            fail: 26
        };
        (0, n.p)({
            pageProperties: a.aW,
            data: {
                STEPNAME: r,
                STEPS: ['提交申请', '条件审核', '银行退款', '结果反馈'],
                CONDITIONS: [
                    {
                        label: '公示期',
                        content: '注销账号需公示30天，公示期间将在个人中心展示“账号即将注销”'
                    },
                    {
                        label: '店铺状态',
                        content: '店铺状态无异常'
                    },
                    {
                        label: '资金状态',
                        content: ['货款账户提现余额<1元', '待分账账户余额=0元']
                    },
                    {
                        label: '团购状态',
                        content: ['无进行中的团购', '我的店铺关闭', '积分商城关闭']
                    },
                    {
                        label: '经营状态',
                        content: '近45天无订单'
                    },
                    {
                        label: '订单状态',
                        content: '无待处理中的订单'
                    }
                ],
                REFUND_STATUS: o,
                curIndex: -1,
                okText: '',
                cancelText: '',
                loading: true,
                networkError: false,
                reason: '',
                reasonType: -1,
                kttIsAgree: false,
                hasConfirmReason: false,
                canConfirm: false,
                refundStatus: o.notStart,
                isSyncing: false
            },
            onLoad: (0, e._)(function () {
                var that = this;
                return (0, e.f)(that.queryStatus(), function () {
                    that.setData({
                        loading: false
                    });
                });
            }),
            queryStatus: (0, e._)(function () {
                var that = this;
                var { logout_no: n = '' } = that.$query;
                return (0, e.a8)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/user/account/disable/query',
                            method: 'POST',
                            $e: true,
                            $c: true,
                            data: {
                                logout_no: n
                            }
                        })
                        .then((e) => {
                            var { result: n = {} } = e;
                            var {
                                status: a,
                                nickname: i,
                                reasonOptions: s,
                                canConfirm: u,
                                announceStartAt: c,
                                needAnnounce: l,
                                announceCheckRes: d,
                                mallCheckRes: f,
                                mallCheckDetail: h,
                                balanceCheckRes: p,
                                balanceCheckDetail: T,
                                groupCheckRes: g,
                                groupCheckDetail: k,
                                orderCheckRes: m,
                                orderCheckDetail: S,
                                afterSaleCheckRes: y,
                                afterSaleCheckDetail: b
                            } = n;
                            var C = {
                                curIndex: r.submit
                            };
                            switch (a) {
                                case 0:
                                    C.curIndex = r.submit;
                                    C.nickname = i;
                                    C.reasonOptions = s;
                                    break;
                                case 1:
                                    C.curIndex = r.audit;
                                    C.canConfirm = u;
                                    break;
                                case 3:
                                    C.curIndex = r.refund;
                                    C.refundStatus = o.notStart;
                                    C.isSyncing = false;
                                    break;
                                case 4:
                                    C.curIndex = r.result;
                                    break;
                                case 5:
                                    C.curIndex = r.refund;
                                    C.refundStatus = o.notStart;
                                    C.isSyncing = true;
                                    break;
                                case 24:
                                case 25:
                                case 26:
                                    C.curIndex = r.refund;
                                    C.refundStatus = a;
                            }
                            if (1 === C.curIndex) {
                                var x = Math.max(0, Math.floor((Date.now() - (c || Date.now())) / 86400000));
                                C.conditionRes = [
                                    l
                                        ? d
                                            ? {
                                                  tips: ['公示期已满']
                                              }
                                            : {
                                                  errTips: ['公示期未满，已公示' + x + '天']
                                              }
                                        : {
                                              tips: ['无需公示']
                                          },
                                    f
                                        ? {
                                              tips: ['店铺状态正常']
                                          }
                                        : {
                                              errTips: that.getErrorTips(h)
                                          },
                                    p
                                        ? {
                                              tips: ['资金状态正常']
                                          }
                                        : {
                                              errTips: that.getErrorTips(T)
                                          },
                                    g
                                        ? {
                                              tips: ['团购状态正常']
                                          }
                                        : {
                                              errTips: that.getErrorTips(k)
                                          },
                                    m
                                        ? {
                                              tips: ['经营状态正常']
                                          }
                                        : {
                                              errTips: that.getErrorTips(S)
                                          },
                                    y
                                        ? {
                                              tips: ['订单状态正常']
                                          }
                                        : {
                                              errTips: that.getErrorTips(b)
                                          }
                                ];
                            }
                            that.setData(C);
                            that.setBottomAction();
                        })
                        .catch(() => {
                            that.setData({
                                networkError: true
                            });
                        })
                );
            }),
            setBottomAction() {
                var t = '';
                var e = '';
                switch (this.curIndex) {
                    case r.submit:
                        t = this.hasConfirmReason ? '提交注销申请' : '下一步';
                        break;
                    case r.audit:
                        e = '撤销申请';
                        t = this.canConfirm ? '继续注销账号' : '去处理';
                        break;
                    case r.refund:
                        if ([o.notStart, o.fail].includes(this.refundStatus)) {
                            t = '去确认退款信息';
                        }
                }
                this.setData({
                    okText: t,
                    cancelText: e
                });
            },
            handleConfirm: (0, e._)(function () {
                var that = this;
                if (!that.isSyncing) {
                    return (0, e.n)(
                        (0, e.c3)(that.curIndex, [
                            [
                                function () {
                                    return r.submit;
                                },
                                function () {
                                    return (0, e.d)(
                                        function () {
                                            if (that.hasConfirmReason) {
                                                var { reasonType: n, reason: a } = that;
                                                return (0, e.f)(
                                                    that
                                                        .handleApply({
                                                            opType: 1,
                                                            reasonType: n,
                                                            reason: a
                                                        })
                                                        .catch(e.e),
                                                    function () {
                                                        return (0, e.a8)(that.queryStatus());
                                                    }
                                                );
                                            }
                                            return (0, e.D)(function () {
                                                if (that.validateReason()) {
                                                    return (0, e.f)(that.signProtocol(), function (e) {
                                                        if (e) {
                                                            that.setData({
                                                                hasConfirmReason: true
                                                            });
                                                        }
                                                    });
                                                }
                                            });
                                        },
                                        function () {}
                                    );
                                }
                            ],
                            [
                                function () {
                                    return r.audit;
                                },
                                function () {
                                    return (0, e.d)(
                                        function () {
                                            if (that.canConfirm) {
                                                return (0, e.f)(
                                                    that.$showModal({
                                                        content: '快团团账户一旦被注销将不可恢复，确认继续注销吗？',
                                                        cancelText: '确认注销',
                                                        confirmText: '取消申请'
                                                    }),
                                                    function (n) {
                                                        return (0, e.D)(function () {
                                                            if (n.cancel) {
                                                                return (0, e.f)(
                                                                    that
                                                                        .handleApply({
                                                                            opType: 3
                                                                        })
                                                                        .catch(e.e),
                                                                    function () {
                                                                        return (0, e.a8)(that.queryStatus());
                                                                    }
                                                                );
                                                            }
                                                        });
                                                    }
                                                );
                                            }
                                            (0, e.dz)({
                                                url: e.L.index
                                            });
                                        },
                                        function () {}
                                    );
                                }
                            ],
                            [
                                function () {
                                    return r.refund;
                                },
                                function () {
                                    that.handleRefundDetail();
                                }
                            ]
                        ]),
                        function () {
                            that.setBottomAction();
                        }
                    );
                }
            }),
            signProtocol: (0, e._)(function () {
                var that = this;
                return (0, e.f)((0, e.f8)([e.a6.ktt_mall_logout]), function (e) {
                    e ||
                        that.$showToast({
                            title: '签署协议失败，请重试'
                        });
                    return e;
                });
            }),
            handleCancel: (0, e._)(function () {
                var that = this;
                return (0, e.D)(function () {
                    if (that.curIndex === r.audit) {
                        return (0, e.f)(
                            that.$showModal({
                                title: '确认撤销申请吗？',
                                content: '撤销后将终止当前的账号注销流程，并取消个人主页的账号注销公示',
                                cancelText: '暂不撤销'
                            }),
                            function (n) {
                                return (0, e.D)(function () {
                                    if (n.confirm) {
                                        return (0, e.f)(
                                            that
                                                .handleApply({
                                                    opType: 2
                                                })
                                                .catch(e.e),
                                            function () {
                                                (0, e.dz)({
                                                    url: e.L.index
                                                });
                                            }
                                        );
                                    }
                                });
                            }
                        );
                    }
                });
            }),
            handleApply(e) {
                if (void 0 === e) {
                    e = {};
                }
                var { logout_no: n = '' } = this.$query;
                return this.$baseRequest({
                    url: '/api/ktt_gateway/user/account/disable/apply',
                    method: 'POST',
                    $s: true,
                    $c: true,
                    data: t(
                        t({}, e),
                        {},
                        {
                            logout_no: n
                        }
                    )
                });
            },
            handleAgree() {
                this.setData({
                    kttIsAgree: !this.kttIsAgree
                });
            },
            readMallLogoutProtocol() {
                (0, e.a5)(e.a6.ktt_mall_logout);
            },
            handleReasonType(t) {
                var { type: n } = (0, e.g)(t);
                this.setData({
                    reasonType: n
                });
            },
            handleReasonInput(t) {
                var { value: n } = (0, e.g)(t);
                this.setData({
                    reason: n
                });
            },
            handleRefundDetail() {
                (0, e.c0)({
                    scope: 9001
                });
                this.$addNextShowCallback(() => {
                    this.queryStatus();
                });
            },
            validateReason() {
                return -1 === this.reasonType
                    ? (this.$showToast({
                          title: '请选择注销原因'
                      }),
                      false)
                    : !!this.kttIsAgree ||
                          (this.$showToast({
                              title: '请您阅读并统同意《快团团账户注销须知》'
                          }),
                          false);
            },
            getErrorTips: (t) => (t || []).map((t) => t.errorMsg),
            handleToAfterSale() {
                (0, e.O)({
                    url: e.L.mallLogoutOrder
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/mallLogout/mallLogout.js'
    }
);
require('./packageOther/pages/mallLogout/mallLogout.js');
