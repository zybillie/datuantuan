$gwx8_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_3 || [];
        function gz$gwx8_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '不配送地区']);
                Z([3, 'dfx']);
                Z([3, 'ck-']);
                Z([3, 'dfy']);
                Z([3, 'dfz']);
                Z([3, 'df0']);
                Z([a, [[7], [3, 'provinceName']]]);
                Z([3, 'df1']);
                Z([a, [3, '('], [[7], [3, 'selectedCityCount']], [3, '/'], [[6], [[7], [3, 'cityIdList']], [3, 'length']], [3, ')']]);
                Z([3, 'dfp']);
                Z([[7], [3, 'cityIdList']]);
                Z([3, 'index']);
                Z([3, 'df2']);
                Z([3, 'handleTapCity']);
                Z([3, 'r8']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'cityMap']], [[7], [3, 'item']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'SELECTED']]
                ]);
                Z([3, 'handleTapCityDetail']);
                Z([3, 'df3']);
                Z(z[16]);
                Z([
                    a,
                    [3, ' '],
                    [[6], [[6], [[7], [3, 'cityMap']], [[7], [3, 'item']]], [3, 'region_name']],
                    z[9][1],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'cityMap']], [[7], [3, 'item']]], [3, 'selectedDistinctCount']],
                        [1, 0]
                    ],
                    z[9][3],
                    [[6], [[6], [[6], [[7], [3, 'cityMap']], [[7], [3, 'item']]], [3, 'children']], [3, 'length']],
                    [3, ') ']
                ]);
                Z([3, 'd']);
                Z([3, 'dfs bcp']);
                Z([3, 'bk6']);
                Z([3, 'handleTapAll']);
                Z([3, 'b-c']);
                Z(z[15]);
                Z([[7], [3, 'isSelectAll']]);
                Z([3, ' 全选 ']);
                Z([3, 'handleSubmit']);
                Z([3, 'btn']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_3 = true;
        var x = ['./packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_3_1();
            var aDGC = _n('r');
            _rz(z, aDGC, 'style', 0, e, s, gg);
            var tEGC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aDGC, tEGC);
            var eFGC = _n('v');
            _rz(z, eFGC, 'class', 2, e, s, gg);
            var bGGC = _n('v');
            _rz(z, bGGC, 'class', 3, e, s, gg);
            var oHGC = _n('v');
            _rz(z, oHGC, 'class', 4, e, s, gg);
            var xIGC = _n('v');
            _rz(z, xIGC, 'class', 5, e, s, gg);
            var oJGC = _n('v');
            _rz(z, oJGC, 'class', 6, e, s, gg);
            var fKGC = _oz(z, 7, e, s, gg);
            _(oJGC, fKGC);
            _(xIGC, oJGC);
            var cLGC = _n('v');
            _rz(z, cLGC, 'class', 8, e, s, gg);
            var hMGC = _oz(z, 9, e, s, gg);
            _(cLGC, hMGC);
            _(xIGC, cLGC);
            _(oHGC, xIGC);
            var oNGC = _n('v');
            _rz(z, oNGC, 'class', 10, e, s, gg);
            var cOGC = _v();
            _(oNGC, cOGC);
            var oPGC = function (aRGC, lQGC, tSGC, gg) {
                var bUGC = _n('v');
                _rz(z, bUGC, 'class', 13, aRGC, lQGC, gg);
                var oVGC = _mz(z, 'v', ['bindtap', 14, 'class', 1, 'data-city-id', 2], [], aRGC, lQGC, gg);
                var xWGC = _n('m');
                _rz(z, xWGC, 'select', 17, aRGC, lQGC, gg);
                _(oVGC, xWGC);
                _(bUGC, oVGC);
                var oXGC = _mz(z, 'v', ['bindtap', 18, 'class', 1, 'data-city-id', 2], [], aRGC, lQGC, gg);
                var fYGC = _oz(z, 21, aRGC, lQGC, gg);
                _(oXGC, fYGC);
                var cZGC = _n('v');
                _rz(z, cZGC, 'class', 22, aRGC, lQGC, gg);
                _(oXGC, cZGC);
                _(bUGC, oXGC);
                _(tSGC, bUGC);
                return tSGC;
            };
            cOGC.wxXCkey = 4;
            _2z(z, 11, oPGC, e, s, gg, cOGC, 'item', 'index', 'index');
            _(oHGC, oNGC);
            _(bGGC, oHGC);
            _(eFGC, bGGC);
            var h1GC = _n('t');
            _(eFGC, h1GC);
            var o2GC = _n('v');
            _rz(z, o2GC, 'class', 23, e, s, gg);
            var c3GC = _n('v');
            _rz(z, c3GC, 'class', 24, e, s, gg);
            var o4GC = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
            var l5GC = _n('v');
            _rz(z, l5GC, 'class', 27, e, s, gg);
            var a6GC = _n('m');
            _rz(z, a6GC, 'select', 28, e, s, gg);
            _(l5GC, a6GC);
            _(o4GC, l5GC);
            var t7GC = _oz(z, 29, e, s, gg);
            _(o4GC, t7GC);
            _(c3GC, o4GC);
            var e8GC = _mz(z, 'v', ['bindtap', 30, 'class', 1], [], e, s, gg);
            var b9GC = _oz(z, 32, e, s, gg);
            _(e8GC, b9GC);
            _(c3GC, e8GC);
            _(o2GC, c3GC);
            var o0GC = _n('t');
            _(o2GC, o0GC);
            _(eFGC, o2GC);
            _(aDGC, eFGC);
            _(r, aDGC);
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
                g = '$gwx8_XC_3';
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
    $gwx8_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml'] = [$gwx8_XC_3, './packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml'] = $gwx8_XC_3('./packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dfx{padding-bottom:',
            [0, 162],
            '}\n.',
            [1],
            'dfx .',
            [1],
            'ck-{background-color:#fff}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfz{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';justify-content:flex-start;padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfz .',
            [1],
            'df0{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfz .',
            [1],
            'df1{color:#9c9c9c;font-size:',
            [0, 28],
            ';margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp{flex-wrap:wrap;margin-left:',
            [0, 40],
            ';padding:',
            [0, 20],
            ' 0}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp,.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df2{align-items:center;display:flex;justify-content:flex-start}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df2{height:',
            [0, 72],
            ';min-width:50%}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df2 .',
            [1],
            'r8{margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df2 .',
            [1],
            'df3{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';justify-content:flex-start;white-space:nowrap}\n.',
            [1],
            'dfx .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df2 .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/f6aa.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'dfx .',
            [1],
            'dfs{background:#fff;border-top:',
            [0, 2],
            ' solid #f4f4f4;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;width:100%;z-index:102}\n.',
            [1],
            'dfx .',
            [1],
            'dfs .',
            [1],
            'b-c,.',
            [1],
            'dfx .',
            [1],
            'dfs .',
            [1],
            'bk6{align-items:center;display:flex;justify-content:flext-start}\n.',
            [1],
            'dfx .',
            [1],
            'dfs .',
            [1],
            'b-c{color:#151516;font-size:',
            [0, 28],
            ';margin-right:',
            [0, 40],
            ';white-space:nowrap}\n.',
            [1],
            'dfx .',
            [1],
            'dfs .',
            [1],
            'b-c .',
            [1],
            'r8{margin-right:',
            [0, 20],
            '}\n.',
            [1],
            'dfx .',
            [1],
            'dfs .',
            [1],
            'btn{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 554],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/settingNoShippingCity/settingNoShippingCity.wxss'
        }
    );
}
