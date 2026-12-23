$gwx10_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_14 || [];
        function gz$gwx10_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'agc']);
                Z([3, 'r5']);
                Z([3, 'sk']);
                Z([3, 'un']);
                Z([3, '160']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'galleryUrl']], [1, 0]], [3, 'url']],
                    [[7], [3, 'defaultImg']]
                ]);
                Z([
                    a,
                    [3, 'agr '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']],
                            [1, 20]
                        ],
                        [1, 'dnw'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                    [1, 1]
                ]);
                Z([3, '库存不限']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']],
                        [1, 1000000]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                        [1, 0]
                    ]
                ]);
                Z([3, '剩100w+件']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']],
                            [1, 20]
                        ],
                        [1, '仅剩'],
                        [1, '剩']
                    ]
                ]);
                Z([3, 'agp']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']]]);
                Z([3, '件']);
                Z([
                    a,
                    [3, 'z_ '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'isSetted']]
                        ],
                        [1, 'q_'],
                        [1, '']
                    ]
                ]);
                Z([3, 'dpe']);
                Z([3, '_a']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']],
                    [
                        [2, '!'],
                        [[7], [3, 'isSetted']]
                    ]
                ]);
                Z([3, '_i']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isSetted']]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]
                        ],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'labels']],
                            [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'labels']], [3, 'length']]
                        ]
                    ]
                ]);
                Z([3, 'dn3']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]
                ]);
                Z([3, 'ag6']);
                Z([3, 'ag7']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                    [1, 'dn5'],
                    [1, '_t']
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']]);
                Z([a, [3, '限购'], [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']], z[14]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]);
                Z([3, '必须购买']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'labels']]);
                Z([3, 'index']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'labels']],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'labels']], [3, 'length']]
                ]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                    [1, 'dn4'],
                    [1, 'aba']
                ]);
                Z([a, [3, ' '], [[7], [3, 'item']], [3, ' ']]);
                Z(z[16]);
                Z([3, 'ag_']);
                Z([3, 'aha']);
                Z([3, 'ep']);
                Z([3, '￥']);
                Z([a, z[36][1], [[7], [3, 'fmtPrice']], z[36][1]]);
                Z([[7], [3, 'marketPriceYuan']]);
                Z([3, '_z']);
                Z([a, [3, ' ￥'], [[7], [3, 'marketPriceYuan']], z[36][1]]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']], [3, 'length']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, '_v']);
                Z([[7], [3, 'selectSkuName']]);
                Z([3, 'goods-spec-text']);
                Z([a, [3, '/'], [[7], [3, 'selectSkuName']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyDisplay']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isSetted']]
                    ]
                ]);
                Z([3, 'handleGoToSetting']);
                Z([3, 'agb']);
                Z([3, '去设置']);
                Z([[7], [3, 'isSetted']]);
                Z([[7], [3, 'stepPriceStr']]);
                Z([3, 'dpf']);
                Z([3, ' 阶梯价']);
                Z([3, '(¥)']);
                Z([a, z[36][1], [[7], [3, 'stepPriceStr']], z[36][1]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'onlyDisplay']]
                ]);
                Z([3, 'dpg']);
                Z([3, 'handleCancelSetting']);
                Z([3, 'dph']);
                Z([3, '删除']);
                Z(z[52]);
                Z([3, 'rl']);
                Z([3, '修改']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_14 = true;
        var x = ['./packageCreate/a/s/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_14_1();
            var oNHC = _n('v');
            var xOHC = _n('v');
            _rz(z, xOHC, 'class', 0, e, s, gg);
            var oPHC = _n('v');
            _rz(z, oPHC, 'class', 1, e, s, gg);
            var fQHC = _n('v');
            _rz(z, fQHC, 'class', 2, e, s, gg);
            var cRHC = _n('j');
            var hSHC = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 3, 'resizeWidth', 1, 'src', 2], [], e, s, gg);
            _(cRHC, hSHC);
            _(fQHC, cRHC);
            var oTHC = _n('v');
            _rz(z, oTHC, 'class', 6, e, s, gg);
            var cUHC = _v();
            _(oTHC, cUHC);
            if (_oz(z, 7, e, s, gg)) {
                cUHC.wxVkey = 1;
                var oVHC = _n('text');
                var lWHC = _oz(z, 8, e, s, gg);
                _(oVHC, lWHC);
                _(cUHC, oVHC);
            } else if (_oz(z, 9, e, s, gg)) {
                cUHC.wxVkey = 2;
                var aXHC = _n('text');
                var tYHC = _oz(z, 10, e, s, gg);
                _(aXHC, tYHC);
                _(cUHC, aXHC);
            } else {
                cUHC.wxVkey = 3;
                var eZHC = _n('text');
                var b1HC = _oz(z, 11, e, s, gg);
                _(eZHC, b1HC);
                var o2HC = _n('text');
                _rz(z, o2HC, 'class', 12, e, s, gg);
                var x3HC = _oz(z, 13, e, s, gg);
                _(o2HC, x3HC);
                _(eZHC, o2HC);
                var o4HC = _oz(z, 14, e, s, gg);
                _(eZHC, o4HC);
                _(cUHC, eZHC);
            }
            cUHC.wxXCkey = 1;
            _(fQHC, oTHC);
            _(oPHC, fQHC);
            var f5HC = _n('v');
            _rz(z, f5HC, 'class', 15, e, s, gg);
            var c6HC = _n('v');
            _rz(z, c6HC, 'class', 16, e, s, gg);
            var c9HC = _n('v');
            _rz(z, c9HC, 'class', 17, e, s, gg);
            var o0HC = _oz(z, 18, e, s, gg);
            _(c9HC, o0HC);
            _(c6HC, c9HC);
            var h7HC = _v();
            _(c6HC, h7HC);
            if (_oz(z, 19, e, s, gg)) {
                h7HC.wxVkey = 1;
                var lAIC = _n('v');
                _rz(z, lAIC, 'class', 20, e, s, gg);
                var aBIC = _oz(z, 21, e, s, gg);
                _(lAIC, aBIC);
                _(h7HC, lAIC);
            }
            var o8HC = _v();
            _(c6HC, o8HC);
            if (_oz(z, 22, e, s, gg)) {
                o8HC.wxVkey = 1;
                var tCIC = _n('v');
                _rz(z, tCIC, 'class', 23, e, s, gg);
                var eDIC = _v();
                _(tCIC, eDIC);
                if (_oz(z, 24, e, s, gg)) {
                    eDIC.wxVkey = 1;
                    var bEIC = _n('v');
                    _rz(z, bEIC, 'class', 25, e, s, gg);
                    var oFIC = _n('v');
                    _rz(z, oFIC, 'class', 26, e, s, gg);
                    var xGIC = _n('v');
                    _rz(z, xGIC, 'class', 27, e, s, gg);
                    var oHIC = _v();
                    _(xGIC, oHIC);
                    if (_oz(z, 28, e, s, gg)) {
                        oHIC.wxVkey = 1;
                        var fIIC = _oz(z, 29, e, s, gg);
                        _(oHIC, fIIC);
                    } else if (_oz(z, 30, e, s, gg)) {
                        oHIC.wxVkey = 2;
                        var cJIC = _oz(z, 31, e, s, gg);
                        _(oHIC, cJIC);
                    }
                    oHIC.wxXCkey = 1;
                    _(oFIC, xGIC);
                    _(bEIC, oFIC);
                    _(eDIC, bEIC);
                }
                var hKIC = _v();
                _(tCIC, hKIC);
                var oLIC = function (oNIC, cMIC, lOIC, gg) {
                    var tQIC = _v();
                    _(lOIC, tQIC);
                    if (_oz(z, 34, oNIC, cMIC, gg)) {
                        tQIC.wxVkey = 1;
                        var eRIC = _n('v');
                        _rz(z, eRIC, 'class', 35, oNIC, cMIC, gg);
                        var bSIC = _oz(z, 36, oNIC, cMIC, gg);
                        _(eRIC, bSIC);
                        _(tQIC, eRIC);
                    }
                    tQIC.wxXCkey = 1;
                    return lOIC;
                };
                hKIC.wxXCkey = 2;
                _2z(z, 32, oLIC, e, s, gg, hKIC, 'item', 'index', 'index');
                eDIC.wxXCkey = 1;
                _(o8HC, tCIC);
            }
            h7HC.wxXCkey = 1;
            o8HC.wxXCkey = 1;
            _(f5HC, c6HC);
            var oTIC = _n('v');
            _rz(z, oTIC, 'class', 37, e, s, gg);
            var oVIC = _n('v');
            _rz(z, oVIC, 'class', 38, e, s, gg);
            var cXIC = _n('v');
            _rz(z, cXIC, 'class', 39, e, s, gg);
            var c1IC = _n('v');
            _rz(z, c1IC, 'class', 40, e, s, gg);
            var o2IC = _n('text');
            var l3IC = _oz(z, 41, e, s, gg);
            _(o2IC, l3IC);
            _(c1IC, o2IC);
            var a4IC = _oz(z, 42, e, s, gg);
            _(c1IC, a4IC);
            _(cXIC, c1IC);
            var hYIC = _v();
            _(cXIC, hYIC);
            if (_oz(z, 43, e, s, gg)) {
                hYIC.wxVkey = 1;
                var t5IC = _n('v');
                _rz(z, t5IC, 'class', 44, e, s, gg);
                var e6IC = _oz(z, 45, e, s, gg);
                _(t5IC, e6IC);
                _(hYIC, t5IC);
            }
            var oZIC = _v();
            _(cXIC, oZIC);
            if (_oz(z, 46, e, s, gg)) {
                oZIC.wxVkey = 1;
                var b7IC = _n('v');
                _rz(z, b7IC, 'class', 47, e, s, gg);
                var o8IC = _v();
                _(b7IC, o8IC);
                if (_oz(z, 48, e, s, gg)) {
                    o8IC.wxVkey = 1;
                    var x9IC = _n('v');
                    _rz(z, x9IC, 'class', 49, e, s, gg);
                    var o0IC = _oz(z, 50, e, s, gg);
                    _(x9IC, o0IC);
                    _(o8IC, x9IC);
                }
                o8IC.wxXCkey = 1;
                _(oZIC, b7IC);
            }
            hYIC.wxXCkey = 1;
            oZIC.wxXCkey = 1;
            _(oVIC, cXIC);
            var fWIC = _v();
            _(oVIC, fWIC);
            if (_oz(z, 51, e, s, gg)) {
                fWIC.wxVkey = 1;
                var fAJC = _mz(z, 'v', ['bindtap', 52, 'class', 1], [], e, s, gg);
                var cBJC = _oz(z, 54, e, s, gg);
                _(fAJC, cBJC);
                _(fWIC, fAJC);
            }
            fWIC.wxXCkey = 1;
            _(oTIC, oVIC);
            var xUIC = _v();
            _(oTIC, xUIC);
            if (_oz(z, 55, e, s, gg)) {
                xUIC.wxVkey = 1;
                var hCJC = _v();
                _(xUIC, hCJC);
                if (_oz(z, 56, e, s, gg)) {
                    hCJC.wxVkey = 1;
                    var cEJC = _n('v');
                    _rz(z, cEJC, 'class', 57, e, s, gg);
                    var oFJC = _oz(z, 58, e, s, gg);
                    _(cEJC, oFJC);
                    var lGJC = _n('text');
                    var aHJC = _oz(z, 59, e, s, gg);
                    _(lGJC, aHJC);
                    _(cEJC, lGJC);
                    var tIJC = _oz(z, 60, e, s, gg);
                    _(cEJC, tIJC);
                    _(hCJC, cEJC);
                }
                var oDJC = _v();
                _(xUIC, oDJC);
                if (_oz(z, 61, e, s, gg)) {
                    oDJC.wxVkey = 1;
                    var eJJC = _n('v');
                    _rz(z, eJJC, 'class', 62, e, s, gg);
                    var bKJC = _mz(z, 'v', ['bindtap', 63, 'class', 1], [], e, s, gg);
                    var oLJC = _oz(z, 65, e, s, gg);
                    _(bKJC, oLJC);
                    _(eJJC, bKJC);
                    var xMJC = _mz(z, 'v', ['bindtap', 66, 'class', 1], [], e, s, gg);
                    var oNJC = _oz(z, 68, e, s, gg);
                    _(xMJC, oNJC);
                    _(eJJC, xMJC);
                    _(oDJC, eJJC);
                }
                hCJC.wxXCkey = 1;
                oDJC.wxXCkey = 1;
            }
            xUIC.wxXCkey = 1;
            _(f5HC, oTIC);
            _(oPHC, f5HC);
            _(xOHC, oPHC);
            _(oNHC, xOHC);
            _(r, oNHC);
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
                g = '$gwx10_XC_14';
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
    $gwx10_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/s/a.wxml'] = [$gwx10_XC_14, './packageCreate/a/s/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/s/a.wxml'] = $gwx10_XC_14('./packageCreate/a/s/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/a/s/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'agc:first-child{margin-top:0}\n.',
            [1],
            'agc .',
            [1],
            'r5{display:flex}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk{border-radius:',
            [0, 7],
            ';flex-shrink:0;height:',
            [0, 184],
            ';margin-right:',
            [0, 16],
            ';overflow:hidden;position:relative;width:',
            [0, 184],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'un{display:block;height:',
            [0, 184],
            ';width:',
            [0, 184],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'agr{align-items:center;background-color:rgba(0,0,0,.5);bottom:0;color:#fff;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';justify-content:center;left:0;position:absolute;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'agr.',
            [1],
            'dnw{background-color:rgba(255,103,34,.7)}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'agr .',
            [1],
            'agp{margin:0 ',
            [0, 2],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_{display:flex;flex-direction:column;flex-grow:1;overflow:hidden}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_.',
            [1],
            'q_{justify-content:space-between}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe{overflow:hidden;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            '_a{font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            '_a,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            '_i{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            '_i{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3{align-items:center;color:#333;display:flex;flex-wrap:wrap;font-size:0;margin-top:',
            [0, 16],
            ';overflow:hidden;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'aba{background:rgba(7,193,96,.1);color:var(--theme-color-green,#07c160);margin:0 ',
            [0, 6],
            ' ',
            [0, 8],
            ' 0;padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'aba,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'dn4{border-radius:',
            [0, 4],
            ';font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';max-width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'dn4{background:rgba(88,89,91,.08);color:#9c9c9c;margin:0 ',
            [0, 8],
            ' ',
            [0, 8],
            ' 0;padding:0 ',
            [0, 6],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'ag6{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'ag6 .',
            [1],
            'dn5{color:#9c9c9c}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'ag6 .',
            [1],
            '_t,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'ag6 .',
            [1],
            'dn5{align-items:center;border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 4],
            ';display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';justify-content:center;margin-bottom:',
            [0, 8],
            ';margin-right:',
            [0, 4],
            ';padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dn3 .',
            [1],
            'ag6 .',
            [1],
            '_t{color:#58595b}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'ag_{align-items:baseline;display:flex;justify-content:space-between;margin-top:',
            [0, 16],
            ';width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'ag_ .',
            [1],
            'aha{align-items:center;display:flex;flex-grow:1;flex-wrap:wrap;overflow:hidden}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'ag_ .',
            [1],
            'aha .',
            [1],
            'ep{color:#ff6722;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 38],
            ';padding-left:',
            [0, 24],
            ';position:relative;word-break:break-all}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'ag_ .',
            [1],
            'aha .',
            [1],
            'ep wx-text{font-size:',
            [0, 24],
            ';left:0;line-height:1;position:absolute;top:',
            [0, 10],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'ag_ .',
            [1],
            'aha .',
            [1],
            '_z{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-left:',
            [0, 8],
            ';text-decoration:line-through}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'ag_ .',
            [1],
            'aha .',
            [1],
            '_v{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 32],
            ';word-break:break-all}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'ag_ .',
            [1],
            'agb{align-items:center;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;flex-shrink:0;font-size:',
            [0, 28],
            ';height:',
            [0, 52],
            ';justify-content:center;margin-left:',
            [0, 32],
            ';width:',
            [0, 108],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dpf{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dpf wx-text{font-size:',
            [0, 24],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dpg{align-items:center;display:flex;justify-content:flex-end;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dpg .',
            [1],
            'dph,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dpg .',
            [1],
            'rl{align-items:center;border-radius:',
            [0, 8],
            ';display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 52],
            ';justify-content:center;width:',
            [0, 108],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dpg .',
            [1],
            'dph{border:1px solid rgba(0,0,0,.16);color:#151516;margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z_ .',
            [1],
            'dpe .',
            [1],
            'dpg .',
            [1],
            'rl{border:1px solid rgba(7,193,96,.5);color:var(--theme-color-green,#07c160)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/a/s/a.wxss:1:2953)',
        {
            path: './packageCreate/a/s/a.wxss'
        }
    );
}
