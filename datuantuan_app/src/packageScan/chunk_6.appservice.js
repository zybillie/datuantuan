$gwx12_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx12_XC_6 || [];
        function gz$gwx12_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '线下收款']);
                Z([3, 'fqw']);
                Z([[7], [3, 'isCreated']]);
                Z([3, 'fqx']);
                Z([3, 'fe']);
                Z([3, 'd_w']);
                Z([3, 'forwardManage']);
                Z([3, 'btn']);
                Z([3, 'handleForwardManageImpr']);
                Z([3, 'saveCode']);
                Z([3, 'btn lz']);
                Z([3, 'handleSaveCodeImpr']);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx12_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx12_XC_6 = true;
        var x = ['./packageScan/pages/payScanInit/payScanInit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_6_1();
            var hWF = _n('r');
            _rz(z, hWF, 'style', 0, e, s, gg);
            var oXF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hWF, oXF);
            var cYF = _n('v');
            _rz(z, cYF, 'class', 2, e, s, gg);
            var oZF = _v();
            _(cYF, oZF);
            if (_oz(z, 3, e, s, gg)) {
                oZF.wxVkey = 1;
                var l1F = _n('v');
                _rz(z, l1F, 'class', 4, e, s, gg);
                var a2F = _n('v');
                _rz(z, a2F, 'class', 5, e, s, gg);
                var t3F = _n('v');
                _rz(z, t3F, 'class', 6, e, s, gg);
                var e4F = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
                var b5F = _n('e');
                _rz(z, b5F, 'bind:onImpr', 9, e, s, gg);
                _(e4F, b5F);
                _(t3F, e4F);
                var o6F = _mz(z, 'v', ['bind:tap', 10, 'class', 1], [], e, s, gg);
                var x7F = _n('e');
                _rz(z, x7F, 'bind:onImpr', 12, e, s, gg);
                _(o6F, x7F);
                _(t3F, o6F);
                _(a2F, t3F);
                var o8F = _n('t');
                _(a2F, o8F);
                _(l1F, a2F);
                var f9F = _n('t');
                _(l1F, f9F);
                _(oZF, l1F);
            } else {
                oZF.wxVkey = 2;
            }
            oZF.wxXCkey = 1;
            oZF.wxXCkey = 3;
            _(hWF, cYF);
            _(r, hWF);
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
                g = '$gwx12_XC_6';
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
    $gwx12_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payScanInit/payScanInit.wxml'] = [$gwx12_XC_6, './packageScan/pages/payScanInit/payScanInit.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payScanInit/payScanInit.wxml'] = $gwx12_XC_6('./packageScan/pages/payScanInit/payScanInit.wxml');
}
__wxRoute = 'packageScan/pages/payScanInit/payScanInit';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/payScanInit/payScanInit.js';
define(
    'packageScan/pages/payScanInit/payScanInit.js',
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
        var i = 5290764;
        var s = 5290796;
        var n = 5290797;
        (0, a.p)({
            pageProperties: r.u,
            data: {
                codeUrl: '',
                isCreated: false,
                advantageList: r.A
            },
            onSignIn() {
                this.checkInitStatus();
                this.$impr({
                    page_el_sn: i
                });
            },
            checkInitStatus() {
                this.$baseRequest(
                    e(
                        e({}, r.c),
                        {},
                        {
                            data: {
                                pageSize: 1,
                                pageNo: 1
                            }
                        }
                    )
                )
                    .then((e) => {
                        var a = (0, t.k)(e, 'result.list') || [];
                        if (a && a.length) {
                            this.forwardManage();
                        }
                    })
                    .catch(() => {
                        this.forwardManage();
                    });
            },
            firstOpen: (0, t._)(function () {
                var that = this;
                that.$showLoading();
                that.$click({
                    page_el_sn: i
                });
                return (0, t.f)(that.addFirstCode(), function (a) {
                    return (0, t.d)(
                        function () {
                            if (a) {
                                return (0, t.f)(that.queryFirstCode(a), function (t) {
                                    that.setData({
                                        isCreated: true,
                                        codeUrl: t.codeUrl,
                                        codeDetail: t
                                    });
                                    that.$impr({
                                        page_el_sn: 5290795
                                    });
                                });
                            }
                        },
                        function () {
                            that.$hideLoading();
                        }
                    );
                });
            }),
            addFirstCode() {
                return this.$baseRequest(
                    e(
                        e({}, r.e),
                        {},
                        {
                            data: {}
                        }
                    )
                ).then((e) => (0, t.k)(e, 'result.codeNo') || []);
            },
            queryFirstCode(a) {
                return this.$baseRequest(
                    e(
                        e({}, r.h),
                        {},
                        {
                            data: {
                                codeNo: a
                            }
                        }
                    )
                ).then((e) => (0, t.k)(e, 'result') || []);
            },
            handleForwardManageImpr() {
                this.$impr({
                    page_el_sn: n
                });
            },
            handleSaveCodeImpr() {
                this.$impr({
                    page_el_sn: s
                });
            },
            forwardManage() {
                this.$click({
                    page_el_sn: n
                });
                (0, t.dz)({
                    url: t.L.collectionManage
                });
            },
            saveCode() {
                this.$click({
                    page_el_sn: s
                });
                var { codeUrl: e } = this;
                var a = (0, t.dJ)(e);
                (0, t.Q)(a).catch(t.e);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageScan/pages/payScanInit/payScanInit.js'
    }
);
require('./packageScan/pages/payScanInit/payScanInit.js');
