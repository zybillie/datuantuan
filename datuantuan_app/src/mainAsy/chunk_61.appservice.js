$gwx3_XC_60 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_60 || [];
        function gz$gwx3_XC_60_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'inner']);
                Z([[7], [3, 'showClose']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'dialogType']],
                    [[6], [[7], [3, 'DIALOG_TYPE']], [3, 'SUPPLY_GROUP_NOTICE']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'dialogType']],
                    [[6], [[7], [3, 'DIALOG_TYPE']], [3, 'SUBSCRIBE_GUIDE']]
                ]);
                Z([3, 'ba8']);
                Z([3, 'aspectFill']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/eb46.gif']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_60 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_60 = true;
        var x = ['./mainAsy/a/ck.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_60_1();
            var oZR = _mz(z, 'c', ['bind:close', 0, 'canBgClose', 1, 'closeType', 1, 'showClose', 2], [], e, s, gg);
            var c1R = _v();
            _(oZR, c1R);
            if (_oz(z, 4, e, s, gg)) {
                c1R.wxVkey = 1;
            } else if (_oz(z, 5, e, s, gg)) {
                c1R.wxVkey = 2;
                var o2R = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 6, 'mode', 1, 'src', 2], [], e, s, gg);
                _(c1R, o2R);
            }
            c1R.wxXCkey = 1;
            c1R.wxXCkey = 3;
            _(r, oZR);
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
                g = '$gwx3_XC_60';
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
    $gwx3_XC_60();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/ck.wxml'] = [$gwx3_XC_60, './mainAsy/a/ck.wxml'];
} else {
    __wxAppCode__['mainAsy/a/ck.wxml'] = $gwx3_XC_60('./mainAsy/a/ck.wxml');
}
__wxRoute = 'mainAsy/a/ck';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/ck.js';
define(
    'mainAsy/a/ck.js',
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

        var e = require('../../c');
        var s = {
            SUPPLY_GROUP_NOTICE: 0,
            SUBSCRIBE_GUIDE: 1
        };
        (0, e.p)({
            p: {},
            d: {
                DIALOG_TYPE: s,
                dialogType: s.SUPPLY_GROUP_NOTICE,
                showClose: true
            },
            m: {
                vm: function () {
                    var that = this;
                    return (0, e.A)(e.F, function (t) {
                        var { feedsMinaSubAllAuth: o, newGoodsTmpAccept: l } = t;
                        if (o) {
                            if (l) {
                                that.$showToast({
                                    title: '升级成功'
                                }),
                                    that.t('close');
                            } else {
                                that.t('showSubscribeGuide'),
                                    that.$impr({
                                        page_el_sn: e.fH.poster
                                    });
                            }
                        } else {
                            that.s({
                                dialogType: s.SUBSCRIBE_GUIDE
                            });
                            that.$impr({
                                page_el_sn: e.fH.guide
                            });
                        }
                    });
                },
                vn() {
                    this.t('close');
                },
                close() {
                    this.t('close');
                },
                handleContinue() {
                    this.t('showSubscribeGuide');
                    this.$click({
                        page_el_sn: e.fH.guide
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/ck.js'
    }
);
require('./mainAsy/a/ck.js');
