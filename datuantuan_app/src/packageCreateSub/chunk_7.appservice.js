$gwx11_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_15 || [];
        function gz$gwx11_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'momentsResourceList']],
                    [[6], [[7], [3, 'momentsResourceList']], [3, 'length']]
                ]);
                Z([[7], [3, 'momentsResourceList']]);
                Z([3, '*this']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isFeedsItemDetail']],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'isFeedsItemDetail']]
                        ],
                        [
                            [2, '<'],
                            [[7], [3, 'index']],
                            [1, 9]
                        ]
                    ]
                ]);
                Z([3, 'handlePreviewImg']);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    [3, 'eeb '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'momentsResourceList']], [3, 'length']],
                            [1, 1]
                        ],
                        [1, 'eed'],
                        [1, 'eec']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 0]
                ]);
                Z([3, 'aspectFill']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'momentsResourceList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, 388],
                    [1, 282]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'momentsResourceList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, 'eed'],
                    [1, 'uz']
                ]);
                Z(z[8]);
                Z(z[9]);
                Z([[6], [[7], [3, 'item']], [3, 'coverUrl']]);
                Z(z[11]);
                Z([3, 'wx/e98b']);
                Z([3, 'ea']);
                Z([[7], [3, 'showMediaPreviewer']]);
                Z([3, 'setDataBooleanChange']);
                Z([[7], [3, 'previewIndex']]);
                Z([3, 'showMediaPreviewer']);
                Z([[7], [3, 'momentsImgaes']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_15 = true;
        var x = ['./packageCreateSub/b/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_15_1();
            var e0N = _v();
            _(r, e0N);
            if (_oz(z, 0, e, s, gg)) {
                e0N.wxVkey = 1;
                var oBO = _v();
                _(e0N, oBO);
                var xCO = function (fEO, oDO, cFO, gg) {
                    var oHO = _v();
                    _(cFO, oHO);
                    if (_oz(z, 3, fEO, oDO, gg)) {
                        oHO.wxVkey = 1;
                        var cIO = _mz(z, 'j', ['catchtap', 4, 'data-index', 1, 'externalClass', 2], [], fEO, oDO, gg);
                        var oJO = _v();
                        _(cIO, oJO);
                        if (_oz(z, 7, fEO, oDO, gg)) {
                            oJO.wxVkey = 1;
                            var lKO = _mz(z, 'a', ['mode', 8, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], fEO, oDO, gg);
                            _(oJO, lKO);
                        } else {
                            oJO.wxVkey = 2;
                            var aLO = _mz(z, 'a', ['mode', 12, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], fEO, oDO, gg);
                            _(oJO, aLO);
                            var tMO = _mz(z, 'a', ['src', 16, 'vClass', 1], [], fEO, oDO, gg);
                            _(oJO, tMO);
                        }
                        oJO.wxXCkey = 1;
                        oJO.wxXCkey = 3;
                        oJO.wxXCkey = 3;
                        _(oHO, cIO);
                    }
                    oHO.wxXCkey = 1;
                    oHO.wxXCkey = 3;
                    return cFO;
                };
                oBO.wxXCkey = 4;
                _2z(z, 1, xCO, e, s, gg, oBO, 'item', 'index', '*this');
            }
            var bAO = _v();
            _(r, bAO);
            if (_oz(z, 18, e, s, gg)) {
                bAO.wxVkey = 1;
                var eNO = _mz(z, 'm8', ['enableWXPreview', -1, 'bindclose', 19, 'current', 1, 'data-path', 2, 'sources', 3], [], e, s, gg);
                _(bAO, eNO);
            }
            e0N.wxXCkey = 1;
            e0N.wxXCkey = 3;
            bAO.wxXCkey = 1;
            bAO.wxXCkey = 3;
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
                g = '$gwx11_XC_15';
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
    $gwx11_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/b/b/a.wxml'] = [$gwx11_XC_15, './packageCreateSub/b/b/a.wxml'];
} else {
    __wxAppCode__['packageCreateSub/b/b/a.wxml'] = $gwx11_XC_15('./packageCreateSub/b/b/a.wxml');
}
__wxRoute = 'packageCreateSub/b/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/b/b/a.js';
define(
    'packageCreateSub/b/b/a.js',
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

        var e = require('../../../c');
        (0, e.p)({
            b: [e.a],
            p: {
                momentsResourceList: [4, []],
                isFeedsItemDetail: [2, false],
                index: [1, 0],
                showSelect: [2, false],
                selectedMap: [3, {}]
            },
            d: {
                showMediaPreviewer: false,
                momentsImgaes: [],
                previewIndex: 0
            },
            m: {
                handlePreviewImg(t) {
                    var { index: i } = (0, e.g)(t);
                    var { momentsResourceList: r } = this;
                    this.t('handlePreview');
                    this.s({
                        showMediaPreviewer: true,
                        previewIndex: i,
                        momentsImgaes: r.map((e) => {
                            var { url: t, type: i, coverUrl: r } = e;
                            return 1 === i
                                ? {
                                      url: t,
                                      type: 'video',
                                      poster: r
                                  }
                                : {
                                      url: t,
                                      type: 'image'
                                  };
                        })
                    });
                },
                handleSelect(t) {
                    var { index: i } = (0, e.g)(t);
                    this.t('handleSelect', {
                        idx: i,
                        index: this.index
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/b/b/a.js'
    }
);
require('./packageCreateSub/b/b/a.js');
