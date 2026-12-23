$gwx8_XC_97 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_97 || [];
        function gz$gwx8_XC_97_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_97_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_97_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_97_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加企业微信']);
                Z([[7], [3, 'weComImgUrl']]);
                Z(z[2]);
                Z([3, 'dbb']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_97_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_97_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_97 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_97 = true;
        var x = ['./packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_97_1();
            var bMVC = _n('r');
            _rz(z, bMVC, 'style', 0, e, s, gg);
            var xOVC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bMVC, xOVC);
            var oNVC = _v();
            _(bMVC, oNVC);
            if (_oz(z, 2, e, s, gg)) {
                oNVC.wxVkey = 1;
                var oPVC = _mz(z, 'a', ['showMenuByLongpress', -1, 'src', 3, 'vClass', 1], [], e, s, gg);
                _(oNVC, oPVC);
            }
            oNVC.wxXCkey = 1;
            oNVC.wxXCkey = 3;
            _(r, bMVC);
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
                g = '$gwx8_XC_97';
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
    $gwx8_XC_97();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.wxml'] = [$gwx8_XC_97, './packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.wxml'] = $gwx8_XC_97('./packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.wxml');
}
__wxRoute = 'packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.js';
define(
    'packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.js',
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
        var r = require('../../$/a5');
        var s = require('../../c');
        var a = require('../../../c');
        (0, r.p)({
            pageProperties: s.cy,
            data: {
                ownerUserNo: '',
                weComImgUrl: ''
            },
            onLoad() {
                this.$baseRequest(
                    e(
                        e({}, s.cz),
                        {},
                        {
                            data: {
                                wx_share_scheme_sn: this.$query._x_wx_scheme_sn
                            }
                        }
                    )
                )
                    .then((e) => {
                        var r;
                        var s;
                        var o = (null === (r = null == e ? void 0 : e.result) || void 0 === r ? void 0 : r.weComImgUrl) || '';
                        var t = (null === (s = null == e ? void 0 : e.result) || void 0 === s ? void 0 : s.ownerUserNo) || '';
                        o
                            ? this.setData({
                                  weComImgUrl: o,
                                  ownerUserNo: t
                              })
                            : (0, a.bk)({
                                  url: a.L.index
                              });
                    })
                    .catch(a.e);
            },
            goCap() {
                if (this.ownerUserNo) {
                    (0, a.O)({
                        url: a.L.captain,
                        params: {
                            user_no: this.ownerUserNo
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.js'
    }
);
require('./packageCenter/pages/promoLinkWorkWechat/promoLinkWorkWechat.js');
