$gwx6_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_12 || [];
        function gz$gwx6_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'nav-item']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1;
        }
        function gz$gwx6_XC_12_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'afK']);
                Z([3, 'ai7']);
                Z([[6], [[7], [3, 'organizer']], [3, 'avatar']]);
                Z([[7], [3, 'audienceCountTip']]);
                Z([
                    [2, '!'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isSubscribed']],
                        [
                            [2, '?:'],
                            [[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']],
                            [
                                [2, '==='],
                                [[7], [3, 'lockSubStatusVal']],
                                [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                            ],
                            [1, true]
                        ]
                    ]
                ]);
                Z([3, 'subscribeLive']);
                Z([3, 'ai9']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/9806']]]);
                Z([3, 'dn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_12 = true;
        var x = ['./packageA/$/co.wxml', './packageA/$/dp.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_12_1();
            var cMY = _n('slot');
            _rz(z, cMY, 'name', 0, e, s, gg);
            _(r, cMY);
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
            var z = gz$gwx6_XC_12_2();
            var lOY = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var eRY = _n('a');
            _rz(z, eRY, 'src', 2, e, s, gg);
            _(lOY, eRY);
            var aPY = _v();
            _(lOY, aPY);
            if (_oz(z, 3, e, s, gg)) {
                aPY.wxVkey = 1;
            }
            var tQY = _v();
            _(lOY, tQY);
            if (_oz(z, 4, e, s, gg)) {
                tQY.wxVkey = 1;
                var bSY = _mz(z, 'v', ['catch:tap', 5, 'class', 1], [], e, s, gg);
                var oTY = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                _(bSY, oTY);
                _(tQY, bSY);
            }
            aPY.wxXCkey = 1;
            tQY.wxXCkey = 1;
            tQY.wxXCkey = 3;
            _(r, lOY);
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
                g = '$gwx6_XC_12';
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
    $gwx6_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/co.wxml'] = [$gwx6_XC_12, './packageA/$/co.wxml'];
} else {
    __wxAppCode__['packageA/$/co.wxml'] = $gwx6_XC_12('./packageA/$/co.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/dp.wxml'] = [$gwx6_XC_12, './packageA/$/dp.wxml'];
} else {
    __wxAppCode__['packageA/$/dp.wxml'] = $gwx6_XC_12('./packageA/$/dp.wxml');
}
__wxRoute = 'packageA/$/co';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/co.js';
define(
    'packageA/$/co.js',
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
            options: {
                multipleSlots: true
            },
            b: [e.Z],
            p: {
                enableNavBack: [2, false],
                enableNavHome: [2, false],
                customeHome: [2, false]
            },
            d: {},
            lifetimes: {
                attached() {
                    this.aeX();
                }
            },
            pageLifetimes: {
                show() {
                    this.aeX();
                }
            },
            m: {
                aeX() {
                    var e = getCurrentPages().length > 1;
                    if (e) {
                        this.s({
                            enableNavBack: e
                        });
                    } else {
                        this.s({
                            enableNavHome: true
                        });
                    }
                },
                aeY() {
                    (0, e.dy)();
                },
                aeZ() {
                    if (this.customeHome) {
                        this.t('onHome');
                    } else {
                        (0, e.dz)({
                            url: e.L.index
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/co.js'
    }
);
require('./packageA/$/co.js');
__wxRoute = 'packageA/$/dp';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/dp.js';
define(
    'packageA/$/dp.js',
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

        var e = require('../../@babel/runtime/w');
        var r = require('../../c');
        var a = require('ld');
        var i = require('jp');
        (0, r.p)({
            b: [r.v],
            p: {
                organizer: [3, {}],
                audienceCountTip: [0, ''],
                isSubscribed: [2, false],
                track: [3, {}]
            },
            d: {
                userAvatar: '',
                userName: '',
                $gray: {
                    locationSubscribeMessage: false
                }
            },
            m: {
                subscribeLive() {
                    this.t('subscribeLive');
                },
                afK() {
                    var that = this;
                    var { organizer: t, track: u = {} } = this;
                    var { userNo: c } = t || {};
                    if (c) {
                        (0, a.n)({
                            url: r.L.captain,
                            params: {
                                user_no: c
                            },
                            requireParams: ['user_no']
                        });
                        if (u.captainAvatar) {
                            this.$click({
                                page_el_sn: u.captainAvatar
                            });
                        }
                        this.$addNextShowCallback(
                            (0, r._)(function () {
                                return (0, r.f)(
                                    that
                                        .$baseRequest(
                                            e(
                                                e({}, i.p),
                                                {},
                                                {
                                                    data: {
                                                        userNo: that.organizer.userNo
                                                    }
                                                }
                                            )
                                        )
                                        .catch(r.e),
                                    function (e) {
                                        var { result: r = {} } = e || {};
                                        var { subscribed: a } = r;
                                        that.t('changeSubscribed', {
                                            isSubscribed: a
                                        });
                                    }
                                );
                            })
                        );
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/$/dp.js'
    }
);
require('./packageA/$/dp.js');
