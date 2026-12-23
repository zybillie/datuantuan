$gwx10_XC_21 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_21 || [];
        function gz$gwx10_XC_21_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'ds0']);
                Z([[7], [3, 'isSupplyChain']]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showBatSetPrice']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'editConfig']], [3, 'showQuantity']],
                    [[6], [[7], [3, 'editConfig']], [3, 'canEditQuantity']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'editConfig']], [3, 'showCostPrice']],
                    [[6], [[7], [3, 'editConfig']], [3, 'canEditCostPrice']]
                ]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showLimitMinPrice']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'editConfig']], [3, 'showGroupPrice']],
                    [[6], [[7], [3, 'editConfig']], [3, 'canEditGroupPrice']]
                ]);
                Z([[7], [3, 'specList']]);
                Z([3, 'index']);
                Z([3, 'ds8']);
                Z([3, 'specInfo']);
                Z([[6], [[7], [3, 'item']], [3, 'specDetailList']]);
                Z([3, '*this']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'specInfo']], [3, 'parentName']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'specInfo']], [3, 'parentName']],
                        [1, '默认规格']
                    ]
                ]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showPrice']]);
                Z(z[3]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'Price']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'inputclass', [1, 'supply-price']]
                ]);
                Z([3, 'price-input']);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'Price']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'editConfig', [[7], [3, 'editConfig']]]
                ]);
                Z(z[19]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showCostPrice']]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'CostPrice']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'editConfig', [[7], [3, 'editConfig']]]
                ]);
                Z(z[19]);
                Z(z[7]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'LimitMinPrice']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'editConfig', [[7], [3, 'editConfig']]]
                ]);
                Z(z[19]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showGroupPrice']]);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[8], 'key', [1, 'GroupPrice']], [[8], 'index', [[7], [3, 'index']]]], [[8], 'item', [[7], [3, 'item']]]],
                        [[8], 'priceEditMap', [[7], [3, 'priceEditMap']]]
                    ],
                    [[8], 'editConfig', [[7], [3, 'editConfig']]]
                ]);
                Z(z[19]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showQuantity']]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'soldQuantity']],
                        [[6], [[7], [3, 'item']], [3, 'reserveQuantity']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'goodsActivityType']],
                        [1, 1]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
                Z([[6], [[7], [3, 'editConfig']], [3, 'showLimitQuantity']]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'soldQuantity']],
                        [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'reserveQuantity']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'goodsActivityType']],
                        [1, 1]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'skuLimitQuantity']], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'externalSkuId']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'editConfig']], [3, 'showImage']],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'galleryItem']], [3, 'url']],
                        [[6], [[7], [3, 'editConfig']], [3, 'canEditImage']]
                    ]
                ]);
                Z([3, 'dtf']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'galleryItem']], [3, 'url']]);
                Z([3, 'aed']);
                Z([3, 'previewGalleries']);
                Z([[7], [3, 'index']]);
                Z(z[40]);
                Z([3, 'dtg']);
                Z([[6], [[7], [3, 'editConfig']], [3, 'canEditImage']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'galleryItem']], [3, 'showChangeHint']]);
                Z(z[19]);
                Z([
                    [2, '&&'],
                    [
                        [6],
                        [[7], [3, 'editConfig']],
                        [
                            [2, '+'],
                            [1, 'canEdit'],
                            [[7], [3, 'key']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'priceEditMap']], [[7], [3, 'key']]], [3, 'optional']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'key']],
                        [1, 'GroupPrice']
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'discountGroupPrice']],
                        [1, undefined]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_21 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_21 = true;
        var x = ['./packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['price-input'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_21_1();
            var b = x[0] + ':price-input';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                if (_oz(z, 49, e, s, gg)) {
                    oB.wxVkey = 1;
                }
                var xC = _v();
                _(r, xC);
                if (_oz(z, 50, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                oB.wxXCkey = 1;
                xC.wxXCkey = 1;
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_21_1();
            var cLAB = _n('r');
            _rz(z, cLAB, 'style', 0, e, s, gg);
            var hMAB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cLAB, hMAB);
            var oNAB = _n('v');
            _rz(z, oNAB, 'class', 2, e, s, gg);
            var cOAB = _v();
            _(oNAB, cOAB);
            if (_oz(z, 3, e, s, gg)) {
                cOAB.wxVkey = 1;
            }
            var oPAB = _v();
            _(oNAB, oPAB);
            if (_oz(z, 4, e, s, gg)) {
                oPAB.wxVkey = 1;
            }
            var lQAB = _v();
            _(oNAB, lQAB);
            if (_oz(z, 5, e, s, gg)) {
                lQAB.wxVkey = 1;
            }
            var aRAB = _v();
            _(oNAB, aRAB);
            if (_oz(z, 6, e, s, gg)) {
                aRAB.wxVkey = 1;
            }
            var tSAB = _v();
            _(oNAB, tSAB);
            if (_oz(z, 7, e, s, gg)) {
                tSAB.wxVkey = 1;
            }
            var eTAB = _v();
            _(oNAB, eTAB);
            if (_oz(z, 8, e, s, gg)) {
                eTAB.wxVkey = 1;
            }
            var bUAB = _v();
            _(oNAB, bUAB);
            var oVAB = function (oXAB, xWAB, fYAB, gg) {
                var h1AB = _n('v');
                _rz(z, h1AB, 'class', 11, oXAB, xWAB, gg);
                var o0AB = _v();
                _(h1AB, o0AB);
                var xABB = function (fCBB, oBBB, cDBB, gg) {
                    var oFBB = _v();
                    _(cDBB, oFBB);
                    if (_oz(z, 15, fCBB, oBBB, gg)) {
                        oFBB.wxVkey = 1;
                    }
                    oFBB.wxXCkey = 1;
                    return cDBB;
                };
                o0AB.wxXCkey = 2;
                _2z(z, 13, xABB, oXAB, xWAB, gg, o0AB, 'specInfo', 'index', '*this');
                var o2AB = _v();
                _(h1AB, o2AB);
                if (_oz(z, 16, oXAB, xWAB, gg)) {
                    o2AB.wxVkey = 1;
                    var cGBB = _v();
                    _(o2AB, cGBB);
                    if (_oz(z, 17, oXAB, xWAB, gg)) {
                        cGBB.wxVkey = 1;
                        var oHBB = _v();
                        _(cGBB, oHBB);
                        var lIBB = _oz(z, 19, oXAB, xWAB, gg);
                        var aJBB = _gd(x[0], lIBB, e_, d_);
                        if (aJBB) {
                            var tKBB = _1z(z, 18, oXAB, xWAB, gg) || {};
                            var cur_globalf = gg.f;
                            oHBB.wxXCkey = 3;
                            aJBB(tKBB, tKBB, oHBB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(lIBB, x[0], 3, 2605);
                        }
                    } else {
                        cGBB.wxVkey = 2;
                        var eLBB = _v();
                        _(cGBB, eLBB);
                        var bMBB = _oz(z, 21, oXAB, xWAB, gg);
                        var oNBB = _gd(x[0], bMBB, e_, d_);
                        if (oNBB) {
                            var xOBB = _1z(z, 20, oXAB, xWAB, gg) || {};
                            var cur_globalf = gg.f;
                            eLBB.wxXCkey = 3;
                            oNBB(xOBB, xOBB, eLBB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(bMBB, x[0], 3, 2858);
                        }
                    }
                    cGBB.wxXCkey = 1;
                }
                var c3AB = _v();
                _(h1AB, c3AB);
                if (_oz(z, 22, oXAB, xWAB, gg)) {
                    c3AB.wxVkey = 1;
                    var oPBB = _v();
                    _(c3AB, oPBB);
                    var fQBB = _oz(z, 24, oXAB, xWAB, gg);
                    var cRBB = _gd(x[0], fQBB, e_, d_);
                    if (cRBB) {
                        var hSBB = _1z(z, 23, oXAB, xWAB, gg) || {};
                        var cur_globalf = gg.f;
                        oPBB.wxXCkey = 3;
                        cRBB(hSBB, hSBB, oPBB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(fQBB, x[0], 3, 3082);
                    }
                }
                var o4AB = _v();
                _(h1AB, o4AB);
                if (_oz(z, 25, oXAB, xWAB, gg)) {
                    o4AB.wxVkey = 1;
                    var oTBB = _v();
                    _(o4AB, oTBB);
                    var cUBB = _oz(z, 27, oXAB, xWAB, gg);
                    var oVBB = _gd(x[0], cUBB, e_, d_);
                    if (oVBB) {
                        var lWBB = _1z(z, 26, oXAB, xWAB, gg) || {};
                        var cur_globalf = gg.f;
                        oTBB.wxXCkey = 3;
                        oVBB(lWBB, lWBB, oTBB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(cUBB, x[0], 3, 3320);
                    }
                }
                var l5AB = _v();
                _(h1AB, l5AB);
                if (_oz(z, 28, oXAB, xWAB, gg)) {
                    l5AB.wxVkey = 1;
                    var aXBB = _v();
                    _(l5AB, aXBB);
                    var tYBB = _oz(z, 30, oXAB, xWAB, gg);
                    var eZBB = _gd(x[0], tYBB, e_, d_);
                    if (eZBB) {
                        var b1BB = _1z(z, 29, oXAB, xWAB, gg) || {};
                        var cur_globalf = gg.f;
                        aXBB.wxXCkey = 3;
                        eZBB(b1BB, b1BB, aXBB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(tYBB, x[0], 3, 3556);
                    }
                }
                var a6AB = _v();
                _(h1AB, a6AB);
                if (_oz(z, 31, oXAB, xWAB, gg)) {
                    a6AB.wxVkey = 1;
                    var o2BB = _v();
                    _(a6AB, o2BB);
                    if (_oz(z, 32, oXAB, xWAB, gg)) {
                        o2BB.wxVkey = 1;
                        var x3BB = _v();
                        _(o2BB, x3BB);
                        if (_oz(z, 33, oXAB, xWAB, gg)) {
                            x3BB.wxVkey = 1;
                        }
                        x3BB.wxXCkey = 1;
                    }
                    o2BB.wxXCkey = 1;
                }
                var t7AB = _v();
                _(h1AB, t7AB);
                if (_oz(z, 34, oXAB, xWAB, gg)) {
                    t7AB.wxVkey = 1;
                    var o4BB = _v();
                    _(t7AB, o4BB);
                    if (_oz(z, 35, oXAB, xWAB, gg)) {
                        o4BB.wxVkey = 1;
                        var f5BB = _v();
                        _(o4BB, f5BB);
                        if (_oz(z, 36, oXAB, xWAB, gg)) {
                            f5BB.wxVkey = 1;
                        }
                        f5BB.wxXCkey = 1;
                    }
                    o4BB.wxXCkey = 1;
                }
                var e8AB = _v();
                _(h1AB, e8AB);
                if (_oz(z, 37, oXAB, xWAB, gg)) {
                    e8AB.wxVkey = 1;
                }
                var b9AB = _v();
                _(h1AB, b9AB);
                if (_oz(z, 38, oXAB, xWAB, gg)) {
                    b9AB.wxVkey = 1;
                    var c6BB = _n('v');
                    _rz(z, c6BB, 'class', 39, oXAB, xWAB, gg);
                    var h7BB = _v();
                    _(c6BB, h7BB);
                    if (_oz(z, 40, oXAB, xWAB, gg)) {
                        h7BB.wxVkey = 1;
                        var o8BB = _n('v');
                        _rz(z, o8BB, 'class', 41, oXAB, xWAB, gg);
                        var o0BB = _mz(z, 'a', ['bindtap', 42, 'data-index', 1, 'src', 2, 'vClass', 3], [], oXAB, xWAB, gg);
                        _(o8BB, o0BB);
                        var c9BB = _v();
                        _(o8BB, c9BB);
                        if (_oz(z, 46, oXAB, xWAB, gg)) {
                            c9BB.wxVkey = 1;
                            var lACB = _v();
                            _(c9BB, lACB);
                            if (_oz(z, 47, oXAB, xWAB, gg)) {
                                lACB.wxVkey = 1;
                            }
                            lACB.wxXCkey = 1;
                        }
                        c9BB.wxXCkey = 1;
                        _(h7BB, o8BB);
                    } else {
                        h7BB.wxVkey = 2;
                    }
                    h7BB.wxXCkey = 1;
                    h7BB.wxXCkey = 3;
                    _(b9AB, c6BB);
                }
                o2AB.wxXCkey = 1;
                c3AB.wxXCkey = 1;
                o4AB.wxXCkey = 1;
                l5AB.wxXCkey = 1;
                a6AB.wxXCkey = 1;
                t7AB.wxXCkey = 1;
                e8AB.wxXCkey = 1;
                b9AB.wxXCkey = 1;
                b9AB.wxXCkey = 3;
                _(fYAB, h1AB);
                return fYAB;
            };
            bUAB.wxXCkey = 4;
            _2z(z, 9, oVAB, e, s, gg, bUAB, 'item', 'index', 'index');
            cOAB.wxXCkey = 1;
            oPAB.wxXCkey = 1;
            lQAB.wxXCkey = 1;
            aRAB.wxXCkey = 1;
            tSAB.wxXCkey = 1;
            eTAB.wxXCkey = 1;
            _(cLAB, oNAB);
            _(r, cLAB);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_21';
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
    $gwx10_XC_21();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'] = [$gwx10_XC_21, './packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml'] = $gwx10_XC_21('./packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.wxml');
}
__wxRoute = 'packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.js';
define(
    'packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.js',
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

        var i = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var a = require('../../$/a5');
        var s = require('../../c');
        (0, a.p)({
            pageProperties: s.a1,
            data: {
                UNLIMITED_GOODS_QUANTITY: s.U,
                isSameQuantity: false,
                isSameLimitMinPrice: false,
                specList: [],
                editingPriceIndex: -1,
                editingCostPriceIndex: -1,
                editingQuantityIndex: -1,
                isSupplyChain: false,
                isCustomDistriHelper: false,
                editConfig: {
                    canEditPrice: true,
                    showPrice: true,
                    canEditQuantity: true,
                    showQuantity: true,
                    canEditImage: true,
                    showImage: true,
                    showBatSetPrice: true,
                    showBatSetQuantity: true,
                    canEditCostPrice: true,
                    showCostPrice: false,
                    canEditLimitMinPrice: true,
                    showLimitMinPrice: false,
                    canEditLimitQuantity: true,
                    showLimitQuantity: false,
                    canEditGroupPrice: true,
                    showGroupPrice: false
                },
                priceEditMap: {
                    Price: {
                        lab: '价格',
                        itemKey: 'priceInYuan',
                        editingIndex: -1
                    },
                    CostPrice: {
                        lab: '供货价',
                        itemKey: 'commissionCostPriceYuan',
                        editingIndex: -1
                    },
                    LimitMinPrice: {
                        lab: '最低团购价',
                        itemKey: 'commissionLimitMinPriceYuan',
                        editingIndex: -1,
                        optional: true
                    },
                    GroupPrice: {
                        lab: '拼团价格',
                        itemKey: 'groupPrice',
                        editingIndex: -1
                    }
                },
                title: '多规格详细设置',
                useSupplyChainPremiun: true,
                supplyChainPremiun: s.a2,
                minSupplyChainPremiun: 20,
                maxSupplyChainPremiun: s.a3
            },
            onLoad: (0, e._)(function () {
                var that = this;
                e.J.listen(123, (t) => {
                    var {
                        specIdsMapSku: e,
                        skuInfoList: a,
                        editConfig: n,
                        isFrom: r = false,
                        isSupplyChain: u = false,
                        useSupplyChainPremiun: p = true,
                        supplyChainPremiun: c = s.a2,
                        maxSupplyChainPremiun: d = s.a3,
                        isCustomDistriHelper: o = false
                    } = t;
                    that.init({
                        isSupplyChain: u,
                        skuInfoList: a,
                        editConfig: n,
                        specIdsMapSku: e,
                        useSupplyChainPremiun: p,
                        supplyChainPremiun: c,
                        isFrom: r,
                        maxSupplyChainPremiun: d,
                        isCustomDistriHelper: o
                    });
                });
                e.J.cancel(123);
                if (that.cancelAddGoodsSepcInfoV2) {
                    that.cancelAddGoodsSepcInfoV2();
                }
                that.cancelAddGoodsSepcInfoV2 = e.J.listenOnce(124, (t) => {
                    var {
                        skuList: e,
                        maxSupplyChainPremiun: a,
                        editConfig: n,
                        isFrom: r,
                        isCustomDistriHelper: u = false,
                        isSupplyChain: p,
                        useSupplyChainPremiun: c,
                        supplyChainPremiun: d
                    } = t;
                    var { skuInfoList: o, specIdsMapSku: l } = (0, s.D)(e);
                    that.init({
                        skuInfoList: o,
                        editConfig: n,
                        specIdsMapSku: l,
                        useSupplyChainPremiun: c,
                        supplyChainPremiun: d,
                        isFrom: r,
                        maxSupplyChainPremiun: a,
                        isCustomDistriHelper: u,
                        isSupplyChain: p
                    });
                });
                e.J.cancelEvent(124);
                return (0, e.f)();
            }),
            onUnload() {
                e.J.cancel(123);
                if (this.cancelAddGoodsSepcInfoV2) {
                    this.cancelAddGoodsSepcInfoV2();
                }
                e.J.cancelEvent(124);
            },
            init(i) {
                var {
                    specIdsMapSku: e,
                    skuInfoList: a,
                    isFrom: n = false,
                    editConfig: r,
                    isSupplyChain: u = false,
                    useSupplyChainPremiun: p = true,
                    supplyChainPremiun: c = s.a2,
                    maxSupplyChainPremiun: d = s.a3,
                    isCustomDistriHelper: o = false
                } = i;
                if (u) {
                    this.setData({
                        isSupplyChain: u,
                        title: '多规格价格设置',
                        maxSupplyChainPremiun: d,
                        useSupplyChainPremiun: p,
                        supplyChainPremiun: p ? c : ''
                    });
                }
                var l = (0, s.q)({
                    skuInfoList: a,
                    isSupplyChain: u,
                    specIdsMapSku: e
                });
                this.setData({
                    specList: l,
                    skuInfoList: a,
                    isSameQuantity: false,
                    isFrom: n,
                    editConfig: t(t({}, this.editConfig), r),
                    isCustomDistriHelper: o
                });
            },
            priceTaped(t) {
                var { editConfig: a } = this;
                var { key: s, index: n } = (0, e.g)(t);
                if (a['canEdit' + s]) {
                    this.setData(i({}, 'priceEditMap.' + s + '.editingIndex', n));
                }
            },
            changePrice(a) {
                var { index: n, key: r, value: u } = (0, e.g)(a);
                var { isSupplyChain: p, useSupplyChainPremiun: c, priceEditMap: d } = this;
                var o = 'isSame' + r;
                var l = this[o];
                var m = {};
                if ('Price' === r && p && c) {
                    m.useSupplyChainPremiun = false;
                }
                if (l) {
                    var h = (this.specList || []).map((e) => {
                        var a = t(t({}, e), {}, i({}, d[r].itemKey, u));
                        ('Price' !== r && 'GroupPrice' !== r) || (a.discountGroupPrice = (0, s.a4)(a.priceInYuan, a.groupPrice));
                        return a;
                    });
                    this.setData(
                        t(
                            t({}, m),
                            {},
                            {
                                specList: h
                            }
                        )
                    );
                } else {
                    var y = this.specList[n];
                    y[d[r].itemKey] = u;
                    this.setData(
                        t(t({}, m), {}, i(i({}, 'specList[' + n + '].' + d[r].itemKey, u), 'specList[' + n + '].discountGroupPrice', (0, s.a4)(y.priceInYuan, y.groupPrice)))
                    );
                }
            },
            handlePremiunBlur(i, t) {
                var { value: a } = (0, e.g)(i);
                this.setPremiun(a, t);
            },
            setPremiun(i, a) {
                var { noSetData: s = false } = void 0 === a ? {} : a;
                var { maxSupplyChainPremiun: n, specList: r, useSupplyChainPremiun: u, supplyChainPremiun: p } = this;
                if (u || i + '' != p + '') {
                    var c = parseFloat(Math.min(Math.max(20, i), n).toFixed(1));
                    var d = r.reduce((i, t, a) => ((i['specList[' + a + '].priceInYuan'] = e.N.price((t.costPriceHigh * c) / 100, 100)), i), {});
                    u || (d.useSupplyChainPremiun = true);
                    s
                        ? (Object.assign(this, {
                              supplyChainPremiun: c
                          }),
                          this.setData(d))
                        : this.setData(
                              t(
                                  t({}, d),
                                  {},
                                  {
                                      supplyChainPremiun: c
                                  }
                              )
                          );
                }
            },
            quantityTaped(i) {
                var {
                    editConfig: { canEditQuantity: t }
                } = this;
                if (t) {
                    var a = (0, e.g)(i, 'index');
                    this.setData({
                        editingQuantityIndex: a
                    });
                }
            },
            limitQuantityTaped(i) {
                var t = (0, e.g)(i, 'index');
                this.setData({
                    editingLimitQuantityIndex: t
                });
            },
            changeLimitQuanity: (0, e.bV)(function (i) {
                this.onLimitQuantityBlur(i);
            }, 300),
            onLimitQuantityBlur(a) {
                var { isSameQuantity: s, specList: n } = this;
                var { value: r, index: u } = (0, e.g)(a);
                var p = '' === r ? 1 : 0;
                var c = 1 === p ? -1 : +r;
                s
                    ? this.setData({
                          specList: (n || []).map((i) =>
                              t(
                                  t({}, i),
                                  {},
                                  {
                                      skuLimitQuantity: t(
                                          t({}, i.skuLimitQuantity),
                                          {},
                                          {
                                              limitQuantity: c,
                                              quantityType: p
                                          }
                                      )
                                  }
                              )
                          )
                      })
                    : this.setData(i(i({}, 'specList[' + u + '].skuLimitQuantity.limitQuantity', c), 'specList[' + u + '].skuLimitQuantity.quantityType', p));
            },
            changeQuanity(a) {
                var n = (0, e.g)(a, 'index');
                var { isSameQuantity: r, specList: u } = this;
                var { totalQuantity: p, quantityType: c } = (0, s.u)(a.detail.value);
                r
                    ? this.setData({
                          specList: (u || []).map((i) =>
                              t(
                                  t({}, i),
                                  {},
                                  {
                                      totalQuantity: p,
                                      quantityType: c
                                  }
                              )
                          )
                      })
                    : this.setData(i(i({}, 'specList[' + n + '].totalQuantity', p), 'specList[' + n + '].quantityType', c));
            },
            previewGalleries(i) {
                var { index: t } = i.currentTarget.dataset;
                var a = this.specList;
                var { galleryItem: s } = a[t] || {};
                if (s.showChangeHint) {
                    return this.changeImgData(i);
                }
                e.w.previewImage({
                    current: s.url,
                    urls: [s.url] || []
                });
            },
            changeImgData: (0, e._)(function (t) {
                var that = this;
                var { index: s } = t.currentTarget.dataset;
                var n = that.specList[s] || {};
                return (0, e.f)(
                    (0, e.bH)(1, {
                        area: 1048576,
                        anti: true
                    }),
                    function (t) {
                        t = t || [];
                        that.setData(i({}, 'specList[' + s + '].galleryItem', t[0] || n));
                    }
                );
            }),
            addImgData: (0, e._)(function (t) {
                var that = this;
                var { index: s } = t.currentTarget.dataset;
                return (0, e.f)(
                    (0, e.bH)(1, {
                        area: 1048576,
                        anti: true
                    }),
                    function (t) {
                        t = t || [];
                        that.setData(i({}, 'specList[' + s + '].galleryItem', t[0] || {}));
                    }
                );
            }),
            deleteGallery(t) {
                var { index: e } = t.currentTarget.dataset;
                this.setData(i({}, 'specList[' + e + '].galleryItem', {}));
            },
            validateSpecs() {
                var i;
                var { specList: t = [], editConfig: a, priceEditMap: n } = this;
                var r = function () {
                    var i = t[u] || {};
                    var { priceInYuan: r, totalQuantity: p = 0, soldQuantity: c = 0, reserveQuantity: d = 0, quantityType: o = 1, commissionCostPriceYuan: l } = i;
                    var m = new e.bN({
                        errorPrefix: '规格' + (parseInt(u) + 1)
                    });
                    Object.keys(n).forEach((t) => {
                        var e = i[n[t].itemKey];
                        if (a['show' + t]) {
                            if (n[t].optional && !e) {
                                return;
                            }
                            m.add('shouldBePrice', e, n[t].lab + '输入不正确');
                            if ('Price' === t) m.add('maxValue', e, 500000, '价格过高');
                            else if ('LimitMinPrice' === t) {
                                (0, s.a5)(m, e, l);
                            } else {
                                var u = 'GroupPrice' === t ? 'lessThan' : 'maxValue';
                                var p = 'lessThan' === u ? '必须低于' : '不得高于';
                                m.add(u, e, +r, '' + n[t].lab + p + '商品价格');
                            }
                        }
                    });
                    var h = parseInt(p || 0, 10) - parseInt(c || 0, 10) - parseInt(d || 0, 10);
                    if (a.showQuantity) {
                        m.add('onlyNumber', p, '库存输入不正确');
                        if (1 !== o) {
                            m.add('minValue', h, 0, '剩余库存不能小于0');
                        }
                    }
                    var y = m.validate();
                    if (y) {
                        return {
                            v:
                                ((0, e.h)({
                                    title: y,
                                    icon: 'none'
                                }),
                                false)
                        };
                    }
                };
                for (var u in t) {
                    if ((i = r())) {
                        return i.v;
                    }
                }
                return true;
            },
            checkBeforeSubmit: (0, e.bV)(function () {
                if (this.validateSpecs()) {
                    (0, s.a6)({
                        specList: this.specList,
                        callback: () => {
                            this.submit();
                        }
                    });
                }
            }),
            modifyPrice(i) {
                var a;
                var n;
                var { value: r, index: u, key: p } = (0, e.g)(i);
                var { specList: c } = this;
                var d = c[u];
                var o = (0, s.a7)();
                if ('Price' === p) {
                    var { errMsg: l, value: m } = o.checkPrice(r, {
                        skuList: [d]
                    });
                    if (l) {
                        this.$showToast({
                            title: l,
                            duration: s.a8
                        });
                    }
                    return void this.changePrice({
                        detail: t(
                            t({}, i.detail),
                            {},
                            {
                                value: m,
                                key: p,
                                index: u
                            }
                        )
                    });
                }
                if ('CostPrice' === p) {
                    var { errMsg: h, value: y } = o.checkCostPrice(r, {
                        skuList: [d]
                    });
                    a = h;
                    this.changePrice({
                        detail: t(
                            t({}, i.detail),
                            {},
                            {
                                value: y,
                                key: p,
                                index: u
                            }
                        )
                    });
                } else if ('LimitMinPrice' === p) {
                    var { errMsg: P } = o.checkCommissionLimitMinPrice(r, {
                        skuList: [d]
                    });
                    n = P;
                }
                var C = new e.bN();
                if ('LimitMinPrice' !== p) {
                    C.add('required', r, '请输入价格');
                }
                if (r) {
                    C.add('shouldBePrice', r, '价格输入不正确');
                }
                var g = C.validate() || a || n;
                if (g) {
                    (0, e.h)({
                        title: g,
                        icon: 'none'
                    });
                }
            },
            submit() {
                var { specList: i = [], supplyChainPremiun: t, useSupplyChainPremiun: a } = this;
                var n = (0, s.v)(i);
                e.J.triggerOnce(141, {
                    skuList: (0, s.F)((0, s.a9)(n)),
                    useSupplyChainPremiun: a,
                    supplyChainPremiun: t
                });
                this.isFrom
                    ? (0, e.dy)()
                    : (0, e.dy)({
                          delta: 2
                      });
            },
            goBack() {
                (0, e.dy)();
            },
            setGoodsPrice(a) {
                var { key: n } = (0, e.g)(a);
                var { specList: r, editConfig: u, priceEditMap: p } = this;
                var c = 'isSame' + n;
                var d = this[c];
                var o = i({}, c, !d);
                d ||
                    (o.specList = (r || []).map((i) => {
                        var e = t({}, i);
                        var a = (r[0] || {})[p[n].itemKey] || '';
                        if (u['show' + n]) {
                            e[p[n].itemKey] = a;
                        }
                        ('Price' !== n && 'GroupPrice' !== n) || (e.discountGroupPrice = (0, s.a4)(e.priceInYuan, e.groupPrice));
                        return e;
                    }));
                this.setData(o);
            },
            toggleSetSameQuantity() {
                var { isSameQuantity: i, specList: e } = this;
                var a = {
                    isSameQuantity: !i
                };
                if (!i) {
                    var n = (e[0] || {}).totalQuantity;
                    a.specList = (e || []).map((i) =>
                        t(
                            t({}, i),
                            {},
                            {
                                totalQuantity: n,
                                quantityType: n >= s.U ? 1 : 0
                            }
                        )
                    );
                }
                this.setData(a);
            },
            onQuantityBlur(i) {
                var { quantityValue: t } = (0, e.g)(i);
                /^[0-9]*$/.test(t) ||
                    (0, e.h)({
                        title: '该规格商品库存不正确，请调整',
                        icon: 'none'
                    });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.js'
    }
);
require('./packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.js');
