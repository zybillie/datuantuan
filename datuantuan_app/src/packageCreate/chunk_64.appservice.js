$gwx10_XC_61 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_61 || [];
        function gz$gwx10_XC_61_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确认']);
                Z([3, 'lt']);
                Z([[7], [3, 'selectList']]);
                Z([3, 'index']);
                Z([3, 'b6k']);
                Z([[6], [[7], [3, 'selectMap']], [[7], [3, 'item']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1;
        }
        function gz$gwx10_XC_61_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_61_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'changeStatus']);
                Z([3, 'd_d']);
                Z([3, 'd5p']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showSelect']],
                    [
                        [2, '!'],
                        [[7], [3, 'confirmed']]
                    ]
                ]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'statusName']],
                        [[7], [3, 'confirmed']]
                    ],
                    [[7], [3, 'showTag']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_61_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_2;
        }
        function gz$gwx10_XC_61_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_61_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '奖品核销']);
                Z([3, 'c8g']);
                Z([[7], [3, 'hasGoodsPrize']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'waitData']], [3, 'total']],
                    [[6], [[7], [3, 'verifyData']], [3, 'total']]
                ]);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'c8i']);
                Z([3, '搜索兑换码/中奖序号']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z(z[10]);
                Z([3, 'c8j c8k']);
                Z([[6], [[7], [3, 'searchData']], [3, 'total']]);
                Z([3, 'searchRecord']);
                Z([[6], [[7], [3, 'searchData']], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[6], [[7], [3, 'searchData']], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'changeSelectStatus']);
                Z([[6], [[7], [3, 'hasConfirmMap']], [[6], [[7], [3, 'item']], [3, 'recordSn']]]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'recordSn']]]
                    ]
                ]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'received']],
                    [[6], [[7], [3, 'item']], [3, 'prizeStatus']]
                ]);
                Z(z[4]);
                Z([3, 'c8j']);
                Z([[6], [[7], [3, 'waitData']], [3, 'total']]);
                Z([[6], [[7], [3, 'waitData']], [3, 'list']]);
                Z(z[20]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'hasConfirmMap']], [[6], [[7], [3, 'item']], [3, 'recordSn']]]
                ]);
                Z(z[21]);
                Z(z[23]);
                Z(z[24]);
                Z([[6], [[7], [3, 'waitData']], [3, 'hasMore']]);
                Z([3, 'queryWaitRecord']);
                Z([3, 'c8n']);
                Z([3, 'wx/045e.png']);
                Z([3, 'dv7']);
                Z([3, 'c8j c8l']);
                Z([[6], [[7], [3, 'verifyData']], [3, 'total']]);
                Z([3, 'queryVerifyRecord']);
                Z([[6], [[7], [3, 'verifyData']], [3, 'hasMore']]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([[6], [[7], [3, 'verifyData']], [3, 'list']]);
                Z(z[20]);
                Z(z[23]);
                Z([1, false]);
                Z(z[4]);
                Z([[7], [3, 'showConfirmModal']]);
                Z([3, 'cancelShowModal']);
                Z([3, 'submit']);
                Z([[7], [3, 'selectList']]);
                Z([[7], [3, 'selectMap']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_61_3);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_61 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_61 = true;
        var x = [
            './packageCreate/pages/luckyWheelConform/a/a.wxml',
            './packageCreate/pages/luckyWheelConform/b/a.wxml',
            './packageCreate/pages/luckyWheelConform/luckyWheelConform.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_61_1();
            var cJBC = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3], [], e, s, gg);
            var hKBC = _v();
            _(cJBC, hKBC);
            var oLBC = function (oNBC, cMBC, lOBC, gg) {
                var tQBC = _mz(z, 'kd', ['externalClass', 7, 'item', 1], [], oNBC, cMBC, gg);
                _(lOBC, tQBC);
                return lOBC;
            };
            hKBC.wxXCkey = 4;
            _2z(z, 5, oLBC, e, s, gg, hKBC, 'item', 'index', 'index');
            _(r, cJBC);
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
            var z = gz$gwx10_XC_61_2();
            var bSBC = _mz(z, 'v', ['catchtap', 0, 'class', 1], [], e, s, gg);
            var xUBC = _n('v');
            _rz(z, xUBC, 'class', 2, e, s, gg);
            var oVBC = _v();
            _(xUBC, oVBC);
            if (_oz(z, 3, e, s, gg)) {
                oVBC.wxVkey = 1;
            }
            var fWBC = _mz(z, 'j', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(xUBC, fWBC);
            oVBC.wxXCkey = 1;
            _(bSBC, xUBC);
            var oTBC = _v();
            _(bSBC, oTBC);
            if (_oz(z, 6, e, s, gg)) {
                oTBC.wxVkey = 1;
            }
            oTBC.wxXCkey = 1;
            _(r, bSBC);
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
            var z = gz$gwx10_XC_61_3();
            var hYBC = _n('r');
            _rz(z, hYBC, 'style', 0, e, s, gg);
            var c1BC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hYBC, c1BC);
            var o2BC = _n('v');
            _rz(z, o2BC, 'class', 2, e, s, gg);
            var l3BC = _v();
            _(o2BC, l3BC);
            if (_oz(z, 3, e, s, gg)) {
                l3BC.wxVkey = 1;
            }
            var a4BC = _v();
            _(o2BC, a4BC);
            if (_oz(z, 4, e, s, gg)) {
                a4BC.wxVkey = 1;
                var b7BC = _mz(z, 'cq', ['backStyle', 5, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(a4BC, b7BC);
            }
            var t5BC = _v();
            _(o2BC, t5BC);
            if (_oz(z, 11, e, s, gg)) {
                t5BC.wxVkey = 1;
                var o8BC = _n('v');
                _rz(z, o8BC, 'class', 12, e, s, gg);
                var x9BC = _v();
                _(o8BC, x9BC);
                if (_oz(z, 13, e, s, gg)) {
                    x9BC.wxVkey = 1;
                    var o0BC = _mz(z, 's', ['bind:loadMore', 14, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var fACC = _v();
                    _(o0BC, fACC);
                    var cBCC = function (oDCC, hCCC, cECC, gg) {
                        var lGCC = _mz(z, 'kd', ['isSearch', -1, 'bind:changeStatus', 21, 'confirmed', 1, 'item', 2, 'selected', 3, 'showSelect', 4], [], oDCC, hCCC, gg);
                        _(cECC, lGCC);
                        return cECC;
                    };
                    fACC.wxXCkey = 4;
                    _2z(z, 19, cBCC, e, s, gg, fACC, 'item', 'index', 'index');
                    _(x9BC, o0BC);
                } else {
                    x9BC.wxVkey = 2;
                }
                x9BC.wxXCkey = 1;
                x9BC.wxXCkey = 3;
                _(t5BC, o8BC);
            } else if (_oz(z, 26, e, s, gg)) {
                t5BC.wxVkey = 2;
                var aHCC = _n('v');
                _rz(z, aHCC, 'class', 27, e, s, gg);
                var tICC = _v();
                _(aHCC, tICC);
                if (_oz(z, 28, e, s, gg)) {
                    tICC.wxVkey = 1;
                    var bKCC = _v();
                    _(tICC, bKCC);
                    var oLCC = function (oNCC, xMCC, fOCC, gg) {
                        var hQCC = _v();
                        _(fOCC, hQCC);
                        if (_oz(z, 31, oNCC, xMCC, gg)) {
                            hQCC.wxVkey = 1;
                            var oRCC = _mz(z, 'kd', ['showSelect', -1, 'bind:changeStatus', 32, 'item', 1, 'selected', 2], [], oNCC, xMCC, gg);
                            _(hQCC, oRCC);
                        }
                        hQCC.wxXCkey = 1;
                        hQCC.wxXCkey = 3;
                        return fOCC;
                    };
                    bKCC.wxXCkey = 4;
                    _2z(z, 29, oLCC, e, s, gg, bKCC, 'item', 'index', 'index');
                } else {
                    tICC.wxVkey = 2;
                }
                var eJCC = _v();
                _(aHCC, eJCC);
                if (_oz(z, 35, e, s, gg)) {
                    eJCC.wxVkey = 1;
                    var cSCC = _mz(z, 'v', ['bindtap', 36, 'class', 1], [], e, s, gg);
                    var oTCC = _mz(z, 'a', ['src', 38, 'vClass', 1], [], e, s, gg);
                    _(cSCC, oTCC);
                    _(eJCC, cSCC);
                }
                tICC.wxXCkey = 1;
                tICC.wxXCkey = 3;
                eJCC.wxXCkey = 1;
                eJCC.wxXCkey = 3;
                _(t5BC, aHCC);
                var lUCC = _n('v');
                _rz(z, lUCC, 'class', 40, e, s, gg);
                var aVCC = _v();
                _(lUCC, aVCC);
                if (_oz(z, 41, e, s, gg)) {
                    aVCC.wxVkey = 1;
                    var tWCC = _mz(z, 's', ['bind:loadMore', 42, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var eXCC = _v();
                    _(tWCC, eXCC);
                    var bYCC = function (x1CC, oZCC, o2CC, gg) {
                        var c4CC = _mz(z, 'kd', ['item', 49, 'showTag', 1], [], x1CC, oZCC, gg);
                        _(o2CC, c4CC);
                        return o2CC;
                    };
                    eXCC.wxXCkey = 4;
                    _2z(z, 47, bYCC, e, s, gg, eXCC, 'item', 'index', 'index');
                    _(aVCC, tWCC);
                } else {
                    aVCC.wxVkey = 2;
                }
                aVCC.wxXCkey = 1;
                aVCC.wxXCkey = 3;
                _(t5BC, lUCC);
            } else {
                t5BC.wxVkey = 3;
            }
            var h5CC = _n('t');
            _(o2BC, h5CC);
            var e6BC = _v();
            _(o2BC, e6BC);
            if (_oz(z, 51, e, s, gg)) {
                e6BC.wxVkey = 1;
                var o6CC = _n('t');
                _(e6BC, o6CC);
            }
            l3BC.wxXCkey = 1;
            a4BC.wxXCkey = 1;
            a4BC.wxXCkey = 3;
            t5BC.wxXCkey = 1;
            t5BC.wxXCkey = 3;
            t5BC.wxXCkey = 3;
            e6BC.wxXCkey = 1;
            e6BC.wxXCkey = 3;
            _(hYBC, o2BC);
            var oZBC = _v();
            _(hYBC, oZBC);
            if (_oz(z, 52, e, s, gg)) {
                oZBC.wxVkey = 1;
                var c7CC = _mz(z, 'ms', ['bind:cancel', 53, 'bind:confirm', 1, 'selectList', 2, 'selectMap', 3], [], e, s, gg);
                _(oZBC, c7CC);
            }
            oZBC.wxXCkey = 1;
            oZBC.wxXCkey = 3;
            _(r, hYBC);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx10_XC_61';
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
    $gwx10_XC_61();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheelConform/a/a.wxml'] = [$gwx10_XC_61, './packageCreate/pages/luckyWheelConform/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheelConform/a/a.wxml'] = $gwx10_XC_61('./packageCreate/pages/luckyWheelConform/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheelConform/b/a.wxml'] = [$gwx10_XC_61, './packageCreate/pages/luckyWheelConform/b/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheelConform/b/a.wxml'] = $gwx10_XC_61('./packageCreate/pages/luckyWheelConform/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyWheelConform/luckyWheelConform.wxml'] = [$gwx10_XC_61, './packageCreate/pages/luckyWheelConform/luckyWheelConform.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyWheelConform/luckyWheelConform.wxml'] = $gwx10_XC_61('./packageCreate/pages/luckyWheelConform/luckyWheelConform.wxml');
}
__wxRoute = 'packageCreate/pages/luckyWheelConform/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheelConform/a/a.js';
define(
    'packageCreate/pages/luckyWheelConform/a/a.js',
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

        (0, require('../../../../c').p)({
            p: {
                selectMap: [3, {}],
                selectList: [4, []]
            },
            d: {},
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
        currentFile: 'packageCreate/pages/luckyWheelConform/a/a.js'
    }
);
require('./packageCreate/pages/luckyWheelConform/a/a.js');
__wxRoute = 'packageCreate/pages/luckyWheelConform/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheelConform/b/a.js';
define(
    'packageCreate/pages/luckyWheelConform/b/a.js',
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

        (0, require('../../../../c').p)({
            externalClasses: ['external-class'],
            p: {
                item: [3, {}],
                showSelect: [2, false],
                selected: [2, false],
                confirmed: [2, false],
                isSearch: [2, false],
                showTag: [2, true]
            },
            d: {},
            m: {
                changeStatus() {
                    var { selected: e, showSelect: t, item: s, confirmed: a } = this;
                    if (t && !a) {
                        this.t('changeStatus', {
                            selectStatus: !e,
                            item: s
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheelConform/b/a.js'
    }
);
require('./packageCreate/pages/luckyWheelConform/b/a.js');
__wxRoute = 'packageCreate/pages/luckyWheelConform/luckyWheelConform';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyWheelConform/luckyWheelConform.js';
define(
    'packageCreate/pages/luckyWheelConform/luckyWheelConform.js',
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
        var a = require('../../$/a5');
        var r = require('../../c');
        (0, a.p)({
            pageProperties: r.dp,
            waitNumber: 1,
            verifyNumber: 1,
            searchNumber: 1,
            data: {
                searchValue: '',
                waitData: {
                    list: [],
                    total: '',
                    hasMore: true
                },
                verifyData: {
                    list: [],
                    total: '',
                    hasMore: true
                },
                searchData: {
                    list: [],
                    hasMore: true
                },
                loading: false,
                selectList: [],
                selectMap: {},
                hasConfirmMap: {},
                PRIZE_STATUS: r.dm,
                showConfirmModal: false
            },
            onLoad: (0, e._)(function () {
                var that = this;
                var { wheel_id: a, collection_activity_no: r, lw_has_goods_prize: s } = that.$query;
                that.setData({
                    wheelId: a,
                    collectionActivityNo: r,
                    hasGoodsPrize: !!parseFloat(s)
                });
                that.queryWaitRecord();
                that.queryVerifyRecord();
                return (0, e.f)();
            }),
            queryWaitRecord: (0, e._)(function () {
                var that = this;
                var a = that.waitNumber;
                var r = {
                    page: a,
                    verify_status_list: [0]
                };
                return (0, e.f)(that.queryRecordList(r), function (e) {
                    if (e && e.result) {
                        that.waitNumber++;
                        var { waitData: r } = that;
                        var { totalCount: s, records: i = [] } = e.result || {};
                        var o = that.formatRecords(i);
                        var l = 1 === a ? o : (r.list || []).concat(o);
                        that.setData({
                            waitData: {
                                hasMore: l.length < s,
                                list: l,
                                total: r.total || 0 === r.total ? r.total : s
                            }
                        });
                    }
                });
            }),
            queryVerifyRecord: (0, e._)(function () {
                var that = this;
                var a = that.verifyNumber;
                var r = {
                    page: a,
                    verify_status_list: [1]
                };
                return (0, e.f)(that.queryRecordList(r), function (e) {
                    if (e && e.result) {
                        that.verifyNumber++;
                        var { totalCount: r, records: s = [] } = e.result || {};
                        var i = that.formatRecords(s);
                        var o = 1 === a ? i : (that.verifyData.list || []).concat(i);
                        that.setData({
                            verifyData: {
                                hasMore: o.length < r,
                                list: o,
                                total: r
                            }
                        });
                    }
                });
            }),
            queryRecordList: (0, e._)(function (a) {
                var that = this;
                var { wheelId: i } = that;
                that.setData({
                    loading: true
                });
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, r.dq),
                            {},
                            {
                                data: t(
                                    {
                                        wheel_id: i,
                                        size: 20
                                    },
                                    a
                                )
                            }
                        )
                    ).catch(e.e),
                    function (t) {
                        t = t || {};
                        that.setData({
                            loading: false
                        });
                        return t;
                    }
                );
            }),
            formatRecords: (e) =>
                (e || [])
                    .filter((t) => t.prizeType === r.d7.self)
                    .map((e) => {
                        var { customPrize: a, userInfo: s } = e;
                        return t(
                            t(t(t({}, e), a), s),
                            {},
                            {
                                statusName: r.dm.received === a.prizeStatus ? '已核销' : ''
                            }
                        );
                    }),
            handleSearch(t) {
                var { value: e } = t.detail;
                this.setData({
                    searchValue: e
                });
                if (e) {
                    this.searchNumber = 1;
                    this.searchRecord();
                }
            },
            searchRecord: (0, e._)(function () {
                var that = this;
                var { searchValue: a } = that;
                var r = that.searchNumber;
                var s = {
                    page: r,
                    verify_status_list: [1, 0],
                    search_keyword: a
                };
                return (0, e.f)(that.queryRecordList(s), function (e) {
                    if (e && e.result) {
                        that.searchNumber++;
                        var { totalCount: a, records: s = [] } = e.result || {};
                        var i = that.formatRecords(s);
                        var o = 1 === r ? i : (that.searchData.list || []).concat(i);
                        that.setData({
                            searchData: {
                                hasMore: o.length < a,
                                list: o,
                                total: a
                            }
                        });
                    }
                });
            }),
            changeSelectStatus(t) {
                var { item: e, selectStatus: a } = t.detail;
                var { selectList: r, selectMap: s } = this;
                var { recordSn: i } = e;
                var o = [];
                a ? ((s[i] = Object.assign({}, e)), (o = r.concat(i))) : (delete s[i], (o = r.filter((t) => t !== i)));
                this.setData({
                    selectMap: s,
                    selectList: o
                });
            },
            handleConfirm() {
                var { selectList: t } = this;
                t.length
                    ? this.setData({
                          showConfirmModal: true
                      })
                    : this.showToast('请选择需要核销的商品');
            },
            cancelShowModal() {
                this.setData({
                    showConfirmModal: false
                });
            },
            submit: (0, e._)(function () {
                var that = this;
                var { selectList: s, wheelId: i, hasConfirmMap: o, waitData: l } = that;
                that.$showLoading({
                    title: '正在核销'
                });
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, r.dr),
                            {},
                            {
                                data: {
                                    wheel_id: i,
                                    record_sn_list: s
                                }
                            }
                        )
                    ).catch(e.e),
                    function (e) {
                        that.$hideLoading();
                        if (e && e.result) {
                            s.forEach((t) => {
                                o[t] = true;
                            });
                            var { total: r } = l;
                            var i = s.length >= r ? 0 : r - s.length;
                            that.cancelShowModal();
                            that.setData({
                                hasConfirmMap: o,
                                selectList: [],
                                selectMap: {},
                                waitData: t(
                                    t({}, l),
                                    {},
                                    {
                                        total: i
                                    }
                                )
                            });
                            that.verifyNumber = 1;
                            that.queryVerifyRecord();
                        }
                    }
                );
            }),
            showToast(t) {
                (0, e.h)({
                    title: t,
                    icon: 'none'
                });
            },
            navToConfirm() {
                var { collectionActivityNo: t } = this;
                (0, e.O)({
                    url: e.L.orderManage,
                    params: {
                        collection_activity_no: t || '',
                        is_lw_virtual_group: 1
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyWheelConform/luckyWheelConform.js'
    }
);
require('./packageCreate/pages/luckyWheelConform/luckyWheelConform.js');
