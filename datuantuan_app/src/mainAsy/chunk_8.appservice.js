$gwx3_XC_80 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_80 || [];
        function gz$gwx3_XC_80_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'a52']);
                Z([3, 'a4m']);
                Z([[7], [3, 'fmtCaptainList']]);
                Z([3, 'goToCaptain']);
                Z([3, 'item']);
                Z([[7], [3, 'item']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[7], [3, 'remainAmount']]);
                Z(z[8]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/cddc.png.slim.png']);
                Z([[6], [[7], [3, 'tracking']], [3, 'reSubcribe']]);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_80 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_80 = true;
        var x = ['./mainAsy/a/8.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_80_1();
            var cBZ = _mz(z, 'c', ['showClose', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var hCZ = _n('v');
            _rz(z, hCZ, 'class', 2, e, s, gg);
            var oDZ = _n('v');
            _rz(z, oDZ, 'class', 3, e, s, gg);
            var oFZ = _v();
            _(oDZ, oFZ);
            var lGZ = function (tIZ, aHZ, eJZ, gg) {
                var oLZ = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-item', 2], [], tIZ, aHZ, gg);
                var xMZ = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 8, 'src', 1], [], tIZ, aHZ, gg);
                _(oLZ, xMZ);
                _(eJZ, oLZ);
                return eJZ;
            };
            oFZ.wxXCkey = 4;
            _2z(z, 4, lGZ, e, s, gg, oFZ, 'item', 'index', '');
            var cEZ = _v();
            _(oDZ, cEZ);
            if (_oz(z, 10, e, s, gg)) {
                cEZ.wxVkey = 1;
                var oNZ = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 11, 'src', 1], [], e, s, gg);
                _(cEZ, oNZ);
            }
            cEZ.wxXCkey = 1;
            cEZ.wxXCkey = 3;
            _(hCZ, oDZ);
            var fOZ = _mz(z, 'e', ['useNew', -1, 'log', 13], [], e, s, gg);
            _(hCZ, fOZ);
            _(cBZ, hCZ);
            _(r, cBZ);
            var cPZ = _mz(z, 'bp', ['bind:onSubscribeChange', 14, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(r, cPZ);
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
                g = '$gwx3_XC_80';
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
    $gwx3_XC_80();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/8.wxml'] = [$gwx3_XC_80, './mainAsy/a/8.wxml'];
} else {
    __wxAppCode__['mainAsy/a/8.wxml'] = $gwx3_XC_80('./mainAsy/a/8.wxml');
}
__wxRoute = 'mainAsy/a/8';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/8.js';
define(
    'mainAsy/a/8.js',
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

        var t = require('../../@babel/runtime/w');
        var e = require('../../c');
        require('../../n/bh/a');
        var a = {
            reSubcribe: 8520826,
            detail: 8520832,
            avatar: 8520825
        };
        (0, e.p)({
            p: {
                bizToastData: [
                    4,
                    [],
                    function (t) {
                        (0, e.aE)(t) || this.formatVal(t);
                    }
                ]
            },
            d: {
                remainAmount: 0,
                fmtCaptainList: [],
                tracking: a,
                $gray: {
                    locationSubscribeMessage: false
                }
            },
            m: {
                formatVal(e) {
                    if (void 0 === e) {
                        e = [];
                    }
                    var a = e;
                    var i = 0;
                    if (a.length > 4) {
                        i = e.length - 3;
                        a = e.slice(0, 3);
                    }
                    a = a.map((e) =>
                        t(
                            t({}, e),
                            {},
                            {
                                nickname: (e.nickname || '').length > 4 ? e.nickname.substring(0, 4) : e.nickname
                            }
                        )
                    );
                    this.s({
                        remainAmount: i,
                        fmtCaptainList: a
                    });
                },
                onSubscribeChange() {
                    this.t('close');
                },
                handleSubscribe() {
                    var { $gray: t } = this;
                    if (!t.locationSubscribeMessage) {
                        return this.t('close');
                    }
                    this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
                    if (this.followComponent) {
                        this.followComponent.s({
                            isFollow: true,
                            hasFollow: true
                        });
                        this.followComponent.handleFollow();
                    }
                    this.$click({
                        page_el_sn: a.reSubcribe
                    });
                },
                close() {
                    this.t('close');
                },
                af0() {
                    (0, e.O)({
                        url: e.L.myJoinGroup
                    });
                    this.$click({
                        page_el_sn: a.detail
                    });
                },
                goToCaptain(t) {
                    var { item: i } = (0, e.g)(t);
                    var { ownerUserNo: o } = i;
                    (0, e.O)({
                        url: e.L.captain,
                        params: {
                            user_no: o
                        }
                    });
                    this.$click({
                        page_el_sn: a.avatar
                    });
                }
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/8.js'
    }
);
require('./mainAsy/a/8.js');
