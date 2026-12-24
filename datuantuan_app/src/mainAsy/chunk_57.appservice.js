$gwx3_XC_55 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_55 || [];
        function gz$gwx3_XC_55_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
                Z([3, 'ak3']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'couponInfo']], [3, 'couponStatus']],
                    [[6], [[7], [3, 'COUPON_STATUS']], [3, 'TO_BE_USED']]
                ]);
                Z([[6], [[7], [3, 'couponInfo']], [3, 'hasCoupon']]);
                Z([[6], [[7], [3, 'couponInfo']], [3, 'isShiJuanBao']]);
                Z([3, 'baj']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'img']]);
                Z([[6], [[6], [[7], [3, 'couponInfo']], [3, 'shijuanbaoInfo']], [3, 'showCountDown']]);
                Z([3, 'bak']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'couponInfo']], [3, 'couponStatus']],
                                [[6], [[7], [3, 'COUPON_STATUS']], [3, 'TO_BE_USED']]
                            ],
                            [[6], [[7], [3, 'couponInfo']], [3, 'hasCoupon']]
                        ],
                        [[6], [[7], [3, 'couponInfo']], [3, 'couponCode']]
                    ],
                    [[6], [[6], [[7], [3, 'couponInfo']], [3, 'shijuanbaoInfo']], [3, 'showCountDown']]
                ]);
                Z([3, 'rk']);
                Z([[6], [[6], [[7], [3, 'couponInfo']], [3, 'shijuanbaoInfo']], [3, 'expireAt']]);
                Z([3, 'kd']);
                Z([3, 'tip']);
                Z([3, 'bao']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'couponInfo']], [3, 'qrCode']],
                    [[6], [[7], [3, 'couponInfo']], [3, 'isKttCode']]
                ]);
                Z([3, 'baq']);
                Z(z[7]);
                Z(z[8]);
                Z([3, 'jn']);
                Z([[6], [[7], [3, 'couponInfo']], [3, 'qrCode']]);
                Z(z[22]);
                Z(z[22]);
                Z([3, 'bar']);
                Z([[6], [[7], [3, 'couponInfo']], [3, 'numberVoucher']]);
                Z([[6], [[7], [3, 'couponInfo']], [3, 'couponCode']]);
                Z(z[27]);
                Z([[6], [[7], [3, 'couponInfo']], [3, 'expireTimeStr']]);
                Z(z[29]);
                Z(z[29]);
                Z(z[15]);
                Z(z[18]);
                Z(z[7]);
                Z(z[8]);
                Z(z[27]);
                Z(z[15]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_55 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_55 = true;
        var x = ['./mainAsy/a/cg.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['tip'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_55_1();
            var b = x[0] + ':tip';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/cg.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_55_1();
            var oVP = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var xWP = _n('v');
            _rz(z, xWP, 'class', 2, e, s, gg);
            var oXP = _v();
            _(xWP, oXP);
            if (_oz(z, 3, e, s, gg)) {
                oXP.wxVkey = 1;
                var fYP = _v();
                _(oXP, fYP);
                if (_oz(z, 4, e, s, gg)) {
                    fYP.wxVkey = 1;
                    var cZP = _v();
                    _(fYP, cZP);
                    if (_oz(z, 5, e, s, gg)) {
                        cZP.wxVkey = 1;
                        var h1P = _n('v');
                        _rz(z, h1P, 'class', 6, e, s, gg);
                        var c3P = _mz(z, 'j', ['mode', 7, 'src', 1], [], e, s, gg);
                        _(h1P, c3P);
                        var o2P = _v();
                        _(h1P, o2P);
                        if (_oz(z, 9, e, s, gg)) {
                            o2P.wxVkey = 1;
                            var o4P = _n('v');
                            _rz(z, o4P, 'class', 10, e, s, gg);
                            var l5P = _v();
                            _(o4P, l5P);
                            if (_oz(z, 11, e, s, gg)) {
                                l5P.wxVkey = 1;
                                var a6P = _mz(z, 'cx', ['bind:end', 12, 'endTime', 1, 'externalClass', 2], [], e, s, gg);
                                _(l5P, a6P);
                            }
                            var t7P = _v();
                            _(o4P, t7P);
                            var e8P = _oz(z, 15, e, s, gg);
                            var b9P = _gd(x[0], e8P, e_, d_);
                            if (b9P) {
                                var o0P = {};
                                var cur_globalf = gg.f;
                                t7P.wxXCkey = 3;
                                b9P(o0P, o0P, t7P, gg);
                                gg.f = cur_globalf;
                            } else {
                                _w(e8P, x[0], 1, 911);
                            }
                            l5P.wxXCkey = 1;
                            l5P.wxXCkey = 3;
                            _(o2P, o4P);
                        } else {
                            o2P.wxVkey = 2;
                        }
                        o2P.wxXCkey = 1;
                        o2P.wxXCkey = 3;
                        _(cZP, h1P);
                    } else {
                        cZP.wxVkey = 2;
                        var xAQ = _n('v');
                        _rz(z, xAQ, 'class', 16, e, s, gg);
                        var oBQ = _v();
                        _(xAQ, oBQ);
                        if (_oz(z, 17, e, s, gg)) {
                            oBQ.wxVkey = 1;
                        }
                        var fCQ = _n('v');
                        _rz(z, fCQ, 'class', 18, e, s, gg);
                        var cDQ = _mz(z, 'j', ['mode', 19, 'src', 1], [], e, s, gg);
                        _(fCQ, cDQ);
                        var hEQ = _n('v');
                        _rz(z, hEQ, 'class', 21, e, s, gg);
                        var oFQ = _v();
                        _(hEQ, oFQ);
                        if (_oz(z, 22, e, s, gg)) {
                            oFQ.wxVkey = 1;
                            var aJQ = _v();
                            _(oFQ, aJQ);
                            if (_oz(z, 23, e, s, gg)) {
                                aJQ.wxVkey = 1;
                                var tKQ = _mz(z, 'a', ['src', 24, 'vClass', 1], [], e, s, gg);
                                _(aJQ, tKQ);
                            }
                            aJQ.wxXCkey = 1;
                            aJQ.wxXCkey = 3;
                        }
                        var cGQ = _v();
                        _(hEQ, cGQ);
                        if (_oz(z, 26, e, s, gg)) {
                            cGQ.wxVkey = 1;
                        }
                        var oHQ = _v();
                        _(hEQ, oHQ);
                        if (_oz(z, 27, e, s, gg)) {
                            oHQ.wxVkey = 1;
                        }
                        var lIQ = _v();
                        _(hEQ, lIQ);
                        if (_oz(z, 28, e, s, gg)) {
                            lIQ.wxVkey = 1;
                            var eLQ = _v();
                            _(lIQ, eLQ);
                            if (_oz(z, 29, e, s, gg)) {
                                eLQ.wxVkey = 1;
                            }
                            eLQ.wxXCkey = 1;
                        } else if (_oz(z, 30, e, s, gg)) {
                            lIQ.wxVkey = 2;
                            var bMQ = _v();
                            _(lIQ, bMQ);
                            if (_oz(z, 31, e, s, gg)) {
                                bMQ.wxVkey = 1;
                            }
                            bMQ.wxXCkey = 1;
                        } else {
                            lIQ.wxVkey = 3;
                        }
                        oFQ.wxXCkey = 1;
                        oFQ.wxXCkey = 3;
                        cGQ.wxXCkey = 1;
                        oHQ.wxXCkey = 1;
                        lIQ.wxXCkey = 1;
                        _(fCQ, hEQ);
                        var oNQ = _v();
                        _(fCQ, oNQ);
                        var xOQ = _oz(z, 32, e, s, gg);
                        var oPQ = _gd(x[0], xOQ, e_, d_);
                        if (oPQ) {
                            var fQQ = {};
                            var cur_globalf = gg.f;
                            oNQ.wxXCkey = 3;
                            oPQ(fQQ, fQQ, oNQ, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(xOQ, x[0], 1, 2687);
                        }
                        _(xAQ, fCQ);
                        oBQ.wxXCkey = 1;
                        _(cZP, xAQ);
                    }
                    cZP.wxXCkey = 1;
                    cZP.wxXCkey = 3;
                    cZP.wxXCkey = 3;
                }
                fYP.wxXCkey = 1;
                fYP.wxXCkey = 3;
            } else {
                oXP.wxVkey = 2;
                var cRQ = _n('v');
                _rz(z, cRQ, 'class', 33, e, s, gg);
                var oTQ = _mz(z, 'j', ['mode', 34, 'src', 1], [], e, s, gg);
                _(cRQ, oTQ);
                var hSQ = _v();
                _(cRQ, hSQ);
                if (_oz(z, 36, e, s, gg)) {
                    hSQ.wxVkey = 1;
                }
                hSQ.wxXCkey = 1;
                _(oXP, cRQ);
            }
            oXP.wxXCkey = 1;
            oXP.wxXCkey = 3;
            oXP.wxXCkey = 3;
            _(oVP, xWP);
            _(r, oVP);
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
                g = '$gwx3_XC_55';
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
    $gwx3_XC_55();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cg.wxml'] = [$gwx3_XC_55, './mainAsy/a/cg.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cg.wxml'] = $gwx3_XC_55('./mainAsy/a/cg.wxml');
}
__wxRoute = 'mainAsy/a/cg';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cg.js';
define(
    'mainAsy/a/cg.js',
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

        var o = require('../../c');
        (0, o.p)({
            p: {
                couponInfo: [3, {}],
                goodsInfo: [3, {}]
            },
            componentId: o.al.localLifeCouponDialog,
            d: {
                COUPON_STATUS_DESC: o.fz,
                COUPON_STATUS: o.ex
            },
            lifetimes: {
                attached() {
                    this.rj = (0, o.t)(this.rj, 1000);
                }
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                handleCopy(e) {
                    var { code: t } = (0, o.g)(e);
                    var { couponCode: a } = this.couponInfo || {};
                    var i = t || a;
                    if (i) {
                        (0, o.P)({
                            data: i
                        });
                    }
                },
                rj() {
                    this.t('shijuanbaoRefresh');
                },
                rk() {
                    this.t('shijuanbaoTimeEnd');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cg.js'
    }
);
require('./mainAsy/a/cg.js');
