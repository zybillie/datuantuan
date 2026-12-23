$gwx7_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_3 || [];
        function gz$gwx7_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团购分类设置']);
                Z([3, 'd5x']);
                Z([3, 'eb2']);
                Z([3, 'handleRadioCheck']);
                Z([3, 'bre']);
                Z([1, 1]);
                Z([3, 'att']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/bcbb']]]);
                Z(z[4]);
                Z(z[5]);
                Z([1, 0]);
                Z(z[7]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/19eb']]]);
                Z([[7], [3, 'isAcgCapt']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_3 = true;
        var x = ['./packageToB/pages/setClassOriente/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_3_1();
            var aDI = _n('r');
            _rz(z, aDI, 'style', 0, e, s, gg);
            var tEI = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aDI, tEI);
            var eFI = _n('v');
            _rz(z, eFI, 'class', 2, e, s, gg);
            var oHI = _n('v');
            _rz(z, oHI, 'class', 3, e, s, gg);
            var xII = _mz(z, 'v', ['bind:tap', 4, 'class', 1, 'data-type', 2], [], e, s, gg);
            var oJI = _mz(z, 'g', ['externalClass', 7, 'src', 1], [], e, s, gg);
            _(xII, oJI);
            _(oHI, xII);
            var fKI = _mz(z, 'v', ['bind:tap', 9, 'class', 1, 'data-type', 2], [], e, s, gg);
            var cLI = _mz(z, 'g', ['externalClass', 12, 'src', 1], [], e, s, gg);
            _(fKI, cLI);
            _(oHI, fKI);
            _(eFI, oHI);
            var bGI = _v();
            _(eFI, bGI);
            if (_oz(z, 14, e, s, gg)) {
                bGI.wxVkey = 1;
            }
            bGI.wxXCkey = 1;
            _(aDI, eFI);
            _(r, aDI);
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
                g = '$gwx7_XC_3';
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
    $gwx7_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/setClassOriente/index.wxml'] = [$gwx7_XC_3, './packageToB/pages/setClassOriente/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/setClassOriente/index.wxml'] = $gwx7_XC_3('./packageToB/pages/setClassOriente/index.wxml');
}
__wxRoute = 'packageToB/pages/setClassOriente/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/setClassOriente/index.js';
define(
    'packageToB/pages/setClassOriente/index.js',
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

        var t = require('../../../c');
        var i = require('../../$/a5');
        var n = require('../../c');
        (0, i.p)({
            pageProperties: n.dT,
            data: {
                orientaion: 0,
                originOrientaion: 0,
                isAcgCapt: false
            },
            onLoad() {
                var [{ orientaion: i }, n] = [this, parseInt(this.$query.type)];
                if (n !== i) {
                    this.setData({
                        orientaion: n,
                        originOrientaion: n
                    });
                }
                this.h().then((t) => {
                    this.setData({
                        isAcgCapt: !!t.isAcgCapt
                    });
                });
                (0, t.g2)();
            },
            handleRadioCheck(t) {
                var [{ orientaion: i }, n] = [this, t.currentTarget.dataset.type];
                if (n !== i) {
                    this.setData({
                        orientaion: n
                    });
                }
            },
            submit: (0, t._)(function () {
                var that = this;
                var { orientaion: e, originOrientaion: r } = that;
                return (0, t.o)(
                    function () {
                        return (0, t.d)(
                            function () {
                                if (e !== r) {
                                    return (0, t.f)(
                                        (0, n.dU)({
                                            data: {
                                                sideBarType: e
                                            }
                                        }),
                                        function (t) {
                                            if (!t || !t.success) {
                                                throw new Error('error customized cause by response success = false');
                                            }
                                            that.setData({
                                                orientaion: e,
                                                originOrientaion: e
                                            });
                                        }
                                    );
                                }
                            },
                            function (i) {
                                (0, t.h)({
                                    title: '设置成功',
                                    icon: 'none'
                                });
                                return (0, t.f)((0, t.cP)(1000), function () {
                                    (0, t.dy)();
                                });
                            }
                        );
                    },
                    function () {
                        (0, t.h)({
                            title: '设置失败',
                            icon: 'none'
                        });
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/setClassOriente/index.js'
    }
);
require('./packageToB/pages/setClassOriente/index.js');
