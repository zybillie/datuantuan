$gwx16_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_2 || [];
        function gz$gwx16_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店铺分享设置']);
                Z([3, 'a2d']);
                Z([3, 'ff-']);
                Z([3, 't']);
                Z([3, '店铺分享文案']);
                Z([3, 'dd']);
                Z([3, 'handleStandardBlur']);
                Z(z[7]);
                Z([3, 'ff9']);
                Z([[7], [3, 'maxlength']]);
                Z([3, 'shareText']);
                Z([3, '输入店铺简介，跟大家介绍一下你的店铺~~']);
                Z([3, 'color: #9C9C9C;font-size: 30rpx;']);
                Z([[7], [3, 'shareText']]);
                Z([3, 'ff_']);
                Z([a, [[6], [[7], [3, 'shareText']], [3, 'length']], [3, '/'], [[7], [3, 'maxlength']]]);
                Z(z[3]);
                Z(z[4]);
                Z([3, '店铺分享图片']);
                Z([3, 'fga']);
                Z([a, [3, '仅支持上传1张或'], [[7], [3, 'MAX_IMG_NUM']], [3, '张']]);
                Z([3, 'fs']);
                Z([3, 'addThumbnail']);
                Z([3, 'deleteThumbnail']);
                Z([3, 'handleGalleryUrlChange']);
                Z([[7], [3, 'imageList']]);
                Z([1, 24]);
                Z([3, 'dtf']);
                Z([1, 212]);
                Z(z[29]);
                Z([[7], [3, 'MAX_IMG_NUM']]);
                Z([3, 'ha']);
                Z([3, 'bh2']);
                Z([a, [3, '不足'], z[21][2], [3, '张时，以第一张作为分享图']]);
                Z([3, 'c9h']);
                Z([3, 'handlePreview']);
                Z([3, 'fgb']);
                Z([3, '保存并预览']);
                Z([3, 'handleConfirm']);
                Z([3, 'uo']);
                Z([3, '保存']);
                Z([[7], [3, 'showPreviewImg']]);
                Z([1, false]);
                Z([3, 'fgc']);
                Z([3, 'widthFix']);
                Z([3, 'wx/0b0f']);
                Z([3, 'fgd']);
                Z([3, 'dvg']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[7], [3, 'shareText']],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, '我发现了'],
                                [[7], [3, 'shopName']]
                            ],
                            [1, '有超好的商品，推荐给你~']
                        ]
                    ]
                ]);
                Z(z[45]);
                Z([3, '630']);
                Z([[7], [3, 'previewImgUrl']]);
                Z([3, 'fge']);
                Z([3, 'Pl']);
                Z([3, 'a37']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_2 = true;
        var x = ['./packageMallToB/pages/mallShare/mallShare.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_2_1();
            var bCM = _n('r');
            _rz(z, bCM, 'style', 0, e, s, gg);
            var xEM = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bCM, xEM);
            var oFM = _n('v');
            _rz(z, oFM, 'class', 2, e, s, gg);
            var fGM = _n('v');
            _rz(z, fGM, 'class', 3, e, s, gg);
            var cHM = _n('v');
            _rz(z, cHM, 'class', 4, e, s, gg);
            var hIM = _oz(z, 5, e, s, gg);
            _(cHM, hIM);
            _(fGM, cHM);
            var oJM = _n('v');
            _rz(z, oJM, 'class', 6, e, s, gg);
            var cKM = _mz(
                z,
                'textarea',
                ['fixed', -1, 'bindblur', 7, 'bindinput', 1, 'class', 2, 'data-maxlength', 3, 'data-path', 4, 'placeholder', 5, 'placeholderStyle', 6, 'value', 7],
                [],
                e,
                s,
                gg
            );
            _(oJM, cKM);
            var oLM = _n('v');
            _rz(z, oLM, 'class', 15, e, s, gg);
            var lMM = _oz(z, 16, e, s, gg);
            _(oLM, lMM);
            _(oJM, oLM);
            _(fGM, oJM);
            _(oFM, fGM);
            var aNM = _n('v');
            _rz(z, aNM, 'class', 17, e, s, gg);
            var tOM = _n('v');
            _rz(z, tOM, 'class', 18, e, s, gg);
            var ePM = _n('text');
            var bQM = _oz(z, 19, e, s, gg);
            _(ePM, bQM);
            _(tOM, ePM);
            var oRM = _n('v');
            _rz(z, oRM, 'class', 20, e, s, gg);
            var xSM = _oz(z, 21, e, s, gg);
            _(oRM, xSM);
            _(tOM, oRM);
            _(aNM, tOM);
            var oTM = _n('v');
            _rz(z, oTM, 'class', 22, e, s, gg);
            var fUM = _mz(
                z,
                'ee',
                [
                    'bind:addImage',
                    23,
                    'bind:deleteGallery',
                    1,
                    'bind:onGalleryUrlChange',
                    2,
                    'galleryUrl',
                    3,
                    'grap',
                    4,
                    'itemClass',
                    5,
                    'itemHeight',
                    6,
                    'itemWidth',
                    7,
                    'length',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(oTM, fUM);
            _(aNM, oTM);
            _(oFM, aNM);
            var cVM = _n('t');
            _(oFM, cVM);
            var hWM = _n('v');
            _rz(z, hWM, 'class', 32, e, s, gg);
            var oXM = _n('v');
            _rz(z, oXM, 'class', 33, e, s, gg);
            var cYM = _oz(z, 34, e, s, gg);
            _(oXM, cYM);
            _(hWM, oXM);
            var oZM = _n('v');
            _rz(z, oZM, 'class', 35, e, s, gg);
            var l1M = _mz(z, 'v', ['bindtap', 36, 'class', 1], [], e, s, gg);
            var a2M = _oz(z, 38, e, s, gg);
            _(l1M, a2M);
            _(oZM, l1M);
            var t3M = _mz(z, 'v', ['bindtap', 39, 'class', 1], [], e, s, gg);
            var e4M = _oz(z, 41, e, s, gg);
            _(t3M, e4M);
            _(oZM, t3M);
            _(hWM, oZM);
            var b5M = _n('t');
            _(hWM, b5M);
            _(oFM, hWM);
            _(bCM, oFM);
            var oDM = _v();
            _(bCM, oDM);
            if (_oz(z, 42, e, s, gg)) {
                oDM.wxVkey = 1;
                var o6M = _n('c');
                _rz(z, o6M, 'showClose', 43, e, s, gg);
                var x7M = _n('v');
                _rz(z, x7M, 'class', 44, e, s, gg);
                var o8M = _mz(z, 'a', ['mode', 45, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(x7M, o8M);
                var f9M = _n('v');
                _rz(z, f9M, 'class', 48, e, s, gg);
                var c0M = _oz(z, 49, e, s, gg);
                _(f9M, c0M);
                _(x7M, f9M);
                var hAN = _mz(z, 'a', ['mode', 50, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                _(x7M, hAN);
                var oBN = _mz(z, 'v', ['bindtap', 54, 'class', 1], [], e, s, gg);
                _(x7M, oBN);
                _(o6M, x7M);
                _(oDM, o6M);
            }
            oDM.wxXCkey = 1;
            oDM.wxXCkey = 3;
            _(r, bCM);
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
                g = '$gwx16_XC_2';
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
    $gwx16_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallShare/mallShare.wxml'] = [$gwx16_XC_2, './packageMallToB/pages/mallShare/mallShare.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallShare/mallShare.wxml'] = $gwx16_XC_2('./packageMallToB/pages/mallShare/mallShare.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/pages/mallShare/mallShare.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a2d{padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'a2d .',
            [1],
            'ff-{background-color:#fff;margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'a2d .',
            [1],
            'ff- .',
            [1],
            't{align-items:center;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:1;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'a2d .',
            [1],
            'ff- .',
            [1],
            'fga{color:#9c9c9c;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'a2d .',
            [1],
            'ff- .',
            [1],
            'fs{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'a2d .',
            [1],
            'ff- .',
            [1],
            'dd{background-color:#f5f5f5;border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';padding:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'a2d .',
            [1],
            'ff- .',
            [1],
            'ff9{height:',
            [0, 234],
            ';width:100%}\n.',
            [1],
            'a2d .',
            [1],
            'ff- .',
            [1],
            'ff_{bottom:',
            [0, 32],
            ';color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;position:absolute;right:',
            [0, 24],
            '}\n.',
            [1],
            'a2d .',
            [1],
            'ha{background-color:#fff;bottom:0;left:0;position:fixed;right:0}\n.',
            [1],
            'a2d .',
            [1],
            'ha .',
            [1],
            'bh2{background-color:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';height:',
            [0, 56],
            ';line-height:',
            [0, 56],
            ';text-align:center}\n.',
            [1],
            'a2d .',
            [1],
            'ha .',
            [1],
            'c9h{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'a2d .',
            [1],
            'ha .',
            [1],
            'fgb,.',
            [1],
            'a2d .',
            [1],
            'ha .',
            [1],
            'uo{border-radius:',
            [0, 8],
            ';font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';width:',
            [0, 332],
            '}\n.',
            [1],
            'a2d .',
            [1],
            'ha .',
            [1],
            'fgb{background-color:#fff;border:1px solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'a2d .',
            [1],
            'ha .',
            [1],
            'uo{background-color:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'fgc{height:',
            [0, 574],
            ';padding:',
            [0, 78],
            ' ',
            [0, 24],
            ';position:relative;width:',
            [0, 468],
            '}\n.',
            [1],
            'fgc .',
            [1],
            'fgd{left:0;position:absolute;top:0;width:100%;z-index:-1}\n.',
            [1],
            'fgc .',
            [1],
            'dvg{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;line-height:',
            [0, 36],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'fgc .',
            [1],
            'fge{margin-top:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'fgc .',
            [1],
            'a37{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/07ab.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 29],
            ' ',
            [0, 29],
            ';height:',
            [0, 44],
            ';position:absolute;right:0;top:',
            [0, -28],
            ';transform:translateY(-100%);width:',
            [0, 46],
            '}\n'
        ],
        undefined,
        {
            path: './packageMallToB/pages/mallShare/mallShare.wxss'
        }
    );
}
