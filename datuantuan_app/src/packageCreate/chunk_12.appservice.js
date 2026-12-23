$gwx10_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_4 || [];
        function gz$gwx10_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'suffixText']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1;
        }
        function gz$gwx10_XC_4_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'dor radio-class']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [[7], [3, 'labelKey']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_4 = true;
        var x = ['./packageCreate/a/d/a.wxml', './packageCreate/a/p/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_4_1();
            var aBR = _v();
            _(r, aBR);
            if (_oz(z, 0, e, s, gg)) {
                aBR.wxVkey = 1;
            }
            aBR.wxXCkey = 1;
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
            var z = gz$gwx10_XC_4_2();
            var eDR = _v();
            _(r, eDR);
            var bER = function (xGR, oFR, oHR, gg) {
                var cJR = _mz(z, 'v', ['catchtap', 2, 'class', 1, 'data-index', 2], [], xGR, oFR, gg);
                var hKR = _v();
                _(cJR, hKR);
                if (_oz(z, 5, xGR, oFR, gg)) {
                    hKR.wxVkey = 1;
                }
                hKR.wxXCkey = 1;
                _(oHR, cJR);
                return oHR;
            };
            eDR.wxXCkey = 2;
            _2z(z, 0, bER, e, s, gg, eDR, 'item', 'index', 'index');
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
                g = '$gwx10_XC_4';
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
    $gwx10_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/d/a.wxml'] = [$gwx10_XC_4, './packageCreate/a/d/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/d/a.wxml'] = $gwx10_XC_4('./packageCreate/a/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/p/a.wxml'] = [$gwx10_XC_4, './packageCreate/a/p/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/p/a.wxml'] = $gwx10_XC_4('./packageCreate/a/p/a.wxml');
}
__wxRoute = 'packageCreate/a/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/d/a.js';
define(
    'packageCreate/a/d/a.js',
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
            externalClasses: ['input-class', 'placeholder-class'],
            p: {
                value: [0, ''],
                type: [0, 'number', void 0, [Number]],
                suffixText: [0, '']
            },
            m: {
                handleInput(a) {
                    var { value: l } = (0, e.g)(a);
                    this.t('input', {
                        value: l
                    });
                },
                handleBlur(a) {
                    var { value: l } = (0, e.g)(a);
                    this.t('blur', {
                        value: l
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/d/a.js'
    }
);
require('./packageCreate/a/d/a.js');
__wxRoute = 'packageCreate/a/p/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/p/a.js';
define(
    'packageCreate/a/p/a.js',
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
        var a = require('../../../c');
        (0, a.p)({
            externalClasses: ['radio-class', 'radio-label-class'],
            p: {
                items: [
                    4,
                    [],
                    function () {
                        this.FA(this.items);
                    }
                ],
                value: [
                    1,
                    -1,
                    function () {
                        this.FA(this.list);
                    }
                ],
                valueKey: [0, 'value'],
                labelKey: [0, 'label'],
                mutiple: [2, false],
                disableItem: [3]
            },
            d: {
                list: []
            },
            m: {
                FA(a) {
                    if (void 0 === a) {
                        a = [];
                    }
                    var { mutiple: t, value: i, valueKey: l } = this;
                    var s = false;
                    this.s({
                        list: a.map((a) => {
                            var d = (t || !s) && a[l] === i;
                            if (d) {
                                s = true;
                            }
                            return e(
                                e({}, a),
                                {},
                                {
                                    checked: d
                                }
                            );
                        })
                    });
                },
                handleSelect(e) {
                    var { index: t } = (0, a.g)(e);
                    var { list: i, mutiple: l, valueKey: s, disableItem: d } = this;
                    if (d && d[s] === i[t][s]) {
                        this.t('disabled', {
                            value: i[t][s],
                            item: i[t],
                            index: t,
                            array: i
                        });
                    } else {
                        if (l) {
                            i[t].checked = !i[t].checked;
                        } else {
                            i.forEach((e, a) => {
                                e.checked = t === a;
                            });
                        }
                        this.t('select', {
                            value: i[t][s],
                            item: i[t],
                            index: t,
                            array: i
                        });
                        this.s({
                            list: i
                        });
                        this.t('change', {
                            values: i.filter((e) => e.checked).map((e) => e[s])
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/p/a.js'
    }
);
require('./packageCreate/a/p/a.js');
