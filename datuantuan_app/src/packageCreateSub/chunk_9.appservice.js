$gwx11_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_17 || [];
        function gz$gwx11_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ku']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, 'transparent']);
                Z([3, '']);
                Z([[7], [3, 'list']]);
                Z([3, 'categoryId']);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'eew']);
                Z([a, [3, 'list['], [[7], [3, 'index']], [3, '].fold']]);
                Z([3, 'wx/f6db']);
                Z([
                    a,
                    [3, 'eex '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'fold']],
                        [1, ''],
                        [1, 'eey']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1;
        }
        function gz$gwx11_XC_17_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择标签']);
                Z([3, 'handleCancel']);
                Z([3, 'handleConfirm']);
                Z([a, [3, '确定('], [[7], [3, 'selectCount']], [3, ')']]);
                Z([3, 'cancel-confirm']);
                Z([[7], [3, 'isInit']]);
                Z([3, 'handleSelectChange']);
                Z([3, 'xcLabelList']);
                Z([[7], [3, 'selectMap']]);
                Z([3, 'main']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_2);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_17 = true;
        var x = ['./packageCreateSub/b/i/a.wxml', './packageCreateSub/pages/xcChooseLabel/xcChooseLabel.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_17_1();
            var t1O = _mz(z, 's', ['bind:loadMore', 0, 'hasMore', 1, 'loading', 1, 'noMoreBgColor', 2, 'noMoreText', 3], [], e, s, gg);
            var e2O = _v();
            _(t1O, e2O);
            var b3O = function (x5O, o4O, o6O, gg) {
                var c8O = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-path', 2], [], x5O, o4O, gg);
                var h9O = _mz(z, 'a', ['src', 10, 'vClass', 1], [], x5O, o4O, gg);
                _(c8O, h9O);
                _(o6O, c8O);
                return o6O;
            };
            e2O.wxXCkey = 4;
            _2z(z, 5, b3O, e, s, gg, e2O, 'item', 'index', 'categoryId');
            _(r, t1O);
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
            var z = gz$gwx11_XC_17_2();
            var cAP = _n('r');
            _rz(z, cAP, 'style', 0, e, s, gg);
            var oBP = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cAP, oBP);
            var lCP = _mz(z, 'hw', ['bind:cancel', 2, 'bind:confirm', 1, 'okText', 2, 'type', 3], [], e, s, gg);
            var aDP = _v();
            _(lCP, aDP);
            if (_oz(z, 6, e, s, gg)) {
                aDP.wxVkey = 1;
                var tEP = _mz(z, 'nh', ['bind:onSelectChange', 7, 'id', 1, 'initSelectMap', 2, 'slot', 3], [], e, s, gg);
                _(aDP, tEP);
            }
            aDP.wxXCkey = 1;
            aDP.wxXCkey = 3;
            _(cAP, lCP);
            _(r, cAP);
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
                g = '$gwx11_XC_17';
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
    $gwx11_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/b/i/a.wxml'] = [$gwx11_XC_17, './packageCreateSub/b/i/a.wxml'];
} else {
    __wxAppCode__['packageCreateSub/b/i/a.wxml'] = $gwx11_XC_17('./packageCreateSub/b/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcChooseLabel/xcChooseLabel.wxml'] = [$gwx11_XC_17, './packageCreateSub/pages/xcChooseLabel/xcChooseLabel.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcChooseLabel/xcChooseLabel.wxml'] = $gwx11_XC_17('./packageCreateSub/pages/xcChooseLabel/xcChooseLabel.wxml');
}
__wxRoute = 'packageCreateSub/b/i/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/b/i/a.js';
define(
    'packageCreateSub/b/i/a.js',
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

        var r = require('../../../c');
        var e = require('../../c');
        (0, r.p)({
            b: [e.a, r.a]
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/b/i/a.js'
    }
);
require('./packageCreateSub/b/i/a.js');
__wxRoute = 'packageCreateSub/pages/xcChooseLabel/xcChooseLabel';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/xcChooseLabel/xcChooseLabel.js';
define(
    'packageCreateSub/pages/xcChooseLabel/xcChooseLabel.js',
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

        var e = require('../../$/a5');
        var t = require('../../../c');
        var a = require('../../c');
        (0, e.p)({
            mixins: [t.gl],
            pageProperties: a.g,
            data: {
                selectMap: {}
            },
            onLoad() {
                var { labels: e } = this.$query;
                try {
                    var t = (JSON.parse(e) || []).reduce((e, t) => ((e[t] = true), e), {});
                    this.setData({
                        isInit: true,
                        selectMap: t,
                        selectCount: Object.keys(t).length
                    });
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                }
            },
            handleSelectChange(e) {
                var { selectCount: a } = (0, t.g)(e);
                this.setData({
                    selectCount: a
                });
            },
            handleCancel() {
                (0, t.dy)();
            },
            handleConfirm() {
                var e = this.zpSelectComponent('#xcLabelList');
                if (e) {
                    this.$eventChannel.emitPromise(32, e.getSelectList(), false);
                    (0, t.dy)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/xcChooseLabel/xcChooseLabel.js'
    }
);
require('./packageCreateSub/pages/xcChooseLabel/xcChooseLabel.js');
