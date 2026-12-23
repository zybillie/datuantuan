$gwx19_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_10 || [];
        function gz$gwx19_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleChangeSelect']);
                Z([3, 'ek0']);
                Z([[7], [3, 'showCheckbox']]);
                Z([[7], [3, 'isSelected']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'showCheckbox']],
                    [1, ''],
                    [1, 'gotoCaptainPage']
                ]);
                Z([3, 'h']);
                Z(z[5]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[7], [3, 'showExtraRateBtn']]);
                Z([[7], [3, 'showBatchSetModal']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'handleConfirm']);
                Z([3, 'showBatchSetModal']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'extraRate']],
                    [1, '']
                ]);
                Z([[7], [3, 'maxExtraRate']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1;
        }
        function gz$gwx19_XC_10_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cG']);
                Z([3, 'inner']);
                Z([3, 'close']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_10 = true;
        var x = ['./packageHelpSell/c/e/a.wxml', './packageHelpSell/c/n/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_10_1();
            var eBM = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var bCM = _v();
            _(eBM, bCM);
            if (_oz(z, 2, e, s, gg)) {
                bCM.wxVkey = 1;
                var xEM = _n('m');
                _rz(z, xEM, 'select', 3, e, s, gg);
                _(bCM, xEM);
            }
            var oFM = _mz(z, 'v', ['catchtap', 4, 'class', 1], [], e, s, gg);
            var fGM = _mz(z, 'j', ['externalClass', 6, 'src', 1], [], e, s, gg);
            _(oFM, fGM);
            _(eBM, oFM);
            var oDM = _v();
            _(eBM, oDM);
            if (_oz(z, 8, e, s, gg)) {
                oDM.wxVkey = 1;
            }
            bCM.wxXCkey = 1;
            bCM.wxXCkey = 3;
            oDM.wxXCkey = 1;
            _(r, eBM);
            var tAM = _v();
            _(r, tAM);
            if (_oz(z, 9, e, s, gg)) {
                tAM.wxVkey = 1;
                var cHM = _mz(z, 'nt', ['bind:close', 10, 'bind:confirm', 1, 'data-path', 2, 'inputRate', 3, 'maxExtraRate', 4], [], e, s, gg);
                _(tAM, cHM);
            }
            tAM.wxXCkey = 1;
            tAM.wxXCkey = 3;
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
            var z = gz$gwx19_XC_10_2();
            var oJM = _mz(z, 'c', ['bind:close', 0, 'closeType', 1, 'data-event-name', 1], [], e, s, gg);
            _(r, oJM);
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
                g = '$gwx19_XC_10';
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
    $gwx19_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/e/a.wxml'] = [$gwx19_XC_10, './packageHelpSell/c/e/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/e/a.wxml'] = $gwx19_XC_10('./packageHelpSell/c/e/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/n/a.wxml'] = [$gwx19_XC_10, './packageHelpSell/c/n/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/n/a.wxml'] = $gwx19_XC_10('./packageHelpSell/c/n/a.wxml');
}
__wxRoute = 'packageHelpSell/c/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/e/a.js';
define(
    'packageHelpSell/c/e/a.js',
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
        require('../../../n/bh/a');
        var a = require('../../$/kd');
        (0, t.p)({
            b: [t.a],
            p: {
                item: [3, {}],
                index: [1, 0],
                maxExtraRate: [1, 0],
                showExtraRateBtn: [2, false],
                showCheckbox: [2, false],
                isSelected: [2, false]
            },
            d: {
                showBatchSetModal: false
            },
            m: {
                handleConfirm(s) {
                    var { rate: r } = (0, t.g)(s);
                    var { index: i, item: h } = this;
                    this.$baseRequest(
                        e(
                            e({}, a.s),
                            {},
                            {
                                data: {
                                    extra_supply_list: [
                                        {
                                            extra_supply_rate: Math.round(1000 * parseFloat(r)),
                                            user_no: h.userNo
                                        }
                                    ]
                                }
                            }
                        )
                    ).then(() => {
                        this.$showToast({
                            title: '设置成功'
                        });
                        this.t('setExtraBonus', {
                            index: i,
                            rate: r,
                            item: h
                        });
                        this.s({
                            showBatchSetModal: false
                        });
                    });
                },
                gotoCaptainPage() {
                    var {
                        item: { userNo: e = '' }
                    } = this;
                    (0, t.O)({
                        url: t.L.captain,
                        params: {
                            user_no: e
                        }
                    });
                },
                handleChangeSelect() {
                    var { showCheckbox: e, isSelected: t, item: a } = this;
                    if (e) {
                        this.t('changeSelect', {
                            item: a,
                            isSelected: !t
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/e/a.js'
    }
);
require('./packageHelpSell/c/e/a.js');
__wxRoute = 'packageHelpSell/c/n/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/n/a.js';
define(
    'packageHelpSell/c/n/a.js',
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
        (0, t.p)({
            b: [t.dM, t.s],
            p: {
                maxExtraRate: [1, 0],
                inputRate: [
                    0,
                    '',
                    function (t) {
                        this.s({
                            inputText: t
                        });
                    }
                ],
                title: [0, '设置专属佣金比例']
            },
            d: {
                inputText: ''
            },
            m: {
                handleConfirm() {
                    var { maxExtraRate: t, inputText: i } = this;
                    var e = 0;
                    if ('' === i.trim()) {
                        return this.$showToast({
                            title: '请输入佣金比例'
                        });
                    }
                    if (isNaN(+i)) {
                        this.$showToast({
                            title: '请输入正确的数字'
                        });
                    } else {
                        if (+i > t) {
                            this.$showToast({
                                title: '专属佣金比例最多为' + t + '%'
                            }),
                                (e = t);
                        } else {
                            e = parseFloat(parseFloat(i).toFixed(2)) || 0;
                        }
                        this.t('confirm', {
                            rate: e
                        });
                    }
                },
                handleReset() {
                    this.s({
                        inputText: ''
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/n/a.js'
    }
);
require('./packageHelpSell/c/n/a.js');
