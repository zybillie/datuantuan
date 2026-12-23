$gwx14_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_3 || [];
        function gz$gwx14_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [6],
                    [
                        [12],
                        [[6], [[7], [3, 'showGoodsStock']], [3, 'canShow']],
                        [[5], [[5], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'showGoodsStockType']]], [[7], [3, 'goodsInfo']]], [[7], [3, 'authGoodsStock']]]
                    ],
                    [3, 'status']
                ]);
                Z([
                    a,
                    [3, 'agr __'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                            [[12], [[6], [[7], [3, 'showGoodsStock']], [3, 'showQuantityStress']], [[5], [[5], [[5], [[7], [3, 'goodsInfo']]], [[7], [3, 'isB']]], [1, true]]]
                        ],
                        [1, 'stress']
                    ]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isGoodsBlocked']]);
                Z([3, '商品屏蔽中']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isOffShelves']]);
                Z([3, '已下架']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]);
                Z([3, '秒杀已结束']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                    [1, 1]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isB']],
                        [1, '库存不限'],
                        [1, '剩100+件']
                    ]
                ]);
                Z([
                    [2, '>='],
                    [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                    [1, 100]
                ]);
                Z([
                    a,
                    [3, '剩'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isB']],
                        [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                        [1, '100+']
                    ],
                    [3, '件']
                ]);
                Z([
                    [6],
                    [
                        [12],
                        [[6], [[7], [3, 'showGoodsStock']], [3, 'canShow']],
                        [[5], [[5], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'showGoodsStockType']]], [[7], [3, 'goodsInfo']]], [[7], [3, 'authGoodsStock']]]
                    ],
                    [3, 'text']
                ]);
                Z([3, 'agq']);
                Z([
                    a,
                    [3, '\n        '],
                    [
                        [6],
                        [
                            [12],
                            [[6], [[7], [3, 'showGoodsStock']], [3, 'canShow']],
                            [[5], [[5], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'showGoodsStockType']]], [[7], [3, 'goodsInfo']]], [[7], [3, 'authGoodsStock']]]
                        ],
                        [3, 'text']
                    ],
                    [3, '\n    ']
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]],
                            [1, 20]
                        ],
                        [1, '仅剩'],
                        [1, '剩']
                    ]
                ]);
                Z([3, 'agp']);
                Z([a, [[12], [[6], [[7], [3, 'goodsItemTools']], [3, 'getGoodsQuantity']], [[5], [[5], [[7], [3, 'isB']]], [[7], [3, 'goodsInfo']]]]]);
                Z(z[11][3]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_3 = true;
        var x = ['./packageToC/$/d3.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_3_1();
            var hEX = _v();
            _(r, hEX);
            if (_oz(z, 0, e, s, gg)) {
                hEX.wxVkey = 1;
                var oFX = _n('v');
                _rz(z, oFX, 'class', 1, e, s, gg);
                var cGX = _v();
                _(oFX, cGX);
                if (_oz(z, 2, e, s, gg)) {
                    cGX.wxVkey = 1;
                    var oHX = _n('text');
                    var lIX = _oz(z, 3, e, s, gg);
                    _(oHX, lIX);
                    _(cGX, oHX);
                } else if (_oz(z, 4, e, s, gg)) {
                    cGX.wxVkey = 2;
                    var aJX = _n('text');
                    var tKX = _oz(z, 5, e, s, gg);
                    _(aJX, tKX);
                    _(cGX, aJX);
                } else if (_oz(z, 6, e, s, gg)) {
                    cGX.wxVkey = 3;
                    var eLX = _n('text');
                    var bMX = _oz(z, 7, e, s, gg);
                    _(eLX, bMX);
                    _(cGX, eLX);
                } else if (_oz(z, 8, e, s, gg)) {
                    cGX.wxVkey = 4;
                    var oNX = _n('text');
                    var xOX = _oz(z, 9, e, s, gg);
                    _(oNX, xOX);
                    _(cGX, oNX);
                } else if (_oz(z, 10, e, s, gg)) {
                    cGX.wxVkey = 5;
                    var oPX = _n('text');
                    var fQX = _oz(z, 11, e, s, gg);
                    _(oPX, fQX);
                    _(cGX, oPX);
                } else if (_oz(z, 12, e, s, gg)) {
                    cGX.wxVkey = 6;
                    var cRX = _n('text');
                    _rz(z, cRX, 'class', 13, e, s, gg);
                    var hSX = _oz(z, 14, e, s, gg);
                    _(cRX, hSX);
                    _(cGX, cRX);
                } else {
                    cGX.wxVkey = 7;
                    var oTX = _n('text');
                    var cUX = _oz(z, 15, e, s, gg);
                    _(oTX, cUX);
                    var oVX = _n('text');
                    _rz(z, oVX, 'class', 16, e, s, gg);
                    var lWX = _oz(z, 17, e, s, gg);
                    _(oVX, lWX);
                    _(oTX, oVX);
                    var aXX = _oz(z, 18, e, s, gg);
                    _(oTX, aXX);
                    _(cGX, oTX);
                }
                cGX.wxXCkey = 1;
                _(hEX, oFX);
            }
            hEX.wxXCkey = 1;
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
                g = '$gwx14_XC_3';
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
    $gwx14_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/d3.wxml'] = [$gwx14_XC_3, './packageToC/$/d3.wxml'];
} else {
    __wxAppCode__['packageToC/$/d3.wxml'] = $gwx14_XC_3('./packageToC/$/d3.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/$/d3.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'agr{align-items:center;background-color:rgba(0,0,0,.5);color:#fff;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';justify-content:center;width:100%}\n.',
            [1],
            'agr.',
            [1],
            '__stress{background-color:rgba(255,103,34,.7)}\n.',
            [1],
            'agr .',
            [1],
            'agp{margin:0 ',
            [0, 2],
            '}\n.',
            [1],
            'agr .',
            [1],
            'agq{margin-bottom:',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './packageToC/$/d3.wxss'
        }
    );
}
