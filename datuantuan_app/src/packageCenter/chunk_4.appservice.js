$gwx8_XC_44 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_44 || [];
        function gz$gwx8_XC_44_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'maskBgColor']]);
                Z([[7], [3, 'show']]);
                Z([3, 'uw']);
                Z([3, 'body']);
                Z([[7], [3, 'backgroundImgList']]);
                Z([3, 'index']);
                Z([3, 'nY']);
                Z([3, 'uz']);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'index']]);
                Z([3, 'aspectFill']);
                Z(z[9]);
                Z([3, 'u0']);
                Z([3, '40']);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectImgIndex']],
                    [[7], [3, 'index']]
                ]);
                Z(z[14]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_44 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_44 = true;
        var x = ['./packageCenter/$/cc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_44_1();
            var fM1B = _mz(z, 'p', ['bind:close', 0, 'maskBgColor', 1, 'show', 1], [], e, s, gg);
            var cN1B = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var hO1B = _v();
            _(cN1B, hO1B);
            var oP1B = function (oR1B, cQ1B, lS1B, gg) {
                var tU1B = _mz(z, 'v', ['bind:tap', 7, 'class', 1, 'data-img-src', 2, 'data-index', 3], [], oR1B, cQ1B, gg);
                var eV1B = _mz(z, 'a', ['mode', 11, 'src', 1, 'vClass', 2], [], oR1B, cQ1B, gg);
                _(tU1B, eV1B);
                var bW1B = _mz(z, 'm', ['useWhiteTheme', -1, 'height', 14, 'select', 1, 'width', 2], [], oR1B, cQ1B, gg);
                _(tU1B, bW1B);
                _(lS1B, tU1B);
                return lS1B;
            };
            hO1B.wxXCkey = 4;
            _2z(z, 5, oP1B, e, s, gg, hO1B, 'item', 'index', 'index');
            _(fM1B, cN1B);
            _(r, fM1B);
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
                g = '$gwx8_XC_44';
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
    $gwx8_XC_44();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/cc.wxml'] = [$gwx8_XC_44, './packageCenter/$/cc.wxml'];
} else {
    __wxAppCode__['packageCenter/$/cc.wxml'] = $gwx8_XC_44('./packageCenter/$/cc.wxml');
}
__wxRoute = 'packageCenter/$/cc';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/cc.js';
define(
    'packageCenter/$/cc.js',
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
        require('../../n/bh/a');
        var e = require('gt');
        var s = (0, t.u)('wx/66b2');
        (0, t.p)({
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            var { backgroundImgList: e, value: s } = this;
                            var r = e.findIndex((t) => t === s);
                            this.preImg = s;
                            if (r >= 0) {
                                this.s({
                                    selectImgIndex: r
                                });
                            } else {
                                this.s({
                                    selectImgIndex: null
                                });
                            }
                        }
                    }
                ],
                imgList: [
                    4,
                    [],
                    function (t) {
                        this.nX(t);
                    }
                ],
                title: [0, ''],
                maskBgColor: [0, 'rgba(0, 0, 0, .5)'],
                backgroundType: [1, 1],
                mallTheme: [1, e.M.NONE],
                value: [0, '']
            },
            d: {
                MALL_THEME_TYPE: e.M,
                defaultBgUrl: s,
                selectImgIndex: null,
                selectImgUrl: '',
                backgroundImgList: [],
                customerBgNum: 0
            },
            m: {
                nX(t) {
                    var s = 0;
                    var r = [];
                    (t || []).forEach((t) => {
                        var { url: e, type: i } = t;
                        r.push(e);
                        if (2 === i) {
                            s += 1;
                        }
                    });
                    var { mallTheme: i } = this;
                    this.s({
                        backgroundImgList: i === e.M.NONE ? r : [],
                        customerBgNum: s
                    });
                },
                nY(t) {
                    var { imgSrc: e, index: s } = t.currentTarget.dataset;
                    this.s({
                        selectImgIndex: s,
                        selectImgUrl: e
                    });
                    this.t('chooseBackground', {
                        bgUrl: e
                    });
                },
                chooseImg() {
                    (0, t.bH)(1, {
                        isRect: false,
                        onSizeChange: (t) => {
                            var [{ url: e }] = t;
                            if (e) {
                                var { backgroundImgList: s, customerBgNum: r } = this;
                                r ? (s[0] = e) : s.unshift(e);
                                this.s({
                                    backgroundImgList: s,
                                    selectImgIndex: 0,
                                    selectImgUrl: e,
                                    customerBgNum: r + 1
                                });
                                this.t('chooseBackground', {
                                    bgUrl: e
                                });
                            }
                        }
                    });
                },
                _nZ() {
                    if (this.preImg) {
                        this.t('submit', {
                            bgUrl: this.preImg,
                            mallTheme: this.mallTheme
                        });
                    }
                    this.t('close');
                },
                close() {
                    this._nZ();
                },
                cancel() {
                    this._nZ();
                },
                submit() {
                    var { selectImgUrl: e } = this;
                    e
                        ? this.t('submit', {
                              bgUrl: e
                          })
                        : (0, t.h)({
                              title: '请选择背景图片',
                              icon: 'none'
                          });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/cc.js'
    }
);
require('./packageCenter/$/cc.js');
