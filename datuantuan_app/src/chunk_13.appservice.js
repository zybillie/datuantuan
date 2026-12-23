$gwx_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_5 || [];
        function gz$gwx_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1;
        }
        function gz$gwx_XC_5_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_5_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_5_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleTouchEnd']);
                Z([
                    a,
                    [3, 'width: '],
                    [
                        [2, '*'],
                        [
                            [2, '+'],
                            [[7], [3, 'itemWidth']],
                            [[7], [3, 'grap']]
                        ],
                        [[7], [3, 'countOneLine']]
                    ],
                    [3, 'rpx; height: '],
                    [
                        [2, '+'],
                        [
                            [2, '*'],
                            [[7], [3, 'lineCount']],
                            [[7], [3, 'itemHeight']]
                        ],
                        [
                            [2, '*'],
                            [[7], [3, 'grap']],
                            [
                                [2, '-'],
                                [[7], [3, 'lineCount']],
                                [1, 1]
                            ]
                        ]
                    ],
                    [3, 'rpx']
                ]);
                Z([3, 'galleryItem']);
                Z([[7], [3, 'list']]);
                Z([3, 'url']);
                Z([3, 'handleChange']);
                Z([3, 'handleDragStart']);
                Z([
                    a,
                    [3, 'item-class aed '],
                    [
                        [2, '?:'],
                        [
                            [2, '<'],
                            [[7], [3, 'index']],
                            [[7], [3, 'countOneLine']]
                        ],
                        [1, 'aee'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'targetUrl']],
                                [[6], [[7], [3, 'galleryItem']], [3, 'url']]
                            ],
                            [[7], [3, 'draging']]
                        ],
                        [1, 'p0'],
                        [1, '']
                    ]
                ]);
                Z([1, 40]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'galleryItem']], [3, 'url']]);
                Z([3, 'all']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'galleryItem']], [3, 'type']],
                        [[7], [3, 'ADD_TYPE']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'draging']]
                    ]
                ]);
                Z([a, z[1][1], [[7], [3, 'itemWidth']], [3, 'rpx;height: '], [[7], [3, 'itemHeight']], [3, 'rpx;']]);
                Z([[6], [[7], [3, 'galleryItem']], [3, 'x']]);
                Z([[6], [[7], [3, 'galleryItem']], [3, 'y']]);
                Z([[7], [3, 'addBgImg']]);
                Z([[7], [3, 'addTitle']]);
                Z([3, 'addImage']);
                Z([3, 'handleCanNotEditAddClick']);
                Z([3, 'changeImage']);
                Z([3, 'deleteGallery']);
                Z([3, 'previewGalleries']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'canEdit']],
                    [
                        [2, '!'],
                        [[7], [3, 'draging']]
                    ]
                ]);
                Z([3, 'close-class']);
                Z([[7], [3, 'galleryItem']]);
                Z(z[9]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hideAddBtn']],
                    [[7], [3, 'draging']]
                ]);
                Z([3, 'img-class']);
                Z([[7], [3, 'itemBorderRadius']]);
                Z(z[13][4]);
                Z(z[13][2]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ],
                    [[7], [3, 'markInfo']],
                    [1, null]
                ]);
                Z([[7], [3, 'noGrayBg']]);
                Z([[7], [3, 'showAddBtn']]);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_2;
        }
        function gz$gwx_XC_5_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_5_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_5_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'aeg']);
                Z([a, [3, 'width: '], [[7], [3, 'itemWidth']], [3, 'rpx;height: '], [[7], [3, 'itemHeight']], [3, 'rpx']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'data']], [3, 'url']],
                            [
                                [2, '&&'],
                                [[6], [[7], [3, 'data']], [3, 'path']],
                                [
                                    [2, '!'],
                                    [[6], [[7], [3, 'data']], [3, 'finished']]
                                ]
                            ]
                        ]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[7], [3, 'showAddBtn']],
                            [[7], [3, 'canEdit']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hideAddBtn']]
                        ]
                    ]
                ]);
                Z([3, 'addImage']);
                Z([3, 'aei']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'itemBorderRadius']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'border-radius:'],
                            [[7], [3, 'itemBorderRadius']]
                        ],
                        [1, 'rpx']
                    ],
                    [1, '']
                ]);
                Z([[7], [3, 'addBgImg']]);
                Z(z[6]);
                Z([3, 'aej']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'data']], [3, 'url']],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'data']], [3, 'path']],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'data']], [3, 'finished']]
                        ]
                    ]
                ]);
                Z([[6], [[7], [3, 'data']], [3, 'url']]);
                Z([
                    a,
                    [3, 'fs '],
                    [
                        [2, '?:'],
                        [[7], [3, 'noGrayBg']],
                        [1, ''],
                        [1, 'aer']
                    ]
                ]);
                Z([3, 'previewGalleries']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'noProcessUrl']]);
                Z([
                    [2, '*'],
                    [[7], [3, 'itemWidth']],
                    [1, 1.5]
                ]);
                Z(z[10]);
                Z([3, 'aef img-class']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'markInfo']],
                    [[6], [[7], [3, 'markInfo']], [3, 'markId']]
                ]);
                Z(z[1][2]);
                Z([[7], [3, 'markInfo']]);
                Z([[6], [[7], [3, 'data']], [3, 'path']]);
                Z([[7], [3, 'canEdit']]);
                Z([[6], [[7], [3, 'data']], [3, 'hint']]);
                Z([[6], [[6], [[7], [3, 'data']], [3, 'hint']], [3, 'logo']]);
                Z([[6], [[6], [[7], [3, 'data']], [3, 'hint']], [3, 'logoStyle']]);
                Z(z[24]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'data']], [3, 'showChangeHint']],
                    [[7], [3, 'canEdit']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_5 = true;
        var x = ['./e/bw/b.wxml', './e/bx/a.wxml', './e/by/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_5_1();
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
            var z = gz$gwx_XC_5_2();
            var eN3 = _mz(z, 'movable-area', ['bindtouchend', 0, 'style', 1], [], e, s, gg);
            var bO3 = _v();
            _(eN3, bO3);
            var oP3 = function (oR3, xQ3, fS3, gg) {
                var hU3 = _mz(
                    z,
                    'movable-view',
                    ['bindchange', 5, 'bindlongpress', 1, 'class', 2, 'damping', 3, 'data-index', 4, 'data-url', 5, 'direction', 6, 'disabled', 7, 'style', 8, 'x', 9, 'y', 10],
                    [],
                    oR3,
                    xQ3,
                    gg
                );
                var oV3 = _mz(
                    z,
                    'cr',
                    [
                        'noPreview',
                        -1,
                        'addBgImg',
                        16,
                        'addTitle',
                        1,
                        'bind:addImage',
                        2,
                        'bind:canNotEditAddClick',
                        3,
                        'bind:changeImage',
                        4,
                        'bind:deleteGallery',
                        5,
                        'bind:onImgClick',
                        6,
                        'canEdit',
                        7,
                        'closeClass',
                        8,
                        'data',
                        9,
                        'data-index',
                        10,
                        'hideAddBtn',
                        11,
                        'imgClass',
                        12,
                        'itemBorderRadius',
                        13,
                        'itemHeight',
                        14,
                        'itemWidth',
                        15,
                        'markInfo',
                        16,
                        'noGrayBg',
                        17,
                        'showAddBtn',
                        18,
                        'useDefaultUpload',
                        19
                    ],
                    [],
                    oR3,
                    xQ3,
                    gg
                );
                _(hU3, oV3);
                _(fS3, hU3);
                return fS3;
            };
            bO3.wxXCkey = 4;
            _2z(z, 3, oP3, e, s, gg, bO3, 'galleryItem', 'index', 'url');
            _(r, eN3);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx_XC_5_3();
            var oX3 = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var lY3 = _v();
            _(oX3, lY3);
            if (_oz(z, 2, e, s, gg)) {
                lY3.wxVkey = 1;
                var aZ3 = _mz(z, 'v', ['catchtap', 3, 'class', 1, 'style', 2], [], e, s, gg);
                var t13 = _v();
                _(aZ3, t13);
                if (_oz(z, 6, e, s, gg)) {
                    t13.wxVkey = 1;
                    var e23 = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                    _(t13, e23);
                } else {
                    t13.wxVkey = 2;
                }
                t13.wxXCkey = 1;
                t13.wxXCkey = 3;
                _(lY3, aZ3);
            } else if (_oz(z, 9, e, s, gg)) {
                lY3.wxVkey = 2;
                var b33 = _v();
                _(lY3, b33);
                if (_oz(z, 10, e, s, gg)) {
                    b33.wxVkey = 1;
                    var o63 = _n('v');
                    _rz(z, o63, 'class', 11, e, s, gg);
                    var c83 = _mz(z, 'a', ['lazyLoad', -1, 'catchtap', 12, 'mode', 1, 'noProcessUrl', 2, 'resizeWidth', 3, 'src', 4, 'vClass', 5], [], e, s, gg);
                    _(o63, c83);
                    var f73 = _v();
                    _(o63, f73);
                    if (_oz(z, 18, e, s, gg)) {
                        f73.wxVkey = 1;
                        var h93 = _mz(z, 'ch', ['imgWidthRpx', 19, 'markInfo', 1], [], e, s, gg);
                        _(f73, h93);
                    }
                    f73.wxXCkey = 1;
                    f73.wxXCkey = 3;
                    _(b33, o63);
                } else if (_oz(z, 21, e, s, gg)) {
                    b33.wxVkey = 2;
                }
                var o43 = _v();
                _(lY3, o43);
                if (_oz(z, 22, e, s, gg)) {
                    o43.wxVkey = 1;
                }
                var x53 = _v();
                _(lY3, x53);
                if (_oz(z, 23, e, s, gg)) {
                    x53.wxVkey = 1;
                    var o03 = _v();
                    _(x53, o03);
                    if (_oz(z, 24, e, s, gg)) {
                        o03.wxVkey = 1;
                        var cA4 = _mz(z, 'a', ['externalStyle', 25, 'src', 1], [], e, s, gg);
                        _(o03, cA4);
                    }
                    o03.wxXCkey = 1;
                    o03.wxXCkey = 3;
                } else if (_oz(z, 27, e, s, gg)) {
                    x53.wxVkey = 2;
                }
                b33.wxXCkey = 1;
                b33.wxXCkey = 3;
                o43.wxXCkey = 1;
                x53.wxXCkey = 1;
                x53.wxXCkey = 3;
            }
            lY3.wxXCkey = 1;
            lY3.wxXCkey = 3;
            lY3.wxXCkey = 3;
            _(r, oX3);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx_XC_5';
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
    $gwx_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/bw/b.wxml'] = [$gwx_XC_5, './e/bw/b.wxml'];
} else {
    __wxAppCode__['e/bw/b.wxml'] = $gwx_XC_5('./e/bw/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/bx/a.wxml'] = [$gwx_XC_5, './e/bx/a.wxml'];
} else {
    __wxAppCode__['e/bx/a.wxml'] = $gwx_XC_5('./e/bx/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/by/a.wxml'] = [$gwx_XC_5, './e/by/a.wxml'];
} else {
    __wxAppCode__['e/by/a.wxml'] = $gwx_XC_5('./e/by/a.wxml');
}
__wxRoute = 'e/bw/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/bw/b.js';
define(
    'e/bw/b.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../../@babel/runtime/y');
        var r = require('../../c');
        var a = ['markStyle', 'imgWidthRpx'];
        var i = function (e) {
            var r = void 0 === e ? {} : e;
            var { markStyle: i = '', imgWidthRpx: m } = r;
            var l = t(r, a);
            var n = i.split(';').reduce((e, t) => {
                var r = t.split(':').map((e) => e.trim());
                if (2 === r.length) {
                    e[r[0]] = r[1];
                }
                return e;
            }, l || {});
            if (m && 160 !== m) {
                var o = m / 160;
                n.transform = (n.transform || '') + ' scale(' + o + ', ' + o + ')';
            }
            return Object.keys(n).reduce((e, t) => (n[t] ? e + (t + ':') + n[t] + ';' : e), '');
        };
        (0, r.p)({
            p: {
                imgWidthRpx: [1, 184],
                markInfo: [
                    3,
                    {},
                    function () {
                        this.init();
                    }
                ],
                defaultMarkInfo: [3, {}],
                defaultThemeInfo: [3, {}]
            },
            d: {
                markText: '',
                markStyle: ''
            },
            lifetimes: {
                attached() {
                    this.init();
                }
            },
            m: {
                init() {
                    var t;
                    var a;
                    var { imgWidthRpx: m, markInfo: l, defaultMarkInfo: n, defaultThemeInfo: o } = this;
                    var { markType: u, markText: d, defaultText: k, markStyle: f, fontColor: s, bgColor: h, markImg: c } = e(e(e({}, n), o), l);
                    u === r.dW.OFFICIAL
                        ? this.s({
                              markStyle: i({
                                  markStyle: f,
                                  imgWidthRpx: m,
                                  'background-image': c ? 'url(' + (0, r.u)(c) + ')' : ''
                              }),
                              markText: ''
                          })
                        : this.s({
                              markStyle: i({
                                  markStyle: f,
                                  imgWidthRpx: m,
                                  color: s || '',
                                  'background-image': c
                                      ? ((t = c), (a = h), t && a ? 'url("' + t.replace("fill=''", "fill='" + encodeURIComponent(a) + "'") + '")' : 'url("' + t + '")')
                                      : ''
                              }),
                              markText: d || k || ''
                          });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/bw/b.js'
    }
);
require('./e/bw/b.js');
__wxRoute = 'e/bx/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/bx/a.js';
define(
    'e/bx/a.js',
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

        var t = require('../../@babel/runtime/w');
        var i = require('../../c');
        var e = 'add';
        (0, i.p)({
            externalClasses: ['item-class', 'close-class', 'img-class'],
            originList: [],
            p: {
                galleryUrl: [
                    4,
                    [],
                    function (t) {
                        var { length: a, canEdit: n, hideAddBtn: r, countOneLine: s, showAddBtn: l } = this;
                        if (t.length < a && (n || !r || l)) {
                            t = t.concat({
                                type: e
                            });
                        }
                        var d = Math.ceil(t.length / s);
                        this.originList = this.getSortList(t);
                        this.s({
                            lineCount: d,
                            list: (0, i.dB)(this.originList)
                        });
                    }
                ],
                length: [1, 9],
                hideAddBtn: [2, true],
                canEdit: [2, true],
                showAddBtn: [2, false],
                itemHeight: [1, 200],
                itemWidth: [1, 200],
                itemBorderRadius: [1, 0],
                antiOptions: [3, {}],
                grap: [1, 14],
                noPreview: [2, false],
                countOneLine: [1, 3],
                markInfo: [3, {}],
                useDefaultUpload: [2, false],
                isRect: [2, true],
                addTitle: [0, '添加图片'],
                addBgImg: [0, ''],
                noGrayBg: [2, false],
                useOriginal: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.s({
                                sizeType: ['original']
                            });
                        }
                    }
                ],
                needAnti: [2, true]
            },
            d: {
                list: [],
                ADD_TYPE: e,
                lineCount: 1,
                draging: false,
                targetUrl: '',
                lastIndex: 0,
                targetIndex: void 0,
                sizeType: ['original', 'compressed']
            },
            m: {
                getSortList(e, a) {
                    var { keepIndex: n = false } = void 0 === a ? {} : a;
                    var { itemHeight: r, itemWidth: s, grap: l, countOneLine: d } = this;
                    return e.map((e, a) => {
                        var h = Math.ceil((a + 1) % d) || d;
                        var g = Math.ceil((a + 1) / d);
                        return t(
                            t({}, e),
                            {},
                            {
                                index: n ? e.index : a,
                                x: (0, i.I)((h - 1) * (s + l)),
                                y: (0, i.I)((g - 1) * r + Math.max(0, g - 1) * l)
                            }
                        );
                    });
                },
                handleTouchEnd() {
                    if (this.draging) {
                        this.originList = this.getSortList(this.list);
                        this.s({
                            draging: false,
                            targetUrl: '',
                            list: (0, i.dB)(this.originList)
                        });
                        this.t('onGalleryUrlChange', {
                            galleryUrl: (0, i.dB)(this.originList).filter((t) => t.type !== e)
                        });
                    }
                },
                handleDragStart(t) {
                    var { index: e, url: a } = (0, i.g)(t);
                    this.draging ||
                        this.s({
                            targetUrl: a,
                            targetIndex: e,
                            lastIndex: e,
                            draging: true
                        });
                },
                pU() {
                    return this.getSortList(this.list).filter((t) => t.type !== e);
                },
                handleCanNotEditAddClick() {
                    var { showAddBtn: t, canEdit: i } = this;
                    i || !t || this.t('canNotEditAddClick');
                },
                addImage() {
                    var { draging: t, useDefaultUpload: e, length: a, galleryUrl: n, antiOptions: r, isRect: s, showAddBtn: l, canEdit: d, sizeType: h, needAnti: g } = this;
                    if (d || !l) {
                        if (!t) {
                            var o = this.pU();
                            e
                                ? (0, i.bH)(a - n.length, {
                                      anti: g,
                                      isRect: s,
                                      antiOptions: r,
                                      sizeType: h,
                                      onSizeChange: (t) => {
                                          this.t('onGalleryUrlChange', {
                                              galleryUrl: [...o, ...t]
                                          });
                                      }
                                  }).catch(i.e)
                                : this.t('addImage');
                        }
                    } else {
                        this.t('canNotEditAddClick');
                    }
                },
                previewGalleries(t) {
                    var { list: e, noPreview: a } = this;
                    var { index: n } = (0, i.g)(t);
                    var r = e;
                    if (r[n].showChangeHint) {
                        return this.changeImage(t);
                    }
                    if (!a) {
                        var s = r.filter((t) => t.url);
                        i.w.previewImage({
                            current: (0, i.$)(s[n].url),
                            urls: s.map((t) => (0, i.$)(t.url))
                        });
                    }
                    this.t('onImgClick', t.target.dataset);
                },
                changeImage: (0, i._)(function (t) {
                    var that = this;
                    var { useDefaultUpload: a, antiOptions: n, isRect: r, showAddBtn: s, canEdit: l, sizeType: d, needAnti: h } = that;
                    var { index: g } = (0, i.g)(t);
                    if (l || !s) {
                        return (0, i.D)(function () {
                            if (a) {
                                var s = that.pU();
                                return (0, i.f)(
                                    (0, i.bH)(1, {
                                        anti: h,
                                        isRect: r,
                                        antiOptions: n,
                                        sizeType: d
                                    }).catch(i.e),
                                    function (t) {
                                        if ((t = t || []) && t[0]) {
                                            s.splice(g, 1, t[0]);
                                            that.t('onGalleryUrlChange', {
                                                galleryUrl: s
                                            });
                                        }
                                    }
                                );
                            }
                            that.t('changeImage', t.target.dataset);
                        });
                    }
                    that.t('canNotEditAddClick');
                }),
                deleteGallery(t) {
                    var { useDefaultUpload: e, showAddBtn: a, canEdit: n } = this;
                    if (n || !a) {
                        if (e) {
                            var { index: r } = (0, i.g)(t);
                            var s = this.pU();
                            s.splice(r, 1);
                            this.t('onGalleryUrlChange', {
                                galleryUrl: s
                            });
                        } else {
                            this.t('deleteGallery', t.target.dataset);
                        }
                    } else {
                        this.t('canNotEditAddClick');
                    }
                },
                handleChange(a) {
                    var { x: n, y: r, source: s } = (0, i.g)(a);
                    var { draging: l, grap: d, itemWidth: h, itemHeight: g, countOneLine: o, list: c, targetIndex: u, lastIndex: p } = this;
                    if ('touch' === s && l) {
                        var f = Math.floor(((0, i.ab)(n) + h / 2) / (h + d));
                        var v = Math.floor(((0, i.ab)(r) + g / 2) / (g + d));
                        var m = Math.min(v * o + f, c.filter((t) => t.type !== e).length - 1);
                        if (m !== p) {
                            var y = (0, i.dB)(this.originList);
                            if (u !== m) {
                                var U = y.splice(u, 1)[0];
                                y.splice(m, 0, U);
                            }
                            var I = this.getSortList(y, {
                                keepIndex: true
                            });
                            this.s(
                                t(
                                    {
                                        lastIndex: m
                                    },
                                    I.reduce((t, i, e) => (e !== m ? ((t['list[' + e + ']'] = i), t) : ((t['list[' + e + '].url'] = i.url), t)), {})
                                )
                            );
                        }
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/bx/a.js'
    }
);
require('./e/bx/a.js');
__wxRoute = 'e/by/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/by/a.js';
define(
    'e/by/a.js',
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
        (0, t.p)({
            externalClasses: ['close-class', 'img-class'],
            p: {
                data: [3, {}],
                hideAddBtn: [2, true],
                canEdit: [2, true],
                itemHeight: [1, 200],
                itemWidth: [1, 200],
                itemBorderRadius: [1, 0],
                useDefaultUpload: [2, true],
                noPreview: [2, false],
                addTitle: [0, '添加图片'],
                addBgImg: [0, ''],
                markInfo: [3, {}],
                isRect: [2, false],
                bucketTag: [0, 'monica'],
                noProcessUrl: [2, false],
                anti: [2, false],
                antiOptions: [3, {}],
                noGrayBg: [2, false],
                showAddBtn: [2, false]
            },
            d: {},
            m: {
                uploadImg: (0, t._)(function () {
                    var that = this;
                    var { isRect: e, bucketTag: i, anti: s, antiOptions: n } = that;
                    return (0, t.f)(
                        (0, t.bH)(1, {
                            isRect: e,
                            bucketTag: i,
                            anti: s,
                            antiOptions: n
                        }),
                        function (t) {
                            if ((t = t || [{}]) && t.length) {
                                var [{ url: e, filePath: i }] = t;
                                if (e) {
                                    that.t('onImgChange', {
                                        url: e,
                                        filePath: i
                                    });
                                }
                            }
                        }
                    );
                }),
                addImage() {
                    var { useDefaultUpload: t, canEdit: a, showAddBtn: e } = this;
                    a || !e ? a && (t && this.uploadImg(), this.t('addImage')) : this.t('canNotEditAddClick');
                },
                previewGalleries() {
                    var {
                        data: { url: a, showChangeHint: e },
                        noPreview: i
                    } = this;
                    var s = (0, t.$)(a);
                    if (e) {
                        return this.changeImage();
                    }
                    i ||
                        t.w.previewImage({
                            current: s,
                            urls: [s]
                        });
                    this.t('onImgClick');
                },
                changeImage() {
                    if (this.useDefaultUpload) {
                        this.uploadImg();
                    }
                    this.t('changeImage');
                },
                deleteGallery() {
                    if (this.useDefaultUpload) {
                        this.t('onImgChange', {
                            url: ''
                        });
                    }
                    this.t('deleteGallery');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/by/a.js'
    }
);
require('./e/by/a.js');
