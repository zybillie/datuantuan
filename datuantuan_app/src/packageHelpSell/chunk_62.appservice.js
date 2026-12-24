$gwx19_XC_59 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_59 || [];
        function gz$gwx19_XC_59_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_59_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_59_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_59_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '效果预览']);
                Z([[7], [3, 'informChat']]);
                Z([3, 'h']);
                Z([[7], [3, 'avatar']]);
                Z([3, 'ew2']);
                Z(z[3]);
                Z(z[4]);
                Z([3, 'ew3']);
                Z(z[3]);
                Z(z[4]);
                Z(z[3]);
                Z(z[4]);
                Z([[7], [3, 'informNotice']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_59_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_59_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_59 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_59 = true;
        var x = ['./packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_59_1();
            var oBUB = _n('r');
            _rz(z, oBUB, 'style', 0, e, s, gg);
            var fEUB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oBUB, fEUB);
            var xCUB = _v();
            _(oBUB, xCUB);
            if (_oz(z, 2, e, s, gg)) {
                xCUB.wxVkey = 1;
                var cFUB = _mz(z, 'j', ['externalClass', 3, 'src', 1], [], e, s, gg);
                _(xCUB, cFUB);
                var hGUB = _n('v');
                _rz(z, hGUB, 'class', 5, e, s, gg);
                var oHUB = _mz(z, 'j', ['externalClass', 6, 'src', 1], [], e, s, gg);
                _(hGUB, oHUB);
                var cIUB = _n('v');
                _rz(z, cIUB, 'class', 8, e, s, gg);
                var oJUB = _mz(z, 'j', ['externalClass', 9, 'src', 1], [], e, s, gg);
                _(cIUB, oJUB);
                var lKUB = _mz(z, 'j', ['externalClass', 11, 'src', 1], [], e, s, gg);
                _(cIUB, lKUB);
                _(hGUB, cIUB);
                _(xCUB, hGUB);
            }
            var oDUB = _v();
            _(oBUB, oDUB);
            if (_oz(z, 13, e, s, gg)) {
                oDUB.wxVkey = 1;
            }
            var aLUB = _n('t');
            _(oBUB, aLUB);
            xCUB.wxXCkey = 1;
            xCUB.wxXCkey = 3;
            oDUB.wxXCkey = 1;
            _(r, oBUB);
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
                g = '$gwx19_XC_59';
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
    $gwx19_XC_59();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.wxml'] = [
        $gwx19_XC_59,
        './packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.wxml'] = $gwx19_XC_59(
        './packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.js';
define(
    'packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.js',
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

        var t = require('../../../c');
        var a = require('../../c');
        (0, t.f_)({
            pageProperties: a.b9,
            data: {
                informNotice: false,
                informChat: false,
                customMsgContent: '',
                nickName: '',
                avatar: ''
            },
            methods: {
                onLoad() {
                    this.$eventChannel.on(343, (t) => {
                        var { informNotice: a, informChat: e, customMsgContent: n, nickName: o, avatar: i } = t;
                        this.s({
                            informNotice: a,
                            informChat: e,
                            customMsgContent: n,
                            nickName: o,
                            avatar: i
                        });
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.js'
    }
);
require('./packageHelpSell/pages/helpSellerOperationPreview/helpSellerOperationPreview.js');
