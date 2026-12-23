$gwx14_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_31 || [];
        function gz$gwx14_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIntroduce']],
                    [1, '个人介绍'],
                    [1, '帮卖必看']
                ]);
                Z([3, 'g2m']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isIntroduce']],
                    [[6], [[7], [3, 'textImg']], [3, 'length']]
                ]);
                Z([3, 'j2']);
                Z([a, [[7], [3, 'nickname']], [3, '的简介']]);
                Z([[7], [3, 'textImg']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'DESCRIBE']]
                ]);
                Z([3, 'g2f']);
                Z([3, 'b7']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'contentList']], [1, 0]]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'POSTER']]
                ]);
                Z(z[9]);
                Z([3, 'handlePreviewPoster']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'contentList']], [1, 0]]);
                Z([3, 'g2h']);
                Z([3, 'widthFix']);
                Z([1, 972]);
                Z(z[15]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'THUMBNAIL']]
                ]);
                Z([3, 'g2f g2n']);
                Z([3, 'imgIndex']);
                Z([3, 'imgItem']);
                Z([[6], [[7], [3, 'item']], [3, 'contentList']]);
                Z([3, '*this']);
                Z([3, 'handlePreviewImage']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'imgItem']]);
                Z([3, 'g2j']);
                Z([3, 'aspectFill']);
                Z([1, 306]);
                Z(z[28]);
                Z([
                    [2, '==='],
                    [
                        [2, '%'],
                        [
                            [2, '+'],
                            [[6], [[6], [[7], [3, 'item']], [3, 'contentList']], [3, 'length']],
                            [1, 1]
                        ],
                        [1, 3]
                    ],
                    [1, 0]
                ]);
                Z(z[29]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'textImg']], [3, 'length']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIntroduce']],
                    [1, '暂无个人介绍'],
                    [1, '暂无帮卖必看']
                ]);
                Z([3, 'search']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_31 = true;
        var x = ['./packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_31_1();
            var oH2D = _n('r');
            _rz(z, oH2D, 'style', 0, e, s, gg);
            var aJ2D = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oH2D, aJ2D);
            var tK2D = _n('v');
            _rz(z, tK2D, 'class', 2, e, s, gg);
            var eL2D = _v();
            _(tK2D, eL2D);
            if (_oz(z, 3, e, s, gg)) {
                eL2D.wxVkey = 1;
                var bM2D = _n('v');
                _rz(z, bM2D, 'class', 4, e, s, gg);
                var oN2D = _oz(z, 5, e, s, gg);
                _(bM2D, oN2D);
                _(eL2D, bM2D);
            }
            var xO2D = _v();
            _(tK2D, xO2D);
            var oP2D = function (cR2D, fQ2D, hS2D, gg) {
                var cU2D = _v();
                _(hS2D, cU2D);
                if (_oz(z, 8, cR2D, fQ2D, gg)) {
                    cU2D.wxVkey = 1;
                    var oV2D = _n('v');
                    _rz(z, oV2D, 'class', 9, cR2D, fQ2D, gg);
                    var lW2D = _n('text');
                    _rz(z, lW2D, 'class', 10, cR2D, fQ2D, gg);
                    var aX2D = _oz(z, 11, cR2D, fQ2D, gg);
                    _(lW2D, aX2D);
                    _(oV2D, lW2D);
                    _(cU2D, oV2D);
                } else if (_oz(z, 12, cR2D, fQ2D, gg)) {
                    cU2D.wxVkey = 2;
                    var tY2D = _n('v');
                    _rz(z, tY2D, 'class', 13, cR2D, fQ2D, gg);
                    var eZ2D = _mz(z, 'g', ['bindtap', 14, 'data-src', 1, 'externalClass', 2, 'mode', 3, 'resizeMaxWidth', 4, 'src', 5], [], cR2D, fQ2D, gg);
                    _(tY2D, eZ2D);
                    _(cU2D, tY2D);
                } else if (_oz(z, 20, cR2D, fQ2D, gg)) {
                    cU2D.wxVkey = 3;
                    var b12D = _n('v');
                    _rz(z, b12D, 'class', 21, cR2D, fQ2D, gg);
                    var x32D = _v();
                    _(b12D, x32D);
                    var o42D = function (c62D, f52D, h72D, gg) {
                        var c92D = _mz(z, 'g', ['bindtap', 26, 'data-index', 1, 'data-src', 2, 'externalClass', 3, 'mode', 4, 'resizeWidth', 5, 'src', 6], [], c62D, f52D, gg);
                        _(h72D, c92D);
                        return h72D;
                    };
                    x32D.wxXCkey = 4;
                    _2z(z, 24, o42D, cR2D, fQ2D, gg, x32D, 'imgItem', 'imgIndex', '*this');
                    var o22D = _v();
                    _(b12D, o22D);
                    if (_oz(z, 33, cR2D, fQ2D, gg)) {
                        o22D.wxVkey = 1;
                        var o02D = _n('v');
                        _rz(z, o02D, 'class', 34, cR2D, fQ2D, gg);
                        _(o22D, o02D);
                    }
                    o22D.wxXCkey = 1;
                    _(cU2D, b12D);
                }
                cU2D.wxXCkey = 1;
                cU2D.wxXCkey = 3;
                cU2D.wxXCkey = 3;
                return hS2D;
            };
            xO2D.wxXCkey = 4;
            _2z(z, 6, oP2D, e, s, gg, xO2D, 'item', 'index', 'index');
            eL2D.wxXCkey = 1;
            _(oH2D, tK2D);
            var lI2D = _v();
            _(oH2D, lI2D);
            if (_oz(z, 35, e, s, gg)) {
                lI2D.wxVkey = 1;
                var lA3D = _n('v');
                _rz(z, lA3D, 'class', 36, e, s, gg);
                var aB3D = _mz(z, 'bw', ['hintText', 37, 'type', 1], [], e, s, gg);
                _(lA3D, aB3D);
                _(lI2D, lA3D);
            }
            lI2D.wxXCkey = 1;
            lI2D.wxXCkey = 3;
            _(r, oH2D);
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
                g = '$gwx14_XC_31';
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
    $gwx14_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'] = [
        $gwx14_XC_31,
        './packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'
    ];
} else {
    __wxAppCode__['packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'] = $gwx14_XC_31(
        './packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'g2m,body{background:#fff}\n.',
            [1],
            'g2m{padding:',
            [0, 32],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'g2m .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 36],
            ';word-break:break-all}\n.',
            [1],
            'g2m .',
            [1],
            'g2f,.',
            [1],
            'g2m .',
            [1],
            'j2{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'g2m .',
            [1],
            'g2f:last-child{margin-bottom:0}\n.',
            [1],
            'g2m .',
            [1],
            'g2f.',
            [1],
            'g2n{display:flex;flex-wrap:wrap;justify-content:space-between}\n.',
            [1],
            'g2m .',
            [1],
            'g2f .',
            [1],
            'b7{color:#666;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';white-space:pre-wrap;word-break:break-all}\n.',
            [1],
            'g2m .',
            [1],
            'g2f .',
            [1],
            'g2h{border-radius:',
            [0, 8],
            ';width:100%}\n.',
            [1],
            'g2m .',
            [1],
            'g2f .',
            [1],
            'g2j{border-radius:',
            [0, 8],
            ';display:block;height:',
            [0, 204],
            ';margin-bottom:',
            [0, 16],
            ';width:',
            [0, 204],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxss:1:126)',
        {
            path: './packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxss'
        }
    );
}
