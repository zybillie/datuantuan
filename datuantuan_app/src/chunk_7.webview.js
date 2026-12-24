$gwx_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_13 || [];
        function gz$gwx_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '>'],
                    [[7], [3, 'deltaHeight']],
                    [1, 0]
                ]);
                Z([a, [3, 'height: '], [[7], [3, 'deltaHeight']], [3, 'rpx; background-color: '], [[7], [3, 'bgColor']]]);
                Z([
                    a,
                    [3, 'height: 0; height: calc('],
                    [
                        [2, '-'],
                        [[7], [3, 'cutHeight']]
                    ],
                    [3, 'rpx + constant(safe-area-inset-bottom)); height: calc('],
                    [
                        [2, '-'],
                        [[7], [3, 'cutHeight']]
                    ],
                    [3, 'rpx + env(safe-area-inset-bottom)); background-color: '],
                    z[1][4]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1;
        }
        function gz$gwx_XC_13_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_13_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_13_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClick']);
                Z([3, 'r8']);
                Z([a, [3, 'width: '], [[7], [3, 'width']], [3, 'rpx; height: '], [[7], [3, 'height']], [3, 'rpx']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'select']]
                ]);
                Z([
                    a,
                    [3, 'atk ex-cls-unselected-icon-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'disabled']],
                        [1, ' b ex-cls-unselected-icon-disabled-class'],
                        [1, '']
                    ]
                ]);
                Z([a, z[2][1], z[2][2], z[2][3], z[2][4], z[2][5]]);
                Z([
                    a,
                    [3, 'bnh ex-cls-selected-icon-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'disabled']],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([a, z[2][1], z[2][2], z[2][3], z[2][4], z[2][5]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_2;
        }
        function gz$gwx_XC_13_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_13_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_13_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'acb ex-cls-external-class']);
                Z([a, [3, 'flex: '], [[7], [3, 'topMarginRatio']], [3, ';']]);
                Z([3, 'bus']);
                Z([3, 'widthFix']);
                Z([
                    [2, '||'],
                    [[7], [3, 'url']],
                    [[6], [[7], [3, 'iconUrlMap']], [[7], [3, 'type']]]
                ]);
                Z([3, 'k1']);
                Z([[7], [3, 'hintText']]);
                Z([3, 'm2']);
                Z([a, [[7], [3, 'hintText']]]);
                Z([[7], [3, 'title']]);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'dd']);
                Z([a, [[7], [3, 'content']]]);
                Z([a, z[1][1], [[7], [3, 'bottomMarginRatio']], z[1][3]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_3;
        }
        function gz$gwx_XC_13_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_13_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_13_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'supportPreview']]);
                Z([3, 'closeDialog']);
                Z([3, 'onTouchMove']);
                Z([
                    a,
                    [3, 'asl '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'asq'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'momentsVolist']], [3, 'length']],
                            [1, 1]
                        ],
                        [1, 'asm'],
                        [1, '']
                    ]
                ]);
                Z([3, 'bg']);
                Z([3, 'bottom:240rpx']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'momentsVolist']], [3, 'length']]
                ]);
                Z([3, 'asp']);
                Z(z[0]);
                Z([3, 'ass ast']);
                Z([a, [[7], [3, 'posterTitleText']]]);
                Z([[7], [3, 'showClose']]);
                Z([3, 'wx/9a5d']);
                Z([3, 'bq']);
                Z([3, 'asv']);
                Z([
                    a,
                    [3, 'height: '],
                    [[7], [3, 'swiperHeight']],
                    [3, 'rpx;max-height: 386px;'],
                    [
                        [2, '?:'],
                        [[7], [3, 'loadFinish']],
                        [1, ''],
                        [1, 'display: none']
                    ]
                ]);
                Z([a, z[15][1], z[15][2], [3, 'rpx;max-height: 386px']]);
                Z([3, 'sb']);
                Z([a, [3, 'width: '], [[7], [3, 'autoFixWidth']], [3, 'rpx; height:100%; border-radius: 8rpx; max-width:516rpx;margin: 0 auto']]);
                Z([3, 'widthFix']);
                Z([[6], [[7], [3, 'shareImage']], [3, 'url']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showXCMaterialEntry']],
                    [[7], [3, 'loadFinish']]
                ]);
                Z([3, 'goToXCMaterial']);
                Z([3, 'asw']);
                Z([3, 'POSTER_GENERATE_XC_MATERIAL']);
                Z([3, '6081827']);
                Z([3, '添加本团素材']);
                Z([3, 'wx/36ed.png']);
                Z([3, 'asx']);
                Z([3, 'as2']);
                Z([a, z[18][1], z[18][2], [3, 'rpx;']]);
                Z([[7], [3, 'hasEditBtn']]);
                Z([3, 'afR']);
                Z([3, 'as3']);
                Z([3, '修改样式']);
                Z(z[20]);
                Z([3, 'YR']);
                Z(z[33]);
                Z([a, [3, ' '], [[7], [3, 'downloadText']], [3, ' ']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'shareImage']], [3, 'url']],
                    [[7], [3, 'canUseWxShareImageMenu']]
                ]);
                Z([3, 'sc']);
                Z([3, 'as4']);
                Z([3, '分享给好友']);
                Z(z[7]);
                Z([3, 'asn aso']);
                Z([3, 'ass swiper-title']);
                Z([a, z[10][1]]);
                Z(z[11]);
                Z(z[12]);
                Z([3, 'asu']);
                Z([3, 'UX']);
                Z([[7], [3, 'currentIndex']]);
                Z([3, '250']);
                Z([a, [[7], [3, 'margin']], [3, 'rpx']]);
                Z([a, z[53][1], z[53][2]]);
                Z([a, [3, 'width: 100%; height: '], z[15][2], z[30][3]]);
                Z([[7], [3, 'momentsVolist']]);
                Z([3, 'index']);
                Z([3, 'asy']);
                Z([3, 'gk']);
                Z([
                    a,
                    [3, 'transform: scale('],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'currentIndex']],
                            [[7], [3, 'index']]
                        ],
                        [1, 1],
                        [
                            [2, '-'],
                            [1, 1],
                            [[7], [3, 'depth']]
                        ]
                    ],
                    [3, ')']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'RESOURCE_TYPE']], [3, 'POSTER']]
                ]);
                Z(z[17]);
                Z([a, z[18][1], z[18][2], [3, 'rpx;height:100%; border-radius: 8rpx;']]);
                Z([3, 'heightFix']);
                Z([[6], [[6], [[6], [[7], [3, 'item']], [3, 'imgUrlList']], [1, 0]], [3, 'url']]);
                Z([3, 'h_']);
                Z([[6], [[7], [3, 'item']], [3, 'desc']]);
                Z([3, 't']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'desc']]]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'imgUrlList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'ux']);
                Z([
                    a,
                    z[15][1],
                    [
                        [2, '-'],
                        [[7], [3, 'swiperHeight']],
                        [
                            [2, '?:'],
                            [[6], [[7], [3, 'item']], [3, 'descLines']],
                            [
                                [2, '+'],
                                [
                                    [2, '*'],
                                    [[6], [[7], [3, 'item']], [3, 'descLines']],
                                    [1, 40]
                                ],
                                [1, 90]
                            ],
                            [1, 60]
                        ]
                    ],
                    z[30][3]
                ]);
                Z([3, 'si']);
                Z([3, 'imgItem']);
                Z([[6], [[7], [3, 'item']], [3, 'imgUrlList']]);
                Z(z[57]);
                Z([3, 'aspectFill']);
                Z([3, '336']);
                Z([[6], [[7], [3, 'imgItem']], [3, 'url']]);
                Z([3, 'as0']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'imgUrlList']], [3, 'length']],
                    [1, 1]
                ]);
                Z(z[77]);
                Z([3, '315']);
                Z(z[65]);
                Z([3, 'id']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showXCMaterialEntry']],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [
                                [2, '-'],
                                [[6], [[7], [3, 'momentsVolist']], [3, 'length']],
                                [1, 1]
                            ]
                        ]
                    ],
                    [[7], [3, 'loadFinish']]
                ]);
                Z(z[22]);
                Z([3, 'as1']);
                Z([3, 'POSTER_EDIT_XC_MATERIAL']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'curActBindMoments']],
                    [1, '6081826'],
                    [1, '6081827']
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'curActBindMoments']],
                        [1, '点击查看更多素材'],
                        [1, '添加本团素材']
                    ]
                ]);
                Z(z[27]);
                Z(z[28]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'momentsVolist']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'as6']);
                Z(z[56]);
                Z([3, '*this']);
                Z([
                    a,
                    [3, 'ly '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'currentIndex']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, 'as8']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'momentsVolist']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, ''],
                    [1, 'margin-top: 32rpx']
                ]);
                Z([[7], [3, 'canUseWxShareImageMenu']]);
                Z([3, 'YQ']);
                Z([3, 'btn as9 ']);
                Z([3, ' 保存图片 ']);
                Z(z[40]);
                Z([3, 'btn as_ as-']);
                Z([3, ' 分享给好友 ']);
                Z(z[102]);
                Z([3, 'btn as9']);
                Z([
                    a,
                    z[38][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'momentsVolist']], [[7], [3, 'currentIndex']]], [3, 'type']],
                            [[6], [[7], [3, 'RESOURCE_TYPE']], [3, 'POSTER']]
                        ],
                        [1, '保存当前图片'],
                        [1, '保存当前图文']
                    ],
                    z[38][1]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasTabBr']]
                ]);
                Z(z[1]);
                Z(z[2]);
                Z([a, [3, 'ap5 '], z[3][2]]);
                Z(z[4]);
                Z(z[6]);
                Z(z[7]);
                Z([[7], [3, 'title']]);
                Z(z[9]);
                Z([a, [[7], [3, 'title']]]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z([a, z[15][1], z[15][2], [3, 'rpx;max-height: 500px']]);
                Z([a, z[15][1], z[15][2], [3, 'rpx; max-height: 500px']]);
                Z(z[17]);
                Z([a, z[18][1], z[18][2], [3, 'rpx; border-radius: 8rpx;display:flex; justify-content: center;margin: 0 auto']]);
                Z(z[19]);
                Z(z[20]);
                Z(z[21]);
                Z(z[22]);
                Z(z[23]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z(z[28]);
                Z([3, 'as5']);
                Z([a, z[18][1], z[18][2], z[30][3]]);
                Z(z[31]);
                Z(z[32]);
                Z(z[34]);
                Z(z[20]);
                Z(z[36]);
                Z([3, 'download-btn-class']);
                Z([a, z[38][1], z[38][2], z[38][1]]);
                Z(z[39]);
                Z(z[40]);
                Z(z[42]);
                Z(z[7]);
                Z([3, 'asn']);
                Z(z[45]);
                Z([a, z[10][1]]);
                Z(z[11]);
                Z(z[12]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[52]);
                Z([a, z[53][1], z[53][2]]);
                Z([a, z[53][1], z[53][2]]);
                Z([a, z[55][1], z[15][2], z[30][3]]);
                Z(z[56]);
                Z(z[57]);
                Z(z[58]);
                Z(z[59]);
                Z([a, z[60][1], z[60][2], z[60][3]]);
                Z(z[61]);
                Z(z[17]);
                Z([a, z[18][1], z[18][2], [3, 'rpx; border-radius: 8rpx;']]);
                Z(z[19]);
                Z(z[65]);
                Z(z[66]);
                Z(z[67]);
                Z(z[68]);
                Z([a, z[69][1]]);
                Z(z[70]);
                Z(z[71]);
                Z([a, z[15][1], z[72][2], z[30][3]]);
                Z(z[73]);
                Z(z[74]);
                Z(z[75]);
                Z(z[57]);
                Z(z[77]);
                Z(z[78]);
                Z(z[79]);
                Z(z[80]);
                Z(z[81]);
                Z(z[77]);
                Z(z[83]);
                Z(z[65]);
                Z(z[85]);
                Z(z[86]);
                Z(z[22]);
                Z(z[88]);
                Z(z[89]);
                Z(z[90]);
                Z([a, z[91][1]]);
                Z(z[27]);
                Z(z[28]);
                Z(z[94]);
                Z(z[95]);
                Z(z[56]);
                Z(z[97]);
                Z([a, z[98][1], z[98][2]]);
                Z(z[102]);
                Z([3, 'as7']);
                Z(z[100]);
                Z([a, z[38][1], z[110][2], z[38][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_4);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_13 = true;
        var x = ['./e/b4/a/a.wxml', './e/b4/c/a.wxml', './e/b4/f/c.wxml', './e/dt/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_13_1();
            var cJHD = _v();
            _(r, cJHD);
            if (_oz(z, 0, e, s, gg)) {
                cJHD.wxVkey = 1;
                var hKHD = _n('v');
                _rz(z, hKHD, 'style', 1, e, s, gg);
                _(cJHD, hKHD);
            }
            var oLHD = _n('v');
            _rz(z, oLHD, 'style', 2, e, s, gg);
            _(r, oLHD);
            cJHD.wxXCkey = 1;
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
            var z = gz$gwx_XC_13_2();
            var oNHD = _mz(z, 'v', ['bind:tap', 0, 'class', 1, 'style', 1], [], e, s, gg);
            var lOHD = _v();
            _(oNHD, lOHD);
            if (_oz(z, 3, e, s, gg)) {
                lOHD.wxVkey = 1;
                var aPHD = _mz(z, 'v', ['class', 4, 'style', 1], [], e, s, gg);
                _(lOHD, aPHD);
            } else {
                lOHD.wxVkey = 2;
                var tQHD = _mz(z, 'v', ['class', 6, 'style', 1], [], e, s, gg);
                _(lOHD, tQHD);
            }
            lOHD.wxXCkey = 1;
            _(r, oNHD);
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
            var z = gz$gwx_XC_13_3();
            var bSHD = _n('v');
            _rz(z, bSHD, 'class', 0, e, s, gg);
            var oTHD = _n('v');
            _rz(z, oTHD, 'style', 1, e, s, gg);
            _(bSHD, oTHD);
            var xUHD = _n('v');
            _rz(z, xUHD, 'class', 2, e, s, gg);
            var fWHD = _mz(z, 'a', ['mode', 3, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(xUHD, fWHD);
            var oVHD = _v();
            _(xUHD, oVHD);
            if (_oz(z, 6, e, s, gg)) {
                oVHD.wxVkey = 1;
                var cXHD = _n('v');
                _rz(z, cXHD, 'class', 7, e, s, gg);
                var hYHD = _oz(z, 8, e, s, gg);
                _(cXHD, hYHD);
                _(oVHD, cXHD);
            } else if (_oz(z, 9, e, s, gg)) {
                oVHD.wxVkey = 2;
                var oZHD = _n('v');
                _rz(z, oZHD, 'class', 10, e, s, gg);
                var c1HD = _oz(z, 11, e, s, gg);
                _(oZHD, c1HD);
                _(oVHD, oZHD);
                var o2HD = _n('v');
                _rz(z, o2HD, 'class', 12, e, s, gg);
                var l3HD = _oz(z, 13, e, s, gg);
                _(o2HD, l3HD);
                _(oVHD, o2HD);
            }
            var a4HD = _n('slot');
            _(xUHD, a4HD);
            oVHD.wxXCkey = 1;
            _(bSHD, xUHD);
            var t5HD = _n('v');
            _rz(z, t5HD, 'style', 14, e, s, gg);
            _(bSHD, t5HD);
            _(r, bSHD);
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx_XC_13_4();
            var b7HD = _v();
            _(r, b7HD);
            if (_oz(z, 0, e, s, gg)) {
                b7HD.wxVkey = 1;
                var o8HD = _mz(z, 'v', ['bindtap', 1, 'catchtouchmove', 1, 'class', 2, 'data-close-type', 3, 'style', 4], [], e, s, gg);
                var x9HD = _v();
                _(o8HD, x9HD);
                if (_oz(z, 6, e, s, gg)) {
                    x9HD.wxVkey = 1;
                    var fAID = _n('v');
                    _rz(z, fAID, 'class', 7, e, s, gg);
                    var cBID = _v();
                    _(fAID, cBID);
                    if (_oz(z, 8, e, s, gg)) {
                        cBID.wxVkey = 1;
                        var oDID = _n('v');
                        _rz(z, oDID, 'class', 9, e, s, gg);
                        var cEID = _oz(z, 10, e, s, gg);
                        _(oDID, cEID);
                        _(cBID, oDID);
                    }
                    var hCID = _v();
                    _(fAID, hCID);
                    if (_oz(z, 11, e, s, gg)) {
                        hCID.wxVkey = 1;
                        var oFID = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                        _(hCID, oFID);
                    }
                    var lGID = _mz(z, 'v', ['class', 14, 'style', 1], [], e, s, gg);
                    var tIID = _mz(z, 'scroll-view', ['scrollY', -1, 'style', 16], [], e, s, gg);
                    var eJID = _mz(z, 'a', ['showImgLoading', -1, 'bind:imgLoadFinish', 17, 'externalStyle', 1, 'mode', 2, 'src', 3], [], e, s, gg);
                    _(tIID, eJID);
                    _(lGID, tIID);
                    var aHID = _v();
                    _(lGID, aHID);
                    if (_oz(z, 21, e, s, gg)) {
                        aHID.wxVkey = 1;
                        var bKID = _mz(z, 'v', ['bind:tap', 22, 'class', 1, 'data-tracking-key', 2], [], e, s, gg);
                        var oLID = _n('e');
                        _rz(z, oLID, 'log', 25, e, s, gg);
                        var xMID = _n('text');
                        var oNID = _oz(z, 26, e, s, gg);
                        _(xMID, oNID);
                        _(oLID, xMID);
                        _(bKID, oLID);
                        var fOID = _mz(z, 'a', ['src', 27, 'vClass', 1], [], e, s, gg);
                        _(bKID, fOID);
                        _(aHID, bKID);
                    }
                    aHID.wxXCkey = 1;
                    aHID.wxXCkey = 3;
                    _(fAID, lGID);
                    var cPID = _mz(z, 'v', ['class', 29, 'style', 1], [], e, s, gg);
                    var hQID = _v();
                    _(cPID, hQID);
                    if (_oz(z, 31, e, s, gg)) {
                        hQID.wxVkey = 1;
                        var oTID = _mz(z, 'v', ['bind:tap', 32, 'class', 1], [], e, s, gg);
                        var lUID = _oz(z, 34, e, s, gg);
                        _(oTID, lUID);
                        _(hQID, oTID);
                    }
                    var oRID = _v();
                    _(cPID, oRID);
                    if (_oz(z, 35, e, s, gg)) {
                        oRID.wxVkey = 1;
                        var aVID = _mz(z, 'v', ['bindtap', 36, 'class', 1], [], e, s, gg);
                        var tWID = _oz(z, 38, e, s, gg);
                        _(aVID, tWID);
                        _(oRID, aVID);
                    }
                    var cSID = _v();
                    _(cPID, cSID);
                    if (_oz(z, 39, e, s, gg)) {
                        cSID.wxVkey = 1;
                        var eXID = _mz(z, 'v', ['catch:tap', 40, 'class', 1], [], e, s, gg);
                        var bYID = _oz(z, 42, e, s, gg);
                        _(eXID, bYID);
                        _(cSID, eXID);
                    }
                    hQID.wxXCkey = 1;
                    oRID.wxXCkey = 1;
                    cSID.wxXCkey = 1;
                    _(fAID, cPID);
                    cBID.wxXCkey = 1;
                    hCID.wxXCkey = 1;
                    hCID.wxXCkey = 3;
                    _(x9HD, fAID);
                } else {
                    x9HD.wxVkey = 2;
                    var oZID = _n('v');
                    _rz(z, oZID, 'class', 43, e, s, gg);
                    var o2ID = _n('v');
                    _rz(z, o2ID, 'class', 44, e, s, gg);
                    var c4ID = _n('v');
                    _rz(z, c4ID, 'class', 45, e, s, gg);
                    var h5ID = _oz(z, 46, e, s, gg);
                    _(c4ID, h5ID);
                    _(o2ID, c4ID);
                    var f3ID = _v();
                    _(o2ID, f3ID);
                    if (_oz(z, 47, e, s, gg)) {
                        f3ID.wxVkey = 1;
                        var o6ID = _mz(z, 'a', ['src', 48, 'vClass', 1], [], e, s, gg);
                        _(f3ID, o6ID);
                    }
                    f3ID.wxXCkey = 1;
                    f3ID.wxXCkey = 3;
                    _(oZID, o2ID);
                    var c7ID = _mz(z, 'swiper', ['bindanimationfinish', 50, 'current', 1, 'duration', 2, 'nextMargin', 3, 'previousMargin', 4, 'style', 5], [], e, s, gg);
                    var o8ID = _v();
                    _(c7ID, o8ID);
                    var l9ID = function (tAJD, a0ID, eBJD, gg) {
                        var oDJD = _n('swiper-item');
                        _rz(z, oDJD, 'class', 58, tAJD, a0ID, gg);
                        var xEJD = _mz(z, 'v', ['class', 59, 'style', 1], [], tAJD, a0ID, gg);
                        var oFJD = _v();
                        _(xEJD, oFJD);
                        if (_oz(z, 61, tAJD, a0ID, gg)) {
                            oFJD.wxVkey = 1;
                            var cHJD = _mz(z, 'a', ['showImgLoading', -1, 'bind:imgLoadFinish', 62, 'externalStyle', 1, 'mode', 2, 'src', 3], [], tAJD, a0ID, gg);
                            _(oFJD, cHJD);
                        } else {
                            oFJD.wxVkey = 2;
                            var hIJD = _n('v');
                            _rz(z, hIJD, 'class', 66, tAJD, a0ID, gg);
                            var oJJD = _v();
                            _(hIJD, oJJD);
                            if (_oz(z, 67, tAJD, a0ID, gg)) {
                                oJJD.wxVkey = 1;
                                var lMJD = _n('v');
                                _rz(z, lMJD, 'class', 68, tAJD, a0ID, gg);
                                var aNJD = _oz(z, 69, tAJD, a0ID, gg);
                                _(lMJD, aNJD);
                                _(oJJD, lMJD);
                            }
                            var cKJD = _v();
                            _(hIJD, cKJD);
                            if (_oz(z, 70, tAJD, a0ID, gg)) {
                                cKJD.wxVkey = 1;
                                var tOJD = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 71, 'style', 1], [], tAJD, a0ID, gg);
                                var ePJD = _n('v');
                                _rz(z, ePJD, 'class', 73, tAJD, a0ID, gg);
                                var bQJD = _v();
                                _(ePJD, bQJD);
                                var oRJD = function (oTJD, xSJD, fUJD, gg) {
                                    var hWJD = _mz(z, 'a', ['showImgLoading', -1, 'mode', 77, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], oTJD, xSJD, gg);
                                    _(fUJD, hWJD);
                                    return fUJD;
                                };
                                bQJD.wxXCkey = 4;
                                _2z(z, 75, oRJD, tAJD, a0ID, gg, bQJD, 'imgItem', 'index', 'index');
                                _(tOJD, ePJD);
                                _(cKJD, tOJD);
                            }
                            var oLJD = _v();
                            _(hIJD, oLJD);
                            if (_oz(z, 81, tAJD, a0ID, gg)) {
                                oLJD.wxVkey = 1;
                                var oXJD = _mz(z, 'a', ['showImgLoading', -1, 'mode', 82, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], tAJD, a0ID, gg);
                                _(oLJD, oXJD);
                            }
                            oJJD.wxXCkey = 1;
                            cKJD.wxXCkey = 1;
                            cKJD.wxXCkey = 3;
                            oLJD.wxXCkey = 1;
                            oLJD.wxXCkey = 3;
                            _(oFJD, hIJD);
                        }
                        var fGJD = _v();
                        _(xEJD, fGJD);
                        if (_oz(z, 86, tAJD, a0ID, gg)) {
                            fGJD.wxVkey = 1;
                            var cYJD = _mz(z, 'v', ['catch:tap', 87, 'class', 1, 'data-tracking-key', 2], [], tAJD, a0ID, gg);
                            var oZJD = _n('e');
                            _rz(z, oZJD, 'log', 90, tAJD, a0ID, gg);
                            var l1JD = _n('text');
                            var a2JD = _oz(z, 91, tAJD, a0ID, gg);
                            _(l1JD, a2JD);
                            _(oZJD, l1JD);
                            _(cYJD, oZJD);
                            var t3JD = _mz(z, 'a', ['src', 92, 'vClass', 1], [], tAJD, a0ID, gg);
                            _(cYJD, t3JD);
                            _(fGJD, cYJD);
                        }
                        oFJD.wxXCkey = 1;
                        oFJD.wxXCkey = 3;
                        oFJD.wxXCkey = 3;
                        fGJD.wxXCkey = 1;
                        fGJD.wxXCkey = 3;
                        _(oDJD, xEJD);
                        _(eBJD, oDJD);
                        return eBJD;
                    };
                    o8ID.wxXCkey = 4;
                    _2z(z, 56, l9ID, e, s, gg, o8ID, 'item', 'index', 'index');
                    _(oZID, c7ID);
                    var x1ID = _v();
                    _(oZID, x1ID);
                    if (_oz(z, 94, e, s, gg)) {
                        x1ID.wxVkey = 1;
                        var e4JD = _n('v');
                        _rz(z, e4JD, 'class', 95, e, s, gg);
                        var b5JD = _v();
                        _(e4JD, b5JD);
                        var o6JD = function (o8JD, x7JD, f9JD, gg) {
                            var hAKD = _n('v');
                            _rz(z, hAKD, 'class', 98, o8JD, x7JD, gg);
                            _(f9JD, hAKD);
                            return f9JD;
                        };
                        b5JD.wxXCkey = 2;
                        _2z(z, 96, o6JD, e, s, gg, b5JD, 'item', 'index', '*this');
                        _(x1ID, e4JD);
                    }
                    var oBKD = _mz(z, 'v', ['class', 99, 'style', 1], [], e, s, gg);
                    var cCKD = _v();
                    _(oBKD, cCKD);
                    if (_oz(z, 101, e, s, gg)) {
                        cCKD.wxVkey = 1;
                        var oDKD = _mz(z, 'v', ['catch:tap', 102, 'class', 1], [], e, s, gg);
                        var lEKD = _oz(z, 104, e, s, gg);
                        _(oDKD, lEKD);
                        _(cCKD, oDKD);
                        var aFKD = _mz(z, 'v', ['catch:tap', 105, 'class', 1], [], e, s, gg);
                        var tGKD = _oz(z, 107, e, s, gg);
                        _(aFKD, tGKD);
                        _(cCKD, aFKD);
                    } else {
                        cCKD.wxVkey = 2;
                        var eHKD = _mz(z, 'v', ['catch:tap', 108, 'class', 1], [], e, s, gg);
                        var bIKD = _oz(z, 110, e, s, gg);
                        _(eHKD, bIKD);
                        _(cCKD, eHKD);
                    }
                    cCKD.wxXCkey = 1;
                    _(oZID, oBKD);
                    x1ID.wxXCkey = 1;
                    _(x9HD, oZID);
                }
                var o0HD = _v();
                _(o8HD, o0HD);
                if (_oz(z, 111, e, s, gg)) {
                    o0HD.wxVkey = 1;
                    var oJKD = _n('t');
                    _(o0HD, oJKD);
                }
                x9HD.wxXCkey = 1;
                x9HD.wxXCkey = 3;
                x9HD.wxXCkey = 3;
                o0HD.wxXCkey = 1;
                o0HD.wxXCkey = 3;
                _(b7HD, o8HD);
            } else {
                b7HD.wxVkey = 2;
                var xKKD = _mz(z, 'v', ['bindtap', 112, 'catchtouchmove', 1, 'class', 2, 'data-close-type', 3], [], e, s, gg);
                var oLKD = _v();
                _(xKKD, oLKD);
                if (_oz(z, 116, e, s, gg)) {
                    oLKD.wxVkey = 1;
                    var fMKD = _n('v');
                    _rz(z, fMKD, 'class', 117, e, s, gg);
                    var cNKD = _v();
                    _(fMKD, cNKD);
                    if (_oz(z, 118, e, s, gg)) {
                        cNKD.wxVkey = 1;
                        var oPKD = _n('v');
                        _rz(z, oPKD, 'class', 119, e, s, gg);
                        var cQKD = _oz(z, 120, e, s, gg);
                        _(oPKD, cQKD);
                        _(cNKD, oPKD);
                    }
                    var hOKD = _v();
                    _(fMKD, hOKD);
                    if (_oz(z, 121, e, s, gg)) {
                        hOKD.wxVkey = 1;
                        var oRKD = _mz(z, 'a', ['src', 122, 'vClass', 1], [], e, s, gg);
                        _(hOKD, oRKD);
                    }
                    var lSKD = _mz(z, 'v', ['class', 124, 'style', 1], [], e, s, gg);
                    var tUKD = _mz(z, 'scroll-view', ['scrollY', -1, 'style', 126], [], e, s, gg);
                    var eVKD = _mz(z, 'a', ['showImgLoading', -1, 'bind:imgLoadFinish', 127, 'externalStyle', 1, 'mode', 2, 'src', 3], [], e, s, gg);
                    _(tUKD, eVKD);
                    _(lSKD, tUKD);
                    var aTKD = _v();
                    _(lSKD, aTKD);
                    if (_oz(z, 131, e, s, gg)) {
                        aTKD.wxVkey = 1;
                        var bWKD = _mz(z, 'v', ['bind:tap', 132, 'class', 1, 'data-tracking-key', 2], [], e, s, gg);
                        var oXKD = _n('e');
                        _rz(z, oXKD, 'log', 135, e, s, gg);
                        var xYKD = _n('text');
                        var oZKD = _oz(z, 136, e, s, gg);
                        _(xYKD, oZKD);
                        _(oXKD, xYKD);
                        _(bWKD, oXKD);
                        var f1KD = _mz(z, 'a', ['src', 137, 'vClass', 1], [], e, s, gg);
                        _(bWKD, f1KD);
                        _(aTKD, bWKD);
                    }
                    aTKD.wxXCkey = 1;
                    aTKD.wxXCkey = 3;
                    _(fMKD, lSKD);
                    var c2KD = _mz(z, 'v', ['class', 139, 'style', 1], [], e, s, gg);
                    var h3KD = _v();
                    _(c2KD, h3KD);
                    if (_oz(z, 141, e, s, gg)) {
                        h3KD.wxVkey = 1;
                        var o6KD = _n('v');
                        _rz(z, o6KD, 'bind:tap', 142, e, s, gg);
                        var l7KD = _oz(z, 143, e, s, gg);
                        _(o6KD, l7KD);
                        _(h3KD, o6KD);
                    }
                    var o4KD = _v();
                    _(c2KD, o4KD);
                    if (_oz(z, 144, e, s, gg)) {
                        o4KD.wxVkey = 1;
                        var a8KD = _mz(z, 'v', ['bindtap', 145, 'class', 1], [], e, s, gg);
                        var t9KD = _oz(z, 147, e, s, gg);
                        _(a8KD, t9KD);
                        _(o4KD, a8KD);
                    }
                    var c5KD = _v();
                    _(c2KD, c5KD);
                    if (_oz(z, 148, e, s, gg)) {
                        c5KD.wxVkey = 1;
                        var e0KD = _n('v');
                        _rz(z, e0KD, 'catch:tap', 149, e, s, gg);
                        var bALD = _oz(z, 150, e, s, gg);
                        _(e0KD, bALD);
                        _(c5KD, e0KD);
                    }
                    h3KD.wxXCkey = 1;
                    o4KD.wxXCkey = 1;
                    c5KD.wxXCkey = 1;
                    _(fMKD, c2KD);
                    cNKD.wxXCkey = 1;
                    hOKD.wxXCkey = 1;
                    hOKD.wxXCkey = 3;
                    _(oLKD, fMKD);
                } else {
                    oLKD.wxVkey = 2;
                    var oBLD = _n('v');
                    _rz(z, oBLD, 'class', 151, e, s, gg);
                    var oDLD = _n('v');
                    _rz(z, oDLD, 'class', 152, e, s, gg);
                    var cFLD = _n('v');
                    _rz(z, cFLD, 'class', 153, e, s, gg);
                    var hGLD = _oz(z, 154, e, s, gg);
                    _(cFLD, hGLD);
                    _(oDLD, cFLD);
                    var fELD = _v();
                    _(oDLD, fELD);
                    if (_oz(z, 155, e, s, gg)) {
                        fELD.wxVkey = 1;
                        var oHLD = _mz(z, 'a', ['src', 156, 'vClass', 1], [], e, s, gg);
                        _(fELD, oHLD);
                    }
                    fELD.wxXCkey = 1;
                    fELD.wxXCkey = 3;
                    _(oBLD, oDLD);
                    var cILD = _mz(z, 'swiper', ['bindanimationfinish', 158, 'current', 1, 'duration', 2, 'nextMargin', 3, 'previousMargin', 4, 'style', 5], [], e, s, gg);
                    var oJLD = _v();
                    _(cILD, oJLD);
                    var lKLD = function (tMLD, aLLD, eNLD, gg) {
                        var oPLD = _n('swiper-item');
                        _rz(z, oPLD, 'class', 166, tMLD, aLLD, gg);
                        var xQLD = _mz(z, 'v', ['class', 167, 'style', 1], [], tMLD, aLLD, gg);
                        var oRLD = _v();
                        _(xQLD, oRLD);
                        if (_oz(z, 169, tMLD, aLLD, gg)) {
                            oRLD.wxVkey = 1;
                            var cTLD = _mz(z, 'a', ['showImgLoading', -1, 'bind:imgLoadFinish', 170, 'externalStyle', 1, 'mode', 2, 'src', 3], [], tMLD, aLLD, gg);
                            _(oRLD, cTLD);
                        } else {
                            oRLD.wxVkey = 2;
                            var hULD = _n('v');
                            _rz(z, hULD, 'class', 174, tMLD, aLLD, gg);
                            var oVLD = _v();
                            _(hULD, oVLD);
                            if (_oz(z, 175, tMLD, aLLD, gg)) {
                                oVLD.wxVkey = 1;
                                var lYLD = _n('v');
                                _rz(z, lYLD, 'class', 176, tMLD, aLLD, gg);
                                var aZLD = _oz(z, 177, tMLD, aLLD, gg);
                                _(lYLD, aZLD);
                                _(oVLD, lYLD);
                            }
                            var cWLD = _v();
                            _(hULD, cWLD);
                            if (_oz(z, 178, tMLD, aLLD, gg)) {
                                cWLD.wxVkey = 1;
                                var t1LD = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 179, 'style', 1], [], tMLD, aLLD, gg);
                                var e2LD = _n('v');
                                _rz(z, e2LD, 'class', 181, tMLD, aLLD, gg);
                                var b3LD = _v();
                                _(e2LD, b3LD);
                                var o4LD = function (o6LD, x5LD, f7LD, gg) {
                                    var h9LD = _mz(z, 'a', ['showImgLoading', -1, 'mode', 185, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], o6LD, x5LD, gg);
                                    _(f7LD, h9LD);
                                    return f7LD;
                                };
                                b3LD.wxXCkey = 4;
                                _2z(z, 183, o4LD, tMLD, aLLD, gg, b3LD, 'imgItem', 'index', 'index');
                                _(t1LD, e2LD);
                                _(cWLD, t1LD);
                            }
                            var oXLD = _v();
                            _(hULD, oXLD);
                            if (_oz(z, 189, tMLD, aLLD, gg)) {
                                oXLD.wxVkey = 1;
                                var o0LD = _mz(z, 'a', ['showImgLoading', -1, 'mode', 190, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], tMLD, aLLD, gg);
                                _(oXLD, o0LD);
                            }
                            oVLD.wxXCkey = 1;
                            cWLD.wxXCkey = 1;
                            cWLD.wxXCkey = 3;
                            oXLD.wxXCkey = 1;
                            oXLD.wxXCkey = 3;
                            _(oRLD, hULD);
                        }
                        var fSLD = _v();
                        _(xQLD, fSLD);
                        if (_oz(z, 194, tMLD, aLLD, gg)) {
                            fSLD.wxVkey = 1;
                            var cAMD = _mz(z, 'v', ['catch:tap', 195, 'class', 1, 'data-tracking-key', 2], [], tMLD, aLLD, gg);
                            var oBMD = _n('e');
                            _rz(z, oBMD, 'log', 198, tMLD, aLLD, gg);
                            var lCMD = _n('text');
                            var aDMD = _oz(z, 199, tMLD, aLLD, gg);
                            _(lCMD, aDMD);
                            _(oBMD, lCMD);
                            _(cAMD, oBMD);
                            var tEMD = _mz(z, 'a', ['src', 200, 'vClass', 1], [], tMLD, aLLD, gg);
                            _(cAMD, tEMD);
                            _(fSLD, cAMD);
                        }
                        oRLD.wxXCkey = 1;
                        oRLD.wxXCkey = 3;
                        oRLD.wxXCkey = 3;
                        fSLD.wxXCkey = 1;
                        fSLD.wxXCkey = 3;
                        _(oPLD, xQLD);
                        _(eNLD, oPLD);
                        return eNLD;
                    };
                    oJLD.wxXCkey = 4;
                    _2z(z, 164, lKLD, e, s, gg, oJLD, 'item', 'index', 'index');
                    _(oBLD, cILD);
                    var xCLD = _v();
                    _(oBLD, xCLD);
                    if (_oz(z, 202, e, s, gg)) {
                        xCLD.wxVkey = 1;
                        var eFMD = _n('v');
                        _rz(z, eFMD, 'class', 203, e, s, gg);
                        var bGMD = _v();
                        _(eFMD, bGMD);
                        var oHMD = function (oJMD, xIMD, fKMD, gg) {
                            var hMMD = _n('v');
                            _rz(z, hMMD, 'class', 206, oJMD, xIMD, gg);
                            _(fKMD, hMMD);
                            return fKMD;
                        };
                        bGMD.wxXCkey = 2;
                        _2z(z, 204, oHMD, e, s, gg, bGMD, 'item', 'index', '*this');
                        _(xCLD, eFMD);
                    }
                    var oNMD = _mz(z, 'v', ['catch:tap', 207, 'class', 1, 'style', 2], [], e, s, gg);
                    var cOMD = _oz(z, 210, e, s, gg);
                    _(oNMD, cOMD);
                    _(oBLD, oNMD);
                    xCLD.wxXCkey = 1;
                    _(oLKD, oBLD);
                }
                oLKD.wxXCkey = 1;
                oLKD.wxXCkey = 3;
                oLKD.wxXCkey = 3;
                _(b7HD, xKKD);
            }
            b7HD.wxXCkey = 1;
            b7HD.wxXCkey = 3;
            b7HD.wxXCkey = 3;
            return r;
        };
        e_[x[3]] = {
            f: m3,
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
                g = '$gwx_XC_13';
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
    $gwx_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/a/a.wxml'] = [$gwx_XC_13, './e/b4/a/a.wxml'];
} else {
    __wxAppCode__['e/b4/a/a.wxml'] = $gwx_XC_13('./e/b4/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/c/a.wxml'] = [$gwx_XC_13, './e/b4/c/a.wxml'];
} else {
    __wxAppCode__['e/b4/c/a.wxml'] = $gwx_XC_13('./e/b4/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/f/c.wxml'] = [$gwx_XC_13, './e/b4/f/c.wxml'];
} else {
    __wxAppCode__['e/b4/f/c.wxml'] = $gwx_XC_13('./e/b4/f/c.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/dt/a.wxml'] = [$gwx_XC_13, './e/dt/a.wxml'];
} else {
    __wxAppCode__['e/dt/a.wxml'] = $gwx_XC_13('./e/dt/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['e/b4/a/a.wxss'] = setCssToHead([], undefined, {
        path: './e/b4/a/a.wxss'
    });
    __wxAppCode__['e/b4/c/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'r8{position:relative}\n.',
            [1],
            'r8,.',
            [1],
            'r8 .',
            [1],
            'atk{box-sizing:border-box}\n.',
            [1],
            'r8 .',
            [1],
            'atk{background-color:#fff;border:',
            [0, 2],
            ' solid rgba(0,0,0,.16);border-radius:50%;left:0;position:absolute;top:0}\n.',
            [1],
            'r8 .',
            [1],
            'atk.',
            [1],
            'b{background-color:#ededed;border-color:#e5e5e5}\n.',
            [1],
            'r8 .',
            [1],
            'bnh{background-color:#fff;background-image:url(https://promotion.pddpic.com/promo/ktt/wx/0d31.png.slim.png);background-repeat:no-repeat;background-size:contain;border-radius:50%;box-sizing:border-box;left:0;position:absolute;top:0}\n.',
            [1],
            'r8 .',
            [1],
            'bnh.',
            [1],
            'b{background-image:url(https://promotion.pddpic.com/promo/ktt/wx/5849.png.slim.png)}\n'
        ],
        undefined,
        {
            path: './e/b4/c/a.wxss'
        }
    );
    __wxAppCode__['e/b4/f/c.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'acb{height:100%;position:absolute;width:100%}\n.',
            [1],
            'acb,.',
            [1],
            'acb .',
            [1],
            'bus{align-items:center;display:flex;flex-direction:column}\n.',
            [1],
            'acb .',
            [1],
            'bus .',
            [1],
            'k1{height:',
            [0, 260],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'acb .',
            [1],
            'bus .',
            [1],
            'm2{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'acb .',
            [1],
            'bus .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'acb .',
            [1],
            'bus .',
            [1],
            'dd{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 20],
            '}\n'
        ],
        undefined,
        {
            path: './e/b4/f/c.wxss'
        }
    );
    __wxAppCode__['e/dt/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ap5{background:rgba(0,0,0,.8);height:100%;justify-content:center;top:0}\n.',
            [1],
            'ap5,.',
            [1],
            'asl{align-items:center;display:flex;flex-direction:column;left:0;opacity:0;position:fixed;transition:opacity .3s;visibility:hidden;width:100%;z-index:10005}\n.',
            [1],
            'asl{bottom:',
            [0, 336],
            ';height:calc(100vh - ',
            [0, 378],
            ');justify-content:flex-end}\n.',
            [1],
            'asl.',
            [1],
            'asm .',
            [1],
            'asn.',
            [1],
            'aso{margin-bottom:',
            [0, 47],
            '}\n.',
            [1],
            'asl .',
            [1],
            'asp{margin-bottom:',
            [0, 48],
            '}\n.',
            [1],
            'asq{opacity:1;visibility:visible}\n.',
            [1],
            'ass{color:#fff;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';text-align:center}\n.',
            [1],
            'ass.',
            [1],
            'ast{margin-bottom:',
            [0, 48],
            '}\n.',
            [1],
            'asp{align-items:center;display:flex;flex-direction:column;justify-content:center;width:100%}\n.',
            [1],
            'asp .',
            [1],
            'bq{align-self:flex-end;height:',
            [0, 48],
            ';margin:',
            [0, 40],
            ' ',
            [0, 116],
            ' ',
            [0, 20],
            ' 0;width:',
            [0, 48],
            '}\n.',
            [1],
            'asp .',
            [1],
            'asn{align-items:center;display:flex;height:',
            [0, 48],
            ';justify-content:center;margin-bottom:12px;position:relative;width:100%}\n.',
            [1],
            'asp .',
            [1],
            'asn.',
            [1],
            'aso{height:auto;margin-bottom:',
            [0, 48],
            '}\n.',
            [1],
            'asp .',
            [1],
            'asn .',
            [1],
            'asu{height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 116],
            ';top:0;width:',
            [0, 48],
            '}\n.',
            [1],
            'asp .',
            [1],
            'asv{flex-direction:row;position:relative;width:100%}\n.',
            [1],
            'asp .',
            [1],
            'asv,.',
            [1],
            'asp .',
            [1],
            'asv .',
            [1],
            'asw{display:flex;justify-content:center}\n.',
            [1],
            'asp .',
            [1],
            'asv .',
            [1],
            'asw{align-items:center;background-color:#bfbfbf;border-radius:',
            [0, 8],
            ';color:#58595b;flex-direction:column;font-size:14px;height:100%;position:absolute;right:0;text-align:center;top:50%;transform:translateY(-50%);width:',
            [0, 44],
            '}\n.',
            [1],
            'asp .',
            [1],
            'asv .',
            [1],
            'asw .',
            [1],
            'asx{height:',
            [0, 26],
            ';width:',
            [0, 18],
            '}\n.',
            [1],
            'asp .',
            [1],
            'asy{flex-direction:row}\n.',
            [1],
            'asp .',
            [1],
            'asy,.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk{display:flex;justify-content:center}\n.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk{align-items:center;align-items:stretch;overflow:hidden;position:relative;transition:transform .25s ease}\n.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk .',
            [1],
            'h_{background-color:#fff;border-radius:',
            [0, 12],
            ';padding:',
            [0, 30],
            ';width:',
            [0, 520],
            '}\n.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk .',
            [1],
            'h_ .',
            [1],
            't{-webkit-box-orient:vertical;-webkit-line-clamp:3;color:#010102;display:-webkit-box;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 30],
            ';max-height:',
            [0, 120],
            ';overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk .',
            [1],
            'h_ .',
            [1],
            'id{border-radius:',
            [0, 4],
            ';height:',
            [0, 536],
            ';width:100%}\n.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk .',
            [1],
            'h_ .',
            [1],
            'ux .',
            [1],
            'si{display:flex;flex-wrap:wrap;justify-content:space-between}\n.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk .',
            [1],
            'h_ .',
            [1],
            'ux .',
            [1],
            'si .',
            [1],
            'as0{border-radius:',
            [0, 4],
            ';height:',
            [0, 225],
            ';margin-bottom:',
            [0, 10],
            ';width:',
            [0, 225],
            '}\n.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk .',
            [1],
            'as1{align-items:center;background-color:#bfbfbf;border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;flex-direction:column;font-size:14px;height:100%;justify-content:center;text-align:center;width:',
            [0, 44],
            '}\n.',
            [1],
            'asp .',
            [1],
            'asy .',
            [1],
            'gk .',
            [1],
            'as1 .',
            [1],
            'asx{height:',
            [0, 26],
            ';width:',
            [0, 18],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as2{display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:space-between;margin:',
            [0, 24],
            ' auto 0;width:',
            [0, 520],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as2 :nth-child(2){margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as2 .',
            [1],
            'as3{align-items:center;background:var(--theme-color-green,#07c160);color:#fff;display:flex;justify-content:center;width:',
            [0, 302],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as2 .',
            [1],
            'as3,.',
            [1],
            'asp .',
            [1],
            'as2 .',
            [1],
            'as4{border-radius:',
            [0, 8],
            ';flex:1;height:',
            [0, 90],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as2 .',
            [1],
            'as4{background:transparent;border:1px solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160);line-height:',
            [0, 90],
            ';text-align:center}\n.',
            [1],
            'asp .',
            [1],
            'as5{display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:space-between;margin:',
            [0, 24],
            ' auto 0;width:',
            [0, 520],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as5 :first-child{align-items:center;border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;flex:1;height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 302],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as5 :last-child{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;flex:1;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n.',
            [1],
            'asp .',
            [1],
            'as5 :nth-child(2){margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as6{align-items:center;display:flex;justify-content:center;padding:',
            [0, 24],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as6 .',
            [1],
            'ly{background-color:hsla(0,0%,100%,.4);border-radius:50%;height:',
            [0, 12],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 12],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as6 .',
            [1],
            'ly.',
            [1],
            'lz{background-color:#fff}\n.',
            [1],
            'asp .',
            [1],
            'as6 .',
            [1],
            'ly:last-child{margin-right:0}\n.',
            [1],
            'asp .',
            [1],
            'as7{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin:0 auto}\n.',
            [1],
            'asp .',
            [1],
            'as7,.',
            [1],
            'asp .',
            [1],
            'as8{display:flex;width:',
            [0, 520],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as8{flex-wrap:nowrap;justify-content:space-between}\n.',
            [1],
            'asp .',
            [1],
            'as8 .',
            [1],
            'btn{align-items:center;border-radius:',
            [0, 8],
            ';display:flex;flex:1;font-family:PingFangSC-Regular;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 34],
            '}\n.',
            [1],
            'asp .',
            [1],
            'as8 .',
            [1],
            'as9{background:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'asp .',
            [1],
            'as8 .',
            [1],
            'as_{border:',
            [0, 2],
            ' solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'asp .',
            [1],
            'as8 .',
            [1],
            'as-{margin-left:',
            [0, 24],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./e/dt/a.wxss:1:3386)',
        {
            path: './e/dt/a.wxss'
        }
    );
}
