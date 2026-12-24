$gwx3_XC_49 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_49 || [];
        function gz$gwx3_XC_49_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hide']);
                Z([[7], [3, 'show']]);
                Z([3, 'gm']);
                Z([3, 'body']);
                Z([3, 'abd']);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'subActivityType']],
                    [1, 9]
                ]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'parentOrderSn']]);
                Z([3, 'a-l']);
                Z([3, 'subOrder']);
                Z([[7], [3, 'subOrderMapList']]);
                Z([3, 'subOrderSn']);
                Z([3, 'u7']);
                Z([
                    a,
                    [3, 'abe '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[6], [[7], [3, 'subOrder']], [3, 'availableCancelNumber']],
                            [1, 0]
                        ],
                        [1, 'a-w'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    [3, 'adg '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[6], [[7], [3, 'subOrder']], [3, 'availableCancelNumber']],
                            [1, 0]
                        ],
                        [1, 'ant'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'subOrder']], [3, 'goodsSpecification']]);
                Z(z[5]);
                Z([3, 'a-p']);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'subOrder']], [3, 'verificationNumber']],
                    [[6], [[7], [3, 'subOrder']], [3, 'goodsNumber']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'subOrder']], [3, 'verificationNumber']],
                    [1, 0]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'subOrder']], [3, 'verificationNumber']],
                        [1, 0]
                    ],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'subOrder']], [3, 'needVerificationNumber']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'subOrder']], [3, 'needVerificationNumber']],
                    [1, 0]
                ]);
                Z([[7], [3, 'confirmDialogVisible']]);
                Z([3, 'closeConfirmDialog']);
                Z([3, 'u6']);
                Z([[7], [3, 'selectedCancelSubOrder']]);
                Z([[6], [[7], [3, 'item']], [3, 'subActivityType']]);
                Z([[7], [3, 'toC']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_49 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_49 = true;
        var x = ['./mainAsy/a/ca.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_49_1();
            var f1N = _mz(z, 'p', ['bind:close', 0, 'show', 1], [], e, s, gg);
            var c2N = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var h3N = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4], [], e, s, gg);
            var o4N = _v();
            _(h3N, o4N);
            if (_oz(z, 5, e, s, gg)) {
                o4N.wxVkey = 1;
                var c5N = _mz(z, 'eh', ['canFold', -1, 'isB', -1, 'isRefund', -1, 'item', 6, 'parentOrderSn', 1, 'wrapClass', 2], [], e, s, gg);
                _(o4N, c5N);
            }
            var o6N = _v();
            _(h3N, o6N);
            var l7N = function (t9N, a8N, e0N, gg) {
                var oBO = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-index', 2], [], t9N, a8N, gg);
                var xCO = _n('v');
                _rz(z, xCO, 'class', 15, t9N, a8N, gg);
                var oDO = _v();
                _(xCO, oDO);
                if (_oz(z, 16, t9N, a8N, gg)) {
                    oDO.wxVkey = 1;
                }
                var fEO = _v();
                _(xCO, fEO);
                if (_oz(z, 17, t9N, a8N, gg)) {
                    fEO.wxVkey = 1;
                    var cFO = _n('v');
                    _rz(z, cFO, 'class', 18, t9N, a8N, gg);
                    var hGO = _v();
                    _(cFO, hGO);
                    if (_oz(z, 19, t9N, a8N, gg)) {
                        hGO.wxVkey = 1;
                        var oHO = _v();
                        _(hGO, oHO);
                        if (_oz(z, 20, t9N, a8N, gg)) {
                            oHO.wxVkey = 1;
                        }
                        var cIO = _v();
                        _(hGO, cIO);
                        if (_oz(z, 21, t9N, a8N, gg)) {
                            cIO.wxVkey = 1;
                        }
                        var oJO = _v();
                        _(hGO, oJO);
                        if (_oz(z, 22, t9N, a8N, gg)) {
                            oJO.wxVkey = 1;
                        }
                        oHO.wxXCkey = 1;
                        cIO.wxXCkey = 1;
                        oJO.wxXCkey = 1;
                    } else {
                        hGO.wxVkey = 2;
                    }
                    hGO.wxXCkey = 1;
                    _(fEO, cFO);
                }
                oDO.wxXCkey = 1;
                fEO.wxXCkey = 1;
                _(oBO, xCO);
                _(e0N, oBO);
                return e0N;
            };
            o6N.wxXCkey = 2;
            _2z(z, 10, l7N, e, s, gg, o6N, 'subOrder', 'index', 'subOrderSn');
            o4N.wxXCkey = 1;
            o4N.wxXCkey = 3;
            _(c2N, h3N);
            _(f1N, c2N);
            _(r, f1N);
            var oZN = _v();
            _(r, oZN);
            if (_oz(z, 23, e, s, gg)) {
                oZN.wxVkey = 1;
                var lKO = _mz(z, 'ei', ['bind:close', 24, 'bind:submit', 1, 'selectedCancelSubOrder', 2, 'subActivityType', 3, 'toC', 4], [], e, s, gg);
                _(oZN, lKO);
            }
            oZN.wxXCkey = 1;
            oZN.wxXCkey = 3;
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
                g = '$gwx3_XC_49';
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
    $gwx3_XC_49();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/ca.wxml'] = [$gwx3_XC_49, './mainAsy/a/ca.wxml'];
} else {
    __wxAppCode__['mainAsy/a/ca.wxml'] = $gwx3_XC_49('./mainAsy/a/ca.wxml');
}
__wxRoute = 'mainAsy/a/ca';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/ca.js';
define(
    'mainAsy/a/ca.js',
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
        var a = (e) => ((e.isSelected = false), (e.operateCancelNumber = e.availableCancelNumber || 0), e);
        var l = {
            PLUS: 'plus',
            MINUS: 'minus'
        };
        (0, e.p)({
            componentId: e.al.singleCancelDialog,
            p: {
                item: [3, {}],
                toC: [2, false]
            },
            d: {
                OPERATION_TYPE: l,
                SUBORDER_CANCEL_STATUS: e.d8,
                show: false,
                subOrderMapList: [],
                selectSubOrderMap: [],
                isSelectedAll: false,
                isSelectedAllDisable: false,
                disableConfirm: true,
                selectedCancelNumber: 0,
                suggestText: '',
                selectedCancelSubOrder: [],
                confirmDialogVisible: false
            },
            showCancelConfirmDialogLock: false,
            attached() {
                var {
                    item: { subOrderList: e = [] }
                } = this;
                this.s({
                    subOrderMapList: (e || []).map(a),
                    isSelectedAllDisable: e.every((e) => e.availableCancelNumber <= 0)
                });
            },
            ready() {
                this.s({
                    show: true
                });
            },
            m: {
                hide() {
                    this.t('close');
                },
                confirm() {
                    var { subOrderMapList: e = [] } = this;
                    var a = e.filter((e) => e.isSelected && e.availableCancelNumber > 0);
                    this.s({
                        selectedCancelSubOrder: a,
                        confirmDialogVisible: true
                    });
                },
                u6() {
                    var { selectedCancelSubOrder: e, selectedCancelNumber: a } = this;
                    this.t('confirm', {
                        selectedCancelSubOrder: e,
                        selectedCancelNumber: a
                    });
                },
                closeConfirmDialog() {
                    this.s({
                        confirmDialogVisible: false
                    });
                },
                u7(a) {
                    var { index: l } = (0, e.g)(a);
                    var { subOrderMapList: s = [] } = this;
                    if (!(s[l].availableCancelNumber <= 0)) {
                        s[l].isSelected = !s[l].isSelected;
                        var t = {};
                        t.subOrderMapList = s;
                        this.s(t);
                        this.updateSelectAllStatus();
                        this.u5();
                        this.u8();
                    }
                },
                updateSelectAllStatus() {
                    var { subOrderMapList: e = [] } = this;
                    var a = e.filter((e) => e.availableCancelNumber > 0).every((e) => e.isSelected);
                    this.s({
                        isSelectedAll: a
                    });
                },
                u5() {
                    var { subOrderMapList: e = [] } = this;
                    var a = 0;
                    e.filter((e) => e.isSelected && e.availableCancelNumber > 0).forEach((e) => {
                        a += e.operateCancelNumber || 0;
                    });
                    this.s({
                        selectedCancelNumber: a
                    });
                },
                handleSelectAll() {
                    var { subOrderMapList: e = [], isSelectedAll: a, isSelectedAllDisable: l } = this;
                    l ||
                        (e.forEach((e) => {
                            e.availableCancelNumber <= 0 || (e.isSelected = !a);
                        }),
                        this.s({
                            isSelectedAll: !a,
                            subOrderMapList: e
                        }),
                        this.u8(),
                        this.u5());
                },
                u8() {
                    var { subOrderMapList: e } = this;
                    var a = !e.some((e) => !(e.availableCancelNumber <= 0) && (!!e.isSelected || void 0));
                    this.s({
                        disableConfirm: a
                    });
                },
                u9(a) {
                    var { index: s, type: t } = (0, e.g)(a);
                    var { subOrderMapList: i = [] } = this;
                    i[s].availableCancelNumber <= 0 ||
                        ((i[s].isSelected = true),
                        t === l.PLUS
                            ? i[s].operateCancelNumber <= i[s].availableCancelNumber && i[s].operateCancelNumber++
                            : t === l.MINUS && i[s].operateCancelNumber >= 1 && i[s].operateCancelNumber--,
                        this.s({
                            subOrderMapList: i
                        }),
                        this.updateSelectAllStatus(),
                        this.u5(),
                        this.u8());
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/ca.js'
    }
);
require('./mainAsy/a/ca.js');
