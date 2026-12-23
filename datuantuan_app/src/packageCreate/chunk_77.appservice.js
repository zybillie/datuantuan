$gwx10_XC_75 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_75 || [];
        function gz$gwx10_XC_75_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '管理常用规格']);
                Z([
                    [2, '!'],
                    [[7], [3, 'hideDefaultSpecs']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'hasLoadData']],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'customizeSpecVos']], [3, 'length']]
                        ]
                    ],
                    [
                        [2, '||'],
                        [[7], [3, 'hideDefaultSpecs']],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'predefinedSpecVos']], [3, 'length']]
                        ]
                    ]
                ]);
                Z([3, '暂无常用规格']);
                Z([3, '162']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_75 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_75 = true;
        var x = ['./packageCreate/pages/specTemplateManage/specTemplateManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_75_1();
            var f5OC = _n('r');
            _rz(z, f5OC, 'style', 0, e, s, gg);
            var o8OC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(f5OC, o8OC);
            var c6OC = _v();
            _(f5OC, c6OC);
            if (_oz(z, 2, e, s, gg)) {
                c6OC.wxVkey = 1;
            }
            var h7OC = _v();
            _(f5OC, h7OC);
            if (_oz(z, 3, e, s, gg)) {
                h7OC.wxVkey = 1;
                var c9OC = _n('bw');
                _rz(z, c9OC, 'hintText', 4, e, s, gg);
                _(h7OC, c9OC);
            }
            var o0OC = _n('t');
            _rz(z, o0OC, 'deltaHeight', 5, e, s, gg);
            _(f5OC, o0OC);
            var lAPC = _n('t');
            _(f5OC, lAPC);
            var aBPC = _n('an');
            _rz(z, aBPC, 'id', 6, e, s, gg);
            _(f5OC, aBPC);
            c6OC.wxXCkey = 1;
            h7OC.wxXCkey = 1;
            h7OC.wxXCkey = 3;
            _(r, f5OC);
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
                g = '$gwx10_XC_75';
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
    $gwx10_XC_75();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/specTemplateManage/specTemplateManage.wxml'] = [$gwx10_XC_75, './packageCreate/pages/specTemplateManage/specTemplateManage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/specTemplateManage/specTemplateManage.wxml'] = $gwx10_XC_75('./packageCreate/pages/specTemplateManage/specTemplateManage.wxml');
}
__wxRoute = 'packageCreate/pages/specTemplateManage/specTemplateManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/specTemplateManage/specTemplateManage.js';
define(
    'packageCreate/pages/specTemplateManage/specTemplateManage.js',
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
        var t = require('../../$/a5');
        var s = require('../../../c');
        var a = require('../../c');
        (0, t.p)({
            pageProperties: a.dT,
            data: {
                predefinedSpecVos: [],
                customizeSpecVos: [],
                hideDefaultSpecs: false,
                hasLoadData: false
            },
            onLoad() {
                var { hide_default_specs: e } = this.$query;
                this.setData({
                    hideDefaultSpecs: !!e
                });
            },
            onShow() {
                this.loadSpecList();
            },
            loadSpecList() {
                this.$baseRequest({
                    url: '/api/ktt_group/goods_library/customize_spec/query',
                    $c: true
                })
                    .then((e) => {
                        var { result: t } = e;
                        var { predefinedSpecVos: s = [], customizeSpecVos: a = [] } = t;
                        this.setData({
                            predefinedSpecVos: s.map(this.formatSpecVo),
                            customizeSpecVos: a.map(this.formatSpecVo),
                            hasLoadData: true
                        });
                    })
                    .catch(s.e);
            },
            formatSpecVo: (t) =>
                e(
                    e({}, t),
                    {},
                    {
                        specAttrsStr: t.specAttrs.join('/')
                    }
                ),
            handleDisabledTap() {
                this.$showToast({
                    title: '系统常用规格暂不支持操作'
                });
            },
            handleCustomizeSpecDelete(e) {
                var { index: t } = (0, s.g)(e);
                var { customizeSpecVos: a } = this;
                this.$showModal({
                    title: '确定删除该规格吗？'
                }).then((e) => {
                    if (e && e.confirm) {
                        (0, s.i)();
                        this.$baseRequest({
                            url: '/api/ktt_group/goods_library/customize_spec/delete',
                            $c: true,
                            $s: true,
                            data: {
                                specName: a[t].specName
                            }
                        })
                            .then(() => {
                                a.splice(t, 1);
                                this.setData({
                                    customizeSpecVos: a
                                });
                                (0, s.j)();
                            })
                            .catch(() => (0, s.j)(true));
                    }
                });
            },
            gotoModifySpec(e) {
                var { path: t } = (0, s.g)(e);
                var a = (0, s.k)(this, t);
                this.$eventChannel.cancel(67);
                this.$eventChannel.emitPromise(67, a);
                (0, s.O)({
                    url: s.L.addSpecTemplete
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/specTemplateManage/specTemplateManage.js'
    }
);
require('./packageCreate/pages/specTemplateManage/specTemplateManage.js');
