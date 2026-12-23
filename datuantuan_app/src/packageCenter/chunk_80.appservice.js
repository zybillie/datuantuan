$gwx8_XC_89 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_89 || [];
        function gz$gwx8_XC_89_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '物流轨迹']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_89 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_89 = true;
        var x = ['./packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_89_1();
            var aHQC = _n('r');
            _rz(z, aHQC, 'style', 0, e, s, gg);
            var tIQC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aHQC, tIQC);
            _(r, aHQC);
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
                g = '$gwx8_XC_89';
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
    $gwx8_XC_89();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml'] = [$gwx8_XC_89, './packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml'] = $gwx8_XC_89('./packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml');
}
__wxRoute = 'packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.js';
define(
    'packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.js',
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
        var t = require('../../$/a5');
        var r = require('../../$/kq');
        var a = require('../../c');
        var i = {
            NO_SHOW: 0,
            SHOW: 1
        };
        (0, t.p)({
            pageProperties: a.cl,
            data: {
                ATTENTION_INFO: ['注意事项：', '1. 开启后，订单列表中仅支持显示最新的一条物流轨迹。', '2. 若订单显示“暂无物流轨迹”，请先到物流列表页自查。'],
                showType: i.NO_SHOW,
                ORDER_LOGISTICS_SHOW_TYPE: i
            },
            onSignIn() {
                this.querySetting();
            },
            querySetting: (0, e._)(function () {
                var that = this;
                return (0, e.f)(
                    (0, r.g)({
                        data: {
                            settingGroup: 5
                        }
                    }).catch(e.e),
                    function (r) {
                        var a = (0, e.k)(r || {}, 'result.expressTraceBizMod');
                        that.setData({
                            showType: a
                        });
                    }
                );
            }),
            handleChangeShowType: (0, e._)(function () {
                var that = this;
                var { showType: r } = that;
                that.$click({
                    page_el_sn: 5574159
                });
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            var a = r === i.SHOW ? i.NO_SHOW : i.SHOW;
                            return (0, e.f)(
                                (0, e.ct)({
                                    data: {
                                        expressTraceBizMod: a
                                    }
                                }),
                                function (e) {
                                    if (e) {
                                        that.setData({
                                            showType: a
                                        });
                                        that.$showToast({
                                            title: '设置成功'
                                        });
                                    }
                                }
                            );
                        },
                        function () {
                            that.$showToast({
                                title: '设置失败，请稍后重试'
                            });
                        }
                    )
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.js'
    }
);
require('./packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.js');
