$gwx7_XC_54 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_54 || [];
        function gz$gwx7_XC_54_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'showPageData']]);
                Z([3, 'bun']);
                Z([3, '生成寄样贴纸 ']);
                Z([3, 'UZ']);
                Z([3, 'fn3']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/ef09.png.slim.png']);
                Z(z[1]);
                Z([3, 'aga gj_']);
                Z([3, 'c8z']);
                Z([3, '选择团购']);
                Z([3, 'handleSelectActivity']);
                Z([3, 'by_']);
                Z([[7], [3, 'activityTitle']]);
                Z([3, 'gu']);
                Z([a, [[7], [3, 'activityTitle']]]);
                Z([3, 'dl']);
                Z([3, '选择寄样产品对应的团购 (非必选)']);
                Z([3, 'im']);
                Z([3, 'aga']);
                Z(z[9]);
                Z([3, '上传微信二维码']);
                Z([3, '添加图片']);
                Z([3, 'handleImgChange']);
                Z([[7], [3, 'wxCodeImg']]);
                Z([1, 116]);
                Z(z[25]);
                Z([3, 'bf4']);
                Z([3, 't']);
                Z([3, '使用说明']);
                Z([3, 'e1h']);
                Z([3, '1. 团购非必选项，如选择了团购，贴纸上可展示团购码，如未选择则只展示微信二维码。']);
                Z([3, '2. 点击生成按钮可预览样式，选择心仪的贴纸样式下载。']);
                Z([3, '3. 下载好贴纸素材后可去打印店制作成贴纸或卡片，推荐打印大小为70*107mm。']);
                Z([3, '4. 打印完毕后，将贴纸贴在产品包裹上或将卡片放置在产品的包裹内。']);
                Z([3, '9226404']);
                Z([3, 'handleConfirm']);
                Z([3, '生成寄样贴纸']);
                Z([[7], [3, 'showPosterDialog']]);
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'asp']);
                Z([3, 'b91']);
                Z([3, '寄样贴纸预览 ']);
                Z([[7], [3, 'isModify']]);
                Z([3, 'handleSave']);
                Z([3, 'bhw']);
                Z([3, '保存']);
                Z([3, 'handleModify']);
                Z(z[46]);
                Z([3, '修改']);
                Z([3, 'UX']);
                Z([[7], [3, 'currentIndex']]);
                Z([3, '250']);
                Z([3, '100rpx']);
                Z(z[54]);
                Z([3, 'width: 100%;height: 800rpx;']);
                Z([[7], [3, 'shareImages']]);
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
                Z([3, 'sb']);
                Z([3, 'width: 520rpx; border-radius: 8rpx;']);
                Z([3, 'widthFix']);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isModify']],
                    [
                        [2, '==='],
                        [[7], [3, 'currentIndex']],
                        [[7], [3, 'index']]
                    ]
                ]);
                Z([
                    a,
                    [3, 'gj- '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'name']],
                            [[6], [[7], [3, 'POSTER_TYPE']], [3, 'ACT_QRCODE']]
                        ],
                        [1, 'gka'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'name']],
                            [[6], [[7], [3, 'POSTER_TYPE']], [3, 'ONLY_QRCODE']]
                        ],
                        [1, 'gkb'],
                        [1, '']
                    ]
                ]);
                Z([3, 'ah4']);
                Z([3, 'L']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'bvx']);
                Z([1, 8]);
                Z([3, '最多可以输入8个字']);
                Z([3, 'posterTitle']);
                Z([3, '标题最多8个字']);
                Z([3, 'color:#9c9c9c']);
                Z([[7], [3, 'posterTitle']]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'name']],
                    [[6], [[7], [3, 'POSTER_TYPE']], [3, 'ONLY_QRCODE']]
                ]);
                Z([3, 'ah4 cvf']);
                Z(z[69]);
                Z(z[70]);
                Z([3, 'd37']);
                Z([1, 16]);
                Z([3, '最多可以输入16个字']);
                Z([3, 'posterDesc']);
                Z([3, '标题最多16个字']);
                Z(z[76]);
                Z([[7], [3, 'posterDesc']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'shareImages']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'as6']);
                Z(z[57]);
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
                Z([
                    a,
                    [3, 'jr '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'shareImages']], [3, 'length']],
                            [1, 1]
                        ],
                        [1, ''],
                        [1, 'gkc']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isModify']]
                ]);
                Z([3, 'saveImage']);
                Z([3, 'btn']);
                Z([3, '9226405']);
                Z([3, '保存图片']);
                Z([3, 'sc']);
                Z([3, 'btn b-']);
                Z([3, '9226751']);
                Z([3, '分享给好友']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_54 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_54 = true;
        var x = ['./packageToB/pages/createStickerPoster/createStickerPoster.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_54_1();
            var eR2E = _n('r');
            _rz(z, eR2E, 'style', 0, e, s, gg);
            var xU2E = _n('el');
            xU2E.attr['usePlace'] = true;
            var oV2E = _v();
            _(xU2E, oV2E);
            if (_oz(z, 1, e, s, gg)) {
                oV2E.wxVkey = 1;
                var fW2E = _n('v');
                _rz(z, fW2E, 'class', 2, e, s, gg);
                var cX2E = _oz(z, 3, e, s, gg);
                _(fW2E, cX2E);
                var hY2E = _mz(z, 'g', ['catch:tap', 4, 'externalClass', 1, 'src', 2], [], e, s, gg);
                _(fW2E, hY2E);
                _(oV2E, fW2E);
            }
            oV2E.wxXCkey = 1;
            oV2E.wxXCkey = 3;
            _(eR2E, xU2E);
            var bS2E = _v();
            _(eR2E, bS2E);
            if (_oz(z, 7, e, s, gg)) {
                bS2E.wxVkey = 1;
                var oZ2E = _n('v');
                var c12E = _n('v');
                _rz(z, c12E, 'class', 8, e, s, gg);
                var o22E = _n('v');
                _rz(z, o22E, 'class', 9, e, s, gg);
                var l32E = _oz(z, 10, e, s, gg);
                _(o22E, l32E);
                _(c12E, o22E);
                var a42E = _mz(z, 'v', ['bind:tap', 11, 'class', 1], [], e, s, gg);
                var t52E = _v();
                _(a42E, t52E);
                if (_oz(z, 13, e, s, gg)) {
                    t52E.wxVkey = 1;
                    var e62E = _n('v');
                    _rz(z, e62E, 'class', 14, e, s, gg);
                    var b72E = _oz(z, 15, e, s, gg);
                    _(e62E, b72E);
                    _(t52E, e62E);
                } else {
                    t52E.wxVkey = 2;
                    var o82E = _n('v');
                    _rz(z, o82E, 'class', 16, e, s, gg);
                    var x92E = _oz(z, 17, e, s, gg);
                    _(o82E, x92E);
                    _(t52E, o82E);
                }
                var o02E = _n('v');
                _rz(z, o02E, 'class', 18, e, s, gg);
                _(a42E, o02E);
                t52E.wxXCkey = 1;
                _(c12E, a42E);
                _(oZ2E, c12E);
                var fA3E = _n('v');
                _rz(z, fA3E, 'class', 19, e, s, gg);
                var cB3E = _n('v');
                _rz(z, cB3E, 'class', 20, e, s, gg);
                var hC3E = _oz(z, 21, e, s, gg);
                _(cB3E, hC3E);
                _(fA3E, cB3E);
                var oD3E = _mz(z, 'cr', ['anti', -1, 'noProcessUrl', -1, 'addTitle', 22, 'bind:onImgChange', 1, 'data', 2, 'itemHeight', 3, 'itemWidth', 4], [], e, s, gg);
                _(fA3E, oD3E);
                _(oZ2E, fA3E);
                var cE3E = _n('v');
                _rz(z, cE3E, 'class', 27, e, s, gg);
                _(oZ2E, cE3E);
                var oF3E = _n('v');
                _rz(z, oF3E, 'class', 28, e, s, gg);
                var lG3E = _oz(z, 29, e, s, gg);
                _(oF3E, lG3E);
                _(oZ2E, oF3E);
                var aH3E = _n('v');
                _rz(z, aH3E, 'class', 30, e, s, gg);
                var tI3E = _n('v');
                var eJ3E = _oz(z, 31, e, s, gg);
                _(tI3E, eJ3E);
                _(aH3E, tI3E);
                var bK3E = _n('v');
                var oL3E = _oz(z, 32, e, s, gg);
                _(bK3E, oL3E);
                _(aH3E, bK3E);
                var xM3E = _n('v');
                var oN3E = _oz(z, 33, e, s, gg);
                _(xM3E, oN3E);
                _(aH3E, xM3E);
                var fO3E = _n('v');
                var cP3E = _oz(z, 34, e, s, gg);
                _(fO3E, cP3E);
                _(aH3E, fO3E);
                _(oZ2E, aH3E);
                var hQ3E = _mz(z, 'e', ['useNew', -1, 'log', 35], [], e, s, gg);
                var oR3E = _mz(z, 'hw', ['bind:confirm', 36, 'okText', 1], [], e, s, gg);
                _(hQ3E, oR3E);
                _(oZ2E, hQ3E);
                _(bS2E, oZ2E);
            }
            var oT2E = _v();
            _(eR2E, oT2E);
            if (_oz(z, 38, e, s, gg)) {
                oT2E.wxVkey = 1;
                var cS3E = _mz(z, 'c', ['bind:close', 39, 'showClose', 1], [], e, s, gg);
                var oT3E = _n('v');
                _rz(z, oT3E, 'class', 41, e, s, gg);
                var aV3E = _n('v');
                _rz(z, aV3E, 'class', 42, e, s, gg);
                var eX3E = _oz(z, 43, e, s, gg);
                _(aV3E, eX3E);
                var tW3E = _v();
                _(aV3E, tW3E);
                if (_oz(z, 44, e, s, gg)) {
                    tW3E.wxVkey = 1;
                    var bY3E = _mz(z, 'v', ['catch:tap', 45, 'class', 1], [], e, s, gg);
                    var oZ3E = _oz(z, 47, e, s, gg);
                    _(bY3E, oZ3E);
                    _(tW3E, bY3E);
                } else {
                    tW3E.wxVkey = 2;
                    var x13E = _mz(z, 'v', ['catch:tap', 48, 'class', 1], [], e, s, gg);
                    var o23E = _oz(z, 50, e, s, gg);
                    _(x13E, o23E);
                    _(tW3E, x13E);
                }
                tW3E.wxXCkey = 1;
                _(oT3E, aV3E);
                var f33E = _mz(z, 'swiper', ['bindanimationfinish', 51, 'current', 1, 'duration', 2, 'nextMargin', 3, 'previousMargin', 4, 'style', 5], [], e, s, gg);
                var c43E = _v();
                _(f33E, c43E);
                var h53E = function (c73E, o63E, o83E, gg) {
                    var a03E = _n('swiper-item');
                    _rz(z, a03E, 'class', 59, c73E, o63E, gg);
                    var tA4E = _mz(z, 'v', ['class', 60, 'style', 1], [], c73E, o63E, gg);
                    var bC4E = _mz(z, 'g', ['showImgLoading', -1, 'bind:imgLoadFinish', 62, 'externalStyle', 1, 'mode', 2, 'src', 3], [], c73E, o63E, gg);
                    _(tA4E, bC4E);
                    var eB4E = _v();
                    _(tA4E, eB4E);
                    if (_oz(z, 66, c73E, o63E, gg)) {
                        eB4E.wxVkey = 1;
                        var oD4E = _n('v');
                        _rz(z, oD4E, 'class', 67, c73E, o63E, gg);
                        var oF4E = _n('v');
                        _rz(z, oF4E, 'class', 68, c73E, o63E, gg);
                        var fG4E = _mz(
                            z,
                            'input',
                            [
                                'bindblur',
                                69,
                                'bindinput',
                                1,
                                'class',
                                2,
                                'data-maxlength',
                                3,
                                'data-maxlength-message',
                                4,
                                'data-path',
                                5,
                                'placeholder',
                                6,
                                'placeholderStyle',
                                7,
                                'value',
                                8
                            ],
                            [],
                            c73E,
                            o63E,
                            gg
                        );
                        _(oF4E, fG4E);
                        _(oD4E, oF4E);
                        var xE4E = _v();
                        _(oD4E, xE4E);
                        if (_oz(z, 78, c73E, o63E, gg)) {
                            xE4E.wxVkey = 1;
                            var cH4E = _n('v');
                            _rz(z, cH4E, 'class', 79, c73E, o63E, gg);
                            var hI4E = _mz(
                                z,
                                'input',
                                [
                                    'bindblur',
                                    80,
                                    'bindinput',
                                    1,
                                    'class',
                                    2,
                                    'data-maxlength',
                                    3,
                                    'data-maxlength-message',
                                    4,
                                    'data-path',
                                    5,
                                    'placeholder',
                                    6,
                                    'placeholderStyle',
                                    7,
                                    'value',
                                    8
                                ],
                                [],
                                c73E,
                                o63E,
                                gg
                            );
                            _(cH4E, hI4E);
                            _(xE4E, cH4E);
                        }
                        xE4E.wxXCkey = 1;
                        _(eB4E, oD4E);
                    }
                    eB4E.wxXCkey = 1;
                    _(a03E, tA4E);
                    _(o83E, a03E);
                    return o83E;
                };
                c43E.wxXCkey = 4;
                _2z(z, 57, h53E, e, s, gg, c43E, 'item', 'index', 'index');
                _(oT3E, f33E);
                var lU3E = _v();
                _(oT3E, lU3E);
                if (_oz(z, 89, e, s, gg)) {
                    lU3E.wxVkey = 1;
                    var oJ4E = _n('v');
                    _rz(z, oJ4E, 'class', 90, e, s, gg);
                    var cK4E = _v();
                    _(oJ4E, cK4E);
                    var oL4E = function (aN4E, lM4E, tO4E, gg) {
                        var bQ4E = _n('v');
                        _rz(z, bQ4E, 'class', 93, aN4E, lM4E, gg);
                        _(tO4E, bQ4E);
                        return tO4E;
                    };
                    cK4E.wxXCkey = 2;
                    _2z(z, 91, oL4E, e, s, gg, cK4E, 'item', 'index', '*this');
                    _(lU3E, oJ4E);
                }
                var oR4E = _n('v');
                _rz(z, oR4E, 'class', 94, e, s, gg);
                var xS4E = _v();
                _(oR4E, xS4E);
                if (_oz(z, 95, e, s, gg)) {
                    xS4E.wxVkey = 1;
                    var oT4E = _mz(z, 'v', ['catch:tap', 96, 'class', 1], [], e, s, gg);
                    var fU4E = _mz(z, 'e', ['useNew', -1, 'log', 98], [], e, s, gg);
                    var cV4E = _oz(z, 99, e, s, gg);
                    _(fU4E, cV4E);
                    _(oT4E, fU4E);
                    _(xS4E, oT4E);
                    var hW4E = _mz(z, 'v', ['catch:tap', 100, 'class', 1], [], e, s, gg);
                    var oX4E = _mz(z, 'e', ['useNew', -1, 'log', 102], [], e, s, gg);
                    var cY4E = _oz(z, 103, e, s, gg);
                    _(oX4E, cY4E);
                    _(hW4E, oX4E);
                    _(xS4E, hW4E);
                }
                xS4E.wxXCkey = 1;
                xS4E.wxXCkey = 3;
                _(oT3E, oR4E);
                lU3E.wxXCkey = 1;
                _(cS3E, oT3E);
                _(oT2E, cS3E);
            }
            bS2E.wxXCkey = 1;
            bS2E.wxXCkey = 3;
            oT2E.wxXCkey = 1;
            oT2E.wxXCkey = 3;
            _(r, eR2E);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx7_XC_54';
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
    $gwx7_XC_54();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/createStickerPoster/createStickerPoster.wxml'] = [$gwx7_XC_54, './packageToB/pages/createStickerPoster/createStickerPoster.wxml'];
} else {
    __wxAppCode__['packageToB/pages/createStickerPoster/createStickerPoster.wxml'] = $gwx7_XC_54('./packageToB/pages/createStickerPoster/createStickerPoster.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/createStickerPoster/createStickerPoster.wxss'] = setCssToHead(
        [
            'body{background:#fff}\n.',
            [1],
            'bun{align-items:center;color:#151516;display:flex;font-size:',
            [0, 34],
            ';font-weight:700;justify-content:center;width:100%}\n.',
            [1],
            'bun .',
            [1],
            'fn3{height:',
            [0, 34],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 34],
            '}\n.',
            [1],
            'aga{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'aga.',
            [1],
            'gj_{height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'aga .',
            [1],
            'c8z{color:#151516}\n.',
            [1],
            'aga .',
            [1],
            'by_,.',
            [1],
            'aga .',
            [1],
            'c8z{font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'aga .',
            [1],
            'by_{align-items:center;color:#9c9c9c;display:flex}\n.',
            [1],
            'aga .',
            [1],
            'by_ .',
            [1],
            'gu{color:#58595b;max-width:',
            [0, 450],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'aga .',
            [1],
            'by_ .',
            [1],
            'im{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/274a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'bf4{background:#f5f5f5;height:',
            [0, 24],
            '}\n.',
            [1],
            't{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 92],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'e1h{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'e1h wx-v,.',
            [1],
            'e1h wx-view{margin-bottom:',
            [0, 20],
            '}\n.',
            [1],
            'asp{width:100vw}\n.',
            [1],
            'asp .',
            [1],
            'b91{color:#fff;font-size:',
            [0, 32],
            ';line-height:1;margin-bottom:',
            [0, 24],
            ';padding-left:',
            [0, 280],
            '}\n.',
            [1],
            'asp .',
            [1],
            'b91,.',
            [1],
            'asp .',
            [1],
            'b91 .',
            [1],
            'bhw{align-items:center;display:flex}\n.',
            [1],
            'asp .',
            [1],
            'b91 .',
            [1],
            'bhw{border:1px solid rgba(7,193,96,.4);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';font-weight:700;height:',
            [0, 48],
            ';justify-content:center;margin-left:',
            [0, 16],
            ';width:',
            [0, 80],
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
            'gk{display:flex;justify-content:center}\n.',
            [1],
            'asp .',
            [1],
            'gk{align-items:center;align-items:stretch;overflow:hidden;position:relative;transition:transform .25s ease;width:',
            [0, 520],
            '}\n.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj-{left:',
            [0, 54],
            ';position:absolute;top:',
            [0, 48],
            '}\n.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj-.',
            [1],
            'gka{top:',
            [0, 184],
            '}\n.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj-.',
            [1],
            'gkb{top:',
            [0, 178],
            '}\n.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj- .',
            [1],
            'ah4{align-items:center;background:#fff;border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 64],
            ';justify-content:center;width:',
            [0, 412],
            '}\n.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj- .',
            [1],
            'ah4.',
            [1],
            'cvf{height:',
            [0, 48],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj- .',
            [1],
            'bvx,.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj- .',
            [1],
            'd37{text-align:center;width:',
            [0, 360],
            '}\n.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj- .',
            [1],
            'bvx{color:#151516;font-size:',
            [0, 40],
            ';font-weight:700;height:',
            [0, 60],
            ';line-height:1}\n.',
            [1],
            'asp .',
            [1],
            'gk .',
            [1],
            'gj- .',
            [1],
            'd37{color:#58595b;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';line-height:1}\n.',
            [1],
            'asp .',
            [1],
            'jr{align-items:center;display:flex;height:',
            [0, 90],
            ';justify-content:center}\n.',
            [1],
            'asp .',
            [1],
            'jr.',
            [1],
            'gkc{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'asp .',
            [1],
            'jr .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 248],
            '}\n.',
            [1],
            'asp .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'b-{background:transparent;border:',
            [0, 2],
            ' solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160);margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'as6{align-items:center;display:flex;justify-content:center;padding:',
            [0, 24],
            '}\n.',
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
            'as6 .',
            [1],
            'ly.',
            [1],
            'lz{background-color:#fff}\n.',
            [1],
            'as6 .',
            [1],
            'ly:last-child{margin-right:0}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/createStickerPoster/createStickerPoster.wxss:1:1059)',
        {
            path: './packageToB/pages/createStickerPoster/createStickerPoster.wxss'
        }
    );
}
