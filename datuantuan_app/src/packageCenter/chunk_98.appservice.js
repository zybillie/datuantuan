$gwx8_XC_108 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_108 || [];
        function gz$gwx8_XC_108_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_108_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_108_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_108_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'dfg dfh']);
                Z([[7], [3, 'feedsThemeOption']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([3, 'dfi']);
                Z([[7], [3, 'index']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'material']], [3, 'previewImg']]);
                Z([3, 'e_']);
                Z([
                    [2, '+'],
                    [1, 140],
                    [1, 24]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_108_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_108_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_108 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_108 = true;
        var x = ['./packageCenter/pages/settingFeed/settingFeed.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_108_1();
            var bG2C = _n('r');
            _rz(z, bG2C, 'style', 0, e, s, gg);
            var oH2C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bG2C, oH2C);
            var xI2C = _n('v');
            _rz(z, xI2C, 'class', 2, e, s, gg);
            var oJ2C = _v();
            _(xI2C, oJ2C);
            var fK2C = function (hM2C, cL2C, oN2C, gg) {
                var oP2C = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-index', 2], [], hM2C, cL2C, gg);
                var lQ2C = _mz(z, 'a', ['src', 8, 'vClass', 1], [], hM2C, cL2C, gg);
                _(oP2C, lQ2C);
                _(oN2C, oP2C);
                return oN2C;
            };
            oJ2C.wxXCkey = 4;
            _2z(z, 3, fK2C, e, s, gg, oJ2C, 'item', 'index', 'index');
            var aR2C = _n('t');
            _rz(z, aR2C, 'deltaHeight', 10, e, s, gg);
            _(xI2C, aR2C);
            var tS2C = _n('t');
            _(xI2C, tS2C);
            _(bG2C, xI2C);
            _(r, bG2C);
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
                g = '$gwx8_XC_108';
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
    $gwx8_XC_108();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/settingFeed/settingFeed.wxml'] = [$gwx8_XC_108, './packageCenter/pages/settingFeed/settingFeed.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/settingFeed/settingFeed.wxml'] = $gwx8_XC_108('./packageCenter/pages/settingFeed/settingFeed.wxml');
}
__wxRoute = 'packageCenter/pages/settingFeed/settingFeed';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/settingFeed/settingFeed.js';
define(
    'packageCenter/pages/settingFeed/settingFeed.js',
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
        var i = require('../../c');
        var n = require('../../../c');
        require('../../../n/bh/a');
        (0, t.p)({
            mixins: [n.gf, n.hf],
            pageProperties: i.d3,
            data: {
                title: '卡片皮肤设置',
                feedsThemeOption: []
            },
            onLoad() {
                this.querySkinInfo();
            },
            querySkinInfo() {
                var that = this;
                (0, n.b)(
                    e(
                        e({}, i.d4),
                        {},
                        {
                            data: {
                                scene: 1
                            }
                        }
                    )
                )
                    .then(function (i) {
                        if (void 0 === i) {
                            i = {};
                        }
                        var a = (0, n.k)(i, 'result.feedsThemeOption') || [];
                        if (a.length) {
                            that.setData({
                                feedsThemeOption: a.map((t) =>
                                    e(
                                        e({}, t),
                                        {},
                                        {
                                            timeString: t.expiredTs ? n.N.formatTime(t.expiredTs, 'YYYY/MM/dd') : ''
                                        }
                                    )
                                )
                            });
                        }
                    })
                    .catch((e) => {
                        (0, n.h)({
                            title: '网络异常，请稍后重试',
                            icon: 'none'
                        });
                    });
            },
            goAct(e) {
                var { item: t } = (0, n.g)(e);
                if (t && t.jumpUrl) {
                    (0, n.O)({
                        url: t.jumpUrl
                    });
                }
            },
            handleSelect(e) {
                var { index: t } = (0, n.g)(e);
                var { feedsThemeOption: i } = this;
                i[t].qualified
                    ? (i.forEach((e, i) => {
                          e.selected = t === i;
                      }),
                      this.setData({
                          feedsThemeOption: i
                      }))
                    : (0, n.h)({
                          title: '暂未获得资格',
                          icon: 'none'
                      });
            },
            handleConfirm() {
                var { feedsThemeOption: t } = this;
                var a = t.filter((e) => !!e.selected);
                (0, n.b)(
                    e(
                        e({}, i.d5),
                        {},
                        {
                            data: {
                                feeds_theme: a[0].opId
                            }
                        }
                    )
                )
                    .then(function (e) {
                        if (void 0 === e) {
                            e = {};
                        }
                        if (e.success) {
                            (0, n.h)({
                                title: '设置成功',
                                icon: 'none'
                            });
                            setTimeout(() => {
                                (0, n.dy)();
                            }, 2500);
                        }
                    })
                    .catch((e) => {
                        (0, n.h)({
                            title: '请稍后重试',
                            icon: 'none'
                        });
                    });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/settingFeed/settingFeed.js'
    }
);
require('./packageCenter/pages/settingFeed/settingFeed.js');
