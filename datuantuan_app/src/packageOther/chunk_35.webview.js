$gwx15_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_29 || [];
        function gz$gwx15_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '记录详情']);
                Z([3, 'bs7']);
                Z([3, 't']);
                Z([a, [[7], [3, 'type']]]);
                Z([3, 'd1']);
                Z([a, [[7], [3, 'timeStr']]]);
                Z([3, 'dd']);
                Z([3, 'aq6']);
                Z([[7], [3, 'subType']]);
                Z([3, 'fmf']);
                Z([a, [[7], [3, 'subType']]]);
                Z([a, [[7], [3, 'describe']]]);
                Z([[6], [[7], [3, 'imageList']], [3, 'length']]);
                Z([3, 'si']);
                Z([[7], [3, 'imageList']]);
                Z([3, 'index']);
                Z([3, 'uz']);
                Z([3, 'handlePreviewImg']);
                Z([[7], [3, 'index']]);
                Z([3, 'e_']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'parentOrderSn']]);
                Z(z[2]);
                Z(z[3]);
                Z([3, '投诉订单']);
                Z([3, 'a6h']);
                Z([[7], [3, 'orderInfo']]);
                Z(z[2]);
                Z(z[3]);
                Z([3, '联系方式']);
                Z([3, 'fl2']);
                Z([3, 'fl3']);
                Z([3, 'fl4']);
                Z([3, '联系人']);
                Z([3, 'fl5']);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '||'],
                        [[7], [3, 'contact']],
                        [1, '暂无']
                    ],
                    [3, ' ']
                ]);
                Z(z[33]);
                Z(z[34]);
                Z([3, '联系电话']);
                Z(z[36]);
                Z([
                    a,
                    z[37][1],
                    [
                        [2, '||'],
                        [[7], [3, 'mobile']],
                        [1, '暂无']
                    ],
                    z[37][1]
                ]);
                Z([3, 'fmg']);
                Z([3, 'fe']);
                Z([3, 'handleCancel']);
                Z([3, 'u6']);
                Z([3, '取消投诉']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_29 = true;
        var x = ['./packageOther/pages/feedBackDetail/feedBackDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_29_1();
            var bGGC = _n('r');
            _rz(z, bGGC, 'style', 0, e, s, gg);
            var xIGC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bGGC, xIGC);
            var oJGC = _n('v');
            _rz(z, oJGC, 'class', 2, e, s, gg);
            var fKGC = _n('v');
            _rz(z, fKGC, 'class', 3, e, s, gg);
            var cLGC = _oz(z, 4, e, s, gg);
            _(fKGC, cLGC);
            _(oJGC, fKGC);
            var hMGC = _n('v');
            _rz(z, hMGC, 'class', 5, e, s, gg);
            var oNGC = _oz(z, 6, e, s, gg);
            _(hMGC, oNGC);
            _(oJGC, hMGC);
            _(bGGC, oJGC);
            var cOGC = _n('v');
            _rz(z, cOGC, 'class', 7, e, s, gg);
            var lQGC = _n('v');
            _rz(z, lQGC, 'class', 8, e, s, gg);
            var aRGC = _v();
            _(lQGC, aRGC);
            if (_oz(z, 9, e, s, gg)) {
                aRGC.wxVkey = 1;
                var tSGC = _n('text');
                _rz(z, tSGC, 'class', 10, e, s, gg);
                var eTGC = _oz(z, 11, e, s, gg);
                _(tSGC, eTGC);
                _(aRGC, tSGC);
            }
            var bUGC = _n('text');
            var oVGC = _oz(z, 12, e, s, gg);
            _(bUGC, oVGC);
            _(lQGC, bUGC);
            aRGC.wxXCkey = 1;
            _(cOGC, lQGC);
            var oPGC = _v();
            _(cOGC, oPGC);
            if (_oz(z, 13, e, s, gg)) {
                oPGC.wxVkey = 1;
                var xWGC = _n('v');
                _rz(z, xWGC, 'class', 14, e, s, gg);
                var oXGC = _v();
                _(xWGC, oXGC);
                var fYGC = function (h1GC, cZGC, o2GC, gg) {
                    var o4GC = _n('v');
                    _rz(z, o4GC, 'class', 17, h1GC, cZGC, gg);
                    var l5GC = _mz(z, 'g', ['bindtap', 18, 'data-idx', 1, 'externalClass', 2, 'mode', 3, 'src', 4], [], h1GC, cZGC, gg);
                    _(o4GC, l5GC);
                    _(o2GC, o4GC);
                    return o2GC;
                };
                oXGC.wxXCkey = 4;
                _2z(z, 15, fYGC, e, s, gg, oXGC, 'item', 'index', 'index');
                _(oPGC, xWGC);
            }
            oPGC.wxXCkey = 1;
            oPGC.wxXCkey = 3;
            _(bGGC, cOGC);
            var oHGC = _v();
            _(bGGC, oHGC);
            if (_oz(z, 23, e, s, gg)) {
                oHGC.wxVkey = 1;
                var a6GC = _n('v');
                _rz(z, a6GC, 'class', 24, e, s, gg);
                var t7GC = _n('v');
                _rz(z, t7GC, 'class', 25, e, s, gg);
                var e8GC = _oz(z, 26, e, s, gg);
                _(t7GC, e8GC);
                _(a6GC, t7GC);
                _(oHGC, a6GC);
                var b9GC = _mz(z, 'qm', ['externalClass', 27, 'orderInfo', 1], [], e, s, gg);
                _(oHGC, b9GC);
            }
            var o0GC = _n('v');
            _rz(z, o0GC, 'class', 29, e, s, gg);
            var xAHC = _n('v');
            _rz(z, xAHC, 'class', 30, e, s, gg);
            var oBHC = _oz(z, 31, e, s, gg);
            _(xAHC, oBHC);
            _(o0GC, xAHC);
            _(bGGC, o0GC);
            var fCHC = _n('v');
            _rz(z, fCHC, 'class', 32, e, s, gg);
            var cDHC = _n('v');
            _rz(z, cDHC, 'class', 33, e, s, gg);
            var hEHC = _n('v');
            _rz(z, hEHC, 'class', 34, e, s, gg);
            var oFHC = _oz(z, 35, e, s, gg);
            _(hEHC, oFHC);
            _(cDHC, hEHC);
            var cGHC = _n('v');
            _rz(z, cGHC, 'class', 36, e, s, gg);
            var oHHC = _oz(z, 37, e, s, gg);
            _(cGHC, oHHC);
            _(cDHC, cGHC);
            _(fCHC, cDHC);
            var lIHC = _n('v');
            _rz(z, lIHC, 'class', 38, e, s, gg);
            var aJHC = _n('v');
            _rz(z, aJHC, 'class', 39, e, s, gg);
            var tKHC = _oz(z, 40, e, s, gg);
            _(aJHC, tKHC);
            _(lIHC, aJHC);
            var eLHC = _n('v');
            _rz(z, eLHC, 'class', 41, e, s, gg);
            var bMHC = _oz(z, 42, e, s, gg);
            _(eLHC, bMHC);
            _(lIHC, eLHC);
            _(fCHC, lIHC);
            _(bGGC, fCHC);
            var oNHC = _n('v');
            _rz(z, oNHC, 'class', 43, e, s, gg);
            var xOHC = _n('t');
            _(oNHC, xOHC);
            _(bGGC, oNHC);
            var oPHC = _n('v');
            _rz(z, oPHC, 'class', 44, e, s, gg);
            var fQHC = _mz(z, 'v', ['bindtap', 45, 'class', 1], [], e, s, gg);
            var cRHC = _oz(z, 47, e, s, gg);
            _(fQHC, cRHC);
            _(oPHC, fQHC);
            var hSHC = _n('t');
            _(oPHC, hSHC);
            _(bGGC, oPHC);
            var oTHC = _n('an');
            _rz(z, oTHC, 'id', 48, e, s, gg);
            _(bGGC, oTHC);
            oHGC.wxXCkey = 1;
            oHGC.wxXCkey = 3;
            _(r, bGGC);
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
                g = '$gwx15_XC_29';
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
    $gwx15_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/feedBackDetail/feedBackDetail.wxml'] = [$gwx15_XC_29, './packageOther/pages/feedBackDetail/feedBackDetail.wxml'];
} else {
    __wxAppCode__['packageOther/pages/feedBackDetail/feedBackDetail.wxml'] = $gwx15_XC_29('./packageOther/pages/feedBackDetail/feedBackDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/feedBackDetail/feedBackDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bs7{align-items:center;background-color:#fff;display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'bs7 .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'bs7 .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'dd{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'dd .',
            [1],
            'aq6{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';width:100%}\n.',
            [1],
            'dd .',
            [1],
            'aq6 wx-text{word-break:break-all}\n.',
            [1],
            'dd .',
            [1],
            'aq6 .',
            [1],
            'fmf{background-color:rgba(7,193,96,.12);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 26],
            ';line-height:',
            [0, 42],
            ';margin-right:',
            [0, 12],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'dd .',
            [1],
            'si{align-items:center;display:flex;flex-wrap:wrap;width:100%}\n.',
            [1],
            'dd .',
            [1],
            'si .',
            [1],
            'uz{border-radius:',
            [0, 8],
            ';height:',
            [0, 212],
            ';margin-right:',
            [0, 24],
            ';margin-top:',
            [0, 24],
            ';overflow:hidden;width:',
            [0, 212],
            '}\n.',
            [1],
            'dd .',
            [1],
            'si .',
            [1],
            'uz:nth-child(3n){margin-right:0}\n.',
            [1],
            'dd .',
            [1],
            'si .',
            [1],
            'uz .',
            [1],
            'e_{display:block;height:100%;width:100%}\n.',
            [1],
            'a6h{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'a6h,.',
            [1],
            'fl2{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'fl2{background-color:#fff;margin-bottom:',
            [0, 40],
            ';padding:',
            [0, 20],
            ' 0;width:100%}\n.',
            [1],
            'fl2 .',
            [1],
            'fl3{display:flex;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'fl2 .',
            [1],
            'fl3 .',
            [1],
            'fl4{color:#151516;flex-shrink:0;width:',
            [0, 160],
            '}\n.',
            [1],
            'fl2 .',
            [1],
            'fl3 .',
            [1],
            'fl4,.',
            [1],
            'fl2 .',
            [1],
            'fl3 .',
            [1],
            'fl5{font-size:',
            [0, 30],
            ';line-height:',
            [0, 54],
            '}\n.',
            [1],
            'fl2 .',
            [1],
            'fl3 .',
            [1],
            'fl5{color:#58595b}\n.',
            [1],
            'fmg{padding-top:',
            [0, 138],
            '}\n.',
            [1],
            'fe,.',
            [1],
            'fmg{width:100%}\n.',
            [1],
            'fe{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;padding:',
            [0, 24],
            ';position:fixed;z-index:99}\n.',
            [1],
            'fe .',
            [1],
            'u6{align-items:center;border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/pages/feedBackDetail/feedBackDetail.wxss:1:408)',
        {
            path: './packageOther/pages/feedBackDetail/feedBackDetail.wxss'
        }
    );
}
