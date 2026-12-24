$gwx8_XC_63 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_63 || [];
        function gz$gwx8_XC_63_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'ERP授权列表']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'erpAuthList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, '暂无授权ERP']);
                Z([3, 'default']);
                Z([3, 'c26']);
                Z([3, '_authCancel']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_63 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_63 = true;
        var x = ['./packageCenter/pages/erpAuthManage/erpAuthManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_63_1();
            var oD6B = _n('r');
            _rz(z, oD6B, 'style', 0, e, s, gg);
            var oF6B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oD6B, oF6B);
            var cE6B = _v();
            _(oD6B, cE6B);
            if (_oz(z, 2, e, s, gg)) {
                cE6B.wxVkey = 1;
                var lG6B = _n('t');
                _(cE6B, lG6B);
            } else {
                cE6B.wxVkey = 2;
                var aH6B = _mz(z, 'bw', ['hintText', 3, 'type', 1], [], e, s, gg);
                _(cE6B, aH6B);
            }
            var tI6B = _mz(z, 'i', ['wxModal', -1, 'contentClass', 5, 'id', 1], [], e, s, gg);
            _(oD6B, tI6B);
            cE6B.wxXCkey = 1;
            cE6B.wxXCkey = 3;
            cE6B.wxXCkey = 3;
            _(r, oD6B);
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
                g = '$gwx8_XC_63';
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
    $gwx8_XC_63();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/erpAuthManage/erpAuthManage.wxml'] = [$gwx8_XC_63, './packageCenter/pages/erpAuthManage/erpAuthManage.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/erpAuthManage/erpAuthManage.wxml'] = $gwx8_XC_63('./packageCenter/pages/erpAuthManage/erpAuthManage.wxml');
}
__wxRoute = 'packageCenter/pages/erpAuthManage/erpAuthManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/erpAuthManage/erpAuthManage.js';
define(
    'packageCenter/pages/erpAuthManage/erpAuthManage.js',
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
        var e = require('../../../c');
        var r = require('../../$/a5');
        var a = require('../../c');
        (0, r.p)({
            pageProperties: a.aq,
            data: {
                erpAuthList: [],
                curItem: {}
            },
            onLoad() {
                this.loadErpAuthList();
            },
            loadErpAuthList: (0, e._)(function () {
                var that = this;
                return (0, e.f)(that.$baseRequest(a.ar).catch(e.e), function (a) {
                    if (null == a ? void 0 : a.result) {
                        var { erpAuthInfoList: i } = a.result;
                        that.setData({
                            erpAuthList: (i || []).map((r) =>
                                t(
                                    t({}, r),
                                    {},
                                    {
                                        authorizedAt: e.N.formatTime(r.authorizedAt, 'YYYY/MM/dd hh:mm:ss')
                                    }
                                )
                            )
                        });
                    }
                });
            }),
            handleCancelAuth: (0, e._)(function (r) {
                var that = this;
                var { item: u, idx: s } = (0, e.g)(r);
                that.setData({
                    curItem: u
                });
                return (0, e.f)(
                    that.$showModal({
                        id: '_authCancel'
                    }),
                    function (r) {
                        if (r.confirm) {
                            return (0, e.G)(
                                (0, e.o)(function () {
                                    return (0, e.f)(
                                        that.$baseRequest(
                                            t(
                                                t({}, a.as),
                                                {},
                                                {
                                                    data: {
                                                        clientId: u.clientId
                                                    }
                                                }
                                            )
                                        ),
                                        function () {
                                            that.$showToast({
                                                title: '取消授权成功'
                                            });
                                            var { erpAuthList: t } = that;
                                            t.splice(s, 1);
                                            that.setData({
                                                erpAuthList: t
                                            });
                                        }
                                    );
                                }, e.q)
                            );
                        }
                    }
                );
            }),
            goToGuide() {
                (0, e.O)({
                    url: e.L.web,
                    params: {
                        src: 'https://mp.weixin.qq.com/s/562vO1SKz4fu5mLBSdlhRQ',
                        set_share: 1,
                        share_title: '供货商系统基础介绍',
                        share_img: (0, e.u)('wx/bfaa')
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/erpAuthManage/erpAuthManage.js'
    }
);
require('./packageCenter/pages/erpAuthManage/erpAuthManage.js');
