$gwx3_XC_79 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_79 || [];
        function gz$gwx3_XC_79_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'vq']);
                Z([[7], [3, 'showProxyListPanel']]);
                Z([3, '切换身份']);
                Z([3, 'bb1']);
                Z([3, 'body']);
                Z([[7], [3, 'proxyList']]);
                Z([3, 'index']);
                Z([3, 'set']);
                Z([3, 'bb3']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'isActive']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_79 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_79 = true;
        var x = ['./mainAsy/a/cy.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_79_1();
            var oZY = _mz(z, 'p', ['bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var c1Y = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var o2Y = _v();
            _(c1Y, o2Y);
            var l3Y = function (t5Y, a4Y, e6Y, gg) {
                var o8Y = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-item', 2], [], t5Y, a4Y, gg);
                var o0Y = _mz(z, 'a', ['src', 10, 'vClass', 1], [], t5Y, a4Y, gg);
                _(o8Y, o0Y);
                var x9Y = _v();
                _(o8Y, x9Y);
                if (_oz(z, 12, t5Y, a4Y, gg)) {
                    x9Y.wxVkey = 1;
                }
                x9Y.wxXCkey = 1;
                _(e6Y, o8Y);
                return e6Y;
            };
            o2Y.wxXCkey = 4;
            _2z(z, 5, l3Y, e, s, gg, o2Y, 'item', 'index', 'index');
            _(oZY, c1Y);
            _(r, oZY);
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
                g = '$gwx3_XC_79';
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
    $gwx3_XC_79();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cy.wxml'] = [$gwx3_XC_79, './mainAsy/a/cy.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cy.wxml'] = $gwx3_XC_79('./mainAsy/a/cy.wxml');
}
__wxRoute = 'mainAsy/a/cy';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cy.js';
define(
    'mainAsy/a/cy.js',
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

        var t = require('../../c');
        (0, t.p)({
            p: {
                showProxyListPanel: [2, false],
                proxyList: [4, []]
            },
            componentId: t.al.proxySwitchPanel,
            d: {},
            m: {
                set(t) {
                    var { item: e } = t.currentTarget.dataset;
                    e.isActive || this.t('set', e);
                },
                vq() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cy.js'
    }
);
require('./mainAsy/a/cy.js');
