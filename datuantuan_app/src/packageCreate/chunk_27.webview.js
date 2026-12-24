$gwx10_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_20 || [];
        function gz$gwx10_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加素材库']);
                Z([3, 'dsx']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'showGoodsList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreGoodsImage']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'showGoodsList']]);
                Z([3, 'index']);
                Z([3, 'ao5']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'goodsName']]]);
                Z([3, 'e9']);
                Z([3, 'imgUrl']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsDetailImageUrls']]);
                Z([3, '*this']);
                Z([3, 'handleClickItem']);
                Z([3, 'uz']);
                Z([[7], [3, 'imgUrl']]);
                Z([3, 'sk']);
                Z(z[22]);
                Z([3, 'aspectFill']);
                Z([3, '165']);
                Z(z[21]);
                Z([3, 'gu']);
                Z([[6], [[7], [3, 'selectMap']], [[7], [3, 'imgUrl']]]);
                Z([[6], [[7], [3, 'disableSelectMap']], [[7], [3, 'imgUrl']]]);
                Z([3, 'dsy']);
                Z([3, '已添加']);
                Z([3, 's-']);
                Z([3, 'jr']);
                Z([3, 'handleSelectAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'isAllSelected']]);
                Z([3, 'dsz']);
                Z([3, '全选']);
                Z([3, 'handleSubmit']);
                Z([3, 'akt']);
                Z([3, '立即添加']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_20 = true;
        var x = ['./packageCreate/pages/addGoodsImage/addGoodsImage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_20_1();
            var hO7C = _n('r');
            _rz(z, hO7C, 'style', 0, e, s, gg);
            var oP7C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hO7C, oP7C);
            var cQ7C = _n('v');
            _rz(z, cQ7C, 'class', 2, e, s, gg);
            var oR7C = _v();
            _(cQ7C, oR7C);
            if (_oz(z, 3, e, s, gg)) {
                oR7C.wxVkey = 1;
                var lS7C = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var aT7C = _v();
                _(lS7C, aT7C);
                var tU7C = function (bW7C, eV7C, oX7C, gg) {
                    var oZ7C = _n('v');
                    _rz(z, oZ7C, 'class', 12, bW7C, eV7C, gg);
                    var f17C = _n('v');
                    _rz(z, f17C, 'class', 13, bW7C, eV7C, gg);
                    var c27C = _oz(z, 14, bW7C, eV7C, gg);
                    _(f17C, c27C);
                    _(oZ7C, f17C);
                    var h37C = _n('v');
                    _rz(z, h37C, 'class', 15, bW7C, eV7C, gg);
                    var o47C = _v();
                    _(h37C, o47C);
                    var c57C = function (l77C, o67C, a87C, gg) {
                        var e07C = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-url', 2], [], l77C, o67C, gg);
                        var oB8C = _n('j');
                        var xC8C = _mz(z, 'g', ['lazyLoad', -1, 'class', 22, 'externalClass', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], l77C, o67C, gg);
                        _(oB8C, xC8C);
                        _(e07C, oB8C);
                        var oD8C = _n('v');
                        _rz(z, oD8C, 'class', 27, l77C, o67C, gg);
                        var fE8C = _n('m');
                        _rz(z, fE8C, 'select', 28, l77C, o67C, gg);
                        _(oD8C, fE8C);
                        _(e07C, oD8C);
                        var bA8C = _v();
                        _(e07C, bA8C);
                        if (_oz(z, 29, l77C, o67C, gg)) {
                            bA8C.wxVkey = 1;
                            var cF8C = _n('v');
                            _rz(z, cF8C, 'class', 30, l77C, o67C, gg);
                            var hG8C = _oz(z, 31, l77C, o67C, gg);
                            _(cF8C, hG8C);
                            _(bA8C, cF8C);
                        }
                        bA8C.wxXCkey = 1;
                        _(a87C, e07C);
                        return a87C;
                    };
                    o47C.wxXCkey = 4;
                    _2z(z, 17, c57C, bW7C, eV7C, gg, o47C, 'imgUrl', 'index', '*this');
                    _(oZ7C, h37C);
                    _(oX7C, oZ7C);
                    return oX7C;
                };
                aT7C.wxXCkey = 4;
                _2z(z, 10, tU7C, e, s, gg, aT7C, 'item', 'index', 'index');
                _(oR7C, lS7C);
            }
            var oH8C = _n('v');
            _rz(z, oH8C, 'class', 32, e, s, gg);
            var cI8C = _n('v');
            _rz(z, cI8C, 'class', 33, e, s, gg);
            var oJ8C = _mz(z, 'v', ['bindtap', 34, 'class', 1], [], e, s, gg);
            var lK8C = _n('m');
            _rz(z, lK8C, 'select', 36, e, s, gg);
            _(oJ8C, lK8C);
            var aL8C = _n('v');
            _rz(z, aL8C, 'class', 37, e, s, gg);
            var tM8C = _oz(z, 38, e, s, gg);
            _(aL8C, tM8C);
            _(oJ8C, aL8C);
            _(cI8C, oJ8C);
            var eN8C = _mz(z, 'v', ['bindtap', 39, 'class', 1], [], e, s, gg);
            var bO8C = _oz(z, 41, e, s, gg);
            _(eN8C, bO8C);
            _(cI8C, eN8C);
            _(oH8C, cI8C);
            var oP8C = _n('t');
            _(oH8C, oP8C);
            _(cQ7C, oH8C);
            var xQ8C = _n('t');
            _(cQ7C, xQ8C);
            oR7C.wxXCkey = 1;
            oR7C.wxXCkey = 3;
            _(hO7C, cQ7C);
            _(r, hO7C);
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
                g = '$gwx10_XC_20';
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
    $gwx10_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addGoodsImage/addGoodsImage.wxml'] = [$gwx10_XC_20, './packageCreate/pages/addGoodsImage/addGoodsImage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addGoodsImage/addGoodsImage.wxml'] = $gwx10_XC_20('./packageCreate/pages/addGoodsImage/addGoodsImage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/addGoodsImage/addGoodsImage.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dsx,body{background:#fff}\n.',
            [1],
            'dsx{padding:',
            [0, 32],
            ' 0 ',
            [0, 140],
            '}\n.',
            [1],
            'dsx .',
            [1],
            'ao5{margin-top:',
            [0, 40],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'dsx .',
            [1],
            'ao5:first-child{margin-top:0}\n.',
            [1],
            'dsx .',
            [1],
            'ao5 .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 44],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 640],
            '}\n.',
            [1],
            'dsx .',
            [1],
            'ao5 .',
            [1],
            'e9{align-items:center;display:flex;flex-wrap:wrap;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'dsx .',
            [1],
            'ao5 .',
            [1],
            'e9 .',
            [1],
            'uz{height:',
            [0, 220],
            ';margin-left:',
            [0, 14],
            ';position:relative;width:',
            [0, 220],
            '}\n.',
            [1],
            'dsx .',
            [1],
            'ao5 .',
            [1],
            'e9 .',
            [1],
            'uz:nth-child(n+4){margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'dsx .',
            [1],
            'ao5 .',
            [1],
            'e9 .',
            [1],
            'uz:nth-child(3n+1){margin-left:0}\n.',
            [1],
            'dsx .',
            [1],
            'ao5 .',
            [1],
            'e9 .',
            [1],
            'uz .',
            [1],
            'sk{height:',
            [0, 220],
            ';width:',
            [0, 220],
            '}\n.',
            [1],
            'dsx .',
            [1],
            'ao5 .',
            [1],
            'e9 .',
            [1],
            'uz .',
            [1],
            'gu{left:',
            [0, 8],
            ';position:absolute;top:',
            [0, 8],
            '}\n.',
            [1],
            'dsx .',
            [1],
            'ao5 .',
            [1],
            'e9 .',
            [1],
            'uz .',
            [1],
            'dsy{background:rgba(0,0,0,.3);border-radius:0 0 0 ',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 24],
            ';height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';position:absolute;right:0;text-align:center;top:0;width:',
            [0, 80],
            '}\n.',
            [1],
            'dsx .',
            [1],
            's-{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;justify-content:space-between;left:0;padding:',
            [0, 24],
            ' ',
            [0, 28],
            ';position:fixed;width:100%;z-index:9}\n.',
            [1],
            'dsx .',
            [1],
            's- .',
            [1],
            'b-c,.',
            [1],
            'dsx .',
            [1],
            's- .',
            [1],
            'jr{align-items:center;display:flex}\n.',
            [1],
            'dsx .',
            [1],
            's- .',
            [1],
            'jr{justify-content:space-between;width:100%}\n.',
            [1],
            'dsx .',
            [1],
            's- .',
            [1],
            'dsz{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'dsx .',
            [1],
            's- .',
            [1],
            'akt{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 524],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/addGoodsImage/addGoodsImage.wxss:1:6)',
        {
            path: './packageCreate/pages/addGoodsImage/addGoodsImage.wxss'
        }
    );
}
