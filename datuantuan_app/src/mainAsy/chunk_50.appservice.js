$gwx3_XC_48 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_48 || [];
        function gz$gwx3_XC_48_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
                Z([3, 'byi']);
                Z([3, 'wx/85a8']);
                Z([3, 'byo']);
                Z([[7], [3, 'mobileDes']]);
                Z([3, 'wx/3d40']);
                Z([[7], [3, 'afterSaleMobileDes']]);
                Z(z[6]);
                Z([3, 'goToPhoneNumberAuthentication']);
                Z([3, 'wx/4976']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_48 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_48 = true;
        var x = ['./mainAsy/a/c3/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_48_1();
            var oPN = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var cQN = _n('v');
            _rz(z, cQN, 'class', 2, e, s, gg);
            var oRN = _n('a');
            _rz(z, oRN, 'src', 3, e, s, gg);
            _(cQN, oRN);
            var lSN = _n('v');
            _rz(z, lSN, 'class', 4, e, s, gg);
            var aTN = _v();
            _(lSN, aTN);
            if (_oz(z, 5, e, s, gg)) {
                aTN.wxVkey = 1;
                var eVN = _n('a');
                _rz(z, eVN, 'src', 6, e, s, gg);
                _(aTN, eVN);
            }
            var tUN = _v();
            _(lSN, tUN);
            if (_oz(z, 7, e, s, gg)) {
                tUN.wxVkey = 1;
                var bWN = _n('a');
                _rz(z, bWN, 'src', 8, e, s, gg);
                _(tUN, bWN);
            }
            aTN.wxXCkey = 1;
            aTN.wxXCkey = 3;
            tUN.wxXCkey = 1;
            tUN.wxXCkey = 3;
            _(cQN, lSN);
            var oXN = _mz(z, 'a', ['bindtap', 9, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(cQN, oXN);
            _(oPN, cQN);
            _(r, oPN);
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
                g = '$gwx3_XC_48';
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
    $gwx3_XC_48();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/c3/a.wxml'] = [$gwx3_XC_48, './mainAsy/a/c3/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/c3/a.wxml'] = $gwx3_XC_48('./mainAsy/a/c3/a.wxml');
}
__wxRoute = 'mainAsy/a/c3/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/c3/a.js';
define(
    'mainAsy/a/c3/a.js',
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
        (0, e.p)({
            p: {
                bizToastData: [3, {}]
            },
            d: {
                afterSaleMobileDes: '',
                afterSaleMobileId: '',
                mobileDes: '',
                mobileId: ''
            },
            lifetimes: {
                attached() {
                    this.t('onConfirmCommonToast');
                    var { bizToastData: e } = this;
                    var { afterSaleMobileDes: a, afterSaleMobileId: t, mobileDes: i, mobileId: l } = e;
                    this.s({
                        afterSaleMobileDes: a,
                        afterSaleMobileId: t,
                        mobileDes: i,
                        mobileId: l
                    });
                }
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                goToPhoneNumberAuthentication() {
                    var { afterSaleMobileDes: a, afterSaleMobileId: t, mobileDes: i, mobileId: l } = this;
                    this.handleClose();
                    (0, e.O)({
                        url: e.L.phoneNumberAuthentication,
                        params: {
                            after_sale_mobile_des: a,
                            after_sale_mobile_id: t,
                            after_tel_authentication: t ? 1 : 0,
                            mobile_des: i,
                            mobile_id: l,
                            contact_tel_authentication: l ? 1 : 0
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/c3/a.js'
    }
);
require('./mainAsy/a/c3/a.js');
