$gwx8_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_38 || [];
        function gz$gwx8_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [[7], [3, 'isGatAuth']],
                        [[7], [3, 'isCreateNew']]
                    ],
                    [1, '实名认证'],
                    [1, '更改实名认证']
                ]);
                Z([3, 'cxq']);
                Z([[7], [3, 'isGatAuth']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'entryAuditStatus']],
                    [[6], [[7], [3, 'RESULT_STATUS']], [3, 'WAIT']]
                ]);
                Z([3, 'wx/d69b.png']);
                Z([3, 'cxr']);
                Z([
                    [2, '==='],
                    [[7], [3, 'entryAuditStatus']],
                    [[6], [[7], [3, 'RESULT_STATUS']], [3, 'PASS']]
                ]);
                Z([3, 'wx/ea7b.png']);
                Z(z[6]);
                Z([
                    [2, '==='],
                    [[7], [3, 'entryAuditStatus']],
                    [[6], [[7], [3, 'RESULT_STATUS']], [3, 'REJECT']]
                ]);
                Z([3, 'wx/19cb.png']);
                Z(z[6]);
                Z([[7], [3, 'isEdit']]);
                Z([[7], [3, 'isCreateNew']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_38 = true;
        var x = ['./packageCenter/pages/authRealNameResult/authRealNameResult.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_38_1();
            var hKXB = _n('r');
            _rz(z, hKXB, 'style', 0, e, s, gg);
            var oLXB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hKXB, oLXB);
            var cMXB = _n('v');
            _rz(z, cMXB, 'class', 2, e, s, gg);
            var oNXB = _v();
            _(cMXB, oNXB);
            if (_oz(z, 3, e, s, gg)) {
                oNXB.wxVkey = 1;
                var aPXB = _v();
                _(oNXB, aPXB);
                if (_oz(z, 4, e, s, gg)) {
                    aPXB.wxVkey = 1;
                    var tQXB = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                    _(aPXB, tQXB);
                } else if (_oz(z, 7, e, s, gg)) {
                    aPXB.wxVkey = 2;
                    var eRXB = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
                    _(aPXB, eRXB);
                } else if (_oz(z, 10, e, s, gg)) {
                    aPXB.wxVkey = 3;
                    var bSXB = _mz(z, 'a', ['src', 11, 'vClass', 1], [], e, s, gg);
                    _(aPXB, bSXB);
                }
                aPXB.wxXCkey = 1;
                aPXB.wxXCkey = 3;
                aPXB.wxXCkey = 3;
                aPXB.wxXCkey = 3;
            } else if (_oz(z, 13, e, s, gg)) {
                oNXB.wxVkey = 2;
            } else {
                oNXB.wxVkey = 3;
            }
            var lOXB = _v();
            _(cMXB, lOXB);
            if (_oz(z, 14, e, s, gg)) {
                lOXB.wxVkey = 1;
            }
            oNXB.wxXCkey = 1;
            oNXB.wxXCkey = 3;
            lOXB.wxXCkey = 1;
            _(hKXB, cMXB);
            _(r, hKXB);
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
                g = '$gwx8_XC_38';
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
    $gwx8_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/authRealNameResult/authRealNameResult.wxml'] = [$gwx8_XC_38, './packageCenter/pages/authRealNameResult/authRealNameResult.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/authRealNameResult/authRealNameResult.wxml'] = $gwx8_XC_38('./packageCenter/pages/authRealNameResult/authRealNameResult.wxml');
}
__wxRoute = 'packageCenter/pages/authRealNameResult/authRealNameResult';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/authRealNameResult/authRealNameResult.js';
define(
    'packageCenter/pages/authRealNameResult/authRealNameResult.js',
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

        Object.defineProperty(exports, '__esModule', {
            value: true
        });
        exports.RESULT_STATUS = void 0;
        var e = require('../../$/a5');
        var t = require('../../../c');
        var s = require('../../c');
        var r = (exports.RESULT_STATUS = {
            WAIT: 0,
            PASS: 1,
            REJECT: 2
        });
        (0, e.p)({
            pageProperties: s.z,
            data: {
                entryAuditStatus: 0,
                isGatAuth: false,
                address: {},
                RESULT_STATUS: r,
                isFromAuthSelect: false
            },
            onLoad() {
                var { entry_audit_status: e, is_create_new: t, is_from_auth_select: s, is_edit: r } = this.$query;
                this.setData({
                    entryAuditStatus: Number(e),
                    isGatAuth: !!e,
                    isCreateNew: !!t,
                    isFromAuthSelect: !!s,
                    isEdit: !!r
                });
            },
            openContact() {
                (0, t.es)();
            },
            handleBack() {
                (0, t.dy)();
            },
            handleAddLicense() {
                (0, t.dz)({
                    url: t.L.authBusinessLicenseList
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/authRealNameResult/authRealNameResult.js'
    }
);
require('./packageCenter/pages/authRealNameResult/authRealNameResult.js');
