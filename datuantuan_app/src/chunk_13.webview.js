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
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'aec']);
                Z([[7], [3, 'markStyle']]);
                Z([a, [[7], [3, 'markText']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);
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
                Z([3, 'aek']);
                Z([
                    a,
                    [3, 'ael '],
                    [
                        [2, '?:'],
                        [
                            [2, '<'],
                            [[7], [3, 'itemWidth']],
                            [1, 130]
                        ],
                        [1, 'aem'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'aen '],
                    [
                        [2, '?:'],
                        [
                            [2, '<'],
                            [[7], [3, 'itemWidth']],
                            [1, 130]
                        ],
                        [1, 'aeo'],
                        [1, '']
                    ]
                ]);
                Z([a, [[7], [3, 'addTitle']]]);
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
                Z(z[14]);
                Z([3, 'aef img-class']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'markInfo']],
                    [[6], [[7], [3, 'markInfo']], [3, 'markId']]
                ]);
                Z(z[1][2]);
                Z([[7], [3, 'markInfo']]);
                Z([[6], [[7], [3, 'data']], [3, 'path']]);
                Z([3, 'aeh']);
                Z(z[21]);
                Z(z[17]);
                Z(z[25]);
                Z([[7], [3, 'canEdit']]);
                Z([3, 'deleteGallery']);
                Z([3, 'bq close-class']);
                Z([[6], [[7], [3, 'data']], [3, 'hint']]);
                Z([3, 'aep aeq']);
                Z([[6], [[6], [[7], [3, 'data']], [3, 'hint']], [3, 'style']]);
                Z([[6], [[6], [[7], [3, 'data']], [3, 'hint']], [3, 'logo']]);
                Z([[6], [[6], [[7], [3, 'data']], [3, 'hint']], [3, 'logoStyle']]);
                Z(z[36]);
                Z([a, [3, ' '], [[6], [[6], [[7], [3, 'data']], [3, 'hint']], [3, 'text']], [3, ' ']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'data']], [3, 'showChangeHint']],
                    [[7], [3, 'canEdit']]
                ]);
                Z([3, 'changeImage']);
                Z([3, 'aep']);
                Z([3, '建议点击替换']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_5 = true;
        var x = ['./e/bw/b.wxml', './e/bx/a.wxml', './e/by/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_5_1();
            var cAVB = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var oBVB = _oz(z, 2, e, s, gg);
            _(cAVB, oBVB);
            _(r, cAVB);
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
            var aDVB = _mz(z, 'movable-area', ['bindtouchend', 0, 'style', 1], [], e, s, gg);
            var tEVB = _v();
            _(aDVB, tEVB);
            var eFVB = function (oHVB, bGVB, xIVB, gg) {
                var fKVB = _mz(
                    z,
                    'movable-view',
                    ['bindchange', 5, 'bindlongpress', 1, 'class', 2, 'damping', 3, 'data-index', 4, 'data-url', 5, 'direction', 6, 'disabled', 7, 'style', 8, 'x', 9, 'y', 10],
                    [],
                    oHVB,
                    bGVB,
                    gg
                );
                var cLVB = _mz(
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
                    oHVB,
                    bGVB,
                    gg
                );
                _(fKVB, cLVB);
                _(xIVB, fKVB);
                return xIVB;
            };
            tEVB.wxXCkey = 4;
            _2z(z, 3, eFVB, e, s, gg, tEVB, 'galleryItem', 'index', 'url');
            _(r, aDVB);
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
            var oNVB = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var cOVB = _v();
            _(oNVB, cOVB);
            if (_oz(z, 2, e, s, gg)) {
                cOVB.wxVkey = 1;
                var oPVB = _mz(z, 'v', ['catchtap', 3, 'class', 1, 'style', 2], [], e, s, gg);
                var lQVB = _v();
                _(oPVB, lQVB);
                if (_oz(z, 6, e, s, gg)) {
                    lQVB.wxVkey = 1;
                    var aRVB = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                    _(lQVB, aRVB);
                } else {
                    lQVB.wxVkey = 2;
                    var tSVB = _n('v');
                    _rz(z, tSVB, 'class', 9, e, s, gg);
                    var eTVB = _n('v');
                    _rz(z, eTVB, 'class', 10, e, s, gg);
                    _(tSVB, eTVB);
                    var bUVB = _n('v');
                    _rz(z, bUVB, 'class', 11, e, s, gg);
                    var oVVB = _oz(z, 12, e, s, gg);
                    _(bUVB, oVVB);
                    _(tSVB, bUVB);
                    _(lQVB, tSVB);
                }
                lQVB.wxXCkey = 1;
                lQVB.wxXCkey = 3;
                _(cOVB, oPVB);
            } else if (_oz(z, 13, e, s, gg)) {
                cOVB.wxVkey = 2;
                var xWVB = _v();
                _(cOVB, xWVB);
                if (_oz(z, 14, e, s, gg)) {
                    xWVB.wxVkey = 1;
                    var cZVB = _n('v');
                    _rz(z, cZVB, 'class', 15, e, s, gg);
                    var o2VB = _mz(z, 'a', ['lazyLoad', -1, 'catchtap', 16, 'mode', 1, 'noProcessUrl', 2, 'resizeWidth', 3, 'src', 4, 'vClass', 5], [], e, s, gg);
                    _(cZVB, o2VB);
                    var h1VB = _v();
                    _(cZVB, h1VB);
                    if (_oz(z, 22, e, s, gg)) {
                        h1VB.wxVkey = 1;
                        var c3VB = _mz(z, 'ch', ['imgWidthRpx', 23, 'markInfo', 1], [], e, s, gg);
                        _(h1VB, c3VB);
                    }
                    h1VB.wxXCkey = 1;
                    h1VB.wxXCkey = 3;
                    _(xWVB, cZVB);
                } else if (_oz(z, 25, e, s, gg)) {
                    xWVB.wxVkey = 2;
                    var o4VB = _n('v');
                    _rz(z, o4VB, 'class', 26, e, s, gg);
                    var l5VB = _mz(z, 'image', ['class', 27, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(o4VB, l5VB);
                    _(xWVB, o4VB);
                }
                var oXVB = _v();
                _(cOVB, oXVB);
                if (_oz(z, 30, e, s, gg)) {
                    oXVB.wxVkey = 1;
                    var a6VB = _mz(z, 'v', ['catchtap', 31, 'class', 1], [], e, s, gg);
                    _(oXVB, a6VB);
                }
                var fYVB = _v();
                _(cOVB, fYVB);
                if (_oz(z, 33, e, s, gg)) {
                    fYVB.wxVkey = 1;
                    var t7VB = _mz(z, 'v', ['class', 34, 'style', 1], [], e, s, gg);
                    var e8VB = _v();
                    _(t7VB, e8VB);
                    if (_oz(z, 36, e, s, gg)) {
                        e8VB.wxVkey = 1;
                        var b9VB = _mz(z, 'a', ['externalStyle', 37, 'src', 1], [], e, s, gg);
                        _(e8VB, b9VB);
                    }
                    var o0VB = _oz(z, 39, e, s, gg);
                    _(t7VB, o0VB);
                    e8VB.wxXCkey = 1;
                    e8VB.wxXCkey = 3;
                    _(fYVB, t7VB);
                } else if (_oz(z, 40, e, s, gg)) {
                    fYVB.wxVkey = 2;
                    var xAWB = _mz(z, 'v', ['bindtap', 41, 'class', 1], [], e, s, gg);
                    var oBWB = _oz(z, 43, e, s, gg);
                    _(xAWB, oBWB);
                    _(fYVB, xAWB);
                }
                xWVB.wxXCkey = 1;
                xWVB.wxXCkey = 3;
                oXVB.wxXCkey = 1;
                fYVB.wxXCkey = 1;
                fYVB.wxXCkey = 3;
            }
            cOVB.wxXCkey = 1;
            cOVB.wxXCkey = 3;
            cOVB.wxXCkey = 3;
            _(r, oNVB);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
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
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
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
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['e/bw/b.wxss'] = setCssToHead(
        ['.', [1], 'aec{background-position:50%;background-repeat:no-repeat;background-size:cover;overflow:hidden;pointer-events:none;transform-origin:left top}\n'],
        undefined,
        {
            path: './e/bw/b.wxss'
        }
    );
    __wxAppCode__['e/bx/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aed{border-radius:',
            [0, 4],
            ';box-sizing:initial;display:inline-block;height:',
            [0, 200],
            ';width:',
            [0, 200],
            ';z-index:1}\n.',
            [1],
            'aed.',
            [1],
            'aee{padding-top:0}\n.',
            [1],
            'aed.',
            [1],
            'p0{z-index:2}\n'
        ],
        undefined,
        {
            path: './e/bx/a.wxss'
        }
    );
    __wxAppCode__['e/by/a.wxss'] = setCssToHead(
        [
            '@keyframes loading-center-animation{0%{transform:translate(-50%,-50%) rotateZ(0deg)}\n100%{transform:translate(-50%,-50%) rotateZ(1turn)}\n}.',
            [1],
            'aeg,.',
            [1],
            'aeg .',
            [1],
            'aeh{height:100%;position:relative;width:100%}\n.',
            [1],
            'aeg .',
            [1],
            'aeh{z-index:-1}\n.',
            [1],
            'aeg .',
            [1],
            'aeh::before{background-color:rgba(0,0,0,.6);bottom:0;content:"";left:0;position:absolute;right:0;top:0;z-index:102}\n.',
            [1],
            'aeg .',
            [1],
            'aeh::after{animation:loading-center-animation 1s linear 0s infinite;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/70b8.png.slim.png");background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 48],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 48],
            ';z-index:103}\n.',
            [1],
            'aei{display:inline-block;vertical-align:top;z-index:0}\n.',
            [1],
            'aei,.',
            [1],
            'aei .',
            [1],
            'aej,.',
            [1],
            'aei .',
            [1],
            'aek{height:100%;width:100%}\n.',
            [1],
            'aei .',
            [1],
            'aek{align-items:center;border:',
            [0, 2],
            ' dashed rgba(0,0,0,.16);border-radius:',
            [0, 4],
            ';display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            'aei .',
            [1],
            'aek .',
            [1],
            'ael{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0c0b.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 68],
            ';width:',
            [0, 68],
            '}\n.',
            [1],
            'aei .',
            [1],
            'aek .',
            [1],
            'aem{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5a5b.png.slim.png");height:',
            [0, 44],
            ';width:',
            [0, 44],
            '}\n.',
            [1],
            'aei .',
            [1],
            'aek .',
            [1],
            'aen{color:hsla(0,0%,61%,.8);font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'aei .',
            [1],
            'aek .',
            [1],
            'aeo{font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/549a.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';right:0;top:0;transform:translate(50%,-50%);width:',
            [0, 32],
            '}\n.',
            [1],
            'aep,.',
            [1],
            'bq{position:absolute}\n.',
            [1],
            'aep{align-items:center;background-color:rgba(0,0,0,.5);border-radius:0 0 ',
            [0, 4],
            ' ',
            [0, 4],
            ';bottom:0;color:#fff;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 44],
            ';justify-content:center;left:0;line-height:',
            [0, 44],
            ';width:100%}\n.',
            [1],
            'aep.',
            [1],
            'aeq{background-color:rgba(0,0,0,.4);height:',
            [0, 32],
            '}\n.',
            [1],
            'fs{border-radius:',
            [0, 4],
            ';position:relative}\n.',
            [1],
            'fs,.',
            [1],
            'fs.',
            [1],
            'aer::before{height:100%;width:100%}\n.',
            [1],
            'fs.',
            [1],
            'aer::before{background-color:rgba(0,0,0,.03);content:"";display:block;left:0;pointer-events:none;position:absolute;top:0}\n.',
            [1],
            'aef{border-radius:',
            [0, 4],
            ';height:100%;width:100%}\n'
        ],
        undefined,
        {
            path: './e/by/a.wxss'
        }
    );
}
