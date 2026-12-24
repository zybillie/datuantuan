$gwx7_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_31 || [];
        function gz$gwx7_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'starInfo']],
                    [[6], [[7], [3, 'starInfo']], [3, 'showChatEntrance']]
                ]);
                Z([3, 'Uj']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'starInfo']], [3, 'chatEntranceCountDown']],
                            [1, 0]
                        ],
                        [1, 'b'],
                        [1, '']
                    ],
                    [3, ' external-class']
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'starInfo']], [3, 'chatEntranceCountDown']],
                    [1, 0]
                ]);
                Z([3, 'handleEnd']);
                Z([[6], [[7], [3, 'starInfo']], [3, 'endTime']]);
                Z([3, 'ge4']);
                Z([[7], [3, 'showConcatStarServiceModal']]);
                Z([3, 'Uk']);
                Z(z[1]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'starInfo']],
                    [[6], [[7], [3, 'starInfo']], [3, 'endTime']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1;
        }
        function gz$gwx7_XC_31_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'confirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'ended']],
                    [1, '联系客服'],
                    [1, '我知道了']
                ]);
                Z([3, 'lt']);
                Z([3, 'h1o']);
                Z([3, 'iv']);
                Z([[7], [3, 'ended']]);
                Z([3, 'end']);
                Z([[7], [3, 'endTime']]);
                Z([3, 'kd']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_31 = true;
        var x = ['./packageToB/a/i/a.wxml', './packageToB/a/i/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_31_1();
            var a0DB = _v();
            _(r, a0DB);
            if (_oz(z, 0, e, s, gg)) {
                a0DB.wxVkey = 1;
                var eBEB = _mz(z, 'v', ['catch:tap', 1, 'class', 1], [], e, s, gg);
                var bCEB = _v();
                _(eBEB, bCEB);
                if (_oz(z, 3, e, s, gg)) {
                    bCEB.wxVkey = 1;
                    var oDEB = _mz(z, 'cx', ['bind:end', 4, 'endTime', 1, 'externalClass', 2], [], e, s, gg);
                    _(bCEB, oDEB);
                }
                bCEB.wxXCkey = 1;
                bCEB.wxXCkey = 3;
                _(a0DB, eBEB);
            }
            var tAEB = _v();
            _(r, tAEB);
            if (_oz(z, 7, e, s, gg)) {
                tAEB.wxVkey = 1;
                var xEEB = _mz(z, 'to', ['bind:close', 8, 'bind:concatService', 1, 'endTime', 2], [], e, s, gg);
                _(tAEB, xEEB);
            }
            a0DB.wxXCkey = 1;
            a0DB.wxXCkey = 3;
            tAEB.wxXCkey = 1;
            tAEB.wxXCkey = 3;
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
            var z = gz$gwx7_XC_31_2();
            var fGEB = _mz(z, 'i', ['showClose', -1, 'bind:close', 0, 'bind:confirm', 1, 'confirmText', 1, 'contentClass', 2, 'wrapClass', 3], [], e, s, gg);
            var cHEB = _n('v');
            _rz(z, cHEB, 'class', 5, e, s, gg);
            var hIEB = _v();
            _(cHEB, hIEB);
            if (_oz(z, 6, e, s, gg)) {
                hIEB.wxVkey = 1;
            } else {
                hIEB.wxVkey = 2;
                var oJEB = _mz(z, 'cx', ['bind:end', 7, 'endTime', 1, 'externalClass', 2], [], e, s, gg);
                _(hIEB, oJEB);
            }
            hIEB.wxXCkey = 1;
            hIEB.wxXCkey = 3;
            _(fGEB, cHEB);
            _(r, fGEB);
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
                g = '$gwx7_XC_31';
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
    $gwx7_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/i/a.wxml'] = [$gwx7_XC_31, './packageToB/a/i/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/i/a.wxml'] = $gwx7_XC_31('./packageToB/a/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/i/b/a.wxml'] = [$gwx7_XC_31, './packageToB/a/i/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/i/b/a.wxml'] = $gwx7_XC_31('./packageToB/a/i/b/a.wxml');
}
__wxRoute = 'packageToB/a/i/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/a/i/a.js';
define(
    'packageToB/a/i/a.js',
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

        var a = require('../../../c');
        (0, a.p)({
            externalClasses: ['external-class'],
            p: {
                starInfo: [3, {}],
                parentOrderSn: [0, '']
            },
            d: {
                showConcatStarServiceModal: false
            },
            m: {
                Uj() {
                    var { starInfo: t, parentOrderSn: r } = this;
                    if ((null == t ? void 0 : t.chatEntranceCountDown) > 0) {
                        this.s({
                            showConcatStarServiceModal: true
                        });
                    } else {
                        if (r) {
                            (0, a.fL)('kttchat_chat_detail', {
                                direct_manual: 1,
                                star_parent_order_no: r,
                                star_sub_order_no: r
                            });
                        }
                    }
                },
                Uk() {
                    this.s({
                        showConcatStarServiceModal: false
                    });
                },
                handleEnd() {
                    this.t('end');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/a/i/a.js'
    }
);
require('./packageToB/a/i/a.js');
__wxRoute = 'packageToB/a/i/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/a/i/b/a.js';
define(
    'packageToB/a/i/b/a.js',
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
                endTime: [1]
            },
            d: {
                ended: false
            },
            m: {
                confirm() {
                    if (this.ended) {
                        this.t('concatService');
                    }
                    this.close();
                },
                close() {
                    this.t('close');
                },
                end() {
                    this.s({
                        ended: true
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/a/i/b/a.js'
    }
);
require('./packageToB/a/i/b/a.js');
