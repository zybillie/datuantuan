$gwx3_XC_51 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_51 || [];
        function gz$gwx3_XC_51_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([[7], [3, 'showGroupCatePanel']]);
                Z([3, '选择分类']);
                Z([3, 'a-3']);
                Z([3, 'body']);
                Z([[7], [3, 'activityCategoryStatList']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([
                    a,
                    [3, 'a-7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '=='],
                            [[7], [3, 'activityCategory']],
                            [[6], [[7], [3, 'item']], [3, 'categoryId']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'categoryId']]);
                Z([[6], [[7], [3, 'item']], [3, 'categoryName']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'noShowNum']]
                ]);
                Z([[7], [3, 'isB']]);
                Z(z[12]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_51 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_51 = true;
        var x = ['./mainAsy/a/cc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_51_1();
            var lYO = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var aZO = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var b3O = _v();
            _(aZO, b3O);
            var o4O = function (o6O, x5O, f7O, gg) {
                var h9O = _mz(z, 'v', ['bind:tap', 7, 'class', 1, 'data-id', 2, 'data-name', 3], [], o6O, x5O, gg);
                var o0O = _v();
                _(h9O, o0O);
                if (_oz(z, 11, o6O, x5O, gg)) {
                    o0O.wxVkey = 1;
                }
                o0O.wxXCkey = 1;
                _(f7O, h9O);
                return f7O;
            };
            b3O.wxXCkey = 2;
            _2z(z, 5, o4O, e, s, gg, b3O, 'item', 'index', 'index');
            var t1O = _v();
            _(aZO, t1O);
            if (_oz(z, 12, e, s, gg)) {
                t1O.wxVkey = 1;
            }
            var e2O = _v();
            _(aZO, e2O);
            if (_oz(z, 13, e, s, gg)) {
                e2O.wxVkey = 1;
                var cAP = _n('t');
                _(e2O, cAP);
            }
            t1O.wxXCkey = 1;
            e2O.wxXCkey = 1;
            e2O.wxXCkey = 3;
            _(lYO, aZO);
            _(r, lYO);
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
                g = '$gwx3_XC_51';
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
    $gwx3_XC_51();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cc.wxml'] = [$gwx3_XC_51, './mainAsy/a/cc.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cc.wxml'] = $gwx3_XC_51('./mainAsy/a/cc.wxml');
}
__wxRoute = 'mainAsy/a/cc';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cc.js';
define(
    'mainAsy/a/cc.js',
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
                showGroupCatePanel: [2, false],
                noShowNum: [2, false],
                activityCategoryStatList: [4, []],
                activityCategory: [1, 0],
                isB: [2, true]
            },
            d: {
                categoryName: '全部分类'
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                handleSelect(e) {
                    var { id: a, name: i } = (0, t.g)(e);
                    this.s({
                        activityCategory: a,
                        categoryName: i
                    });
                    this.handleConfirm();
                },
                handleReset() {
                    this.t('close');
                    this.t('handleSelectCate', {
                        id: -1,
                        name: '全部分类'
                    });
                },
                handleConfirm() {
                    var { activityCategory: t, categoryName: e } = this;
                    this.t('handleSelectCate', {
                        id: t,
                        name: e
                    });
                    this.t('close');
                },
                handleJump2CategoryManage() {
                    (0, t.O)({
                        url: t.L.groupCateShowSetting
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cc.js'
    }
);
require('./mainAsy/a/cc.js');
