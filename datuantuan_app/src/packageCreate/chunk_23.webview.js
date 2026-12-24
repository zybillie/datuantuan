$gwx10_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_16 || [];
        function gz$gwx10_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '海报自动切图']);
                Z([3, 'b69']);
                Z([3, 'asp']);
                Z([3, 'ih']);
                Z([3, 'aspectFill']);
                Z([3, '224']);
                Z([[7], [3, 'posterUrl']]);
                Z([3, 'cb8']);
                Z([3, 'tab-wrap']);
                Z([3, 'handleChange']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'segmentType']],
                            [[6], [[7], [3, 'SEGM_TYPE']], [3, 'square']]
                        ],
                        [1, 'b8a'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'SEGM_TYPE']], [3, 'square']]);
                Z([3, 'dpz']);
                Z([3, '标准 ']);
                Z(z[10]);
                Z([
                    a,
                    z[11][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'segmentType']],
                            [[6], [[7], [3, 'SEGM_TYPE']], [3, 'circle']]
                        ],
                        [1, 'b8a'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'SEGM_TYPE']], [3, 'circle']]);
                Z([3, 'dij']);
                Z([3, '圆形 ']);
                Z([3, 'si']);
                Z([[7], [3, 'segmentUrlList']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([
                    a,
                    [3, 'e9 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isSelected']],
                        [1, 'cn5'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([3, 'uz']);
                Z(z[5]);
                Z(z[6]);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([3, 'handlePreview']);
                Z([3, 'bh1']);
                Z(z[25]);
                Z([3, 'bix']);
                Z([[6], [[7], [3, 'item']], [3, 'isSelected']]);
                Z([1, 138]);
                Z([3, 'aya']);
                Z([3, 'jr']);
                Z([3, 'handleAllSelect']);
                Z([3, 'b0c']);
                Z([[7], [3, 'isAllSelect']]);
                Z([3, '全选']);
                Z([3, 'handleConfirm']);
                Z([3, 'aa']);
                Z([a, [3, '选好了(已选'], [[7], [3, 'selectNum']], [3, ')']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_16 = true;
        var x = ['./packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_16_1();
            var o4LC = _n('r');
            _rz(z, o4LC, 'style', 0, e, s, gg);
            var c5LC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o4LC, c5LC);
            var o6LC = _n('v');
            _rz(z, o6LC, 'class', 2, e, s, gg);
            var l7LC = _n('v');
            _rz(z, l7LC, 'class', 3, e, s, gg);
            var a8LC = _mz(z, 'g', ['externalClass', 4, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
            _(l7LC, a8LC);
            _(o6LC, l7LC);
            var t9LC = _n('v');
            _rz(z, t9LC, 'class', 8, e, s, gg);
            var e0LC = _n('v');
            _rz(z, e0LC, 'class', 9, e, s, gg);
            var bAMC = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-type', 2], [], e, s, gg);
            var oBMC = _n('v');
            _rz(z, oBMC, 'class', 13, e, s, gg);
            _(bAMC, oBMC);
            var xCMC = _oz(z, 14, e, s, gg);
            _(bAMC, xCMC);
            _(e0LC, bAMC);
            var oDMC = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-type', 2], [], e, s, gg);
            var fEMC = _n('v');
            _rz(z, fEMC, 'class', 18, e, s, gg);
            _(oDMC, fEMC);
            var cFMC = _oz(z, 19, e, s, gg);
            _(oDMC, cFMC);
            _(e0LC, oDMC);
            _(t9LC, e0LC);
            var hGMC = _n('v');
            _rz(z, hGMC, 'class', 20, e, s, gg);
            var oHMC = _v();
            _(hGMC, oHMC);
            var cIMC = function (lKMC, oJMC, aLMC, gg) {
                var eNMC = _mz(z, 'v', ['bindtap', 23, 'class', 1, 'data-index', 2], [], lKMC, oJMC, gg);
                var bOMC = _mz(z, 'g', ['externalClass', 26, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], lKMC, oJMC, gg);
                _(eNMC, bOMC);
                var oPMC = _mz(z, 'v', ['catch:tap', 30, 'class', 1, 'data-index', 2], [], lKMC, oJMC, gg);
                _(eNMC, oPMC);
                var xQMC = _n('v');
                _rz(z, xQMC, 'class', 33, lKMC, oJMC, gg);
                var oRMC = _n('m');
                _rz(z, oRMC, 'select', 34, lKMC, oJMC, gg);
                _(xQMC, oRMC);
                _(eNMC, xQMC);
                _(aLMC, eNMC);
                return aLMC;
            };
            oHMC.wxXCkey = 4;
            _2z(z, 21, cIMC, e, s, gg, oHMC, 'item', 'index', 'index');
            _(t9LC, hGMC);
            _(o6LC, t9LC);
            var fSMC = _n('t');
            _rz(z, fSMC, 'deltaHeight', 35, e, s, gg);
            _(o6LC, fSMC);
            var cTMC = _n('v');
            _rz(z, cTMC, 'class', 36, e, s, gg);
            var hUMC = _n('v');
            _rz(z, hUMC, 'class', 37, e, s, gg);
            var oVMC = _mz(z, 'v', ['bindtap', 38, 'class', 1], [], e, s, gg);
            var cWMC = _n('m');
            _rz(z, cWMC, 'select', 40, e, s, gg);
            _(oVMC, cWMC);
            var oXMC = _n('text');
            var lYMC = _oz(z, 41, e, s, gg);
            _(oXMC, lYMC);
            _(oVMC, oXMC);
            _(hUMC, oVMC);
            var aZMC = _mz(z, 'v', ['bindtap', 42, 'class', 1], [], e, s, gg);
            var t1MC = _oz(z, 44, e, s, gg);
            _(aZMC, t1MC);
            _(hUMC, aZMC);
            _(cTMC, hUMC);
            var e2MC = _n('t');
            _(cTMC, e2MC);
            _(o6LC, cTMC);
            _(o4LC, o6LC);
            _(r, o4LC);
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
                g = '$gwx10_XC_16';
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
    $gwx10_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml'] = [$gwx10_XC_16, './packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml'] = $gwx10_XC_16('./packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'asp{align-items:center;display:flex;justify-content:center;padding:',
            [0, 28],
            ' 0}\n.',
            [1],
            'asp .',
            [1],
            'ih{border-radius:',
            [0, 16],
            ';height:',
            [0, 224],
            ';width:',
            [0, 224],
            '}\n.',
            [1],
            'cb8{background:#fff;min-height:',
            [0, 980],
            '}\n.',
            [1],
            'cb8,.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap{border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;width:100%}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:center;line-height:1;width:50%}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'b8a{color:var(--theme-color-green,#07c160);font-weight:700;position:relative}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'b8a::after{background:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:',
            [0, 136],
            ';position:absolute;width:',
            [0, 104],
            '}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'b8a .',
            [1],
            'dpz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/fb0b.png.slim.png")}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'b8a .',
            [1],
            'dij,.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'b8a .',
            [1],
            'dpz{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'b8a .',
            [1],
            'dij{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/64d6.png.slim.png")}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'dpz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c4f8.png.slim.png")}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'dij,.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'dpz{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'cb8 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'dij{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/93fa.png.slim.png")}\n.',
            [1],
            'si{align-items:center;display:flex;flex-wrap:wrap;padding:',
            [0, 32],
            ' 0 ',
            [0, 32],
            ' ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'si .',
            [1],
            'e9{border:1px solid #fff;border-radius:',
            [0, 8],
            ';height:',
            [0, 160],
            ';margin-bottom:',
            [0, 32],
            ';margin-left:',
            [0, 16],
            ';overflow:hidden;position:relative;width:',
            [0, 160],
            '}\n.',
            [1],
            'si .',
            [1],
            'e9:nth-child(4n+1){margin-left:0}\n.',
            [1],
            'si .',
            [1],
            'e9.',
            [1],
            'cn5{border:1px solid #07c160}\n.',
            [1],
            'si .',
            [1],
            'e9 .',
            [1],
            'uz{height:',
            [0, 160],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            'si .',
            [1],
            'e9 .',
            [1],
            'bh1{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6f48.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 42],
            ';left:',
            [0, 8],
            ';position:relative;top:',
            [0, 8],
            ';width:',
            [0, 42],
            ';z-index:11}\n.',
            [1],
            'si .',
            [1],
            'e9 .',
            [1],
            'bh1::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 8],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'si .',
            [1],
            'e9 .',
            [1],
            'bh1{position:absolute}\n.',
            [1],
            'si .',
            [1],
            'e9 .',
            [1],
            'bix{height:',
            [0, 36],
            ';position:relative;right:',
            [0, 8],
            ';top:',
            [0, 8],
            ';width:',
            [0, 36],
            ';z-index:11}\n.',
            [1],
            'si .',
            [1],
            'e9 .',
            [1],
            'bix::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 8],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'si .',
            [1],
            'e9 .',
            [1],
            'bix{position:absolute}\n.',
            [1],
            'aya{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;position:fixed;width:100%;z-index:99}\n.',
            [1],
            'aya .',
            [1],
            'jr{justify-content:space-between;padding:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'aya .',
            [1],
            'jr,.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'b0c{align-items:center;display:flex}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'b0c{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'b0c wx-text{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'aa{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:1;width:',
            [0, 456],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxss:1:2917)',
        {
            path: './packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxss'
        }
    );
}
