$gwx3_XC_92 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_92 || [];
        function gz$gwx3_XC_92_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'lt']);
                Z([3, 'a4l']);
                Z([3, 'beHelpSellDialog']);
                Z([3, 'a4k']);
                Z([[7], [3, 'avatars']]);
                Z([[7], [3, 'item']]);
                Z([3, 'm4']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_92 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_92 = true;
        var x = ['./mainAsy/a/n.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_92_1();
            var lS2 = _mz(z, 'i', ['overDialog', -1, 'showClose', -1, 'bind:close', 0, 'contentClass', 1, 'highLightClass', 1, 'id', 2, 'wrapClass', 3], [], e, s, gg);
            var aT2 = _v();
            _(lS2, aT2);
            var tU2 = function (bW2, eV2, oX2, gg) {
                var oZ2 = _mz(z, 'a', ['src', 6, 'vClass', 1], [], bW2, eV2, gg);
                _(oX2, oZ2);
                return oX2;
            };
            aT2.wxXCkey = 4;
            _2z(z, 5, tU2, e, s, gg, aT2, 'item', 'index', '');
            _(r, lS2);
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
                g = '$gwx3_XC_92';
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
    $gwx3_XC_92();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/n.wxml'] = [$gwx3_XC_92, './mainAsy/a/n.wxml'];
} else {
    __wxAppCode__['mainAsy/a/n.wxml'] = $gwx3_XC_92('./mainAsy/a/n.wxml');
}
__wxRoute = 'mainAsy/a/n';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/n.js';
define(
    'mainAsy/a/n.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../../c');
        require('../../n/bh/a');
        (0, t.p)({
            p: {
                bizToastData: [
                    3,
                    {},
                    function (e) {
                        if (e) {
                            this.initData(e);
                        }
                    }
                ],
                userNo: [0, '']
            },
            lifetimes: {
                ready: (0, t._)(function () {
                    var that = this;
                    that.t('onConfirmCommonToast');
                    var s = (0, t.k)(that.$currentPage, 'pageProperties.page_sn');
                    var i = s === t.f2.page_sn || s === t.f1.page_sn;
                    return (0, t.f)(
                        that.$showModal({
                            title: '恭喜成为帮卖团长',
                            confirmText: i ? '知道了' : '立即帮卖',
                            showCancel: false,
                            showClose: true,
                            highlightBtn: true,
                            id: 'beHelpSellDialog'
                        }),
                        function (s) {
                            if (s.confirm) {
                                var { ownerInfoList: a } = that;
                                if (i) {
                                    return;
                                }
                                1 === a.length
                                    ? (0, t.O)({
                                          url: t.L.captain,
                                          params: {
                                              user_no: a[0].userNo
                                          }
                                      })
                                    : (0, t.O)({
                                          url: t.L.helpSellActivity
                                      });
                            }
                            that.t('close');
                        }
                    );
                })
            },
            m: {
                initData(t) {
                    var { ownerInfoList: s = [] } = t || {};
                    var i = s.map((e) => e.avatar).slice(0, 4);
                    var a = s.map((e) => e.nickName);
                    var n = {
                        ownerInfoList: s
                    };
                    var r = s.length;
                    var o = s.findIndex((e) => e.userNo === this.userNo);
                    var c = s[-1 === o ? 0 : o].nickName;
                    if (c.length > 10) {
                        c = c.substr(0, 10) + '…';
                    }
                    if (1 === s.length)
                        Object.assign(n, {
                            customA: c,
                            customB: ''
                        });
                    else if (-1 !== o) {
                        var l = a.splice(o, 1);
                        var u = i.splice(o, 1);
                        a.unshift(...l);
                        i.push(...u);
                        Object.assign(n, {
                            customA: c,
                            customB: '等' + r + '个团长'
                        });
                    } else {
                        Object.assign(n, {
                            customA: '以下' + r + '个团长',
                            customB: ''
                        });
                    }
                    this.s(
                        e(
                            e({}, n),
                            {},
                            {
                                nickNames: a.join('、'),
                                avatars: i
                            }
                        )
                    );
                },
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/n.js'
    }
);
require('./mainAsy/a/n.js');
