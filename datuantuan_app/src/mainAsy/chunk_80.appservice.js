$gwx3_XC_81 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_81 || [];
        function gz$gwx3_XC_81_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_81_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_81_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_81_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'richTextData']], [3, 'showClose']],
                    [1, 'act'],
                    [1, '']
                ]);
                Z([3, 'vU']);
                Z([3, 'gm']);
                Z([[6], [[7], [3, 'richTextData']], [3, 'title']]);
                Z([[6], [[6], [[7], [3, 'richTextData']], [3, 'title']], [3, 'icon']]);
                Z([3, 'bx3']);
                Z(z[5]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_81_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_81_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_81 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_81 = true;
        var x = ['./mainAsy/a/cz/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_81_1();
            var oRZ = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var cSZ = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var oTZ = _v();
            _(cSZ, oTZ);
            if (_oz(z, 4, e, s, gg)) {
                oTZ.wxVkey = 1;
                var lUZ = _v();
                _(oTZ, lUZ);
                if (_oz(z, 5, e, s, gg)) {
                    lUZ.wxVkey = 1;
                    var aVZ = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 6, 'src', 1], [], e, s, gg);
                    _(lUZ, aVZ);
                }
                lUZ.wxXCkey = 1;
                lUZ.wxXCkey = 3;
            }
            oTZ.wxXCkey = 1;
            oTZ.wxXCkey = 3;
            _(oRZ, cSZ);
            _(r, oRZ);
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
                g = '$gwx3_XC_81';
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
    $gwx3_XC_81();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cz/a.wxml'] = [$gwx3_XC_81, './mainAsy/a/cz/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cz/a.wxml'] = $gwx3_XC_81('./mainAsy/a/cz/a.wxml');
}
__wxRoute = 'mainAsy/a/cz/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cz/a.js';
define(
    'mainAsy/a/cz/a.js',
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

        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        function e(t, e) {
            return a(
                a({}, t),
                {},
                {
                    paragraphs: t.paragraphs.map((t, i) =>
                        t.map((t, r) =>
                            a(
                                a({}, t),
                                {},
                                {
                                    text: e(t.text, {
                                        source: 'paragraph',
                                        paraIndex: i,
                                        segIndex: r
                                    })
                                }
                            )
                        )
                    )
                }
            );
        }
        (0, t.p)({
            p: {
                bizToastData: [3, {}],
                bizToastName: [0, '']
            },
            d: {
                visible: false,
                richTextData: {},
                firstTime: '',
                changeType: 1
            },
            lifetimes: {
                attached() {
                    this.queryData();
                    this.t('onConfirmCommonToast');
                }
            },
            m: {
                queryData: (0, t._)(function () {
                    var that = this;
                    var { bizToastName: i, bizToastData: r } = that;
                    var l = null == r ? void 0 : r.firstTime;
                    var n = null == r ? void 0 : r.changeType;
                    var s = null == r ? void 0 : r.ddlDate;
                    var o = null == r ? void 0 : r.increNum;
                    return (0, t.G)(
                        (0, t.o)(function () {
                            return (0, t.f)((0, t.bg)().getConfig(), function (t) {
                                var { richTextData: r = {}, richTextData2: c = {}, multiMallUpgradeToastText: u = {}, complaintIncreaseToastText: p = {} } = t || {};
                                var T = null;
                                'multiMallUpgradeToast' === i && s
                                    ? (T = e(u, (a) => a.replaceAll('{{ddlDate}}', s)))
                                    : 'captainCertificationChangeToast' === i && l
                                    ? (T = e(2 === n ? c : r, (a) => a.replaceAll('{{firstTime}}', l)))
                                    : 'complaintIncreaseToast' === i && o && (T = e(p, (a) => a.replaceAll('{{violationCount}}', o >= 100 ? '99+' : o)));
                                if (T) {
                                    that.s({
                                        richTextData: T,
                                        visible: true
                                    });
                                }
                            });
                        }, t.q)
                    );
                }),
                handleClose() {
                    this.s({
                        visible: false
                    });
                    this.t('close');
                },
                vU() {
                    var { richTextData: a } = this;
                    this.handleClose();
                    if (a.jumpUrl) {
                        (0, t.O)({
                            url: a.jumpUrl
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cz/a.js'
    }
);
require('./mainAsy/a/cz/a.js');
