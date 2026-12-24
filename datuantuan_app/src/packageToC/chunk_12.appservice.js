$gwx14_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_4 || [];
        function gz$gwx14_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1;
        }
        function gz$gwx14_XC_4_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_2;
        }
        function gz$gwx14_XC_4_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'onPageTap']);
                Z([3, 'be5']);
                Z([3, 'onPageTouch']);
                Z(z[3]);
                Z(z[3]);
                Z([3, '填写物流单号']);
                Z([[7], [3, 'addressInfo']]);
                Z([3, 'ciu']);
                Z([[7], [3, 'expressList']]);
                Z([3, 'index']);
                Z([3, 'y_']);
                Z([
                    [2, '+'],
                    [1, 'express_'],
                    [[7], [3, 'index']]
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
                                    [9],
                                    [
                                        [9],
                                        [[9], [[8], 'index', [[7], [3, 'index']]], [[8], 'value', [[6], [[7], [3, 'item']], [3, 'trackNo']]]],
                                        [
                                            [8],
                                            'inputKey',
                                            [
                                                [2, '+'],
                                                [1, 'track_no_'],
                                                [[7], [3, 'index']]
                                            ]
                                        ]
                                    ],
                                    [[8], 'activeInputKey', [[7], [3, 'activeInputKey']]]
                                ],
                                [[8], 'placeholder', [1, '请输入快递单号']]
                            ],
                            [[8], 'onInput', [1, 'onTrackNoChange']]
                        ],
                        [[8], 'onBlur', [1, 'handleTrackNoBlur']]
                    ],
                    [[8], 'cursorSpacing', [[7], [3, 'cursorSpacing']]]
                ]);
                Z([3, 'input']);
                Z([3, 'bvw ghy']);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [9],
                                [
                                    [9],
                                    [
                                        [9],
                                        [[9], [[8], 'index', [[7], [3, 'index']]], [[8], 'value', [[6], [[7], [3, 'item']], [3, 'company']]]],
                                        [
                                            [8],
                                            'inputKey',
                                            [
                                                [2, '+'],
                                                [1, 'company_'],
                                                [[7], [3, 'index']]
                                            ]
                                        ]
                                    ],
                                    [[8], 'activeInputKey', [[7], [3, 'activeInputKey']]]
                                ],
                                [[8], 'placeholder', [1, '请输入快递公司']]
                            ],
                            [[8], 'onInput', [1, 'handleCompanyInput']]
                        ],
                        [[8], 'onBlur', [1, 'handleCompanyBlur']]
                    ],
                    [[8], 'cursorSpacing', [[7], [3, 'cursorSpacing']]]
                ]);
                Z(z[14]);
                Z([[6], [[7], [3, 'item']], [3, 'company']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'suggestCompanyDropdown']], [3, 'show']],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'suggestCompanyDropdown']], [3, 'expressIdx']],
                            [[7], [3, 'index']]
                        ]
                    ],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'suggestCompanyDropdown']], [3, 'companyList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'expressList']], [3, 'length']],
                    [1, 3]
                ]);
                Z([1, 108]);
                Z([
                    [2, '!'],
                    [[7], [3, 'activeInputKey']]
                ]);
                Z([3, '_wxModal']);
                Z([[6], [[7], [3, 'suggestCompanyDialog']], [3, 'show']]);
                Z([3, 'closeCompanyDialog']);
                Z([3, 'confirmDialogCompany']);
                Z([[6], [[7], [3, 'suggestCompanyDialog']], [3, 'companyList']]);
                Z(z[14]);
                Z([[7], [3, 'onBlur']]);
                Z([3, 'closeCompanyDropdown']);
                Z([[7], [3, 'onInput']]);
                Z([3, 'onInputTap']);
                Z([[7], [3, 'cursorSpacing']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'inputKey']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'activeInputKey']],
                    [
                        [2, '!=='],
                        [[7], [3, 'activeInputKey']],
                        [[7], [3, 'inputKey']]
                    ]
                ]);
                Z([[7], [3, 'value']]);
                Z([3, 'gzy']);
                Z([[7], [3, 'placeholder']]);
                Z([3, 'color: #9c9c9c']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_3);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_4 = true;
        var x = ['./packageToC/$/de.wxml', './packageToC/pages/addAfterSalesExpress/a/a.wxml', './packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_4_1();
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
            var z = gz$gwx14_XC_4_2();
            var cLI = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            _(r, cLI);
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
        d_[x[2]]['input'] = function (e, s, r, gg) {
            var z = gz$gwx14_XC_4_3();
            var b = x[2] + ':input';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[2]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(
                    z,
                    'f3',
                    [
                        'customInput',
                        -1,
                        'focus',
                        -1,
                        'bind:blur',
                        30,
                        'bind:confirm',
                        1,
                        'bind:input',
                        2,
                        'bind:onTap',
                        3,
                        'cursorSpacing',
                        4,
                        'data-index',
                        5,
                        'data-input-key',
                        6,
                        'disabled',
                        7,
                        'inputValue',
                        8,
                        'inputareaClass',
                        9,
                        'placeholder',
                        10,
                        'placeholderStyle',
                        11
                    ],
                    [],
                    e,
                    s,
                    gg
                );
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
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_4_3();
            var oNI = _n('r');
            _rz(z, oNI, 'style', 0, e, s, gg);
            var oPI = _mz(z, 'v', ['bindtap', 1, 'class', 1, 'mut-bind:touchend', 2, 'mut-bind:touchmove', 3, 'mut-bind:touchstart', 4], [], e, s, gg);
            var tSI = _mz(z, 'el', ['usePlace', -1, 'title', 6], [], e, s, gg);
            _(oPI, tSI);
            var lQI = _v();
            _(oPI, lQI);
            if (_oz(z, 7, e, s, gg)) {
                lQI.wxVkey = 1;
            }
            var eTI = _n('v');
            _rz(z, eTI, 'class', 8, e, s, gg);
            var oVI = _v();
            _(eTI, oVI);
            var xWI = function (fYI, oXI, cZI, gg) {
                var o2I = _mz(z, 'v', ['class', 11, 'id', 1], [], fYI, oXI, gg);
                var l5I = _v();
                _(o2I, l5I);
                var a6I = _oz(z, 14, fYI, oXI, gg);
                var t7I = _gd(x[2], a6I, e_, d_);
                if (t7I) {
                    var e8I = _1z(z, 13, fYI, oXI, gg) || {};
                    var cur_globalf = gg.f;
                    l5I.wxXCkey = 3;
                    t7I(e8I, e8I, l5I, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(a6I, x[2], 2, 825);
                }
                var b9I = _n('v');
                _rz(z, b9I, 'class', 15, fYI, oXI, gg);
                var xAJ = _v();
                _(b9I, xAJ);
                var oBJ = _oz(z, 17, fYI, oXI, gg);
                var fCJ = _gd(x[2], oBJ, e_, d_);
                if (fCJ) {
                    var cDJ = _1z(z, 16, fYI, oXI, gg) || {};
                    var cur_globalf = gg.f;
                    xAJ.wxXCkey = 3;
                    fCJ(cDJ, cDJ, xAJ, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(oBJ, x[2], 2, 1183);
                }
                var o0I = _v();
                _(b9I, o0I);
                if (_oz(z, 18, fYI, oXI, gg)) {
                    o0I.wxVkey = 1;
                }
                o0I.wxXCkey = 1;
                _(o2I, b9I);
                var c3I = _v();
                _(o2I, c3I);
                if (_oz(z, 19, fYI, oXI, gg)) {
                    c3I.wxVkey = 1;
                }
                var o4I = _v();
                _(o2I, o4I);
                if (_oz(z, 20, fYI, oXI, gg)) {
                    o4I.wxVkey = 1;
                }
                c3I.wxXCkey = 1;
                o4I.wxXCkey = 1;
                _(cZI, o2I);
                return cZI;
            };
            oVI.wxXCkey = 2;
            _2z(z, 9, xWI, e, s, gg, oVI, 'item', 'index', 'index');
            var bUI = _v();
            _(eTI, bUI);
            if (_oz(z, 21, e, s, gg)) {
                bUI.wxVkey = 1;
            }
            bUI.wxXCkey = 1;
            _(oPI, eTI);
            var hEJ = _n('t');
            _rz(z, hEJ, 'deltaHeight', 22, e, s, gg);
            _(oPI, hEJ);
            var aRI = _v();
            _(oPI, aRI);
            if (_oz(z, 23, e, s, gg)) {
                aRI.wxVkey = 1;
                var oFJ = _n('t');
                _(aRI, oFJ);
            }
            lQI.wxXCkey = 1;
            aRI.wxXCkey = 1;
            aRI.wxXCkey = 3;
            _(oNI, oPI);
            var cGJ = _n('an');
            _rz(z, cGJ, 'id', 24, e, s, gg);
            _(oNI, cGJ);
            var cOI = _v();
            _(oNI, cOI);
            if (_oz(z, 25, e, s, gg)) {
                cOI.wxVkey = 1;
                var oHJ = _mz(z, 'tq', ['bind:close', 26, 'bind:confirm', 1, 'companyList', 2], [], e, s, gg);
                _(cOI, oHJ);
            }
            cOI.wxXCkey = 1;
            cOI.wxXCkey = 3;
            _(r, oNI);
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
                g = '$gwx14_XC_4';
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
    $gwx14_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/de.wxml'] = [$gwx14_XC_4, './packageToC/$/de.wxml'];
} else {
    __wxAppCode__['packageToC/$/de.wxml'] = $gwx14_XC_4('./packageToC/$/de.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/addAfterSalesExpress/a/a.wxml'] = [$gwx14_XC_4, './packageToC/pages/addAfterSalesExpress/a/a.wxml'];
} else {
    __wxAppCode__['packageToC/pages/addAfterSalesExpress/a/a.wxml'] = $gwx14_XC_4('./packageToC/pages/addAfterSalesExpress/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.wxml'] = [$gwx14_XC_4, './packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.wxml'];
} else {
    __wxAppCode__['packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.wxml'] = $gwx14_XC_4('./packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.wxml');
}
__wxRoute = 'packageToC/$/de';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/de.js';
define(
    'packageToC/$/de.js',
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

        var t = require('../../c');
        require('../../n/bh/a');
        (0, t.p)({
            externalClasses: ['inputarea-class'],
            p: {
                inputType: [0, 'input'],
                switchType: [0, 'typing'],
                externalStyle: [0, ''],
                extTyping: [2, false],
                customInput: [2, false],
                initValue: [0, ''],
                inputValue: [
                    0,
                    '',
                    function (t) {
                        var e = !t;
                        if (e !== this.emptyInputValue) {
                            this.s({
                                emptyInputValue: e
                            });
                        }
                    }
                ],
                placeholder: [0, ''],
                placeholderStyle: [0, ''],
                autoHeight: [2, false],
                cursorSpacing: [1, 0],
                maxlength: [1, 140],
                focus: [2, false],
                autoFocus: [2, false],
                adjustPosition: [2, true],
                type: [0, 'text'],
                disableDefaultPadding: [2, false],
                alwaysEmbed: [2, false],
                disabled: [2, false]
            },
            d: {
                typing: false,
                innerFocus: false,
                emptyInputValue: false
            },
            m: {
                handleType() {
                    var { focus: t, autoFocus: e, disabled: a } = this;
                    this.t('onTap', {
                        disabled: a
                    });
                    a ||
                        this.s({
                            typing: true,
                            innerFocus: e || t
                        });
                },
                input(t) {
                    var e = t.detail.value;
                    this.s({
                        inputValue: e,
                        emptyInputValue: !e
                    });
                    this.t('input', {
                        value: e
                    });
                },
                blur(e) {
                    var a = (0, t.dX)(e.detail.value);
                    this.s({
                        typing: false,
                        innerFocus: false
                    });
                    this.t('blur', {
                        value: a
                    });
                },
                confirm(e) {
                    var a = (0, t.dX)(e.detail.value);
                    this.s({
                        typing: false,
                        innerFocus: false
                    });
                    this.t('confirm', {
                        value: a
                    });
                },
                focus(e) {
                    var { type: a } = (0, t.g)(e);
                    if ('typing' === a) {
                        this.s({
                            typing: true
                        });
                    }
                },
                pY(e) {
                    (0, t.az)({
                        name: 'textarea_rendererror',
                        error: e,
                        errorCode: 17799998
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/de.js'
    }
);
require('./packageToC/$/de.js');
__wxRoute = 'packageToC/pages/addAfterSalesExpress/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/addAfterSalesExpress/a/a.js';
define(
    'packageToC/pages/addAfterSalesExpress/a/a.js',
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

        var e = require('../../../../c');
        export default {
            data() {
                return {
                    expressList: '',
                    orderSn: '',
                    afterSalesId: '',
                    purchaseOrderType: '',
                    addressInfo: '',
                    isPurchaseEdit: false,
                    activeInputKey: '',
                    suggestCompanyDialog: {},
                    suggestCompanyDropdown: {}
                };
            },
            props: {
                companyList: {
                    type: Array,
                    default: () => []
                }
            },
            methods: {
                close() {
                    this.$emit('close');
                },
                move() {},
                confirm(r) {
                    var { item: t } = (0, e.g)(r);
                    this.$emit('confirm', {
                        detail: {
                            company: t
                        }
                    });
                }
            },
            created: function () {}
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/pages/addAfterSalesExpress/a/a.js'
    }
);
require('./packageToC/pages/addAfterSalesExpress/a/a.js');
__wxRoute = 'packageToC/pages/addAfterSalesExpress/addAfterSalesExpress';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.js';
define(
    'packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.js',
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

        var e = require('../../../@babel/runtime/a');
        var s = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var t = require('../../$/a5');
        var r = require('../../c');
        var i = {
            url: '/api/supply/purchase/afs/detail_with_flow',
            $c: true,
            $s: true
        };
        (0, t.p)({
            pageProperties: r.A,
            mixins: [a.gf],
            data: {
                orderSn: '',
                afterSalesId: '',
                addressInfo: null,
                expressList: [
                    {
                        trackNo: '',
                        company: ''
                    }
                ],
                isPurchaseEdit: false,
                activeInputKey: '',
                suggestCompanyDialog: {
                    show: false,
                    expressIdx: 0,
                    companyList: []
                },
                suggestCompanyDropdown: {
                    show: true,
                    expressIdx: 0,
                    companyList: []
                },
                purchaseOrderType: 'purchase',
                cursorSpacing: (0, a.I)(438)
            },
            allCompanyList: [],
            touchEvent: {},
            onSignIn() {
                this.$eventChannel.once(245, (e) => {
                    var { logisticsList: s } = e;
                    this.setData({
                        expressList: s
                    });
                });
                var { order_sn: e, after_sales_id: s, purchase_order_type: t } = this.$query;
                this.setData({
                    orderSn: e,
                    afterSalesId: s,
                    purchaseOrderType: t
                });
                if (s) {
                    this.fetchAfsReturnAddress();
                } else {
                    this.fetchReturnGoodsAddress();
                }
                this.fetchAllCompany();
                this.confirmDropDownCompany = (0, a.bV)(this.confirmDropDownCompany, 100);
                this.handleCompanyClear = (0, a.bV)(this.handleCompanyClear, 100);
            },
            onPageTap() {
                this.activeInputKey || this.closeCompanyDropdown();
            },
            onPageTouch(e) {
                switch (e.type) {
                    case 'touchstart':
                        this.touchEvent = {
                            activeInputKey: this.activeInputKey
                        };
                        break;
                    case 'touchmove':
                        this.touchEvent.isTouchmove = true;
                        this.touchEvent.activeInputKey || this.closeCompanyDropdown();
                        break;
                    case 'touchend':
                        if (!this.touchEvent.activeInputKey && this.touchEvent.isTouchmove) {
                            this.closeCompanyDropdown();
                        }
                }
            },
            fetchAfsReturnAddress() {
                var { afterSalesId: e, purchaseOrderType: t, orderSn: o } = this;
                var n = 'sample' === t ? r.b : i;
                var p =
                    'sample' === t
                        ? {
                              afterSalesId: e,
                              orderSn: o
                          }
                        : {
                              afterSalesId: e
                          };
                this.$baseRequest(
                    s(
                        s({}, n),
                        {},
                        {
                            data: p
                        }
                    )
                ).then((e) => {
                    var s = (0, a.k)(e, 'result.addressDto');
                    var t = (0, a.k)(e, 'result.reverseExpressList');
                    if (s) {
                        s.addressDetail = s.address;
                        s.name = s.receiver;
                        this.setData({
                            addressInfo: s
                        });
                    }
                    if (t && t.length > 0) {
                        this.setData({
                            expressList: t.map((e) => ((e.company = e.shipName), e)),
                            isPurchaseEdit: true
                        });
                    }
                });
            },
            fetchReturnGoodsAddress() {
                var { orderSn: e } = this;
                this.$baseRequest(
                    s(
                        s({}, r.g),
                        {},
                        {
                            data: {
                                parentOrderSn: e,
                                afterSalesBizSn: e
                            }
                        }
                    )
                ).then((e) => {
                    if (e && e.result) {
                        var s = e.result;
                        s.addressDetail = s.province + (s.city === s.province ? '' : s.city) + s.district + s.address;
                        this.setData({
                            addressInfo: s
                        });
                    }
                });
            },
            fetchAllCompany() {
                this.$baseRequest(
                    s(
                        s({}, r.a),
                        {},
                        {
                            data: {}
                        }
                    )
                )
                    .then((e) => {
                        this.allCompanyList = ((null == e ? void 0 : e.result) || []).map((e) => ({
                            company: e.shipName || ''
                        }));
                    })
                    .catch(a.e);
            },
            copyAddress() {
                var { name: e = '', mobile: s = '', addressDetail: t = '' } = this.addressInfo || {};
                (0, a.P)({
                    data: e + ' ' + s + ' ' + t
                });
            },
            addExpress() {
                var { expressList: e } = this;
                e.push({
                    trackNo: '',
                    company: ''
                });
                this.setData({
                    expressList: e
                });
            },
            removeExpress(e) {
                var { index: s } = (0, a.g)(e);
                var { expressList: t } = this;
                t.splice(s, 1);
                this.setData({
                    expressList: t
                });
            },
            onInputTap(e) {
                var { inputKey: s, disabled: t, index: r } = (0, a.g)(e);
                t ||
                    ((0, a.gi)(this, '#express_' + r, {
                        offsetTop: -(0, a.I)(24) - this.kttHeader.navBarHeight,
                        duration: 0
                    }),
                    this.setData({
                        activeInputKey: s
                    }),
                    this.closeCompanyDropdown());
            },
            clearActiveInputKey() {
                this.setData({
                    activeInputKey: ''
                });
            },
            onTrackNoChange(s) {
                var { value: t, index: r } = (0, a.g)(s);
                this.setData(e({}, 'expressList[' + r + '].trackNo', t));
            },
            handleTrackNoBlur: (0, a._)(function (s) {
                var that = this;
                var { value: r, index: i } = (0, a.g)(s);
                var o = r ? r.trim() : r;
                that.setData(e({}, 'expressList[' + i + '].trackNo', o));
                return /^(?=.*[0-9])[0-9a-zA-Z]{4,32}$/.test(o)
                    ? (0, a.f)(that.getMatchCompanyByTrackNo(i), function () {
                          that.clearActiveInputKey();
                          that.checkHasSameExpress(i);
                      })
                    : (that.$showToast({
                          title: '请填写正确的物流单号'
                      }),
                      void that.clearActiveInputKey());
            }),
            checkHasSameExpress(e, s) {
                if (void 0 === s) {
                    s = true;
                }
                var { expressList: a, suggestCompanyDialog: t } = this;
                var { trackNo: r } = a[e] || {};
                if (!(!r || a.length <= 1 || t.show)) {
                    return a.reduce((s, a, t) => s || (t !== e && a.trackNo === r), false)
                        ? (s &&
                              this.$showToast({
                                  title: '请勿上传相同的物流信息'
                              }),
                          true)
                        : void 0;
                }
            },
            handleScan(s) {
                var { index: t } = (0, a.g)(s);
                uni.scanCode({
                    success: (s) => {
                        s && s.result ? this.setData(e({}, 'expressList[' + t + '].trackNo', s.result)) : this.handleScanFail(s || {});
                    },
                    fail: (e) => {
                        (e && e.errMsg && e.errMsg.indexOf('cancel')) || this.handleScanFail(e);
                    }
                });
            },
            handleScanFail(e) {
                this.$error({
                    e: e,
                    msg: 'scan express fail'
                });
                this.$showToast({
                    title: '无法识别，请手动输入'
                });
            },
            getMatchCompanyByTrackNo: (0, a._)(function (t) {
                var that = this;
                var { expressList: o, orderSn: n } = that;
                var p = (o[t] || {}).trackNo;
                if (p) {
                    var c = '';
                    return (0, a.o)(function () {
                        return (0, a.f)(
                            that.$baseRequest(
                                s(
                                    s({}, r.c),
                                    {},
                                    {
                                        data: {
                                            parentOrderSn: n,
                                            trackNo: p
                                        }
                                    }
                                )
                            ),
                            function (s) {
                                var a = (s = s || {}).result || [];
                                if (0 !== a.length) {
                                    1 === a.length
                                        ? ((c = (a[0] || {}).company), that.setData(e({}, 'expressList[' + t + '].company', c)))
                                        : that.setData({
                                              suggestCompanyDialog: {
                                                  show: true,
                                                  expressIdx: t,
                                                  companyList: a
                                              }
                                          });
                                }
                            }
                        );
                    }, a.q);
                }
            }),
            confirmDialogCompany(s) {
                var { expressIdx: t } = this.suggestCompanyDialog;
                var { company: r } = (0, a.g)(s);
                if (r) {
                    this.setData(e({}, 'expressList[' + t + '].company', r.company));
                }
                this.closeCompanyDialog();
            },
            closeCompanyDialog() {
                var { expressIdx: e } = this.suggestCompanyDialog;
                this.setData({
                    suggestCompanyDialog: {
                        show: false,
                        expressIdx: 0,
                        companyList: []
                    }
                });
                this.checkHasSameExpress(e);
            },
            handleCompanyInput(s) {
                var { value: t, index: r } = (0, a.g)(s);
                var i = t ? this.allCompanyList.filter((e) => e.company.includes(t)) : [];
                this.setData(
                    e(e({}, 'expressList[' + r + '].company', t), 'suggestCompanyDropdown', {
                        show: i.length > 0,
                        expressIdx: r,
                        companyList: i
                    })
                );
            },
            handleCompanyBlur(s) {
                var { value: t, index: r } = (0, a.g)(s);
                this.clearActiveInputKey();
                this.setData(e({}, 'expressList[' + r + '].company', t ? t.trim() : t));
            },
            handleCompanyClear(s) {
                var { index: t } = (0, a.g)(s);
                this.setData(e({}, 'expressList[' + t + '].company', ''));
            },
            closeCompanyDropdown() {
                if (this.suggestCompanyDropdown.show) {
                    this.setData({
                        suggestCompanyDropdown: {
                            show: false,
                            expressIdx: 0,
                            companyList: []
                        }
                    });
                }
            },
            confirmDropDownCompany(s) {
                var { expressIdx: t } = this.suggestCompanyDropdown;
                var { item: r } = (0, a.g)(s);
                this.setData(e({}, 'expressList[' + t + '].company', r.company));
                this.closeCompanyDropdown();
            },
            handleDropdownTouch() {},
            checkValidExpressList() {
                var { expressList: e } = this;
                var s = e.findIndex((e) => !(e.trackNo && e.company && e.trackNo.trim() && e.company.trim()));
                return s > -1
                    ? (this.$showModal({
                          title: '第' + (s + 1) + '个快递填写有误',
                          showCancel: false,
                          confirmText: '知道了'
                      }),
                      false)
                    : !e.reduce((e, s, a) => e || this.checkHasSameExpress(a), false) ||
                          (this.$showToast({
                              title: '存在重复的物流信息，请删除后重新提交'
                          }),
                          false);
            },
            handlePurchaseSubmit() {
                var e;
                var { afterSalesId: s, expressList: t, isPurchaseEdit: r, purchaseOrderType: i } = this;
                e =
                    'sample' === i
                        ? r
                            ? '/api/supply/purchase/direct/afs/edit_track'
                            : '/api/supply/purchase/direct/afs/upload_track'
                        : r
                        ? '/api/supply/purchase/afs/edit_track'
                        : '/api/supply/purchase/afs/upload_track';
                this.$baseRequest({
                    url: e,
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: {
                        afterSalesId: s,
                        expressList: t.map((e) => ({
                            trackNo: e.trackNo,
                            shipName: e.company
                        }))
                    }
                }).then((e) => {
                    if (e && e.success) {
                        this.$showToast({
                            title: '填写物流成功'
                        });
                        setTimeout(() => {
                            (0, a.dy)();
                        }, 1000);
                    }
                });
            },
            handleSubmit() {
                var { orderSn: e, afterSalesId: t, expressList: i } = this;
                if (this.checkValidExpressList()) {
                    t
                        ? this.handlePurchaseSubmit()
                        : this.$baseRequest(
                              s(
                                  s({}, r.m),
                                  {},
                                  {
                                      data: {
                                          parentOrderSn: e,
                                          afterSalesBizSn: e,
                                          logisticsList: i
                                      }
                                  }
                              )
                          ).then((e) => {
                              if (e && e.success) {
                                  this.$showToast({
                                      title: '填写物流成功'
                                  });
                                  setTimeout(() => {
                                      (0, a.dy)();
                                  }, 1000);
                              }
                          });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.js'
    }
);
require('./packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.js');
