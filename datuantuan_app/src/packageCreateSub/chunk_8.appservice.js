$gwx11_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_16 || [];
        function gz$gwx11_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'useWXPreview']]
                ]);
                Z([3, 'gk']);
                Z([
                    [2, '||'],
                    [[7], [3, 'showBack']],
                    [[7], [3, 'showIndex']]
                ]);
                Z([3, 'fo']);
                Z([a, [3, 'height: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
                Z([[7], [3, 'showBack']]);
                Z([[7], [3, 'showIndex']]);
                Z([3, 'header']);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'sources']], [[7], [3, 'current']]], [3, 'type']],
                    [1, 'video']
                ]);
                Z([3, 'close']);
                Z([3, 'touchend']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'disableScroll']],
                    [1, 'move'],
                    [1, '']
                ]);
                Z([3, 'touchstart']);
                Z([3, 'aspectFit']);
                Z([[6], [[6], [[7], [3, 'sources']], [[7], [3, 'current']]], [3, 'url']]);
                Z([3, 'm4']);
                Z([3, 'footer']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_16 = true;
        var x = ['./packageCreateSub/b/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_16_1();
            var oPO = _v();
            _(r, oPO);
            if (_oz(z, 0, e, s, gg)) {
                oPO.wxVkey = 1;
                var xQO = _n('v');
                _rz(z, xQO, 'class', 1, e, s, gg);
                var oRO = _v();
                _(xQO, oRO);
                if (_oz(z, 2, e, s, gg)) {
                    oRO.wxVkey = 1;
                    var cTO = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                    var hUO = _v();
                    _(cTO, hUO);
                    if (_oz(z, 5, e, s, gg)) {
                        hUO.wxVkey = 1;
                    }
                    var oVO = _v();
                    _(cTO, oVO);
                    if (_oz(z, 6, e, s, gg)) {
                        oVO.wxVkey = 1;
                    }
                    hUO.wxXCkey = 1;
                    oVO.wxXCkey = 1;
                    _(oRO, cTO);
                }
                var cWO = _n('slot');
                _rz(z, cWO, 'name', 7, e, s, gg);
                _(xQO, cWO);
                var fSO = _v();
                _(xQO, fSO);
                if (_oz(z, 8, e, s, gg)) {
                    fSO.wxVkey = 1;
                    var oXO = _mz(z, 'a', ['bindtap', 9, 'catchtouchend', 1, 'catchtouchmove', 2, 'catchtouchstart', 3, 'mode', 4, 'src', 5, 'vClass', 6], [], e, s, gg);
                    _(fSO, oXO);
                } else {
                    fSO.wxVkey = 2;
                }
                var lYO = _n('slot');
                _rz(z, lYO, 'name', 16, e, s, gg);
                _(xQO, lYO);
                oRO.wxXCkey = 1;
                fSO.wxXCkey = 1;
                fSO.wxXCkey = 3;
                _(oPO, xQO);
            }
            oPO.wxXCkey = 1;
            oPO.wxXCkey = 3;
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
                g = '$gwx11_XC_16';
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
    $gwx11_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/b/c/a.wxml'] = [$gwx11_XC_16, './packageCreateSub/b/c/a.wxml'];
} else {
    __wxAppCode__['packageCreateSub/b/c/a.wxml'] = $gwx11_XC_16('./packageCreateSub/b/c/a.wxml');
}
__wxRoute = 'packageCreateSub/b/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/b/c/a.js';
define(
    'packageCreateSub/b/c/a.js',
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
        require('../../../n/bh/a');
        (0, e.p)({
            b: [e.Z],
            options: {
                multipleSlots: true
            },
            p: {
                sources: [
                    4,
                    [],
                    function (e) {
                        this.init(e);
                    }
                ],
                enableWXPreview: [2, false],
                current: [1, 0],
                disableScroll: [2, true],
                showBack: [2, true],
                showIndex: [2, true]
            },
            d: {
                useWXPreview: true
            },
            m: {
                init(t) {
                    var { enableWXPreview: s, current: r } = this;
                    if (s) {
                        if (t.some((e) => 'video' === e.type)) {
                            if (t.length <= 50 && (0, e.eY)().canUsePreviewMedia) {
                                e.w.previewMedia({
                                    sources: t,
                                    current: r
                                });
                                this.close();
                            } else {
                                this.s({
                                    useWXPreview: false
                                });
                            }
                        } else {
                            var i = t.map((e) => {
                                var { url: t } = e;
                                return t;
                            });
                            e.w.previewImage({
                                urls: i,
                                current: i[r]
                            });
                            this.close();
                        }
                    } else {
                        this.s({
                            useWXPreview: false
                        });
                    }
                },
                close() {
                    var { current: e } = this;
                    this.t('close', {
                        current: e
                    });
                },
                touchstart(e) {
                    this.startPageX = e.touches[0].pageX;
                },
                touchend() {
                    var { current: e, sources: t } = this;
                    if (void 0 !== this.endPageX) {
                        var s = this.endPageX - this.startPageX;
                        if (Math.abs(s) > 20) {
                            var r = e + (s > 0 ? -1 : 1);
                            r >= t.length ? (r = t.length - 1) : r < 0 && (r = 0);
                            this.s({
                                current: r
                            });
                        }
                        this.startPageX = void 0;
                        this.endPageX = void 0;
                    } else {
                        this.t('close', {
                            current: e
                        });
                    }
                },
                move(e) {
                    this.endPageX = e.touches[0].pageX;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/b/c/a.js'
    }
);
require('./packageCreateSub/b/c/a.js');
