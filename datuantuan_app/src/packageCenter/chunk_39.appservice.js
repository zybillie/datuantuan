$gwx8_XC_43 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_43 || [];
        function gz$gwx8_XC_43_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleBubbleChange']);
                Z([3, 'f']);
                Z([[7], [3, 'bubbleList']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '<='],
                        [[6], [[7], [3, 'bubbleList']], [3, 'length']],
                        [1, 5]
                    ],
                    [1, 1000],
                    [1, 0]
                ]);
                Z([3, 'navToDetail']);
                Z([3, 'g']);
                Z([[6], [[7], [3, 'curBubble']], [3, 'avatar']]);
                Z(z[6]);
                Z([3, 'h']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curBubble']], [3, 'type']],
                    [1, 'order']
                ]);
                Z([3, 'wx/275b']);
                Z([3, 'im']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_43 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_43 = true;
        var x = ['./packageCenter/pages/captain/e/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_43_1();
            var aF1B = _mz(z, 'b', ['bindbubbleChange', 0, 'bubbleClass', 1, 'bubbleList', 1, 'turnIntervalTime', 2], [], e, s, gg);
            var tG1B = _mz(z, 'v', ['catchtap', 4, 'class', 1], [], e, s, gg);
            var eH1B = _v();
            _(tG1B, eH1B);
            if (_oz(z, 6, e, s, gg)) {
                eH1B.wxVkey = 1;
                var oJ1B = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                _(eH1B, oJ1B);
            }
            var bI1B = _v();
            _(tG1B, bI1B);
            if (_oz(z, 9, e, s, gg)) {
                bI1B.wxVkey = 1;
                var xK1B = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                _(bI1B, xK1B);
            } else {
                bI1B.wxVkey = 2;
            }
            eH1B.wxXCkey = 1;
            eH1B.wxXCkey = 3;
            bI1B.wxXCkey = 1;
            bI1B.wxXCkey = 3;
            _(aF1B, tG1B);
            _(r, aF1B);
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
                g = '$gwx8_XC_43';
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
    $gwx8_XC_43();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/e/a.wxml'] = [$gwx8_XC_43, './packageCenter/pages/captain/e/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/e/a.wxml'] = $gwx8_XC_43('./packageCenter/pages/captain/e/a.wxml');
}
__wxRoute = 'packageCenter/pages/captain/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/captain/e/a.js';
define(
    'packageCenter/pages/captain/e/a.js',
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

        var a = require('../../../../c');
        require('../../../../n/bh/a');
        (0, a.p)({
            p: {
                bubbleList: [4, []]
            },
            d: {
                curBubble: {
                    activityNo: ''
                }
            },
            m: {
                handleBubbleChange(i) {
                    var { bubbleInfo: t } = (0, a.g)(i);
                    this.s({
                        curBubble: t
                    });
                },
                navToDetail() {
                    var {
                        curBubble: { activityNo: i }
                    } = this;
                    if (i) {
                        (0, a.O)({
                            url: a.L.activity,
                            params: {
                                collection_activity_no: i
                            }
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/captain/e/a.js'
    }
);
require('./packageCenter/pages/captain/e/a.js');
