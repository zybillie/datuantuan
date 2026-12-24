$gwx7_XC_42 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_42 || [];
        function gz$gwx7_XC_42_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加短信内容']);
                Z([
                    [2, '+'],
                    [1, 140],
                    [1, 24]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_42 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_42 = true;
        var x = ['./packageToB/pages/addMsg/addMsg.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_42_1();
            var tCQB = _n('r');
            _rz(z, tCQB, 'style', 0, e, s, gg);
            var eDQB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tCQB, eDQB);
            var bEQB = _n('t');
            _rz(z, bEQB, 'deltaHeight', 2, e, s, gg);
            _(tCQB, bEQB);
            var oFQB = _n('t');
            _(tCQB, oFQB);
            _(r, tCQB);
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
                g = '$gwx7_XC_42';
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
    $gwx7_XC_42();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/addMsg/addMsg.wxml'] = [$gwx7_XC_42, './packageToB/pages/addMsg/addMsg.wxml'];
} else {
    __wxAppCode__['packageToB/pages/addMsg/addMsg.wxml'] = $gwx7_XC_42('./packageToB/pages/addMsg/addMsg.wxml');
}
__wxRoute = 'packageToB/pages/addMsg/addMsg';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/addMsg/addMsg.js';
define(
    'packageToB/pages/addMsg/addMsg.js',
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
        var a = require('../../$/a5');
        var r = require('../../c');
        require('../../../n/bh/a');
        (0, a.p)({
            pageProperties: r.t,
            data: {
                categoryModels: [],
                categoryTemplatesMap: {},
                kttIsAgree: false,
                fmtSmsUnitPrize: '0.05'
            },
            onLoad() {
                this.initData();
            },
            onUnload() {
                this.$eventChannel.cancel(267);
            },
            initData: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.loadSmsTemplate(), function () {
                    return (0, t.f)(
                        that.$eventChannel.once(268, (t) => {
                            var { template: a, expectSendUserNum: r } = t;
                            that.setData({
                                expectSendUserNum: r
                            });
                            if (a) {
                                that.setData({
                                    curTemplate: a,
                                    kttIsAgree: true
                                });
                                Object.entries(that.categoryTemplatesMap || {}).some((t) => {
                                    var [r, s] = t;
                                    var n = s.some((e) => e.templateId === a.templateId);
                                    if (n) {
                                        that.setData({
                                            curCategoryId: r
                                        });
                                    }
                                    return n;
                                });
                            }
                        }),
                        function () {
                            that.loadSmsCost();
                        }
                    );
                });
            }),
            loadSmsTemplate: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    (0, r.u)({
                        data: {
                            scene: 1
                        }
                    }),
                    function (r) {
                        if (r && r.success) {
                            var { categoryModels: s = [], categoryTemplatesMap: n = {} } = r.result || {};
                            that.setData({
                                categoryModels: s.map((a) =>
                                    e(
                                        e({}, a),
                                        {},
                                        {
                                            categoryId: (0, t.b_)(a.categoryId)
                                        }
                                    )
                                ),
                                categoryTemplatesMap: n
                            });
                            if (!that.curCategoryId && that.categoryModels && that.categoryModels.length) {
                                var { categoryId: o } = that.categoryModels[0] || {};
                                that.setData({
                                    curCategoryId: o
                                });
                            }
                            if (!that.curTemplate && n[that.curCategoryId] && n[that.curCategoryId].length) {
                                that.setData({
                                    curTemplate: n[that.curCategoryId][0]
                                });
                            }
                        }
                    }
                );
            }),
            toggleAgreeProtocol() {
                this.setData({
                    kttIsAgree: !this.kttIsAgree
                });
            },
            navToMsgTemplate() {
                this.$eventChannel.emitPromise(266, {
                    template: this.curTemplate
                });
                this.$eventChannel.cancel(265);
                this.$eventChannel.once(265, (e) => {
                    var { template: t } = e;
                    if (t) {
                        this.setData({
                            curTemplate: t
                        });
                    }
                });
                (0, t.O)({
                    url: t.L.msgTemplate
                });
            },
            handleConfirm() {
                if (this.kttIsAgree) {
                    if (this.curTemplate) {
                        this.$eventChannel.emit(267, {
                            template: this.curTemplate
                        });
                        setTimeout(() => {
                            (0, t.dy)();
                        }, 250);
                    }
                } else {
                    this.$showToast({
                        title: '请先同意协议'
                    });
                }
            },
            read(e) {
                (0, t.eA)(t.a6.KTT_SMS_PROTOCOL);
            },
            loadSmsCost: (0, t._)(function () {
                var that = this;
                var a = that.curTemplate.templateId;
                var s = that.expectSendUserNum;
                if (a && s) {
                    return (0, t.f)(
                        (0, r.v)({
                            data: {
                                templateId: a,
                                expectSendUserNum: s
                            }
                        }),
                        function (t) {
                            if (t && t.success) {
                                var { fmtSmsUnitPrize: a = '' } = t.result || {};
                                that.setData({
                                    fmtSmsUnitPrize: a
                                });
                            }
                        }
                    );
                }
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/addMsg/addMsg.js'
    }
);
require('./packageToB/pages/addMsg/addMsg.js');
