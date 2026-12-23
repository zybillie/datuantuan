$gwx8_XC_50 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_50 || [];
        function gz$gwx8_XC_50_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'hld']);
                Z([[6], [[7], [3, 'captainData']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'info']], [3, 'needSignProtocol']]);
                Z([3, 'hle']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'info']], [3, 'needAuth']],
                    [
                        [2, '!'],
                        [[7], [3, 'phoneNumberAuthed']]
                    ]
                ]);
                Z([3, 'xR']);
                Z([3, 'ali']);
                Z([3, 'display: contents;']);
                Z([[7], [3, 'protocolSelected']]);
                Z([3, 'Db']);
                Z(z[8]);
                Z(z[10]);
                Z([3, 'cl3']);
                Z(z[6]);
                Z(z[7]);
                Z([3, 'hlf']);
                Z(z[9]);
                Z([[7], [3, 'showProtocolTip']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_50 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_50 = true;
        var x = ['./packageCenter/pages/captain/n/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_50_1();
            var oX2B = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var lY2B = _n('v');
            _rz(z, lY2B, 'class', 2, e, s, gg);
            var t12B = _n('a');
            _rz(z, t12B, 'src', 3, e, s, gg);
            _(lY2B, t12B);
            var aZ2B = _v();
            _(lY2B, aZ2B);
            if (_oz(z, 4, e, s, gg)) {
                aZ2B.wxVkey = 1;
                var e22B = _n('v');
                _rz(z, e22B, 'class', 5, e, s, gg);
                var b32B = _v();
                _(e22B, b32B);
                if (_oz(z, 6, e, s, gg)) {
                    b32B.wxVkey = 1;
                    var x52B = _mz(z, 'b8', ['inModal', -1, 'bind:getPhoneNumber', 7, 'externalClass', 1, 'style', 2], [], e, s, gg);
                    var o62B = _n('m');
                    _rz(z, o62B, 'select', 10, e, s, gg);
                    _(x52B, o62B);
                    _(b32B, x52B);
                } else {
                    b32B.wxVkey = 2;
                    var f72B = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
                    var c82B = _n('m');
                    _rz(z, c82B, 'select', 13, e, s, gg);
                    _(f72B, c82B);
                    _(b32B, f72B);
                }
                var h92B = _n('v');
                _rz(z, h92B, 'class', 14, e, s, gg);
                var o02B = _v();
                _(h92B, o02B);
                if (_oz(z, 15, e, s, gg)) {
                    o02B.wxVkey = 1;
                    var cA3B = _mz(z, 'b8', ['inModal', -1, 'bind:getPhoneNumber', 16, 'externalClass', 1, 'style', 2], [], e, s, gg);
                    _(o02B, cA3B);
                } else {
                    o02B.wxVkey = 2;
                }
                o02B.wxXCkey = 1;
                o02B.wxXCkey = 3;
                _(e22B, h92B);
                var o42B = _v();
                _(e22B, o42B);
                if (_oz(z, 19, e, s, gg)) {
                    o42B.wxVkey = 1;
                }
                b32B.wxXCkey = 1;
                b32B.wxXCkey = 3;
                b32B.wxXCkey = 3;
                o42B.wxXCkey = 1;
                _(aZ2B, e22B);
            }
            aZ2B.wxXCkey = 1;
            aZ2B.wxXCkey = 3;
            _(oX2B, lY2B);
            _(r, oX2B);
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
                g = '$gwx8_XC_50';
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
    $gwx8_XC_50();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/n/a.wxml'] = [$gwx8_XC_50, './packageCenter/pages/captain/n/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/n/a.wxml'] = $gwx8_XC_50('./packageCenter/pages/captain/n/a.wxml');
}
__wxRoute = 'packageCenter/pages/captain/n/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/captain/n/a.js';
define(
    'packageCenter/pages/captain/n/a.js',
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

        var t = require('../../../../c');
        (0, t.p)({
            b: [t.a4],
            p: {
                captainData: [3, {}],
                info: [3, {}]
            },
            d: {
                protocolSelected: false,
                showProtocolTip: false,
                signSuccess: false,
                displaySitName: '',
                PROTOCOL_NAME: t.cv,
                PROTOCOL_TYPE: t.a6,
                phoneNumberAuthed: false
            },
            lifetimes: {
                attached() {
                    var { siteName: t = '' } = this.info || {};
                    this.s({
                        displaySitName: t.length > 15 ? t.slice(0, 14) + '...' : t
                    });
                }
            },
            m: {
                Db() {
                    this.s({
                        protocolSelected: !this.protocolSelected,
                        showProtocolTip: false
                    });
                },
                rB() {
                    (0, t.a5)(t.a6.ktt_helpsell);
                },
                Dc: (0, t._)(function () {
                    return (0, t.a8)(
                        (0, t.a9)({
                            protocols: [t.a6.ktt_helpsell]
                        })
                    );
                }),
                xR: (0, t._)(function (e) {
                    var that = this;
                    that.K(e, t.ca.IMM);
                    return (0, t.f)(that.F(e), function (t) {
                        if (t) {
                            that.s({
                                phoneNumberAuthed: true
                            });
                            that.Db();
                        }
                    });
                }),
                confirm: (0, t._)(function () {
                    var that = this;
                    var { ticket: o, needSignProtocol: i } = that.info;
                    var { signSuccess: c, protocolSelected: n } = that;
                    var s = i && !c;
                    if (!s || n) {
                        that.$showLoading();
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    return (0, t.d)(
                                        function () {
                                            if (s) {
                                                return (0, t.f)(that.Dc(), function () {
                                                    that.s({
                                                        signSuccess: true
                                                    });
                                                });
                                            }
                                        },
                                        function () {
                                            return (0, t.f)(
                                                that.$baseRequest({
                                                    url: '/api/ktt/user/invite/accpet/site/manager',
                                                    method: 'GET',
                                                    data: {
                                                        ticket: o
                                                    }
                                                }),
                                                function () {
                                                    that.$hideLoading();
                                                    that.$showToast({
                                                        title: '接受成功'
                                                    });
                                                    that.close();
                                                }
                                            );
                                        }
                                    );
                                },
                                function () {
                                    that.$hideLoading();
                                }
                            )
                        );
                    }
                    that.s({
                        showProtocolTip: true
                    });
                }),
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/captain/n/a.js'
    }
);
require('./packageCenter/pages/captain/n/a.js');
