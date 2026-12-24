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
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'maskBgColor']]);
                Z([[7], [3, 'show']]);
                Z([3, 'uw']);
                Z([3, 'body']);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'ux']);
                Z([3, 'padding: 0 24rpx']);
                Z([3, 'uy']);
                Z([3, 'chooseImg']);
                Z([3, 'uz u2']);
                Z([3, 'tq']);
                Z([3, 'u3']);
                Z([3, 'u4']);
                Z([3, '从相册选择']);
                Z([3, 'gr']);
                Z([
                    a,
                    [3, '建议尺寸(750*'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'backgroundType']],
                            [1, 1]
                        ],
                        [1, 400],
                        [1, 580]
                    ],
                    [3, ')']
                ]);
                Z([[7], [3, 'backgroundImgList']]);
                Z([3, 'index']);
                Z([3, 'nY']);
                Z([3, 'uz']);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'index']]);
                Z([3, 'aspectFill']);
                Z(z[22]);
                Z([3, 'u0']);
                Z([3, 'dx']);
                Z([3, '40']);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectImgIndex']],
                    [[7], [3, 'index']]
                ]);
                Z(z[28]);
                Z([3, 'u5']);
                Z([3, 'cancel']);
                Z([3, 'btn u6']);
                Z([3, '取消']);
                Z([3, 'submit']);
                Z([3, 'btn lf']);
                Z([3, '确认使用']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_44 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_44 = true;
        var x = ['./packageCenter/$/cc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_44_1();
            var o4RF = _mz(z, 'p', ['bind:close', 0, 'maskBgColor', 1, 'show', 1], [], e, s, gg);
            var l5RF = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var a6RF = _n('v');
            _rz(z, a6RF, 'class', 5, e, s, gg);
            var t7RF = _oz(z, 6, e, s, gg);
            _(a6RF, t7RF);
            _(l5RF, a6RF);
            var e8RF = _mz(z, 'scroll-view', ['scrollX', -1, 'class', 7, 'style', 1], [], e, s, gg);
            var b9RF = _n('v');
            _rz(z, b9RF, 'class', 9, e, s, gg);
            var o0RF = _mz(z, 'v', ['bind:tap', 10, 'class', 1], [], e, s, gg);
            var xASF = _n('v');
            _rz(z, xASF, 'class', 12, e, s, gg);
            var oBSF = _n('v');
            _rz(z, oBSF, 'class', 13, e, s, gg);
            _(xASF, oBSF);
            var fCSF = _n('v');
            _rz(z, fCSF, 'class', 14, e, s, gg);
            var cDSF = _oz(z, 15, e, s, gg);
            _(fCSF, cDSF);
            _(xASF, fCSF);
            var hESF = _n('v');
            _rz(z, hESF, 'class', 16, e, s, gg);
            var oFSF = _oz(z, 17, e, s, gg);
            _(hESF, oFSF);
            _(xASF, hESF);
            _(o0RF, xASF);
            _(b9RF, o0RF);
            var cGSF = _v();
            _(b9RF, cGSF);
            var oHSF = function (aJSF, lISF, tKSF, gg) {
                var bMSF = _mz(z, 'v', ['bind:tap', 20, 'class', 1, 'data-img-src', 2, 'data-index', 3], [], aJSF, lISF, gg);
                var oNSF = _mz(z, 'a', ['mode', 24, 'src', 1, 'vClass', 2], [], aJSF, lISF, gg);
                _(bMSF, oNSF);
                var xOSF = _n('v');
                _rz(z, xOSF, 'class', 27, aJSF, lISF, gg);
                var oPSF = _mz(z, 'm', ['useWhiteTheme', -1, 'height', 28, 'select', 1, 'width', 2], [], aJSF, lISF, gg);
                _(xOSF, oPSF);
                _(bMSF, xOSF);
                _(tKSF, bMSF);
                return tKSF;
            };
            cGSF.wxXCkey = 4;
            _2z(z, 18, oHSF, e, s, gg, cGSF, 'item', 'index', 'index');
            _(e8RF, b9RF);
            _(l5RF, e8RF);
            var fQSF = _n('v');
            _rz(z, fQSF, 'class', 31, e, s, gg);
            var cRSF = _mz(z, 'v', ['bind:tap', 32, 'class', 1], [], e, s, gg);
            var hSSF = _oz(z, 34, e, s, gg);
            _(cRSF, hSSF);
            _(fQSF, cRSF);
            var oTSF = _mz(z, 'v', ['bind:tap', 35, 'class', 1], [], e, s, gg);
            var cUSF = _oz(z, 37, e, s, gg);
            _(oTSF, cUSF);
            _(fQSF, oTSF);
            _(l5RF, fQSF);
            _(o4RF, l5RF);
            _(r, o4RF);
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
                g = '$gwx8_XC_44';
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
    $gwx8_XC_44();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/cc.wxml'] = [$gwx8_XC_44, './packageCenter/$/cc.wxml'];
} else {
    __wxAppCode__['packageCenter/$/cc.wxml'] = $gwx8_XC_44('./packageCenter/$/cc.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/cc.wxss'] = setCssToHead(
        [
            '::-webkit-scrollbar{color:transparent;display:none;height:0;width:0}\n.',
            [1],
            'uw{background-color:#fff;border-top:',
            [0, 2],
            ' solid #f4f4f4;overflow:scroll;padding-bottom:calc(',
            [0, 24],
            ' + env(safe-area-inset-bottom));width:100vw}\n.',
            [1],
            'uw .',
            [1],
            't{font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 32],
            ';padding:',
            [0, 40],
            ' 0 ',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'uw .',
            [1],
            'ux{width:100%}\n.',
            [1],
            'uw .',
            [1],
            'uy{vertical-align:bottom;white-space:nowrap}\n.',
            [1],
            'uw .',
            [1],
            'uy .',
            [1],
            'uz{display:inline-block;margin-right:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'uw .',
            [1],
            'uy .',
            [1],
            'uz .',
            [1],
            'u0{border-radius:',
            [0, 16],
            ';display:block;height:',
            [0, 288],
            ';width:',
            [0, 216],
            '}\n.',
            [1],
            'uw .',
            [1],
            'uy .',
            [1],
            'uz .',
            [1],
            'dx{border-radius:',
            [0, 20],
            ';bottom:',
            [0, 40],
            ';height:',
            [0, 40],
            ';left:',
            [0, 88],
            ';position:absolute;width:',
            [0, 40],
            ';z-index:2}\n.',
            [1],
            'uw .',
            [1],
            'uy .',
            [1],
            'u2{background-color:#f0f0f0;border-radius:',
            [0, 16],
            ';vertical-align:top}\n.',
            [1],
            'uw .',
            [1],
            'uy .',
            [1],
            'u2 .',
            [1],
            'tq{align-items:center;display:flex;flex-direction:column;height:',
            [0, 288],
            ';justify-content:center;line-height:1;padding-top:',
            [0, 24],
            ';width:',
            [0, 216],
            '}\n.',
            [1],
            'uw .',
            [1],
            'uy .',
            [1],
            'u2 .',
            [1],
            'u3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4982.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 68],
            ';width:',
            [0, 68],
            '}\n.',
            [1],
            'uw .',
            [1],
            'uy .',
            [1],
            'u2 .',
            [1],
            'u4{color:#58505b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 28],
            '}\n.',
            [1],
            'uw .',
            [1],
            'uy .',
            [1],
            'u2 .',
            [1],
            'gr{color:#9c9c9c;font-size:',
            [0, 20],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'uw .',
            [1],
            'uy::-webkit-scrollbar{color:transparent;height:0;width:0}\n.',
            [1],
            'uw .',
            [1],
            'u5{justify-content:space-around;margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'uw .',
            [1],
            'u5,.',
            [1],
            'uw .',
            [1],
            'u5 .',
            [1],
            'btn{align-items:center;display:flex}\n.',
            [1],
            'uw .',
            [1],
            'u5 .',
            [1],
            'btn{border-radius:',
            [0, 8],
            ';font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 340],
            '}\n.',
            [1],
            'uw .',
            [1],
            'u5 .',
            [1],
            'u6{border:',
            [0, 2],
            ' solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'uw .',
            [1],
            'u5 .',
            [1],
            'lf{background-color:var(--theme-color-green,#07c160);color:#fff}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/$/cc.wxss:1:1)',
        {
            path: './packageCenter/$/cc.wxss'
        }
    );
}
