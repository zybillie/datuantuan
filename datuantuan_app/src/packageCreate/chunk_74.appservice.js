$gwx10_XC_72 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_72 || [];
        function gz$gwx10_XC_72_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置推荐团购']);
                Z([3, 'Hb']);
                Z([3, 'item']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'showRecActivityType']],
                    [1, 2]
                ]);
                Z([[7], [3, 'showBuyOneMore']]);
                Z([3, 'Hc']);
                Z(z[3]);
                Z([3, '8496252']);
                Z([
                    [2, '!'],
                    [[7], [3, 'buyOneMoreType']]
                ]);
                Z([3, 'closeGuidePanel']);
                Z([[7], [3, 'showGuidePanel']]);
                Z([3, 'eb6']);
                Z([3, 'body']);
                Z([1, false]);
                Z([3, 'arc']);
                Z(z[14]);
                Z([3, 'width: 750rpx;height: 276rpx;']);
                Z([3, 'wx/5a0a']);
                Z([3, 'width: 750rpx;height: 700rpx;']);
                Z([3, 'wx/24ba']);
                Z(z[5]);
                Z([3, 'width: 750rpx;height: 566rpx;']);
                Z([3, 'wx/858e']);
                Z([[7], [3, 'showPanelBtn']]);
                Z(z[10]);
                Z([3, 'Ha']);
                Z([3, '暂不开启']);
                Z([3, '一键开启']);
                Z([3, 'cancel-confirm']);
                Z(z[10]);
                Z([3, '去设置']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_72 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_72 = true;
        var x = ['./packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_72_1();
            var cKKC = _n('r');
            _rz(z, cKKC, 'style', 0, e, s, gg);
            var lMKC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cKKC, lMKC);
            var aNKC = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var tOKC = _v();
            _(aNKC, tOKC);
            if (_oz(z, 4, e, s, gg)) {
                tOKC.wxVkey = 1;
            }
            tOKC.wxXCkey = 1;
            _(cKKC, aNKC);
            var oLKC = _v();
            _(cKKC, oLKC);
            if (_oz(z, 5, e, s, gg)) {
                oLKC.wxVkey = 1;
                var ePKC = _mz(z, 'v', ['bindtap', 6, 'class', 1, 'data-log', 2], [], e, s, gg);
                var bQKC = _v();
                _(ePKC, bQKC);
                if (_oz(z, 9, e, s, gg)) {
                    bQKC.wxVkey = 1;
                }
                bQKC.wxXCkey = 1;
                _(oLKC, ePKC);
            }
            var oRKC = _mz(z, 'p', ['showClose', -1, 'bind:close', 10, 'show', 1], [], e, s, gg);
            var xSKC = _mz(z, 'v', ['class', 12, 'slot', 1], [], e, s, gg);
            var fUKC = _mz(z, 'scroll-view', ['enhanced', -1, 'scrollY', -1, 'bounces', 14, 'class', 1, 'showScrollbar', 2], [], e, s, gg);
            var hWKC = _mz(z, 'a', ['externalStyle', 17, 'src', 1], [], e, s, gg);
            _(fUKC, hWKC);
            var oXKC = _mz(z, 'a', ['externalStyle', 19, 'src', 1], [], e, s, gg);
            _(fUKC, oXKC);
            var cVKC = _v();
            _(fUKC, cVKC);
            if (_oz(z, 21, e, s, gg)) {
                cVKC.wxVkey = 1;
                var cYKC = _mz(z, 'a', ['externalStyle', 22, 'src', 1], [], e, s, gg);
                _(cVKC, cYKC);
            }
            cVKC.wxXCkey = 1;
            cVKC.wxXCkey = 3;
            _(xSKC, fUKC);
            var oTKC = _v();
            _(xSKC, oTKC);
            if (_oz(z, 24, e, s, gg)) {
                oTKC.wxVkey = 1;
                var oZKC = _mz(z, 'hw', ['bind:cancel', 25, 'bind:confirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
                _(oTKC, oZKC);
            } else {
                oTKC.wxVkey = 2;
                var l1KC = _mz(z, 'hw', ['bind:confirm', 30, 'okText', 1], [], e, s, gg);
                _(oTKC, l1KC);
            }
            oTKC.wxXCkey = 1;
            oTKC.wxXCkey = 3;
            oTKC.wxXCkey = 3;
            _(oRKC, xSKC);
            _(cKKC, oRKC);
            oLKC.wxXCkey = 1;
            _(r, cKKC);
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
                g = '$gwx10_XC_72';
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
    $gwx10_XC_72();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.wxml'] = [
        $gwx10_XC_72,
        './packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.wxml'] = $gwx10_XC_72('./packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.wxml');
}
__wxRoute = 'packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.js';
define(
    'packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.js',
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
        var i = require('../../c');
        (0, e.f_)({
            pageProperties: i.dN,
            behaviors: [e.cd],
            initProperties: {},
            data: {
                list: [],
                showRecActivityType: 0,
                showGuidePanel: false,
                showPanelBtn: true,
                buyOneMoreType: 1,
                showBuyOneMore: false
            },
            methods: {
                onSign() {
                    var that = this;
                    this.$eventChannel.once(102, function (i) {
                        var { activityList: t = [], showRecActivityType: s, showBuyOneMore: o, buyOneMoreType: n } = void 0 === i ? {} : i;
                        var y = {
                            list: t,
                            showRecActivityType: s
                        };
                        if (2 !== s) {
                            setTimeout(() => {
                                that.s({
                                    showGuidePanel: true
                                });
                            }, 400);
                        }
                        if (void 0 !== n) {
                            Object.assign(y, {
                                buyOneMoreType: n
                            });
                        }
                        if (void 0 !== o) {
                            Object.assign(y, {
                                showBuyOneMore: o
                            });
                        }
                        that.s(y);
                    });
                    this.$eventChannel.on(103, (e) => {
                        var { activityList: i } = e;
                        if (i) {
                            this.s({
                                list: i
                            });
                        }
                    });
                },
                handlePreview() {
                    this.s({
                        showGuidePanel: true,
                        showPanelBtn: false
                    });
                },
                G_(i) {
                    var { showRecActivityType: t, buyOneMoreType: s } = i;
                    this.s(
                        (0, e.r)({
                            showRecActivityType: t,
                            buyOneMoreType: s
                        })
                    );
                    this.$eventChannel.emit(103, {
                        showRecActivityType: t,
                        buyOneMoreType: s
                    });
                },
                Ha() {
                    this.G_({
                        showRecActivityType: 2,
                        buyOneMoreType: 1
                    });
                    this.closeGuidePanel();
                },
                closeGuidePanel() {
                    this.s({
                        showGuidePanel: false
                    });
                },
                Hb() {
                    var { showRecActivityType: e } = this;
                    this.G_({
                        showRecActivityType: 2 === e ? 0 : 2
                    });
                },
                w4() {
                    var { list: i, showRecActivityType: t } = this;
                    this.$eventChannel.emitPromise(102, {
                        activityList: i,
                        showRecActivityType: t
                    });
                    (0, e.O)({
                        url: e.L.setLeadActivity,
                        params: {
                            collection_activity_no: this.$query.collection_activity_no || ''
                        }
                    });
                },
                Hc(e) {
                    this.standardLogClick(e);
                    var i = this.buyOneMoreType ? 0 : 1;
                    this.s({
                        buyOneMoreType: i
                    });
                    this.$eventChannel.emit(103, {
                        buyOneMoreType: i
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.js'
    }
);
require('./packageCreate/pages/setLeadActivityConfig/setLeadActivityConfig.js');
