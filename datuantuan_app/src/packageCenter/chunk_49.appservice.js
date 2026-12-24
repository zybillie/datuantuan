$gwx8_XC_54 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_54 || [];
        function gz$gwx8_XC_54_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_54_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_54_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_54_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'ready']]);
                Z([3, 'handleCancel']);
                Z([3, 'inner']);
                Z([3, 'erk']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'inviterAvatar']]);
                Z([3, 'h']);
                Z([3, 'aspectFit']);
                Z([3, 'bn/c3a959']);
                Z([3, 'ern']);
                Z(z[4]);
                Z([[7], [3, 'selfAvatarUrl']]);
                Z(z[6]);
                Z([[7], [3, 'showSuccess']]);
                Z([3, 'Dh']);
                Z(z[14]);
                Z([[7], [3, 'inviterNickname']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_54_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_54_1;
        }
        function gz$gwx8_XC_54_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_54_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_54_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_54_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
                Z([3, 'aspectFit']);
                Z([3, 'bn/b6b844']);
                Z([3, 'apm']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_54_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_54_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_54 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_54 = true;
        var x = ['./packageCenter/pages/captain/r/a.wxml', './packageCenter/pages/captain/s/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_54_1();
            var fK3B = _v();
            _(r, fK3B);
            if (_oz(z, 0, e, s, gg)) {
                fK3B.wxVkey = 1;
                var hM3B = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 1, 'closeType', 1], [], e, s, gg);
                var oN3B = _n('v');
                _rz(z, oN3B, 'class', 3, e, s, gg);
                var cO3B = _mz(z, 'a', ['mode', 4, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oN3B, cO3B);
                var oP3B = _mz(z, 'a', ['mode', 7, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oN3B, oP3B);
                var lQ3B = _mz(z, 'a', ['mode', 10, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oN3B, lQ3B);
                _(hM3B, oN3B);
                _(fK3B, hM3B);
            }
            var cL3B = _v();
            _(r, cL3B);
            if (_oz(z, 13, e, s, gg)) {
                cL3B.wxVkey = 1;
                var aR3B = _mz(z, 'wo', ['bind:close', 14, 'bind:confirm', 1, 'nickname', 2], [], e, s, gg);
                _(cL3B, aR3B);
            }
            fK3B.wxXCkey = 1;
            fK3B.wxXCkey = 3;
            cL3B.wxXCkey = 1;
            cL3B.wxXCkey = 3;
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_54_2();
            var eT3B = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var bU3B = _mz(z, 'a', ['mode', 2, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(eT3B, bU3B);
            _(r, eT3B);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx8_XC_54';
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
    $gwx8_XC_54();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/r/a.wxml'] = [$gwx8_XC_54, './packageCenter/pages/captain/r/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/r/a.wxml'] = $gwx8_XC_54('./packageCenter/pages/captain/r/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/s/a.wxml'] = [$gwx8_XC_54, './packageCenter/pages/captain/s/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/s/a.wxml'] = $gwx8_XC_54('./packageCenter/pages/captain/s/a.wxml');
}
__wxRoute = 'packageCenter/pages/captain/r/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/captain/r/a.js';
define(
    'packageCenter/pages/captain/r/a.js',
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

        var t = require('../../../../@babel/runtime/w');
        var e = require('../../../../c');
        var i = require('../../../$/ko');
        var a = {
            url: i.S + '/accept_migration_bind',
            convertToCamel: true,
            convertRequestToSnake: true
        };
        var s = {
            url: i.S + '/query_migration_bind_invite_info',
            convertToCamel: true,
            convertRequestToSnake: true
        };
        (0, e.p)({
            p: {
                ticket: [0, '']
            },
            d: {
                ready: false,
                showSuccess: false,
                inviterAvatar: '',
                inviterNickname: '',
                selfAvatarUrl: ''
            },
            submitting: false,
            isDetached: false,
            lifetimes: {
                attached() {
                    this.Dg();
                },
                detached() {
                    this.isDetached = true;
                }
            },
            m: {
                Dg: (0, e._)(function () {
                    var that = this;
                    var { ticket: a } = that;
                    if (a) {
                        return (0, e.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, s),
                                        {},
                                        {
                                            data: {
                                                ticket: a
                                            }
                                        }
                                    )
                                )
                                .catch(e.e),
                            function (t) {
                                if (!that.isDetached) {
                                    if (null == t ? void 0 : t.result) {
                                        var { status: e, bindMsg: a, originInfo: s, targetInfo: n } = t.result;
                                        1 !== e
                                            ? ('number' == typeof e &&
                                                  e >= 2 &&
                                                  e <= 5 &&
                                                  a &&
                                                  that.$showToast({
                                                      title: a
                                                  }),
                                              that.t('close'))
                                            : that.s({
                                                  ready: true,
                                                  inviterAvatar: (null == s ? void 0 : s.avatar) || '',
                                                  inviterNickname: (null == s ? void 0 : s.nickName) || '',
                                                  selfAvatarUrl: (null == n ? void 0 : n.avatar) || ''
                                              });
                                    } else {
                                        that.t('close');
                                    }
                                }
                            }
                        );
                    }
                    that.t('close');
                }),
                handleCancel() {
                    this.t('close');
                },
                handleConfirm: (0, e._)(function () {
                    var that = this;
                    var { ticket: s } = that;
                    if (s && !that.submitting) {
                        that.submitting = true;
                        return (0, e.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, a),
                                        {},
                                        {
                                            data: {
                                                ticket: s
                                            }
                                        }
                                    )
                                )
                                .catch(e.e),
                            function (t) {
                                that.submitting = false;
                                that.isDetached ||
                                    (t &&
                                        that.s({
                                            ready: false,
                                            showSuccess: true
                                        }));
                            }
                        );
                    }
                }),
                Dh() {
                    this.s({
                        showSuccess: false
                    });
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/captain/r/a.js'
    }
);
require('./packageCenter/pages/captain/r/a.js');
__wxRoute = 'packageCenter/pages/captain/s/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/captain/s/a.js';
define(
    'packageCenter/pages/captain/s/a.js',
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

        (0, require('../../../../c').p)({
            p: {
                nickname: [0, '']
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                handleConfirm() {
                    this.t('confirm');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/captain/s/a.js'
    }
);
require('./packageCenter/pages/captain/s/a.js');
