$gwx10_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_39 || [];
        function gz$gwx10_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '地区选择']);
                Z([3, 'd6g']);
                Z([[7], [3, 'cityList']]);
                Z([3, 'index']);
                Z([3, 'handleCityClick']);
                Z([
                    a,
                    [3, 'df2 '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[6], [[7], [3, 'item']], [3, 'regionName']], [3, 'length']],
                            [1, 5]
                        ],
                        [1, 'j6'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'DISABLED']]
                ]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'UNSELECT']]
                ]);
                Z([3, 'ha']);
                Z([3, 'cy6']);
                Z([3, 'handleSelectAll']);
                Z([3, 'azs']);
                Z([[7], [3, 'selectAll']]);
                Z([3, 'handleConfirm']);
                Z([3, 'lm']);
                Z([
                    [2, '>'],
                    [[7], [3, 'selectNum']],
                    [1, 0]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_39 = true;
        var x = ['./packageCreate/pages/deliverManageCity/deliverManageCity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_39_1();
            var c4YB = _n('r');
            _rz(z, c4YB, 'style', 0, e, s, gg);
            var h5YB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c4YB, h5YB);
            var o6YB = _n('v');
            _rz(z, o6YB, 'class', 2, e, s, gg);
            var c7YB = _v();
            _(o6YB, c7YB);
            var o8YB = function (a0YB, l9YB, tAZB, gg) {
                var bCZB = _mz(z, 'v', ['catch:tap', 5, 'class', 1, 'data-city', 2, 'data-index', 3], [], a0YB, l9YB, gg);
                var oDZB = _mz(z, 'm', ['useNewTheme', -1, 'disabled', 9, 'select', 1], [], a0YB, l9YB, gg);
                _(bCZB, oDZB);
                _(tAZB, bCZB);
                return tAZB;
            };
            c7YB.wxXCkey = 4;
            _2z(z, 3, o8YB, e, s, gg, c7YB, 'item', 'index', 'index');
            var xEZB = _n('v');
            _rz(z, xEZB, 'class', 11, e, s, gg);
            var oFZB = _n('v');
            _rz(z, oFZB, 'class', 12, e, s, gg);
            var fGZB = _mz(z, 'v', ['bind:tap', 13, 'class', 1], [], e, s, gg);
            var cHZB = _n('m');
            _rz(z, cHZB, 'select', 15, e, s, gg);
            _(fGZB, cHZB);
            _(oFZB, fGZB);
            var hIZB = _mz(z, 'v', ['bind:tap', 16, 'class', 1], [], e, s, gg);
            var oJZB = _v();
            _(hIZB, oJZB);
            if (_oz(z, 18, e, s, gg)) {
                oJZB.wxVkey = 1;
            }
            oJZB.wxXCkey = 1;
            _(oFZB, hIZB);
            _(xEZB, oFZB);
            var cKZB = _n('t');
            _(xEZB, cKZB);
            _(o6YB, xEZB);
            _(c4YB, o6YB);
            _(r, c4YB);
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
                g = '$gwx10_XC_39';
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
    $gwx10_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverManageCity/deliverManageCity.wxml'] = [$gwx10_XC_39, './packageCreate/pages/deliverManageCity/deliverManageCity.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deliverManageCity/deliverManageCity.wxml'] = $gwx10_XC_39('./packageCreate/pages/deliverManageCity/deliverManageCity.wxml');
}
__wxRoute = 'packageCreate/pages/deliverManageCity/deliverManageCity';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/deliverManageCity/deliverManageCity.js';
define(
    'packageCreate/pages/deliverManageCity/deliverManageCity.js',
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
        var e = require('../../$/a5');
        var i = require('../../../c');
        var a = require('../../c');
        var s = {
            UNSELECT: 1,
            SELECTED: 2,
            DISABLED: 3
        };
        (0, e.p)({
            pageProperties: a.cl,
            data: {
                CheckStatus: s,
                region: {},
                cityList: [],
                selectNum: 0,
                selectAll: false
            },
            onLoad() {
                this.$eventChannel.once(79, (t) => {
                    var { region: e } = t;
                    this.initCityData(e);
                });
            },
            initCityData(t) {
                var { cityList: e } = t;
                this.setData(
                    {
                        region: t,
                        cityList: e
                    },
                    this.updateSelectStatus
                );
            },
            updateSelectStatus() {
                var { cityList: t } = this;
                var e = t.filter((t) => t.checkStatus === s.UNSELECT).length;
                this.setData({
                    selectNum: t.length - e,
                    selectAll: e <= 0
                });
            },
            handleCityClick(t) {
                var { city: e, index: a } = (0, i.g)(t);
                if (e.checkStatus !== s.DISABLED) {
                    var { cityList: c } = this;
                    if (e.checkStatus === s.UNSELECT) {
                        e.checkStatus = s.SELECTED;
                    } else {
                        e.checkStatus = s.UNSELECT;
                    }
                    c[a] = e;
                    this.setData(
                        {
                            cityList: c
                        },
                        () => {
                            this.updateSelectStatus();
                        }
                    );
                } else {
                    this.$showToast({
                        title: '此地区已设置其他运费规则，无法重复设置'
                    });
                }
            },
            handleSelectAll() {
                var { selectAll: t, cityList: e } = this;
                var i = !t;
                var a = e.map((t) => (t.checkStatus === s.DISABLED || (t.checkStatus = i ? s.SELECTED : s.UNSELECT), t));
                this.setData(
                    {
                        cityList: a
                    },
                    () => {
                        this.updateSelectStatus();
                    }
                );
            },
            handleConfirm() {
                var { region: e, cityList: a } = this;
                var s = t(
                    t({}, e),
                    {},
                    {
                        cityList: a
                    }
                );
                this.$eventChannel.emit(80, {
                    region: s
                });
                (0, i.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/deliverManageCity/deliverManageCity.js'
    }
);
require('./packageCreate/pages/deliverManageCity/deliverManageCity.js');
