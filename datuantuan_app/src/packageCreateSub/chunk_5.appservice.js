$gwx11_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_13 || [];
        function gz$gwx11_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'e-']);
                Z([
                    [2, '==='],
                    [[7], [3, 'content']],
                    [1, 'uploading']
                ]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/ac4f']]]);
                Z([[7], [3, 'videoUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isPlaying']]
                    ],
                    [[7], [3, 'cover']]
                ]);
                Z([3, 'showSelect']);
                Z([3, 'a2u']);
                Z([a, [3, 'height: '], [[7], [3, 'height']], [3, 'rpx']]);
                Z([3, 'aspectFit']);
                Z([[7], [3, 'cover']]);
                Z([3, 'a2v']);
                Z([
                    [2, '!'],
                    [[7], [3, 'noVideoPlay']]
                ]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/4ba6']]]);
                Z([3, 'a2p']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/6cf8']]]);
                Z([3, 'ea']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '||'],
                    [[7], [3, 'cover']],
                    [[7], [3, 'defaultVideoCover']]
                ]);
                Z([3, 'iy']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/794d']]]);
                Z([3, 'iz']);
                Z([[7], [3, 'canEdit']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'canEdit']]
                    ],
                    [[7], [3, 'showAddBtn']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'customDelete']]
                        ],
                        [[7], [3, 'canEdit']]
                    ],
                    [[7], [3, 'videoUrl']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1;
        }
        function gz$gwx11_XC_13_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_2 = [];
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
                Z([3, 'data']);
                Z([[7], [3, 'sortList']]);
                Z([3, 'key']);
                Z([3, 'handleChange']);
                Z([3, 'handleDragStart']);
                Z([
                    a,
                    [3, 'movable-item-class eds '],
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
                                [[7], [3, 'dragTargetKey']],
                                [[6], [[7], [3, 'data']], [3, 'key']]
                            ],
                            [[7], [3, 'draging']]
                        ],
                        [1, 'p0'],
                        [1, '']
                    ]
                ]);
                Z([1, 40]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'data']], [3, 'key']]);
                Z([3, 'all']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'data']], [3, 'disabled']],
                    [
                        [2, '!'],
                        [[7], [3, 'draging']]
                    ]
                ]);
                Z([a, z[1][1], [[7], [3, 'itemWidth']], [3, 'rpx;height: '], [[7], [3, 'itemHeight']], z[1][5]]);
                Z([[6], [[7], [3, 'data']], [3, 'x']]);
                Z([[6], [[7], [3, 'data']], [3, 'y']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'data']], [3, 'type']],
                    [[6], [[7], [3, 'MediaType']], [3, 'img']]
                ]);
                Z([3, 'handleMediaDelete']);
                Z([3, 'handlePreviewMedia']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'canEdit']],
                    [
                        [2, '!'],
                        [[7], [3, 'draging']]
                    ]
                ]);
                Z([[7], [3, 'data']]);
                Z(z[9]);
                Z([3, 'close-class media-class']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'canEdit']]
                    ],
                    [[7], [3, 'draging']]
                ]);
                Z(z[13][4]);
                Z(z[13][2]);
                Z([1, false]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'data']], [3, 'type']],
                    [[6], [[7], [3, 'MediaType']], [3, 'video']]
                ]);
                Z([1, 118]);
                Z(z[28]);
                Z(z[18]);
                Z(z[17]);
                Z(z[26]);
                Z(z[9]);
                Z(z[26]);
                Z(z[13][4]);
                Z(z[20]);
                Z([[7], [3, 'noVideoPlay']]);
                Z(z[26]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'data']], [3, 'type']],
                        [[7], [3, 'ADD_TYPE']]
                    ],
                    [[7], [3, 'canEdit']]
                ]);
                Z([3, 'handleChooseMedia']);
                Z([[7], [3, 'options']]);
                Z([[7], [3, 'showMediaOperatePanel']]);
                Z([[7], [3, 'showMediaPreviewer']]);
                Z([3, 'handleClosePreviewer']);
                Z([[7], [3, 'curPreviewIndex']]);
                Z([[7], [3, 'previewSources']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_2);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_2;
        }
        function gz$gwx11_XC_13_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加素材']);
                Z([3, 'd6z']);
                Z([1, 4]);
                Z([1, 23]);
                Z([3, 'handleMediaChange']);
                Z([1, 3]);
                Z([1, 24]);
                Z([1, 190]);
                Z(z[8]);
                Z([1, 10]);
                Z([[7], [3, 'momentsResourceList']]);
                Z([[7], [3, 'logs']]);
                Z([3, 'cxm']);
                Z([
                    [2, '||'],
                    [[7], [3, 'focus']],
                    [[7], [3, 'labelValue']]
                ]);
                Z([[6], [[7], [3, 'lastLabelList']], [3, 'length']]);
                Z([[6], [[7], [3, 'matchList']], [3, 'length']]);
                Z([[6], [[7], [3, 'labelVolist']], [3, 'length']]);
                Z([3, 'handAddMaterial']);
                Z([3, '5511286']);
                Z([3, '确认添加']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_3);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_13 = true;
        var x = ['./packageCreateSub/$/ew.wxml', './packageCreateSub/b/d/a.wxml', './packageCreateSub/pages/xcAddMaterial/xcAddMaterial.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_13_1();
            var aXJ = _n('v');
            _rz(z, aXJ, 'class', 0, e, s, gg);
            var tYJ = _v();
            _(aXJ, tYJ);
            if (_oz(z, 1, e, s, gg)) {
                tYJ.wxVkey = 1;
                var eZJ = _n('a');
                _rz(z, eZJ, 'src', 2, e, s, gg);
                _(tYJ, eZJ);
            } else {
                tYJ.wxVkey = 2;
                var b1J = _v();
                _(tYJ, b1J);
                if (_oz(z, 3, e, s, gg)) {
                    b1J.wxVkey = 1;
                    var x3J = _v();
                    _(b1J, x3J);
                    if (_oz(z, 4, e, s, gg)) {
                        x3J.wxVkey = 1;
                        var o4J = _mz(z, 'v', ['bindtap', 5, 'class', 1], [], e, s, gg);
                        var c6J = _mz(z, 'a', ['externalStyle', 7, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                        _(o4J, c6J);
                        var f5J = _v();
                        _(o4J, f5J);
                        if (_oz(z, 11, e, s, gg)) {
                            f5J.wxVkey = 1;
                            var h7J = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                            _(f5J, h7J);
                        } else {
                            f5J.wxVkey = 2;
                            var o8J = _mz(z, 'a', ['src', 14, 'vClass', 1], [], e, s, gg);
                            _(f5J, o8J);
                            var c9J = _mz(z, 'a', ['mode', 16, 'src', 1, 'vClass', 2], [], e, s, gg);
                            _(f5J, c9J);
                            var o0J = _mz(z, 'a', ['src', 19, 'vClass', 1], [], e, s, gg);
                            _(f5J, o0J);
                        }
                        f5J.wxXCkey = 1;
                        f5J.wxXCkey = 3;
                        f5J.wxXCkey = 3;
                        _(x3J, o4J);
                    } else {
                        x3J.wxVkey = 2;
                    }
                    x3J.wxXCkey = 1;
                    x3J.wxXCkey = 3;
                } else if (_oz(z, 21, e, s, gg)) {
                    b1J.wxVkey = 2;
                } else if (_oz(z, 22, e, s, gg)) {
                    b1J.wxVkey = 3;
                }
                var o2J = _v();
                _(tYJ, o2J);
                if (_oz(z, 23, e, s, gg)) {
                    o2J.wxVkey = 1;
                }
                b1J.wxXCkey = 1;
                b1J.wxXCkey = 3;
                o2J.wxXCkey = 1;
            }
            tYJ.wxXCkey = 1;
            tYJ.wxXCkey = 3;
            tYJ.wxXCkey = 3;
            _(r, aXJ);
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
            var z = gz$gwx11_XC_13_2();
            var tCK = _mz(z, 'movable-area', ['bindtouchend', 0, 'style', 1], [], e, s, gg);
            var eDK = _v();
            _(tCK, eDK);
            var bEK = function (xGK, oFK, oHK, gg) {
                var cJK = _mz(
                    z,
                    'movable-view',
                    ['bindchange', 5, 'bindlongpress', 1, 'class', 2, 'damping', 3, 'data-index', 4, 'data-key', 5, 'direction', 6, 'disabled', 7, 'style', 8, 'x', 9, 'y', 10],
                    [],
                    xGK,
                    oFK,
                    gg
                );
                var hKK = _v();
                _(cJK, hKK);
                if (_oz(z, 16, xGK, oFK, gg)) {
                    hKK.wxVkey = 1;
                    var oLK = _mz(
                        z,
                        'cr',
                        [
                            'noPreview',
                            -1,
                            'bind:deleteGallery',
                            17,
                            'bind:onImgClick',
                            1,
                            'canEdit',
                            2,
                            'data',
                            3,
                            'data-index',
                            4,
                            'externalClass',
                            5,
                            'hideAddBtn',
                            6,
                            'itemHeight',
                            7,
                            'itemWidth',
                            8,
                            'useDefaultUpload',
                            9
                        ],
                        [],
                        xGK,
                        oFK,
                        gg
                    );
                    _(hKK, oLK);
                } else if (_oz(z, 27, xGK, oFK, gg)) {
                    hKK.wxVkey = 2;
                    var cMK = _mz(
                        z,
                        'm9',
                        [
                            'customPlay',
                            -1,
                            'usePreviewMedia',
                            -1,
                            'addHeight',
                            28,
                            'addWidth',
                            1,
                            'bind:changeMediaInfo',
                            2,
                            'bind:onDelete',
                            3,
                            'controls',
                            4,
                            'data-index',
                            5,
                            'enableProgressGesture',
                            6,
                            'height',
                            7,
                            'itemContent',
                            8,
                            'noVideoPlay',
                            9,
                            'showPlayBtn',
                            10
                        ],
                        [],
                        xGK,
                        oFK,
                        gg
                    );
                    _(hKK, cMK);
                } else if (_oz(z, 39, xGK, oFK, gg)) {
                    hKK.wxVkey = 3;
                }
                hKK.wxXCkey = 1;
                hKK.wxXCkey = 3;
                hKK.wxXCkey = 3;
                _(oHK, cJK);
                return oHK;
            };
            eDK.wxXCkey = 4;
            _2z(z, 3, bEK, e, s, gg, eDK, 'data', 'index', 'key');
            _(r, tCK);
            var oNK = _mz(z, 'd2', ['bind:onValueChange', 40, 'options', 1, 'show', 2], [], e, s, gg);
            _(r, oNK);
            var aBK = _v();
            _(r, aBK);
            if (_oz(z, 43, e, s, gg)) {
                aBK.wxVkey = 1;
                var lOK = _mz(z, 'm8', ['enableWXPreview', -1, 'bindclose', 44, 'current', 1, 'sources', 2], [], e, s, gg);
                _(aBK, lOK);
            }
            aBK.wxXCkey = 1;
            aBK.wxXCkey = 3;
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
            var z = gz$gwx11_XC_13_3();
            var tQK = _n('r');
            _rz(z, tQK, 'style', 0, e, s, gg);
            var eRK = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tQK, eRK);
            var bSK = _n('v');
            _rz(z, bSK, 'class', 2, e, s, gg);
            var oVK = _mz(
                z,
                'ng',
                [
                    'customPlay',
                    -1,
                    'antiOptionRouteType',
                    3,
                    'antiOptionType',
                    1,
                    'bind:onMediaChange',
                    2,
                    'countOneLine',
                    3,
                    'grap',
                    4,
                    'itemHeight',
                    5,
                    'itemWidth',
                    6,
                    'length',
                    7,
                    'list',
                    8,
                    'logs',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(bSK, oVK);
            var fWK = _n('v');
            _rz(z, fWK, 'class', 13, e, s, gg);
            var cXK = _v();
            _(fWK, cXK);
            if (_oz(z, 14, e, s, gg)) {
                cXK.wxVkey = 1;
            } else {
                cXK.wxVkey = 2;
                var hYK = _v();
                _(cXK, hYK);
                if (_oz(z, 15, e, s, gg)) {
                    hYK.wxVkey = 1;
                }
                hYK.wxXCkey = 1;
            }
            cXK.wxXCkey = 1;
            _(bSK, fWK);
            var oTK = _v();
            _(bSK, oTK);
            if (_oz(z, 16, e, s, gg)) {
                oTK.wxVkey = 1;
            }
            var xUK = _v();
            _(bSK, xUK);
            if (_oz(z, 17, e, s, gg)) {
                xUK.wxVkey = 1;
            }
            oTK.wxXCkey = 1;
            xUK.wxXCkey = 1;
            _(tQK, bSK);
            var oZK = _mz(z, 'hw', ['bindconfirm', 18, 'data-log', 1, 'okText', 2], [], e, s, gg);
            _(tQK, oZK);
            var c1K = _n('an');
            _rz(z, c1K, 'id', 21, e, s, gg);
            _(tQK, c1K);
            _(r, tQK);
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
                g = '$gwx11_XC_13';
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
    $gwx11_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/$/ew.wxml'] = [$gwx11_XC_13, './packageCreateSub/$/ew.wxml'];
} else {
    __wxAppCode__['packageCreateSub/$/ew.wxml'] = $gwx11_XC_13('./packageCreateSub/$/ew.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/b/d/a.wxml'] = [$gwx11_XC_13, './packageCreateSub/b/d/a.wxml'];
} else {
    __wxAppCode__['packageCreateSub/b/d/a.wxml'] = $gwx11_XC_13('./packageCreateSub/b/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcAddMaterial/xcAddMaterial.wxml'] = [$gwx11_XC_13, './packageCreateSub/pages/xcAddMaterial/xcAddMaterial.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcAddMaterial/xcAddMaterial.wxml'] = $gwx11_XC_13('./packageCreateSub/pages/xcAddMaterial/xcAddMaterial.wxml');
}
__wxRoute = 'packageCreateSub/$/ew';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/$/ew.js';
define(
    'packageCreateSub/$/ew.js',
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
        var e = require('../../c');
        var i = (0, e.eY)().isMac;
        (0, e.p)({
            d: {
                tmpFilePath: '',
                cover: '',
                content: '',
                showVideo: false
            },
            p: {
                itemContent: [
                    3,
                    {},
                    function (t) {
                        var { tmpFilePath: n = '', cover: o = '', content: d = '', localCover: a = '', videoUrl: r = '' } = t || {};
                        this.s({
                            videoUrl: i ? d || r : n || d || r,
                            tmpFilePath: n,
                            content: d,
                            cover: o || a || e.X
                        });
                    }
                ],
                isPlaying: [2, false],
                height: [1, 470],
                addHeight: [1, 202],
                addWidth: [1, 202],
                customAdd: [2, false],
                customPlay: [2, false],
                customDelete: [2, false],
                needUploadingCover: [2, true],
                videoType: [1, 1],
                needRisk: [2, true],
                canEdit: [2, true],
                noVideoPlay: [2, false],
                showAddBtn: [2, false]
            },
            m: {
                tw() {
                    this.t('canNotEditAddClick');
                },
                addVideo: (0, e._)(function () {
                    var that = this;
                    var { needRisk: i, customAdd: n, needUploadingCover: o } = that;
                    return n
                        ? that.t('add')
                        : (0, e.o)(
                              function () {
                                  return (0, e.A)(e.eZ, function (n) {
                                      return (0, e.d)(
                                          function () {
                                              if (n.tempFilePath) {
                                                  that.t('onUploading');
                                                  if (o) {
                                                      that.s({
                                                          content: 'uploading'
                                                      });
                                                  }
                                                  (0, e.i)({
                                                      title: '上传中'
                                                  });
                                                  return (0, e.f)((0, e.e_)(n.tempFilePath), function (o) {
                                                      var { url: d, md5: a } = o;
                                                      if (!d) {
                                                          throw (
                                                              ((0, e.h)({
                                                                  title: '视频上传失败，请重试',
                                                                  icon: 'none'
                                                              }),
                                                              new Error('视频上传失败，请重试'))
                                                          );
                                                      }
                                                      if (i) {
                                                          that.sendVideoRisk({
                                                              url: d,
                                                              md5: a
                                                          });
                                                      }
                                                      var r = e.X;
                                                      return (0, e.d)(
                                                          function () {
                                                              if (n.thumbTempFilePath) {
                                                                  return (0, e.f)(
                                                                      (0, e.at)({
                                                                          filePath: n.thumbTempFilePath
                                                                      }).catch(e.e),
                                                                      function (t) {
                                                                          var { originUrl: e } = t || {};
                                                                          r = e || r;
                                                                      }
                                                                  );
                                                              }
                                                          },
                                                          function () {
                                                              that.t('add', {
                                                                  url: (0, e.dT)(d),
                                                                  md5: a,
                                                                  localCover: r,
                                                                  tmpFilePath: n.tempFilePath
                                                              });
                                                          }
                                                      );
                                                  });
                                              }
                                          },
                                          function (i) {
                                              if (o) {
                                                  that.s({
                                                      content: ''
                                                  });
                                              }
                                              (0, e.j)();
                                          }
                                      );
                                  });
                              },
                              function (i) {
                                  that.t('chooseVideoFail', {
                                      e: i
                                  });
                                  if (o) {
                                      that.s({
                                          content: ''
                                      });
                                  }
                                  (0, e.j)();
                              }
                          );
                }),
                playEnded: function () {
                    this.customPlay ||
                        this.s({
                            isPlaying: false
                        });
                    this.t('ended');
                },
                showSelect() {
                    this.customPlay ||
                        this.s({
                            isPlaying: true
                        });
                    this.t('changeMediaInfo', {
                        itemContent: this.itemContent
                    });
                },
                sendVideoRisk: (0, e._)(function (i) {
                    var { url: n, md5: o } = i;
                    return (0, e.a8)(
                        (0, e.b)(
                            t(
                                t({}, e.e$),
                                {},
                                {
                                    data: {
                                        video_url: n,
                                        md5: o,
                                        video_type: this.videoType
                                    }
                                }
                            )
                        ).catch(e.e)
                    );
                }),
                handleDelete() {
                    this.t('onDelete');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/$/ew.js'
    }
);
require('./packageCreateSub/$/ew.js');
__wxRoute = 'packageCreateSub/b/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/b/d/a.js';
define(
    'packageCreateSub/b/d/a.js',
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

        var e = require('../../../@babel/runtime/w');
        var a = require('../../../@babel/runtime/a');
        var t = require('../../../c');
        var i = require('../../$/q');
        var o = {
            img: 0,
            video: 1,
            camera: 'camera',
            cameraVideo: 'cameraVideo',
            cameraImg: 'cameraImg'
        };
        var n = 'add';
        var r = [
            {
                key: o.img,
                title: '选择照片'
            },
            {
                key: o.video,
                title: '选择视频'
            },
            {
                key: o.camera,
                title: '拍摄'
            },
            {
                key: o.cameraVideo,
                title: '拍视频'
            },
            {
                key: o.cameraImg,
                title: '拍照片'
            }
        ];
        var d = a(a({}, o.img, 'image'), o.video, 'video');
        (0, t.p)({
            b: [
                {
                    data() {
                        return {
                            MediaType: o,
                            ADD_TYPE: n,
                            options: r,
                            showMediaOperatePanel: false
                        };
                    },
                    mixins: [i.m, t.cd],
                    externalClasses: ['close-class', 'media-class'],
                    props: {
                        imgLength: {
                            type: Number,
                            value: 20
                        },
                        videoLength: {
                            type: Number,
                            value: 1
                        },
                        imgOptions: {
                            type: Object,
                            value: {
                                isRect: false,
                                anti: true,
                                area: 1048576
                            }
                        },
                        logs: {
                            type: Object,
                            value: {}
                        },
                        canEdit: {
                            type: Boolean,
                            value: true
                        },
                        noPreview: {
                            type: Boolean,
                            value: false
                        },
                        noVideoPlay: {
                            type: Boolean,
                            value: false
                        },
                        antiOptionType: {
                            type: Number,
                            value: 0
                        },
                        antiOptionRouteType: {
                            type: Number,
                            value: 0
                        }
                    },
                    methods: {
                        handleAddMedia(e) {
                            var { imgLength: a, videoLength: i, draging: n, list: d } = this;
                            if (!n) {
                                this.standardLogClick(e);
                                var s = d.filter((e) => e.type === o.video).length < i;
                                var h = d.filter((e) => e.type === o.img).length < a;
                                var l = s && h && (0, t.fu)();
                                this.setData({
                                    showMediaOperatePanel: true,
                                    options: r.filter(
                                        (e) =>
                                            (e.key === o.video && s) ||
                                            (e.key === o.img && h) ||
                                            (e.key === o.camera && l) ||
                                            (!l && ((e.key === o.cameraImg && h) || (e.key === o.cameraVideo && s)))
                                    )
                                });
                            }
                        },
                        handleChooseMedia(a) {
                            var { value: i } = (0, t.g)(a);
                            o.img === i
                                ? this.handleAddImage()
                                : o.video === i
                                ? this.handleAddVideo()
                                : o.camera === i
                                ? t.w
                                      .chooseMedia({
                                          count: 1,
                                          mediaType: ['image', 'video'],
                                          maxDuration: 60,
                                          sourceType: ['camera']
                                      })
                                      .then((a) => {
                                          if ('image' === a.type) {
                                              var { imgOptions: i, antiOptionType: o, antiOptionRouteType: n } = this;
                                              (0, t.ff)(
                                                  e(
                                                      e({}, i),
                                                      {},
                                                      {
                                                          antiOptions: e(
                                                              e(
                                                                  e({}, (null == i ? void 0 : i.antiOptions) || {}),
                                                                  o
                                                                      ? {
                                                                            type: o
                                                                        }
                                                                      : {}
                                                              ),
                                                              n
                                                                  ? {
                                                                        routeType: n
                                                                    }
                                                                  : {}
                                                          ),
                                                          images: a,
                                                          needShowLoading: false,
                                                          onFileUploadStart: this.onFileUploadStart(),
                                                          onItemChange: this.onItemChange()
                                                      }
                                                  )
                                              ).catch(t.e);
                                          } else {
                                              if ('video' === a.type) {
                                                  (0, t.hF)({
                                                      videos: a.tempFiles,
                                                      onSizeChange: this.onVideoSizeChange()
                                                  }).catch(t.e);
                                              }
                                          }
                                      })
                                : o.cameraImg === i
                                ? this.handleAddImage({
                                      sourceType: ['camera']
                                  })
                                : o.cameraVideo === i &&
                                  this.handleAddVideo({
                                      sourceType: ['camera']
                                  });
                        },
                        onVideoSizeChange() {
                            var { list: a } = this;
                            return (t) => {
                                this.onMoveListChange([
                                    ...t.map((a) =>
                                        e(
                                            e({}, a),
                                            {},
                                            {
                                                type: o.video
                                            }
                                        )
                                    ),
                                    ...a
                                ]);
                            };
                        },
                        onFileUploadStart() {
                            var { list: a } = this;
                            return (t) => {
                                this.onMoveListChange([
                                    ...a,
                                    ...t.map((a) =>
                                        e(
                                            e({}, a),
                                            {},
                                            {
                                                type: o.img
                                            }
                                        )
                                    )
                                ]);
                            };
                        },
                        onItemChange() {
                            return (e) => {
                                var { list: a } = this;
                                a.forEach((a) => {
                                    if (a.unique === e.unique) {
                                        Object.assign(a, e);
                                    }
                                });
                                this.onMoveListChange(a);
                            };
                        },
                        handleAddImage(e) {
                            var { sourceType: a } = void 0 === e ? {} : e;
                            var { imgLength: i, list: n } = this;
                            var r = i - n.filter((e) => e.type === o.img).length;
                            this._handleAddImage({
                                count: r,
                                sourceType: a,
                                onFileUploadStart: this.onFileUploadStart(),
                                onItemChange: this.onItemChange()
                            }).catch(t.e);
                        },
                        _handleAddImage(a) {
                            var { count: i, onItemChange: o, onFileUploadStart: n, sourceType: r = ['album'] } = a;
                            var { imgOptions: d, antiOptionType: s, antiOptionRouteType: h } = this;
                            return (0, t.bH)(
                                i,
                                e(
                                    e({}, d),
                                    {},
                                    {
                                        sourceType: r,
                                        needShowLoading: false,
                                        onItemChange: o,
                                        onFileUploadStart: n,
                                        antiOptions: e(
                                            e(
                                                e({}, (null == d ? void 0 : d.antiOptions) || {}),
                                                s
                                                    ? {
                                                          type: s
                                                      }
                                                    : {}
                                            ),
                                            h
                                                ? {
                                                      routeType: h
                                                  }
                                                : {}
                                        )
                                    }
                                )
                            );
                        },
                        handleAddVideo(e) {
                            var { sourceType: a } = void 0 === e ? {} : e;
                            var { videoLength: i, list: n } = this;
                            var r = i - n.filter((e) => e.type === o.video).length;
                            this._handleAddVideo({
                                count: r,
                                sourceType: a,
                                onSizeChange: this.onVideoSizeChange()
                            }).catch(t.e);
                        },
                        _handleAddVideo: (e) => {
                            var { count: a, onSizeChange: i, sourceType: o = ['album'] } = e;
                            return (0, t.hG)({
                                count: a,
                                sourceType: o,
                                onSizeChange: i
                            });
                        },
                        handleMediaDelete(e) {
                            var { list: a, canEdit: i } = this;
                            if (i) {
                                var o = (0, t.g)(e, 'index');
                                var n = [...a];
                                n.splice(o, 1);
                                this.onMoveListChange(n);
                            }
                        },
                        onMoveListChange(e) {
                            this.$emit('onMediaChange', {
                                detail: {
                                    list: e.filter((e) => e.url || (e.path && !e.finished))
                                }
                            });
                        },
                        handlePreviewMedia(e) {
                            var { list: a } = this;
                            var { index: i } = (0, t.g)(e);
                            this.setData({
                                showMediaPreviewer: true,
                                previewSources: a.map((e) => {
                                    var { url: a, type: i, coverUrl: n } = e;
                                    return {
                                        url: i === o.img ? (0, t.$)(a) : a,
                                        type: d[i],
                                        poster: n
                                    };
                                }),
                                curPreviewIndex: i
                            });
                        },
                        handleClosePreviewer() {
                            this.setData({
                                showMediaPreviewer: false
                            });
                        },
                        preFormatList(a) {
                            var { imgLength: t, videoLength: i, canEdit: r } = this;
                            return a
                                .map((a) =>
                                    e(
                                        e({}, a),
                                        {},
                                        {
                                            key: a.url,
                                            disabled: a.type === o.video || !r
                                        }
                                    )
                                )
                                .concat(
                                    a.length < t + i && r
                                        ? {
                                              type: n,
                                              key: n,
                                              disabled: true
                                          }
                                        : []
                                );
                        },
                        outputFormatList: (e) => e.filter((e) => e.type !== n)
                    }
                }
            ],
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/b/d/a.js'
    }
);
require('./packageCreateSub/b/d/a.js');
__wxRoute = 'packageCreateSub/pages/xcAddMaterial/xcAddMaterial';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/xcAddMaterial/xcAddMaterial.js';
define(
    'packageCreateSub/pages/xcAddMaterial/xcAddMaterial.js',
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

        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var t = require('../../$/a5');
        var l = require('../../c');
        var s = 6299884;
        (0, t.p)({
            mixins: [a.hh, a.hm, l.c],
            pageProperties: l.X,
            data: {
                momentsDesc: '',
                momentsResourceList: [],
                activityNo: null,
                logs: {
                    addMedia: '5511282'
                },
                addLabelList: [],
                matchList: [],
                labelValue: '',
                focus: false,
                labelVolist: [],
                labelMap: {},
                usedLastLabel: false,
                lastLabelList: [],
                notRelated: false
            },
            onLoadNoLogin() {
                this.queryAllLabel = (0, a.bM)(this.queryAllLabel);
            },
            onLoad() {
                var { collection_activity_no: e } = this.$query;
                this.setData({
                    activityNo: e
                });
                this.$eventChannel.once(23, (e) => {
                    var { momentsDesc: a, momentsResourceList: t, activityNo: l, notRelated: s } = e;
                    this.setData({
                        momentsDesc: a,
                        momentsResourceList: t,
                        activityNo: l,
                        notRelated: s
                    });
                });
                this.queryAllLabel();
                this.getCloudLabelList();
            },
            handleMediaChange(e) {
                var { list: t } = (0, a.g)(e);
                this.setData({
                    momentsResourceList: t
                });
            },
            checkValid() {
                var e = new a.bN();
                var { momentsResourceList: t } = this;
                e.add(
                    'minLength',
                    t.filter((e) => {
                        var { url: a } = e;
                        return a;
                    }),
                    1,
                    '请至少上传1张图片或1个视频'
                );
                var l = e.validate();
                return (
                    !l ||
                    (this.$showToast({
                        title: l,
                        icon: 'none'
                    }),
                    false)
                );
            },
            handAddMaterial: (0, a.bM)(
                (0, a._)(function (e) {
                    var that = this;
                    that.standardLogClick(e);
                    var { momentsDesc: l, momentsResourceList: s, activityNo: i, addLabelList: n, labelMap: r, notRelated: d } = that;
                    if (!(n.length > 10)) {
                        var o = n.map((e) => {
                            var { labelId: a, labelName: t } = e;
                            return {
                                labelId: String(a || (r[t] || {}).labelId || ''),
                                labelName: t
                            };
                        });
                        that.createMoments(
                            that.getCreateParams({
                                momentsDesc: l,
                                momentsResourceList: s,
                                activityNo: d ? '' : i,
                                labelList: o
                            })
                        )
                            .then(
                                (0, a._)(function (e) {
                                    var {
                                        result: { status: l }
                                    } = e;
                                    return (0, a.f)(that.getMomentsId(), function (e) {
                                        that.$eventChannel.emit(42, {
                                            momentsId: e,
                                            status: l
                                        });
                                        that.$eventChannel.emit(43, {
                                            momentsId: e
                                        });
                                        if (o.length) {
                                            that.setCloudLabelList(o);
                                        }
                                        var s = i && that.isFromAddActivityFeaturedMaterial();
                                        return (0, a.D)(function () {
                                            if (!s) {
                                                return (0, a.f)(
                                                    (0, a.aj)({
                                                        title: '素材添加成功'
                                                    }),
                                                    function () {
                                                        (0, a.dy)();
                                                    }
                                                );
                                            }
                                            (0, a.dy)();
                                        });
                                    });
                                })
                            )
                            .catch((e) => {
                                that.queryAllLabel();
                            });
                        return (0, a.f)();
                    }
                    that.$showToast({
                        title: '添加标签数量不能大于10个'
                    });
                })
            ),
            handleDelete(e) {
                var { index: t } = (0, a.g)(e);
                var { addLabelList: l } = this;
                l.splice(t, 1);
                this.setData({
                    addLabelList: l
                });
            },
            handleToInput() {
                this.$click({
                    page_el_sn: 6166683
                });
                this.setData({
                    focus: true,
                    labelValue: ''
                });
            },
            handleAddCreatedLabel(e) {
                var { index: t } = (0, a.g)(e);
                var { addLabelList: l, matchList: s } = this;
                var i = s[t] || {};
                l.some((e) => e.labelName === i.labelName)
                    ? this.$showToast({
                          title: '标签已添加'
                      })
                    : (l.push(i),
                      this.setData({
                          focus: false,
                          matchList: [],
                          labelValue: '',
                          addLabelList: l
                      }));
            },
            handleLabelConfirm(e) {
                var { value: t } = (0, a.g)(e);
                var l = (t || this.labelValue).trim();
                if (l) {
                    if (l.length > 25) {
                        this.$showToast({
                            title: '单个标签字数不能大于25'
                        });
                    } else {
                        var { labelMap: s, addLabelList: i } = this;
                        i.some((e) => e.labelName === l)
                            ? this.$showToast({
                                  title: '标签已添加'
                              })
                            : (i.push(
                                  s[l] || {
                                      labelName: l
                                  }
                              ),
                              this.setData({
                                  addLabelList: i,
                                  focus: false,
                                  labelValue: '',
                                  matchList: []
                              }));
                    }
                } else {
                    this.$showToast({
                        title: '请输入标签内容'
                    });
                }
            },
            handleInputLabel(e) {
                var { value: t } = (0, a.g)(e);
                var l = t.trim();
                var { labelVolist: s } = this;
                var i = s.filter((e) => {
                    var { labelName: a } = e;
                    var t = l.length;
                    var s = a.indexOf(l);
                    return !!(l && s >= 0) && ((e.preMatchName = a.substring(0, s)), (e.lastMatchName = a.substring(s + t)), true);
                });
                this.setData({
                    labelValue: l,
                    matchList: i
                });
            },
            handleToLabel() {
                this.$click({
                    page_el_sn: 6166684
                });
                var { addLabelList: e } = this;
                var { init_with_none_material: t } = this.$query;
                var l = e.filter((e) => e.labelId).map((e) => e.labelId);
                this.$eventChannel.cancel(32);
                this.$addNextShowCallback(() => {
                    this.$eventChannel.on(32, (a) => {
                        this.setData({
                            addLabelList: e.filter((e) => !e.labelId).concat(a)
                        });
                    });
                });
                (0, a.O)({
                    url: a.L.xcChooseLabel,
                    params: {
                        labels: JSON.stringify(l),
                        init_with_none_material: t || ''
                    }
                });
            },
            queryAllLabel: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/moments/list_labels',
                            $c: true
                        })
                        .catch(a.e),
                    function (a) {
                        var { result: { labelVolist: t } = {} } = a || {};
                        if (null == t ? void 0 : t.length) {
                            var l = t.reduce((e, a) => {
                                var { labelName: t } = a;
                                e[t] = a;
                                return e;
                            }, {});
                            that.setData({
                                labelVolist: t,
                                labelMap: l
                            });
                        }
                    }
                );
            }),
            setCloudLabelList(t) {
                var l = t.map((e) => ({
                    label_id: e.labelId,
                    label_name: e.labelName
                }));
                this.$baseRequest(
                    e(
                        e({}, a.m),
                        {},
                        {
                            data: {
                                scene: 1002,
                                value: JSON.stringify(l)
                            }
                        }
                    )
                );
            },
            getCloudLabelList: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.l),
                                {},
                                {
                                    data: {
                                        scene: 1002
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        var { result: l } = e || {};
                        if (l) {
                            var i = (JSON.parse(l) || [])
                                .filter((e) => (0, a.hI)(e))
                                .map((e) => ({
                                    labelName: e.label_name,
                                    labelId: e.label_id
                                }));
                            if (i.length) {
                                that.$impr({
                                    page_el_sn: s
                                });
                            }
                            that.setData({
                                lastLabelList: i
                            });
                        }
                    }
                );
            }),
            handleAddLast() {
                this.$click({
                    page_el_sn: s
                });
                var { addLabelList: e, lastLabelList: a } = this;
                var t = e.reduce((e, a) => ((e[a.labelName] = true), e), {});
                var l = a.filter((e) => {
                    var { labelName: a } = e;
                    return a && !t[a];
                });
                this.setData({
                    addLabelList: e.concat(l),
                    usedLastLabel: true
                });
            },
            isFromAddActivityFeaturedMaterial() {
                var e;
                var a;
                return (
                    (null === (a = null === (e = this.$currentPage.$referPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === a ? void 0 : a.page_name) ===
                    l.A.page_name
                );
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/xcAddMaterial/xcAddMaterial.js'
    }
);
require('./packageCreateSub/pages/xcAddMaterial/xcAddMaterial.js');
