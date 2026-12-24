$gwx7_XC_82 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_82 || [];
        function gz$gwx7_XC_82_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_82_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'lt']);
                Z([3, 'checkSmsNoticePermModal']);
                Z([3, 'h1o']);
                Z([3, 'fk2']);
                Z([[6], [[7], [3, 'smsNoticePermInfo']], [3, 'forceCheckPerm']]);
                Z([[6], [[7], [3, 'curUserInfo']], [3, 'avatar']]);
                Z([3, 'bd9']);
                Z([3, 'aspectFill']);
                Z(z[5]);
                Z([[6], [[7], [3, 'smsNoticePermInfo']], [3, 'willCheckPerm']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_82_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_1;
        }
        function gz$gwx7_XC_82_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_82_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'inner']);
                Z([3, 'ih']);
                Z([[7], [3, 'poster']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_82_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_2;
        }
        function gz$gwx7_XC_82_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_82_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'inner']);
                Z([3, 'ghb']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'curUserInfo']], [3, 'avatar']]);
                Z([[7], [3, 'isSelf']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_82_3);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_3;
        }
        function gz$gwx7_XC_82_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_82_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '通知']);
                Z([3, 'gl_']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isCommunity']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'noticeChannel']],
                        [[6], [[7], [3, 'notificationType']], [3, 'MESSAGE']]
                    ],
                    [
                        [2, '||'],
                        [[7], [3, 'smsNoticeNeedFeeStartTimeStr']],
                        [
                            [2, '&&'],
                            [[7], [3, 'isSelf']],
                            [[6], [[7], [3, 'smsNoticePermInfo']], [3, 'forceCheckTime']]
                        ]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'smsNoticeNeedFeeStartTimeStr']],
                        [[7], [3, 'isSelf']]
                    ],
                    [[6], [[7], [3, 'smsNoticePermInfo']], [3, 'forceCheckTime']]
                ]);
                Z([3, 'nw']);
                Z([1, 1000]);
                Z([3, 'linear']);
                Z([1, 5000]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'noticeChannel']],
                        [[6], [[7], [3, 'notificationType']], [3, 'MESSAGE']]
                    ],
                    [[7], [3, 'smsNoticeNeedFeeStartTimeStr']]
                ]);
                Z([3, 'U_']);
                Z([[9], [[8], 'smsNoticeNeedFeeStartTimeStr', [[7], [3, 'smsNoticeNeedFeeStartTimeStr']]], [[8], 'isSelf', [[7], [3, 'isSelf']]]]);
                Z([3, 'smsFeeTipBar']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'noticeChannel']],
                            [[6], [[7], [3, 'notificationType']], [3, 'MESSAGE']]
                        ],
                        [[7], [3, 'isSelf']]
                    ],
                    [[6], [[7], [3, 'smsNoticePermInfo']], [3, 'forceCheckTime']]
                ]);
                Z(z[11]);
                Z([3, 'smsPermTipBar']);
                Z([[6], [[7], [3, 'hadSelectedTemplateData']], [3, 'example']]);
                Z([[6], [[7], [3, 'smsRechargeDialog']], [3, 'show']]);
                Z([3, 'iB']);
                Z([1, false]);
                Z([3, 'inner']);
                Z([3, 'iE']);
                Z([[6], [[7], [3, 'smsRechargeDialog']], [3, 'directRecharge']]);
                Z([[7], [3, 'smsBalanceInfo']]);
                Z([[7], [3, 'smsNoticeNeedFee']]);
                Z([[7], [3, 'smsNoticeNeedFeeStartTimeStr']]);
                Z([[6], [[7], [3, 'smsSendConfirmDialog']], [3, 'show']]);
                Z([3, 'iA']);
                Z([3, 'U9']);
                Z([[7], [3, 'curUserInfo']]);
                Z([[7], [3, 'isSelf']]);
                Z(z[24]);
                Z([[6], [[7], [3, 'smsRechargeCodeDialog']], [3, 'show']]);
                Z([3, 'iC']);
                Z([[6], [[7], [3, 'smsRechargeCodeDialog']], [3, 'poster']]);
                Z(z[30]);
                Z([3, 'checkSmsNoticePermModal']);
                Z([[7], [3, 'smsNoticePermInfo']]);
                Z([3, '_wxModal']);
                Z(z[13]);
                Z(z[31]);
                Z(z[16]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_82_4);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_82_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_82 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_82 = true;
        var x = [
            './packageToB/pages/informNotice/b/a/a.wxml',
            './packageToB/pages/informNotice/b/b/a.wxml',
            './packageToB/pages/informNotice/b/c/a.wxml',
            './packageToB/pages/informNotice/informNotice.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_82_1();
            var tCIC = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'contentClass', 0, 'id', 1, 'wrapClass', 1], [], e, s, gg);
            var eDIC = _mz(z, 'v', ['slot', -1, 'class', 3], [], e, s, gg);
            var bEIC = _v();
            _(eDIC, bEIC);
            if (_oz(z, 4, e, s, gg)) {
                bEIC.wxVkey = 1;
                var oFIC = _v();
                _(bEIC, oFIC);
                if (_oz(z, 5, e, s, gg)) {
                    oFIC.wxVkey = 1;
                    var xGIC = _mz(z, 'g', ['externalClass', 6, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(oFIC, xGIC);
                }
                oFIC.wxXCkey = 1;
                oFIC.wxXCkey = 3;
            } else if (_oz(z, 9, e, s, gg)) {
                bEIC.wxVkey = 2;
            }
            bEIC.wxXCkey = 1;
            bEIC.wxXCkey = 3;
            _(tCIC, eDIC);
            _(r, tCIC);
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
            var z = gz$gwx7_XC_82_2();
            var fIIC = _mz(z, 'c', ['bind:close', 0, 'canBgClose', 1, 'closeType', 1], [], e, s, gg);
            var cJIC = _mz(z, 'g', ['externalClass', 3, 'src', 1], [], e, s, gg);
            _(fIIC, cJIC);
            _(r, fIIC);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_82_3();
            var oLIC = _mz(z, 'c', ['bind:close', 0, 'canBgClose', 1, 'closeType', 1], [], e, s, gg);
            var cMIC = _n('v');
            _rz(z, cMIC, 'class', 3, e, s, gg);
            var lOIC = _mz(z, 'g', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(cMIC, lOIC);
            var oNIC = _v();
            _(cMIC, oNIC);
            if (_oz(z, 6, e, s, gg)) {
                oNIC.wxVkey = 1;
            }
            oNIC.wxXCkey = 1;
            _(oLIC, cMIC);
            _(r, oLIC);
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        d_[x[3]]['smsFeeTipBar'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_82_4();
            var b = x[3] + ':smsFeeTipBar';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/pages/informNotice/informNotice.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[3]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                if (_oz(z, 41, e, s, gg)) {
                    oB.wxVkey = 1;
                }
                oB.wxXCkey = 1;
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        d_[x[3]]['smsPermTipBar'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_82_4();
            var b = x[3] + ':smsPermTipBar';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/pages/informNotice/informNotice.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[3]);
                return;
            }
            p_[b] = true;
            try {
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_82_4();
            var tQIC = _n('r');
            _rz(z, tQIC, 'style', 0, e, s, gg);
            var xUIC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tQIC, xUIC);
            var oVIC = _n('v');
            _rz(z, oVIC, 'class', 2, e, s, gg);
            var fWIC = _v();
            _(oVIC, fWIC);
            if (_oz(z, 3, e, s, gg)) {
                fWIC.wxVkey = 1;
            }
            var cXIC = _v();
            _(oVIC, cXIC);
            if (_oz(z, 4, e, s, gg)) {
                cXIC.wxVkey = 1;
                var oZIC = _mz(z, 'swiper', ['circular', -1, 'vertical', -1, 'autoplay', 5, 'class', 1, 'duration', 2, 'easingFunction', 3, 'interval', 4], [], e, s, gg);
                var c1IC = _v();
                _(oZIC, c1IC);
                if (_oz(z, 10, e, s, gg)) {
                    c1IC.wxVkey = 1;
                    var l3IC = _n('swiper-item');
                    _rz(z, l3IC, 'catch:touchmove', 11, e, s, gg);
                    var a4IC = _v();
                    _(l3IC, a4IC);
                    var t5IC = _oz(z, 13, e, s, gg);
                    var e6IC = _gd(x[3], t5IC, e_, d_);
                    if (e6IC) {
                        var b7IC = _1z(z, 12, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        a4IC.wxXCkey = 3;
                        e6IC(b7IC, b7IC, a4IC, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(t5IC, x[3], 3, 916);
                    }
                    _(c1IC, l3IC);
                }
                var o2IC = _v();
                _(oZIC, o2IC);
                if (_oz(z, 14, e, s, gg)) {
                    o2IC.wxVkey = 1;
                    var o8IC = _n('swiper-item');
                    _rz(z, o8IC, 'catch:touchmove', 15, e, s, gg);
                    var x9IC = _v();
                    _(o8IC, x9IC);
                    var o0IC = _oz(z, 16, e, s, gg);
                    var fAJC = _gd(x[3], o0IC, e_, d_);
                    if (fAJC) {
                        var cBJC = {};
                        var cur_globalf = gg.f;
                        x9IC.wxXCkey = 3;
                        fAJC(cBJC, cBJC, x9IC, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(o0IC, x[3], 3, 1145);
                    }
                    _(o2IC, o8IC);
                }
                c1IC.wxXCkey = 1;
                o2IC.wxXCkey = 1;
                _(cXIC, oZIC);
            }
            var hYIC = _v();
            _(oVIC, hYIC);
            if (_oz(z, 17, e, s, gg)) {
                hYIC.wxVkey = 1;
            }
            fWIC.wxXCkey = 1;
            cXIC.wxXCkey = 1;
            hYIC.wxXCkey = 1;
            _(tQIC, oVIC);
            var eRIC = _v();
            _(tQIC, eRIC);
            if (_oz(z, 18, e, s, gg)) {
                eRIC.wxVkey = 1;
                var hCJC = _mz(z, 'c', ['bind:close', 19, 'canBgClose', 1, 'closeType', 2], [], e, s, gg);
                var oDJC = _mz(z, 't1', ['bind:confirm', 22, 'isDirectRecharge', 1, 'smsBalanceInfo', 2, 'smsNoticeNeedFee', 3, 'smsNoticeNeedFeeStartTimeStr', 4], [], e, s, gg);
                _(hCJC, oDJC);
                _(eRIC, hCJC);
            }
            var bSIC = _v();
            _(tQIC, bSIC);
            if (_oz(z, 27, e, s, gg)) {
                bSIC.wxVkey = 1;
                var cEJC = _mz(z, 't2', ['bind:close', 28, 'bind:confirm', 1, 'curUserInfo', 2, 'isSelf', 3, 'smsBalanceInfo', 4], [], e, s, gg);
                _(bSIC, cEJC);
            }
            var oTIC = _v();
            _(tQIC, oTIC);
            if (_oz(z, 33, e, s, gg)) {
                oTIC.wxVkey = 1;
                var oFJC = _mz(z, 't3', ['bind:close', 34, 'poster', 1], [], e, s, gg);
                _(oTIC, oFJC);
            }
            var lGJC = _mz(z, 't4', ['curUserInfo', 36, 'id', 1, 'smsNoticePermInfo', 2], [], e, s, gg);
            _(tQIC, lGJC);
            var aHJC = _n('an');
            _rz(z, aHJC, 'id', 39, e, s, gg);
            _(tQIC, aHJC);
            eRIC.wxXCkey = 1;
            eRIC.wxXCkey = 3;
            bSIC.wxXCkey = 1;
            bSIC.wxXCkey = 3;
            oTIC.wxXCkey = 1;
            oTIC.wxXCkey = 3;
            _(r, tQIC);
            return r;
        };
        e_[x[3]] = {
            f: m3,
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
                g = '$gwx7_XC_82';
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
    $gwx7_XC_82();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/informNotice/b/a/a.wxml'] = [$gwx7_XC_82, './packageToB/pages/informNotice/b/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/informNotice/b/a/a.wxml'] = $gwx7_XC_82('./packageToB/pages/informNotice/b/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/informNotice/b/b/a.wxml'] = [$gwx7_XC_82, './packageToB/pages/informNotice/b/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/informNotice/b/b/a.wxml'] = $gwx7_XC_82('./packageToB/pages/informNotice/b/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/informNotice/b/c/a.wxml'] = [$gwx7_XC_82, './packageToB/pages/informNotice/b/c/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/informNotice/b/c/a.wxml'] = $gwx7_XC_82('./packageToB/pages/informNotice/b/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/informNotice/informNotice.wxml'] = [$gwx7_XC_82, './packageToB/pages/informNotice/informNotice.wxml'];
} else {
    __wxAppCode__['packageToB/pages/informNotice/informNotice.wxml'] = $gwx7_XC_82('./packageToB/pages/informNotice/informNotice.wxml');
}
__wxRoute = 'packageToB/pages/informNotice/b/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/informNotice/b/a/a.js';
define(
    'packageToB/pages/informNotice/b/a/a.js',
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

        (0, require('../../../../../c').p)({
            p: {
                smsNoticePermInfo: [3, {}],
                curUserInfo: [3, {}]
            },
            d: {},
            m: {
                showModal() {
                    var e;
                    return null === (e = this.zpSelectComponent('#checkSmsNoticePermModal')) || void 0 === e
                        ? void 0
                        : e.showModal({
                              confirmText: '我知道了'
                          });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/informNotice/b/a/a.js'
    }
);
require('./packageToB/pages/informNotice/b/a/a.js');
__wxRoute = 'packageToB/pages/informNotice/b/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/informNotice/b/b/a.js';
define(
    'packageToB/pages/informNotice/b/b/a.js',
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

        var t = require('../../../../../c');
        (0, t.p)({
            p: {
                poster: [0, '']
            },
            lifetimes: {
                attached() {
                    this.downloadPoster = (0, t.t)(this.downloadPoster);
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                downloadPoster() {
                    var { poster: s } = this;
                    if (s) {
                        (0, t.Q)(s);
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/informNotice/b/b/a.js'
    }
);
require('./packageToB/pages/informNotice/b/b/a.js');
__wxRoute = 'packageToB/pages/informNotice/b/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/informNotice/b/c/a.js';
define(
    'packageToB/pages/informNotice/b/c/a.js',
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

        var e = require('../../../../../c');
        (0, e.p)({
            p: {
                smsBalanceInfo: [3, {}],
                curUserInfo: [3, {}],
                isSelf: [2, false]
            },
            d: {},
            lifetimes: {
                attached() {
                    this.handleConfirm = (0, e.t)(this.handleConfirm);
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
                handleConfirm() {
                    this.t('confirm');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/informNotice/b/c/a.js'
    }
);
require('./packageToB/pages/informNotice/b/c/a.js');
__wxRoute = 'packageToB/pages/informNotice/informNotice';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/informNotice/informNotice.js';
define(
    'packageToB/pages/informNotice/informNotice.js',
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
        var t = require('../../../c');
        var a = require('../../c');
        require('../../../n/bh/a');
        var i = {
            SELECT_INFORM_PEOPLE: 3714182,
            SELECT_TEMPLATE: 3714187,
            SUBMIT: 3714188
        };
        var s = {
            SELECT_INFORM_PEOPLE: 3714247,
            SELECT_TEMPLATE: 3714248,
            SUBMIT: 3714249
        };
        var r = (0, t.b$)({
            d: {
                smsNoticeNeedFee: false,
                smsNoticeNeedFeeStartTimeStr: '',
                smsBalanceInfo: {
                    estimateSign: '',
                    balanceSmsCnt: 0,
                    expectSmsCnt: 0,
                    rechargeSmsCnt: 0,
                    smsUnitPrize: 0,
                    fmtSmsUnitPrize: '',
                    smsUnitPriceCenti: 0
                },
                smsSendConfirmDialog: {
                    show: false,
                    templateId: '',
                    expectSendNum: 0
                },
                smsRechargeDialog: {
                    show: false,
                    directRecharge: false,
                    templateId: '',
                    expectSendNum: 0
                },
                smsRechargeCodeDialog: {
                    show: false,
                    poster: ''
                }
            },
            initProperties: {
                smsAccountCreated: false
            },
            m: {
                createSmsAccount: function () {
                    var that = this;
                    return (0, t.A)(a.ab, function (t) {
                        that.smsAccountCreated = !!(null == t ? void 0 : t.success);
                    });
                },
                iy: (0, t._)(function (i) {
                    if (void 0 === i) {
                        i = false;
                    }
                    var s = false;
                    var that = this;
                    var { isSelf: n, hadSelectedTemplateData: o, hadSelectedMembersNum: c } = that;
                    var l = i
                        ? {
                              templateId: '2#20#2',
                              expectSendUserNum: 1
                          }
                        : {
                              templateId: o.customTemplateId,
                              expectSendUserNum: c
                          };
                    that.$showLoading({
                        mask: true
                    });
                    return (0, t.d)(
                        function () {
                            if (n && !that.smsAccountCreated) {
                                return (0, t.f)(that.createSmsAccount(), function () {
                                    that.smsAccountCreated || (that.$hideLoading(), (s = true));
                                });
                            }
                        },
                        function (o) {
                            return s
                                ? o
                                : that
                                      .$baseRequest(
                                          e(
                                              e({}, a.aS),
                                              {},
                                              {
                                                  noErrorToast: true,
                                                  data: l
                                              }
                                          )
                                      )
                                      .then(
                                          (0, t._)(function (e) {
                                              var {
                                                  showAccountBalance: a = false,
                                                  estimateSign: s = '',
                                                  balanceSmsCnt: o = 0,
                                                  expectSmsCnt: c = 0,
                                                  rechargeSmsCnt: d = 0,
                                                  smsUnitPrize: m = 0,
                                                  fmtSmsUnitPrize: u = '',
                                                  smsUnitPriceCenti: h = 0
                                              } = (null == e ? void 0 : e.result) || {};
                                              that.$hideLoading();
                                              if (a) {
                                                  var p = {
                                                      estimateSign: s,
                                                      balanceSmsCnt: o,
                                                      expectSmsCnt: c,
                                                      rechargeSmsCnt: d,
                                                      smsUnitPrize: m,
                                                      fmtSmsUnitPrize: u,
                                                      smsUnitPriceCenti: h
                                                  };
                                                  return d <= 0 && !i
                                                      ? (that.iB(),
                                                        void that.s({
                                                            smsSendConfirmDialog: {
                                                                show: true,
                                                                templateId: l.templateId,
                                                                expectSendNum: l.expectSendUserNum
                                                            },
                                                            smsBalanceInfo: p
                                                        }))
                                                      : (function () {
                                                            if (d > 0 || i) {
                                                                p.rechargeSmsCnt = Math.max(1, d);
                                                                return n
                                                                    ? void that.s({
                                                                          smsRechargeDialog: {
                                                                              show: true,
                                                                              directRecharge: i,
                                                                              templateId: l.templateId,
                                                                              expectSendNum: l.expectSendUserNum
                                                                          },
                                                                          smsBalanceInfo: p
                                                                      })
                                                                    : (0, t.f)(that.iz(l.templateId, l.expectSendUserNum), function (e) {
                                                                          if (e) {
                                                                              that.s({
                                                                                  smsRechargeCodeDialog: {
                                                                                      show: true,
                                                                                      poster: e
                                                                                  },
                                                                                  smsBalanceInfo: p
                                                                              });
                                                                          }
                                                                      });
                                                            }
                                                        })();
                                              }
                                              that.$showToast({
                                                  title: '当前有短信正在发送中，请稍后再试'
                                              });
                                          })
                                      )
                                      .catch(
                                          (0, t._)(function (e) {
                                              var a = false;
                                              return (0, t.d)(
                                                  function () {
                                                      if (28140402 === (null == e ? void 0 : e.errorCode)) {
                                                          return (0, t.f)(that.iz(l.templateId, l.expectSendUserNum), function (e) {
                                                              if (e) {
                                                                  that.s({
                                                                      smsRechargeCodeDialog: {
                                                                          show: true,
                                                                          poster: e
                                                                      }
                                                                  });
                                                                  that.$hideLoading();
                                                                  a = true;
                                                              }
                                                          });
                                                      }
                                                  },
                                                  function (t) {
                                                      if (a) {
                                                          return t;
                                                      }
                                                      that.$hideLoading();
                                                      that.$showToast({
                                                          title: (null == e ? void 0 : e.errorMsg) || '网络异常，请稍后重试'
                                                      });
                                                  }
                                              );
                                          })
                                      );
                        }
                    );
                }),
                iz(e, a) {
                    var i;
                    return null === (i = this.$currentPage) || void 0 === i
                        ? void 0
                        : i
                              .$prepareShare({
                                  posterMsgFromServer: {
                                      shareScene: 10012,
                                      path: t.L.smsRecharge,
                                      params: {
                                          ownerUserNo: this.$getCurrentUserNo(),
                                          templateId: e,
                                          expectSendNum: a
                                      }
                                  }
                              })
                              .then((e) => {
                                  var { nextPoster: t } = e;
                                  return (null == t ? void 0 : t.imageUrl) || '';
                              });
                },
                iA() {
                    if (this.smsSendConfirmDialog.show) {
                        this.s({
                            smsSendConfirmDialog: {
                                show: false,
                                templateId: '',
                                expectSendNum: 0
                            }
                        });
                    }
                },
                iB() {
                    if (this.smsRechargeDialog.show) {
                        this.s({
                            smsRechargeDialog: {
                                show: false,
                                directRecharge: false,
                                templateId: '',
                                expectSendNum: 0
                            }
                        });
                    }
                },
                iC() {
                    if (this.smsRechargeCodeDialog.show) {
                        this.s({
                            smsRechargeCodeDialog: {
                                show: false,
                                poster: ''
                            }
                        });
                    }
                },
                iD() {
                    this.iy(true);
                },
                iE: (0, t._)(function (e) {
                    var that = this;
                    var { buyNum: s } = (0, t.g)(e);
                    var { smsBalanceInfo: r, smsRechargeDialog: n } = that;
                    return (0, t.G)(
                        (0, t.o)(function () {
                            return (0, t.f)(
                                a.aT.call(that, {
                                    estimateSign: r.estimateSign,
                                    templateId: n.templateId,
                                    expectRechargeNum: s,
                                    rechargeScene: a.aU.ORDER_NOTICE
                                }),
                                function () {
                                    if (that.smsRechargeDialog.directRecharge) {
                                        that.$showToast({
                                            title: '充值成功'
                                        });
                                    }
                                    setTimeout(() => {
                                        if (that.smsRechargeDialog.show) {
                                            that.iy(that.smsRechargeDialog.directRecharge);
                                        }
                                    }, 500);
                                }
                            );
                        }, t.q)
                    );
                })
            }
        });
        (0, t.f_)({
            pageProperties: a.aV,
            behaviors: [r, t.cc],
            data: {
                notificationType: a.aH,
                notificationTips: a.aW,
                noticeChannel: a.aH.SERVICE,
                collectionNo: '',
                expressType: null,
                templateData: {},
                hadSelectedTemplateData: {},
                dealyDeliverText: '',
                pickUpTimeText: '',
                allHadSelectedData: {},
                hadSelectedMembersNum: 0,
                trackingInfo: i,
                isSelf: false,
                smsNotificationPerm: false,
                smsNoticePermInfo: {
                    willCheckPerm: false,
                    forceCheckPerm: false,
                    forceCheckTime: 0,
                    forceCheckTimeStr: ''
                },
                curUserInfo: {}
            },
            initProperties: {},
            methods: {
                onSign: (0, t._)(function () {
                    var that = this;
                    var { collection_activity_no: i, express_type: s, is_community: r } = that.$query;
                    var n = !!r;
                    that.s({
                        collectionNo: i,
                        isCommunity: n,
                        expressType: parseInt(s, 10),
                        isSelf: !that.$getCurrentProxyUserNo()
                    });
                    return (0, t.f)(that.U0(), function () {
                        var i = false;
                        return (0, t.d)(
                            function () {
                                if (n) {
                                    return (0, t.f)(that.U3(), function (s) {
                                        if (!s) {
                                            (0, t.dy)();
                                            return void (i = true);
                                        }
                                        that.U4(a.aH.MESSAGE);
                                        that.U2();
                                    });
                                }
                            },
                            function (a) {
                                if (i) {
                                    return a;
                                }
                                t.J.cancel(199);
                                that.handleSubmit = (0, t.t)(that.handleSubmit, 2000);
                            }
                        );
                    });
                }),
                U0() {
                    var that = this;
                    var a = this;
                    return Promise.all([
                        (0, t._)(function () {
                            return (0, t.f)(that.al('sms_notification', false, false), function (t) {
                                that.s({
                                    smsNotificationPerm: t
                                });
                            });
                        })(),
                        (0, t._)(function () {
                            return (0, t.f)(
                                (0, t.E)()
                                    .getStore()
                                    .catch(() => {}),
                                function (e) {
                                    var { orderSmsNoticePerm: i, orderSmsNeedPay: s } = e || {};
                                    var r = (0, t.am)();
                                    a.s({
                                        smsNoticePermInfo: {
                                            willCheckPerm: i && i > r,
                                            forceCheckPerm: i && i < r,
                                            forceCheckTime: i || 0,
                                            forceCheckTimeStr: i ? t.N.formatTime(i, 'YYYY年M月d日') : ''
                                        },
                                        smsNoticeNeedFee: s && s <= r,
                                        smsNoticeNeedFeeStartTimeStr: s ? t.N.formatTime(s, 'YYYY年M月d日') : ''
                                    });
                                }
                            );
                        })(),
                        this.U1()
                    ]);
                },
                U1: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(that.h(), function (t) {
                        that.s({
                            curUserInfo: t
                        });
                    });
                }),
                U2: (0, t._)(function () {
                    var i;
                    var s;
                    var that = this;
                    var { collectionNo: n, noticeChannel: o, expressType: c } = that;
                    return (0, t.f)(
                        that.$baseRequest(
                            e(
                                e({}, a.aI),
                                {},
                                {
                                    data: {
                                        activityNo: n,
                                        noticeChannel: o,
                                        page: 1,
                                        size: 1,
                                        expressType: c
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var t = (null === (i = null == e ? void 0 : e.result) || void 0 === i ? void 0 : i.canNoticeCount) || 0;
                            var n = (null === (s = null == e ? void 0 : e.result) || void 0 === s ? void 0 : s.informTemplates) || [];
                            if (t > 0 && n.length > 0) {
                                var o = n.find((e) => e.customTemplateId === a.aX);
                                if (o) {
                                    o.example = (o.example || '').replace(/{goodsNamesAndQuantity}/g, '');
                                    that.s({
                                        hadSelectedMembersNum: t,
                                        hadSelectedTemplateData: o,
                                        allHadSelectedData: {
                                            defaultSelectAll: true,
                                            banParentOrderSnList: [],
                                            orderStatusParams: {}
                                        }
                                    });
                                }
                            }
                        }
                    );
                }),
                U3: (0, t._)(function () {
                    var e;
                    var a;
                    var i = false;
                    var that = this;
                    var { smsNotificationPerm: r, smsNoticePermInfo: n } = that;
                    return (0, t.d)(
                        function () {
                            if (!r) {
                                return n.forceCheckPerm
                                    ? (0, t.f)(null === (e = that.zpSelectComponent('#checkSmsNoticePermModal')) || void 0 === e ? void 0 : e.showModal(), function () {
                                          i = true;
                                          return false;
                                      })
                                    : (0, t.D)(function () {
                                          if (n.willCheckPerm) {
                                              return (0, t.a8)(null === (a = that.zpSelectComponent('#checkSmsNoticePermModal')) || void 0 === a ? void 0 : a.showModal());
                                          }
                                      });
                            }
                        },
                        function (e) {
                            return !i || e;
                        }
                    );
                }),
                handleSwitchTab: (0, t._)(function (e) {
                    var that = this;
                    var { noticeChannel: s } = (0, t.g)(e);
                    var r = s === a.aH.MESSAGE;
                    return (0, t.f)(
                        r && that.U3(),
                        function (e) {
                            (r && !e) || that.U4(s);
                        },
                        !r
                    );
                }),
                U4(e) {
                    var t = e === a.aH.SERVICE ? i : s;
                    this.s({
                        noticeChannel: e,
                        allHadSelectedData: {},
                        hadSelectedMembersNum: 0,
                        templateData: {},
                        hadSelectedTemplateData: {},
                        dealyDeliverText: '',
                        trackingInfo: t
                    });
                },
                handleSubmit() {
                    var { hadSelectedTemplateData: e, allHadSelectedData: t, trackingInfo: i, noticeChannel: s, smsNoticeNeedFee: r } = this;
                    0 !== Object.keys(t).length
                        ? 0 !== Object.keys(e).length
                            ? (this.$click({
                                  page_el_sn: i.SUBMIT
                              }),
                              r && s === a.aH.MESSAGE ? this.iy() : this.U5())
                            : this.$showToast({
                                  title: '请选择消息模板'
                              })
                        : this.$showToast({
                              title: '请选择通知对象'
                          });
                },
                U5() {
                    var { expressType: e } = this;
                    e === t.bE.mention || e === t.bE.noLogistics ? this.pickUpSubmit() : this.deliveryInformSubmit();
                },
                pickUpSubmit: (0, t._)(function () {
                    var i = false;
                    var that = this;
                    var {
                        expressType: r,
                        collectionNo: n,
                        noticeChannel: o,
                        hadSelectedTemplateData: c,
                        hadSelectedMembersNum: l,
                        pickUpTimeText: d,
                        allHadSelectedData: m,
                        dealyDeliverText: u
                    } = that;
                    var {
                        defaultSelectAll: h,
                        startOrderTime: p = null,
                        endOrderTime: S = null,
                        hadSelectedGoodsList: f = [],
                        currentVerificationStatus: g,
                        siteNoList: T = [],
                        buyersListMap: N = {},
                        goodsList: v = [],
                        selectAllSite: C,
                        filterGroupingOrder: D = false,
                        orderStatusParams: I = {}
                    } = m;
                    var b = f.map((e) => e.goodsId);
                    var y = h || N[g].selectAll;
                    var U = y ? [] : N[g].membersList.filter((e) => !!e.checked).map((e) => e.parentOrderSn);
                    var E = y ? [] : N[g].banMembersList.map((e) => e.parentOrderSn);
                    var x = e(
                        e({}, I),
                        {},
                        {
                            activityNo: n,
                            noticeMessage: d,
                            predictDeliverTime: u,
                            customTemplateId: c.customTemplateId,
                            parentOrderSnList: E.length > 0 ? [] : U,
                            banParentOrderSnList: E,
                            noticeChannel: o,
                            siteNoList: C ? [] : T,
                            startOrderTime: p,
                            endOrderTime: S,
                            expressType: r,
                            goodsIds: v.length === b.length ? [] : b,
                            filterGroupingOrder: D,
                            predictSendCount: l
                        }
                    );
                    return (0, t.d)(
                        function () {
                            if (o !== a.aH.MESSAGE || !that.smsNoticeNeedFee) {
                                return (0, t.f)(
                                    that.$showModal({
                                        title: '确认要发送通知？',
                                        content: l + '位成员将收到你的通知'
                                    }),
                                    function (e) {
                                        e.confirm || (i = true);
                                    }
                                );
                            }
                        },
                        function (r) {
                            return i
                                ? r
                                : (0, t.G)(
                                      (0, t.o)(function () {
                                          return (0, t.f)(
                                              that.$baseRequest(
                                                  e(
                                                      e({}, a.aY),
                                                      {},
                                                      {
                                                          data: x
                                                      }
                                                  )
                                              ),
                                              function (e) {
                                                  var { success: a = false } = e || {};
                                                  a
                                                      ? (that.$showToast({
                                                            title: '发送成功'
                                                        }),
                                                        that.iA(),
                                                        setTimeout(() => {
                                                            (0, t.dy)();
                                                        }, 1000))
                                                      : that.$showToast({
                                                            title: '发送失败，请稍后重试'
                                                        });
                                                  that.$infoByBatch({
                                                      msg: 'pickUpSubmit',
                                                      data: {
                                                          requestData: x,
                                                          res: e
                                                      }
                                                  });
                                              }
                                          );
                                      }, t.q)
                                  );
                        }
                    );
                }),
                deliveryInformSubmit: (0, t._)(function () {
                    var that = this;
                    var {
                        expressType: s,
                        collectionNo: r,
                        noticeChannel: n,
                        hadSelectedTemplateData: o,
                        dealyDeliverText: c,
                        allHadSelectedData: l,
                        hadSelectedMembersNum: d
                    } = that;
                    var {
                        startOrderTime: m = null,
                        endOrderTime: u = null,
                        buyersListMap: h = {},
                        hadSelectedGoodsList: p = [],
                        shipStatus: S,
                        goodsList: f = [],
                        filterGroupingOrder: g = false,
                        orderStatusParams: T = {}
                    } = l;
                    var N = h[S].selectAll;
                    var v = p.map((e) => e.goodsId);
                    var C = N ? [] : h[S].membersList.filter((e) => !!e.checked).map((e) => e.parentOrderSn);
                    var D = N ? [] : h[S].banMembersList.map((e) => e.parentOrderSn);
                    var I = e(
                        e({}, T),
                        {},
                        {
                            parentOrderSnList: D.length > 0 ? [] : C,
                            banParentOrderSnList: D,
                            activityNo: r,
                            noticeChannel: n,
                            startOrderTime: m,
                            endOrderTime: u,
                            expressType: s,
                            goodsIds: v.length === f.length ? [] : v,
                            customTemplateId: o.customTemplateId,
                            predictDeliverTime: c,
                            filterGroupingOrder: g,
                            predictSendCount: d
                        }
                    );
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, a.aY),
                                    {},
                                    {
                                        data: I
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            var { success: a = false } = e || {};
                            a
                                ? (that.$showToast({
                                      title: '发送成功'
                                  }),
                                  that.iA(),
                                  setTimeout(() => {
                                      (0, t.dy)();
                                  }, 2000))
                                : that.$showToast({
                                      title: '发送失败，请稍后重试'
                                  });
                            that.$infoByBatch({
                                msg: 'deliveryInformSubmit',
                                data: {
                                    requestData: I,
                                    res: e
                                }
                            });
                        }
                    );
                }),
                U6() {
                    var e;
                    var { collectionNo: a, expressType: i, noticeChannel: s, trackingInfo: r } = this;
                    var { is_site_commission: n } = this.$query;
                    e = i === t.bE.mention || i === t.bE.noLogistics ? t.L.pickUpNotifyList : t.L.expressNotifyList;
                    (0, t.O)({
                        url: e,
                        params: {
                            collectionNo: a,
                            expressType: i,
                            noticeChannel: s,
                            is_site_commission: n
                        }
                    });
                    this.$click({
                        page_el_sn: r.SELECT_INFORM_PEOPLE
                    });
                    t.J.cancel(150);
                    t.J.listen(150, (e) => {
                        var a = {};
                        var s = 0;
                        if (i === t.bE.mention || i === t.bE.noLogistics) {
                            var { buyersListMap: r = {}, currentVerificationStatus: n } = e.allHadSelectedData;
                            s = r[n].curNoticeCount;
                            a = e.allHadSelectedData || {};
                        } else {
                            var { shipStatus: o, buyersListMap: c = {} } = e.allHadSelectedData;
                            s = c[o].curNoticeCount || 0;
                            a = e.allHadSelectedData || {};
                        }
                        a.hasSelected = true;
                        this.s({
                            hadSelectedMembersNum: s,
                            allHadSelectedData: a
                        });
                    });
                    t.J.trigger(170, {
                        allHadSelectedData: this.allHadSelectedData
                    });
                },
                U7() {
                    var { collectionNo: i, expressType: s, noticeChannel: r, allHadSelectedData: n, hadSelectedTemplateData: o, trackingInfo: c } = this;
                    if (0 !== Object.keys(n).length) {
                        var l = '';
                        if (r === a.aH.MESSAGE) {
                            l = this.U8(n.goodsList);
                        }
                        this.$click({
                            page_el_sn: c.SELECT_TEMPLATE
                        });
                        (0, t.O)({
                            url: t.L.selectInfoTemplates,
                            params: {
                                collectionNo: i,
                                expressType: s,
                                noticeChannel: r
                            }
                        });
                        t.J.cancel(199);
                        t.J.listen(199, (e) => {
                            var { customTemplate: t } = e;
                            this.s({
                                hadSelectedTemplateData: t
                            });
                        });
                        t.J.cancel(168);
                        t.J.listen(168, (e) => {
                            var { templateData: t } = e;
                            var a = t.selectedTemplate;
                            this.s({
                                templateData: t,
                                hadSelectedTemplateData: a,
                                dealyDeliverText: t.dealyDeliverText,
                                pickUpTimeText: t.pickUpTimeText
                            });
                        });
                        t.J.trigger(169, {
                            templateData: e(
                                e({}, this.templateData),
                                {},
                                {
                                    selectedTemplateId: o && o.customTemplateId,
                                    goodsNameTemplate: l
                                }
                            )
                        });
                    } else {
                        this.$showToast({
                            title: '请先选择通知对象'
                        });
                    }
                },
                U8(e) {
                    if (void 0 === e) {
                        e = [];
                    }
                    var t = '';
                    var a = e.filter((e) => !!e.isGoodsSelected);
                    a.slice(0, 3).forEach((e) => {
                        var a = e.goodsName.length > 8 ? e.goodsName.slice(0, 8) + '...' : e.goodsName;
                        t += '' + a;
                    });
                    return t + (a.length > 3 ? '等' + a.length + '件商品' : '');
                },
                U9() {
                    this.U5();
                },
                U_() {},
                Va() {
                    (0, t.O)({
                        url: t.L.myGroupMember,
                        params: {
                            tab: 'admin'
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/informNotice/informNotice.js'
    }
);
require('./packageToB/pages/informNotice/informNotice.js');
