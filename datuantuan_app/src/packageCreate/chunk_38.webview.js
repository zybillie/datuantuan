$gwx10_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_32 || [];
        function gz$gwx10_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'gk']);
                Z([3, 't']);
                Z([3, '图片装饰']);
                Z([3, 'ah-']);
                Z([3, '图片装饰主要用于团购商品列表，突出商品特性，吸引用户下单（添加装饰不影响用户查看图片详情)']);
                Z([3, 'a4j']);
                Z(z[0]);
                Z([3, 'fp']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1;
        }
        function gz$gwx10_XC_32_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '编辑图片和描述']);
                Z([3, 'a-m']);
                Z([3, 'd36']);
                Z([3, 'd38']);
                Z([3, 'c_a']);
                Z([a, [3, ' '], [[7], [3, 'projectName']], [3, '描述 ']]);
                Z([3, 'dp8']);
                Z([3, 'dp9']);
                Z([a, [[6], [[7], [3, 'goodsDesc']], [3, 'length']]]);
                Z([a, [3, '/'], [[7], [3, 'maxlength']]]);
                Z([3, 'dl']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'd37']);
                Z([[7], [3, 'maxlength']]);
                Z([3, 'goodsDesc']);
                Z([
                    [2, '!'],
                    [[7], [3, 'canEditGoodsDesc']]
                ]);
                Z([
                    [2, '-'],
                    [1, 1]
                ]);
                Z([3, '请输入商品描述']);
                Z([3, 'color: #9C9C9C;font-size: 30rpx;']);
                Z([[7], [3, 'goodsDesc']]);
                Z(z[4]);
                Z(z[5]);
                Z([a, z[6][1], z[6][2], [3, '图片 ']]);
                Z(z[7]);
                Z(z[8]);
                Z([a, [[6], [[7], [3, 'galleryUrl']], [3, 'length']]]);
                Z([3, '/9']);
                Z([3, 'addImage']);
                Z([3, 'changeImage']);
                Z([3, 'deleteGallery']);
                Z([3, 'handleGalleryUrlChange']);
                Z([3, 'handleUploading']);
                Z([[7], [3, 'canEditGalleryUrl']]);
                Z([[7], [3, 'galleryUrl']]);
                Z([1, 24]);
                Z([1, 10]);
                Z([1, 212]);
                Z(z[38]);
                Z([[7], [3, 'imageMark']]);
                Z(z[4]);
                Z(z[5]);
                Z([a, z[6][1], z[6][2], [3, '视频 ']]);
                Z(z[7]);
                Z(z[8]);
                Z([a, [[6], [[7], [3, 'videoList']], [3, 'length']]]);
                Z([3, '/1']);
                Z(z[38]);
                Z(z[38]);
                Z([3, 'appendVideoByUnique']);
                Z([3, 'changeMediaInfo']);
                Z([3, 'endedVideoByUnique']);
                Z([3, 'handleDeleteVideo']);
                Z([[7], [3, 'canEditVideoList']]);
                Z([[7], [3, 'isPlaying']]);
                Z([[6], [[7], [3, 'videoList']], [1, 0]]);
                Z([1, 2]);
                Z([[9], [[8], 'labels', [[7], [3, 'labels']]], [[8], 'extraClass', [1, 'item-main-line']]]);
                Z([3, 'goodsTagsItem']);
                Z([3, 'handleGoToImgMarkSet']);
                Z(z[3]);
                Z([3, 'd38 d39']);
                Z(z[5]);
                Z([3, '图片装饰']);
                Z([3, 'openMarkExplainDialog']);
                Z([3, 'd3_']);
                Z([3, 'h1']);
                Z([3, '添加今日特价、店主推荐等标签']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'imageMark']],
                    [[6], [[7], [3, 'imageMark']], [3, 'markId']]
                ]);
                Z([3, 'a3d lz']);
                Z([3, ' 已设置 ']);
                Z([3, 'd']);
                Z([3, 'a3d']);
                Z([3, ' 未设置 ']);
                Z(z[72]);
                Z([3, 'ha']);
                Z([3, 'handleSave']);
                Z([3, 'x4']);
                Z([3, '保存']);
                Z([[7], [3, 'showMarkExplainDialog']]);
                Z([3, 'closeMarkExplainDialog']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_32 = true;
        var x = ['./packageCreate/pages/createChainDesc/a/a.wxml', './packageCreate/pages/createChainDesc/createChainDesc.wxml', '../../e/f/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_32_1();
            var o2VE = _mz(z, 'c', ['bindclose', 0, 'showClose', 1], [], e, s, gg);
            var f3VE = _n('v');
            _rz(z, f3VE, 'class', 2, e, s, gg);
            var c4VE = _n('v');
            _rz(z, c4VE, 'class', 3, e, s, gg);
            var h5VE = _oz(z, 4, e, s, gg);
            _(c4VE, h5VE);
            _(f3VE, c4VE);
            var o6VE = _n('v');
            _rz(z, o6VE, 'class', 5, e, s, gg);
            var c7VE = _oz(z, 6, e, s, gg);
            _(o6VE, c7VE);
            _(f3VE, o6VE);
            var o8VE = _n('v');
            _rz(z, o8VE, 'class', 7, e, s, gg);
            _(f3VE, o8VE);
            var l9VE = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
            _(f3VE, l9VE);
            _(o2VE, f3VE);
            _(r, o2VE);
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
            var z = gz$gwx10_XC_32_2();
            var tAWE = _n('r');
            _rz(z, tAWE, 'style', 0, e, s, gg);
            var eBWE = e_[x[1]].i;
            _ai(eBWE, x[2], e_, x[1], 2, 2);
            var oDWE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tAWE, oDWE);
            var xEWE = _n('v');
            _rz(z, xEWE, 'class', 2, e, s, gg);
            var oFWE = _n('v');
            _rz(z, oFWE, 'class', 3, e, s, gg);
            var fGWE = _n('v');
            _rz(z, fGWE, 'class', 4, e, s, gg);
            var cHWE = _n('v');
            _rz(z, cHWE, 'class', 5, e, s, gg);
            var hIWE = _oz(z, 6, e, s, gg);
            _(cHWE, hIWE);
            var oJWE = _n('text');
            _rz(z, oJWE, 'class', 7, e, s, gg);
            var cKWE = _n('text');
            _rz(z, cKWE, 'class', 8, e, s, gg);
            var oLWE = _oz(z, 9, e, s, gg);
            _(cKWE, oLWE);
            _(oJWE, cKWE);
            var lMWE = _oz(z, 10, e, s, gg);
            _(oJWE, lMWE);
            _(cHWE, oJWE);
            _(fGWE, cHWE);
            var aNWE = _n('v');
            _rz(z, aNWE, 'class', 11, e, s, gg);
            var tOWE = _mz(
                z,
                'textarea',
                [
                    'autoHeight',
                    -1,
                    'disableDefaultPadding',
                    -1,
                    'bindblur',
                    12,
                    'bindinput',
                    1,
                    'class',
                    2,
                    'data-maxlength',
                    3,
                    'data-path',
                    4,
                    'disabled',
                    5,
                    'maxlength',
                    6,
                    'placeholder',
                    7,
                    'placeholderStyle',
                    8,
                    'value',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(aNWE, tOWE);
            _(fGWE, aNWE);
            _(oFWE, fGWE);
            var ePWE = _n('v');
            _rz(z, ePWE, 'class', 22, e, s, gg);
            var bQWE = _n('v');
            _rz(z, bQWE, 'class', 23, e, s, gg);
            var oRWE = _oz(z, 24, e, s, gg);
            _(bQWE, oRWE);
            var xSWE = _n('text');
            _rz(z, xSWE, 'class', 25, e, s, gg);
            var oTWE = _n('text');
            _rz(z, oTWE, 'class', 26, e, s, gg);
            var fUWE = _oz(z, 27, e, s, gg);
            _(oTWE, fUWE);
            _(xSWE, oTWE);
            var cVWE = _oz(z, 28, e, s, gg);
            _(xSWE, cVWE);
            _(bQWE, xSWE);
            _(ePWE, bQWE);
            var hWWE = _mz(
                z,
                'ee',
                [
                    'bind:addImage',
                    29,
                    'bind:changeImage',
                    1,
                    'bind:deleteGallery',
                    2,
                    'bind:onGalleryUrlChange',
                    3,
                    'bind:onUploading',
                    4,
                    'canEdit',
                    5,
                    'galleryUrl',
                    6,
                    'grap',
                    7,
                    'itemBorderRadius',
                    8,
                    'itemHeight',
                    9,
                    'itemWidth',
                    10,
                    'markInfo',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(ePWE, hWWE);
            _(oFWE, ePWE);
            var oXWE = _n('v');
            _rz(z, oXWE, 'class', 41, e, s, gg);
            var cYWE = _n('v');
            _rz(z, cYWE, 'class', 42, e, s, gg);
            var oZWE = _oz(z, 43, e, s, gg);
            _(cYWE, oZWE);
            var l1WE = _n('text');
            _rz(z, l1WE, 'class', 44, e, s, gg);
            var a2WE = _n('text');
            _rz(z, a2WE, 'class', 45, e, s, gg);
            var t3WE = _oz(z, 46, e, s, gg);
            _(a2WE, t3WE);
            _(l1WE, a2WE);
            var e4WE = _oz(z, 47, e, s, gg);
            _(l1WE, e4WE);
            _(cYWE, l1WE);
            _(oXWE, cYWE);
            var b5WE = _mz(
                z,
                'hv',
                [
                    'addHeight',
                    48,
                    'addWidth',
                    1,
                    'bind:add',
                    2,
                    'bind:changeMediaInfo',
                    3,
                    'bind:ended',
                    4,
                    'bind:onDelete',
                    5,
                    'canEdit',
                    6,
                    'isPlaying',
                    7,
                    'itemContent',
                    8,
                    'videoType',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(oXWE, b5WE);
            _(oFWE, oXWE);
            var o6WE = _v();
            _(oFWE, o6WE);
            var x7WE = _oz(z, 59, e, s, gg);
            var o8WE = _gd(x[1], x7WE, e_, d_);
            if (o8WE) {
                var f9WE = _1z(z, 58, e, s, gg) || {};
                var cur_globalf = gg.f;
                o6WE.wxXCkey = 3;
                o8WE(f9WE, f9WE, o6WE, gg);
                gg.f = cur_globalf;
            } else {
                _w(x7WE, x[1], 4, 1444);
            }
            _(xEWE, oFWE);
            var c0WE = _mz(z, 'v', ['bindtap', 60, 'class', 1], [], e, s, gg);
            var hAXE = _n('v');
            _rz(z, hAXE, 'class', 62, e, s, gg);
            var cCXE = _n('v');
            var oDXE = _n('v');
            _rz(z, oDXE, 'class', 63, e, s, gg);
            var lEXE = _oz(z, 64, e, s, gg);
            _(oDXE, lEXE);
            var aFXE = _mz(z, 'v', ['catchtap', 65, 'class', 1], [], e, s, gg);
            _(oDXE, aFXE);
            _(cCXE, oDXE);
            var tGXE = _n('v');
            _rz(z, tGXE, 'class', 67, e, s, gg);
            var eHXE = _oz(z, 68, e, s, gg);
            _(tGXE, eHXE);
            _(cCXE, tGXE);
            _(hAXE, cCXE);
            var oBXE = _v();
            _(hAXE, oBXE);
            if (_oz(z, 69, e, s, gg)) {
                oBXE.wxVkey = 1;
                var bIXE = _n('v');
                _rz(z, bIXE, 'class', 70, e, s, gg);
                var oJXE = _oz(z, 71, e, s, gg);
                _(bIXE, oJXE);
                var xKXE = _n('v');
                _rz(z, xKXE, 'class', 72, e, s, gg);
                _(bIXE, xKXE);
                _(oBXE, bIXE);
            } else {
                oBXE.wxVkey = 2;
                var oLXE = _n('v');
                _rz(z, oLXE, 'class', 73, e, s, gg);
                var fMXE = _oz(z, 74, e, s, gg);
                _(oLXE, fMXE);
                var cNXE = _n('v');
                _rz(z, cNXE, 'class', 75, e, s, gg);
                _(oLXE, cNXE);
                _(oBXE, oLXE);
            }
            oBXE.wxXCkey = 1;
            _(c0WE, hAXE);
            _(xEWE, c0WE);
            _(tAWE, xEWE);
            var hOXE = _n('v');
            _rz(z, hOXE, 'class', 76, e, s, gg);
            var oPXE = _mz(z, 'v', ['bindtap', 77, 'class', 1], [], e, s, gg);
            var cQXE = _oz(z, 79, e, s, gg);
            _(oPXE, cQXE);
            _(hOXE, oPXE);
            _(tAWE, hOXE);
            var bCWE = _v();
            _(tAWE, bCWE);
            if (_oz(z, 80, e, s, gg)) {
                bCWE.wxVkey = 1;
                var oRXE = _n('mf');
                _rz(z, oRXE, 'bindclose', 81, e, s, gg);
                _(bCWE, oRXE);
            }
            bCWE.wxXCkey = 1;
            bCWE.wxXCkey = 3;
            eBWE.pop();
            _(r, tAWE);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx10_XC_32';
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
    $gwx10_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/createChainDesc/a/a.wxml'] = [$gwx10_XC_32, './packageCreate/pages/createChainDesc/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/createChainDesc/a/a.wxml'] = $gwx10_XC_32('./packageCreate/pages/createChainDesc/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/createChainDesc/createChainDesc.wxml'] = [$gwx10_XC_32, './packageCreate/pages/createChainDesc/createChainDesc.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/createChainDesc/createChainDesc.wxml'] = $gwx10_XC_32('./packageCreate/pages/createChainDesc/createChainDesc.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/createChainDesc/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 48],
            ' ',
            [0, 40],
            ';position:relative;width:',
            [0, 580],
            '}\n.',
            [1],
            'gk .',
            [1],
            'fp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2858.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 48],
            ' ',
            [0, 48],
            ';height:',
            [0, 96],
            ';position:absolute;right:0;top:0;width:',
            [0, 96],
            '}\n.',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';line-height:1;text-align:center}\n.',
            [1],
            'ah-,.',
            [1],
            't{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'ah-{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'a4j{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4fb4.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 280],
            ';width:',
            [0, 500],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/createChainDesc/a/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/createChainDesc/createChainDesc.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dpk{align-items:center;border-bottom:1px solid #f4f4f4;display:flex;font-size:',
            [0, 32],
            ';justify-content:space-around;line-height:',
            [0, 44],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'dpk .',
            [1],
            'b42{color:#151516;flex-shrink:0;width:',
            [0, 176],
            '}\n.',
            [1],
            'dpk .',
            [1],
            'c2w{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 30],
            ';line-height:',
            [0, 52],
            '}\n.',
            [1],
            'dpk .',
            [1],
            'c2w,.',
            [1],
            'dpk .',
            [1],
            'c2w .',
            [1],
            'c{flex-grow:1}\n.',
            [1],
            'dpk .',
            [1],
            'c2w .',
            [1],
            'dpl{display:flex;flex-grow:1}\n.',
            [1],
            'dpk .',
            [1],
            'c2w .',
            [1],
            'dpl .',
            [1],
            'dpm{background-color:rgba(7,193,96,.08);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:inline-block;font-size:',
            [0, 26],
            ';line-height:',
            [0, 28],
            ';margin-right:',
            [0, 16],
            ';padding:',
            [0, 12],
            ' ',
            [0, 16],
            '}\n.',
            [1],
            'dpk .',
            [1],
            'd{flex-shrink:0;margin-left:',
            [0, 8],
            '}\nbody{background:#f5f5f5}\n.',
            [1],
            'd{margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'a-m{padding-bottom:calc(',
            [0, 162],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'd36{background-color:#fff;margin-bottom:',
            [0, 24],
            ';padding:0 0 0 ',
            [0, 32],
            '}\n.',
            [1],
            'd36:last-child{margin-bottom:0}\n.',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 44],
            ';margin-top:',
            [0, -11],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'd37{min-height:',
            [0, 132],
            ';width:100%}\n.',
            [1],
            'd38{box-shadow:0 -1px 0 0 rgba(0,0,0,.04);color:#151516;line-height:1;padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'd38:first-child{box-shadow:none}\n.',
            [1],
            'd38 .',
            [1],
            'c_a{font-size:',
            [0, 30],
            ';padding-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'd38 .',
            [1],
            'dp8{color:#9c9c9c;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'd38 .',
            [1],
            'dp9{color:#58595b}\n.',
            [1],
            'd38.',
            [1],
            'd39{justify-content:space-between}\n.',
            [1],
            'd38.',
            [1],
            'd39,.',
            [1],
            'd38.',
            [1],
            'd39 .',
            [1],
            'c_a{align-items:center;display:flex}\n.',
            [1],
            'd38.',
            [1],
            'd39 .',
            [1],
            'c_a{padding-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'd38.',
            [1],
            'd39 .',
            [1],
            'c_a .',
            [1],
            'd3_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/eedb.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';margin-top:',
            [0, -2],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'd38.',
            [1],
            'd39 .',
            [1],
            'h1{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'd38.',
            [1],
            'd39 .',
            [1],
            'a3d{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 30],
            ';line-height:1.5}\n.',
            [1],
            'd38.',
            [1],
            'd39 .',
            [1],
            'a3d.',
            [1],
            'lz{color:#58595b}\n.',
            [1],
            'dpk{padding:',
            [0, 28],
            ' ',
            [0, 32],
            ' ',
            [0, 28],
            ' 0}\n.',
            [1],
            'ha{background-color:#fff;bottom:0;box-shadow:0 -1px 0 0 #f0f0f0;left:0;padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' calc(',
            [0, 24],
            ' + env(safe-area-inset-bottom));position:fixed;right:0;z-index:999}\n.',
            [1],
            'x4{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';line-height:1;padding:',
            [0, 28],
            ' 0;text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/createChainDesc/createChainDesc.wxss:1:616)',
        {
            path: './packageCreate/pages/createChainDesc/createChainDesc.wxss'
        }
    );
}
