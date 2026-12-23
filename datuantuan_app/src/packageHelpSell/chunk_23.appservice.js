$gwx19_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_16 || [];
        function gz$gwx19_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '?:'],
                    [[7], [3, 'useListStyle']],
                    [1, 'emy'],
                    [1, 'common-style']
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'levelMap']], [3, 'total']],
                            [[6], [[7], [3, 'levelMap']], [3, 'quality']]
                        ],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'levelMap']], [3, 'total']],
                            [[6], [[7], [3, 'levelMap']], [3, 'speed']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'levelMap']], [3, 'total']],
                        [[6], [[7], [3, 'levelMap']], [3, 'afterSale']]
                    ]
                ]);
                Z([3, 'ahc']);
                Z([3, 'quality']);
                Z([[7], [3, 'onlyLook']]);
                Z([[6], [[7], [3, 'levelMap']], [3, 'quality']]);
                Z(z[2]);
                Z([3, 'speed']);
                Z(z[4]);
                Z([[6], [[7], [3, 'levelMap']], [3, 'speed']]);
                Z(z[2]);
                Z([3, 'afterSale']);
                Z(z[4]);
                Z([[6], [[7], [3, 'levelMap']], [3, 'afterSale']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyLook']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'useListStyle']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyLook']]
                    ],
                    [[7], [3, 'inputText']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyLook']]
                    ],
                    [[6], [[7], [3, 'imageList']], [3, 'length']]
                ]);
                Z([3, 'amw']);
                Z([3, '添加材料']);
                Z([3, 'handleAddImage']);
                Z([3, 'handleDeleteImage']);
                Z([3, 'handleImageChange']);
                Z([
                    [2, '!'],
                    [[7], [3, 'onlyLook']]
                ]);
                Z([3, 'bq']);
                Z([1, 3]);
                Z([
                    [2, '||'],
                    [[7], [3, 'imageList']],
                    [[4], [[5]]]
                ]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'dtf']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'useListStyle']],
                    [1, 118],
                    [1, 176]
                ]);
                Z(z[29]);
                Z([[7], [3, 'MAX_IMG_NUM']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showAddDetailTip']],
                        [
                            [2, '<='],
                            [[6], [[7], [3, 'levelMap']], [3, 'total']],
                            [1, 2]
                        ]
                    ],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'levelMap']], [3, 'total']],
                        [1, 0]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_16 = true;
        var x = ['./packageHelpSell/c/p/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_16_1();
            var c9Q = _n('v');
            _rz(z, c9Q, 'class', 0, e, s, gg);
            var o0Q = _v();
            _(c9Q, o0Q);
            if (_oz(z, 1, e, s, gg)) {
                o0Q.wxVkey = 1;
                var eDR = _mz(z, 'ef', ['bind:onValueChange', 2, 'data-key', 1, 'onlyLook', 2, 'value', 3], [], e, s, gg);
                _(o0Q, eDR);
                var bER = _mz(z, 'ef', ['bind:onValueChange', 6, 'data-key', 1, 'onlyLook', 2, 'value', 3], [], e, s, gg);
                _(o0Q, bER);
                var oFR = _mz(z, 'ef', ['bind:onValueChange', 10, 'data-key', 1, 'onlyLook', 2, 'value', 3], [], e, s, gg);
                _(o0Q, oFR);
            }
            var lAR = _v();
            _(c9Q, lAR);
            if (_oz(z, 14, e, s, gg)) {
                lAR.wxVkey = 1;
            }
            var aBR = _v();
            _(c9Q, aBR);
            if (_oz(z, 15, e, s, gg)) {
                aBR.wxVkey = 1;
            }
            var tCR = _v();
            _(c9Q, tCR);
            if (_oz(z, 16, e, s, gg)) {
                tCR.wxVkey = 1;
                var xGR = _n('v');
                _rz(z, xGR, 'class', 17, e, s, gg);
                var fIR = _mz(
                    z,
                    'ee',
                    [
                        'addTitle',
                        18,
                        'bind:addImage',
                        1,
                        'bind:deleteGallery',
                        2,
                        'bind:onGalleryUrlChange',
                        3,
                        'canEdit',
                        4,
                        'closeClass',
                        5,
                        'countOneLine',
                        6,
                        'galleryUrl',
                        7,
                        'grap',
                        8,
                        'imgClass',
                        9,
                        'itemClass',
                        10,
                        'itemHeight',
                        11,
                        'itemWidth',
                        12,
                        'length',
                        13
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(xGR, fIR);
                var oHR = _v();
                _(xGR, oHR);
                if (_oz(z, 32, e, s, gg)) {
                    oHR.wxVkey = 1;
                }
                oHR.wxXCkey = 1;
                _(tCR, xGR);
            }
            o0Q.wxXCkey = 1;
            o0Q.wxXCkey = 3;
            lAR.wxXCkey = 1;
            aBR.wxXCkey = 1;
            tCR.wxXCkey = 1;
            tCR.wxXCkey = 3;
            _(r, c9Q);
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
                g = '$gwx19_XC_16';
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
    $gwx19_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/p/a.wxml'] = [$gwx19_XC_16, './packageHelpSell/c/p/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/p/a.wxml'] = $gwx19_XC_16('./packageHelpSell/c/p/a.wxml');
}
__wxRoute = 'packageHelpSell/c/p/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/p/a.js';
define(
    'packageHelpSell/c/p/a.js',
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
            p: {
                levelMap: [
                    3,
                    {},
                    function (a) {
                        var { inputText: t, imageList: e } = this;
                        if (a.total <= 2 && a.total > 0 && !e.length && !t) {
                            this.s({
                                showAddDetailTip: true
                            });
                        }
                    }
                ],
                imageList: [
                    4,
                    [],
                    function (a) {
                        if (a.length) {
                            this.af7();
                        }
                    }
                ],
                inputText: [0, ''],
                useListStyle: Boolean,
                fromCard: Boolean,
                trackingData: [3, {}],
                onlyLook: [2, false]
            },
            d: {
                MAX_IMG_NUM: 3,
                COMMENT_PHRASES: a.fe
            },
            m: {
                ahc(t) {
                    var { trackingData: e } = this;
                    if (e.detailStarEle) {
                        this.$click({
                            page_el_sn: e.detailStarEle
                        });
                    }
                    var i = t.detail;
                    var l = (0, a.g)(t, 'key');
                    this.t('onLevelChange', {
                        key: l,
                        value: i
                    });
                },
                af7() {
                    var { showAddDetailTip: a } = this;
                    if (a) {
                        this.s({
                            showAddDetailTip: false
                        });
                    }
                },
                ahd() {
                    var { trackingData: a } = this;
                    if (a.inputEle) {
                        this.$click({
                            page_el_sn: a.inputEle
                        });
                    }
                },
                ahe(t) {
                    var { value: e, append: i, log: l } = (0, a.g)(t);
                    if (l) {
                        this.$click({
                            page_el_sn: l
                        });
                    }
                    var { inputText: n = '' } = this;
                    if (i) {
                        e = n + (n.trim() ? '，' : '') + e;
                    }
                    this.af7();
                    this.t('onTextChange', {
                        value: e
                    });
                },
                handleAddImage() {
                    var { trackingData: a } = this;
                    if (a.uploadMediaEle) {
                        this.$click({
                            page_el_sn: a.uploadMediaEle
                        });
                    }
                    this.t('onAddImage');
                },
                handleImageChange(t) {
                    var { galleryUrl: e } = (0, a.g)(t);
                    this.t('onImageChange', {
                        imageList: e
                    });
                },
                handleDeleteImage(t) {
                    var { index: e } = (0, a.g)(t);
                    this.t('onDeleteImage', {
                        index: e
                    });
                },
                handleFocus() {
                    this.t('onFocusContent');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/p/a.js'
    }
);
require('./packageHelpSell/c/p/a.js');
