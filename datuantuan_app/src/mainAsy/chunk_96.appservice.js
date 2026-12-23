$gwx3_XC_98 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_98 || [];
        function gz$gwx3_XC_98_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_98_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_98_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_98_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
                Z([3, 'uq']);
                Z([[7], [3, 'showLatestBindUsers']]);
                Z([3, 'userNo']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '>='],
                    [[6], [[6], [[7], [3, 'bizToastData']], [3, 'latestBindUsers']], [3, 'length']],
                    [1, 5]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_98_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_98_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_98 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_98 = true;
        var x = ['./mainAsy/a/u.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_98_1();
            var fE3 = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var cF3 = _n('v');
            _rz(z, cF3, 'class', 2, e, s, gg);
            var oH3 = _v();
            _(cF3, oH3);
            var cI3 = function (lK3, oJ3, aL3, gg) {
                var eN3 = _mz(z, 'j', ['externalClass', 5, 'src', 1], [], lK3, oJ3, gg);
                _(aL3, eN3);
                return aL3;
            };
            oH3.wxXCkey = 4;
            _2z(z, 3, cI3, e, s, gg, oH3, 'item', 'index', 'userNo');
            var hG3 = _v();
            _(cF3, hG3);
            if (_oz(z, 7, e, s, gg)) {
                hG3.wxVkey = 1;
            }
            hG3.wxXCkey = 1;
            _(fE3, cF3);
            _(r, fE3);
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
                g = '$gwx3_XC_98';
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
    $gwx3_XC_98();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/u.wxml'] = [$gwx3_XC_98, './mainAsy/a/u.wxml'];
} else {
    __wxAppCode__['mainAsy/a/u.wxml'] = $gwx3_XC_98('./mainAsy/a/u.wxml');
}
__wxRoute = 'mainAsy/a/u';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/u.js';
define(
    'mainAsy/a/u.js',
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
        (0, e.p)({
            p: {
                bizToastData: [
                    3,
                    {},
                    function (e) {
                        if (void 0 === e) {
                            e = {};
                        }
                        var { latestBindUsers: s = [] } = e;
                        this.s({
                            showLatestBindUsers: [...s].slice(0, 4)
                        });
                    }
                ]
            },
            d: {
                showLatestBindUsers: []
            },
            lifetimes: {
                attached() {
                    this.$impr({
                        page_el_sn: 4552259
                    });
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                tO() {
                    this.$click({
                        page_el_sn: 4552260
                    });
                    if (this.$currentPage && this.$currentPage.pageProperties.page_name === e.bD.page_name) {
                        this.t('close');
                        return void (0, e.O)({
                            url: e.L.inviteToMakeMoneyV3,
                            params: {
                                is_from_invite_success: 1
                            }
                        });
                    }
                    this.t('close');
                    this.t('onInviteMore');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/u.js'
    }
);
require('./mainAsy/a/u.js');
