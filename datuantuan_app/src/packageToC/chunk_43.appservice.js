$gwx14_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_38 || [];
        function gz$gwx14_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, 'g4d']);
                Z([[6], [[7], [3, 'tracking']], [3, 'serachArea']]);
                Z([3, 'handleSearch']);
                Z([3, 'ar4 a9d']);
                Z([[7], [3, 'focus']]);
                Z(z[1]);
                Z([3, '搜索商品名']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([[6], [[7], [3, 'searchHistoryList']], [3, 'length']]);
                Z([3, 'clearSearchHistory']);
                Z([3, 'wx/7640']);
                Z([3, 'dnk']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_38 = true;
        var x = ['./packageToC/pages/localLivingSearch/localLivingSearch.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_38_1();
            var cD4B = _n('r');
            _rz(z, cD4B, 'style', 0, e, s, gg);
            var hE4B = _mz(z, 'el', ['hideHeader', -1, 'usePlace', -1, 'useTitleLogo', -1, 'v2', -1, 'showHeader', 1], [], e, s, gg);
            _(cD4B, hE4B);
            var oF4B = _n('v');
            _rz(z, oF4B, 'class', 2, e, s, gg);
            var oH4B = _mz(z, 'e', ['useNew', -1, 'log', 3], [], e, s, gg);
            var lI4B = _mz(
                z,
                'eg',
                ['bind:onSearch', 4, 'exClsSearchClass', 1, 'focus', 2, 'onBlurSearch', 3, 'placeholder', 4, 'placeholderStyle', 5, 'searchValue', 6],
                [],
                e,
                s,
                gg
            );
            _(oH4B, lI4B);
            _(oF4B, oH4B);
            var cG4B = _v();
            _(oF4B, cG4B);
            if (_oz(z, 11, e, s, gg)) {
                cG4B.wxVkey = 1;
                var aJ4B = _mz(z, 'a', ['bindtap', 12, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(cG4B, aJ4B);
            }
            cG4B.wxXCkey = 1;
            cG4B.wxXCkey = 3;
            _(cD4B, oF4B);
            var tK4B = _n('an');
            _rz(z, tK4B, 'id', 15, e, s, gg);
            _(cD4B, tK4B);
            _(r, cD4B);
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
                g = '$gwx14_XC_38';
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
    $gwx14_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/localLivingSearch/localLivingSearch.wxml'] = [$gwx14_XC_38, './packageToC/pages/localLivingSearch/localLivingSearch.wxml'];
} else {
    __wxAppCode__['packageToC/pages/localLivingSearch/localLivingSearch.wxml'] = $gwx14_XC_38('./packageToC/pages/localLivingSearch/localLivingSearch.wxml');
}
__wxRoute = 'packageToC/pages/localLivingSearch/localLivingSearch';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/localLivingSearch/localLivingSearch.js';
define(
    'packageToC/pages/localLivingSearch/localLivingSearch.js',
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

        var e = require('../../$/a5');
        var a = require('../../c');
        var r = require('../../../c');
        var c = {
            serachArea: 8152015,
            searchBtn: 8152016
        };
        (0, e.p)({
            mixins: [a.Y],
            pageProperties: a.Z,
            _overWriteCloudStorageScene: 90,
            data: {
                searchValue: '',
                focus: true,
                tracking: c
            },
            handleSearch(e) {
                var { value: a } = (0, r.g)(e);
                if (a) {
                    (0, r.O)({
                        url: r.L.localLivingSearchResult,
                        params: (0, r.r)({
                            search_value: a
                        })
                    });
                    this.$addNextShowCallback(() => {
                        this.b6(a);
                    });
                    this.$eventChannel.cancel(31);
                    this.$eventChannel.once(31, (e) => {
                        var { value: a } = e;
                        this.setData({
                            searchValue: a,
                            focus: true
                        });
                    });
                    this.$click({
                        page_el_sn: c.searchBtn
                    });
                } else {
                    this.setData({
                        searchValue: a
                    });
                }
            },
            onUnload() {
                this.$eventChannel.cancel(31);
            },
            handleWordSearch(e) {
                this.handleSearch(e);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/localLivingSearch/localLivingSearch.js'
    }
);
require('./packageToC/pages/localLivingSearch/localLivingSearch.js');
