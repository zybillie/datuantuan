$gwx15_XC_49 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_49 || [];
        function gz$gwx15_XC_49_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '快团团']);
                Z([[7], [3, 'qualificationList']]);
                Z([3, 'item']);
                Z([3, 'previewAuthPicture']);
                Z([[7], [3, 'item']]);
                Z([3, 'aspectFit']);
                Z(z[5]);
                Z([3, 'fh6']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_49_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_49 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_49 = true;
        var x = ['./packageOther/pages/authorizationDocument/authorizationDocument.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_49_1();
            var oXFB = _n('r');
            _rz(z, oXFB, 'style', 0, e, s, gg);
            var xYFB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oXFB, xYFB);
            var oZFB = _v();
            _(oXFB, oZFB);
            var f1FB = function (h3FB, c2FB, o4FB, gg) {
                var o6FB = _mz(z, 'a', ['bind:tap', 4, 'data-url', 1, 'mode', 2, 'src', 3, 'vClass', 4], [], h3FB, c2FB, gg);
                _(o4FB, o6FB);
                return o4FB;
            };
            oZFB.wxXCkey = 4;
            _2z(z, 2, f1FB, e, s, gg, oZFB, 'item', 'index', 'item');
            var l7FB = _n('t');
            _(oXFB, l7FB);
            _(r, oXFB);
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
                g = '$gwx15_XC_49';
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
    $gwx15_XC_49();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/authorizationDocument/authorizationDocument.wxml'] = [$gwx15_XC_49, './packageOther/pages/authorizationDocument/authorizationDocument.wxml'];
} else {
    __wxAppCode__['packageOther/pages/authorizationDocument/authorizationDocument.wxml'] = $gwx15_XC_49('./packageOther/pages/authorizationDocument/authorizationDocument.wxml');
}
__wxRoute = 'packageOther/pages/authorizationDocument/authorizationDocument';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/authorizationDocument/authorizationDocument.js';
define(
    'packageOther/pages/authorizationDocument/authorizationDocument.js',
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

        var i = require('../../../@babel/runtime/w');
        var t = require('../../$/a5');
        var e = require('../../c');
        var a = require('../../../c');
        (0, t.p)({
            pageProperties: e.c,
            data: {
                collectionActivityNo: '',
                qualificationList: [],
                nickName: ''
            },
            onLoad() {
                var { collection_activity_no: i, nick_name: t } = this.$query;
                this.setData({
                    collectionActivityNo: i,
                    nickName: t
                });
                this.queryCaptainPromiseDoc();
            },
            queryCaptainPromiseDoc() {
                var { collectionActivityNo: t } = this;
                (0, a.i)();
                this.$baseRequest(
                    i(
                        i({}, e.q),
                        {},
                        {
                            data: {
                                activity_no: t
                            }
                        }
                    )
                )
                    .then((i) => {
                        (0, a.j)();
                        var { qualificationList: t } = (i || {}).result;
                        this.setData({
                            qualificationList: t
                        });
                    })
                    .catch((i) => {
                        (0, a.j)();
                        this.$showToast({
                            title: i.errorMsg
                        });
                    });
            },
            previewAuthPicture(i) {
                var { url: t = [] } = (0, a.g)(i);
                var { qualificationList: e } = this;
                if (e.length > 0) {
                    uni.previewImage({
                        current: t,
                        urls: e
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/authorizationDocument/authorizationDocument.js'
    }
);
require('./packageOther/pages/authorizationDocument/authorizationDocument.js');
