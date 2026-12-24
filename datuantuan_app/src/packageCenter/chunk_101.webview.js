$gwx8_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_4 || [];
        function gz$gwx8_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '不配送地区']);
                Z([3, 'df4']);
                Z([3, 'ck-']);
                Z([3, 'dfy']);
                Z([3, 'dfz']);
                Z([3, 'df0']);
                Z([a, [[7], [3, 'cityName']]]);
                Z([3, 'df1']);
                Z([a, [3, '('], [[7], [3, 'selectedDistinctCount']], [3, '/'], [[6], [[7], [3, 'distinctIdList']], [3, 'length']], [3, ')']]);
                Z([3, 'dfp']);
                Z([[7], [3, 'distinctIdList']]);
                Z([3, 'index']);
                Z([3, 'handleTapDistinct']);
                Z([3, 'df5']);
                Z([[7], [3, 'item']]);
                Z([3, 'r8']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'distinctMap']], [[7], [3, 'item']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'SELECTED']]
                ]);
                Z([3, 'df6']);
                Z([a, [3, ' '], [[6], [[6], [[7], [3, 'distinctMap']], [[7], [3, 'item']]], [3, 'region_name']], [3, ' ']]);
                Z([3, 'dfs bcp']);
                Z([3, 'bk6']);
                Z([3, 'handleTapAll']);
                Z([3, 'b-c']);
                Z(z[16]);
                Z([[7], [3, 'isSelectAll']]);
                Z([3, ' 全选 ']);
                Z([3, 'handleSubmit']);
                Z([3, 'btn']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_4 = true;
        var x = ['./packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_4_1();
            var oBHC = _n('r');
            _rz(z, oBHC, 'style', 0, e, s, gg);
            var fCHC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oBHC, fCHC);
            var cDHC = _n('v');
            _rz(z, cDHC, 'class', 2, e, s, gg);
            var hEHC = _n('v');
            _rz(z, hEHC, 'class', 3, e, s, gg);
            var oFHC = _n('v');
            _rz(z, oFHC, 'class', 4, e, s, gg);
            var cGHC = _n('v');
            _rz(z, cGHC, 'class', 5, e, s, gg);
            var oHHC = _n('v');
            _rz(z, oHHC, 'class', 6, e, s, gg);
            var lIHC = _oz(z, 7, e, s, gg);
            _(oHHC, lIHC);
            _(cGHC, oHHC);
            var aJHC = _n('v');
            _rz(z, aJHC, 'class', 8, e, s, gg);
            var tKHC = _oz(z, 9, e, s, gg);
            _(aJHC, tKHC);
            _(cGHC, aJHC);
            _(oFHC, cGHC);
            var eLHC = _n('v');
            _rz(z, eLHC, 'class', 10, e, s, gg);
            var bMHC = _v();
            _(eLHC, bMHC);
            var oNHC = function (oPHC, xOHC, fQHC, gg) {
                var hSHC = _mz(z, 'v', ['bindtap', 13, 'class', 1, 'data-distinct-id', 2], [], oPHC, xOHC, gg);
                var oTHC = _n('v');
                _rz(z, oTHC, 'class', 16, oPHC, xOHC, gg);
                var cUHC = _n('m');
                _rz(z, cUHC, 'select', 17, oPHC, xOHC, gg);
                _(oTHC, cUHC);
                _(hSHC, oTHC);
                var oVHC = _n('v');
                _rz(z, oVHC, 'class', 18, oPHC, xOHC, gg);
                var lWHC = _oz(z, 19, oPHC, xOHC, gg);
                _(oVHC, lWHC);
                _(hSHC, oVHC);
                _(fQHC, hSHC);
                return fQHC;
            };
            bMHC.wxXCkey = 4;
            _2z(z, 11, oNHC, e, s, gg, bMHC, 'item', 'index', 'index');
            _(oFHC, eLHC);
            _(hEHC, oFHC);
            _(cDHC, hEHC);
            var aXHC = _n('t');
            _(cDHC, aXHC);
            var tYHC = _n('v');
            _rz(z, tYHC, 'class', 20, e, s, gg);
            var eZHC = _n('v');
            _rz(z, eZHC, 'class', 21, e, s, gg);
            var b1HC = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
            var o2HC = _n('v');
            _rz(z, o2HC, 'class', 24, e, s, gg);
            var x3HC = _n('m');
            _rz(z, x3HC, 'select', 25, e, s, gg);
            _(o2HC, x3HC);
            _(b1HC, o2HC);
            var o4HC = _oz(z, 26, e, s, gg);
            _(b1HC, o4HC);
            _(eZHC, b1HC);
            var f5HC = _mz(z, 'v', ['bindtap', 27, 'class', 1], [], e, s, gg);
            var c6HC = _oz(z, 29, e, s, gg);
            _(f5HC, c6HC);
            _(eZHC, f5HC);
            _(tYHC, eZHC);
            var h7HC = _n('t');
            _(tYHC, h7HC);
            _(cDHC, tYHC);
            _(oBHC, cDHC);
            _(r, oBHC);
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
                g = '$gwx8_XC_4';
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
    $gwx8_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'] = [
        $gwx8_XC_4,
        './packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'] = $gwx8_XC_4(
        './packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'df4{padding-bottom:',
            [0, 162],
            '}\n.',
            [1],
            'df4 .',
            [1],
            'ck-{background-color:#fff}\n.',
            [1],
            'df4 .',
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
            'df4 .',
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
            'df4 .',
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
            'df4 .',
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
            'df4 .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp,.',
            [1],
            'df4 .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df5{align-items:center;display:flex;justify-content:flex-start}\n.',
            [1],
            'df4 .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df5{height:',
            [0, 80],
            ';margin-right:',
            [0, 86],
            '}\n.',
            [1],
            'df4 .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df5 .',
            [1],
            'r8{margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'df4 .',
            [1],
            'ck- .',
            [1],
            'dfy .',
            [1],
            'dfp .',
            [1],
            'df5 .',
            [1],
            'df6{white-space:nowrap}\n.',
            [1],
            'df4 .',
            [1],
            'dfs{background:#fff;border-top:',
            [0, 2],
            ' solid #f4f4f4;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;width:100%;z-index:102}\n.',
            [1],
            'df4 .',
            [1],
            'dfs .',
            [1],
            'b-c,.',
            [1],
            'df4 .',
            [1],
            'dfs .',
            [1],
            'bk6{align-items:center;display:flex;justify-content:flext-start}\n.',
            [1],
            'df4 .',
            [1],
            'dfs .',
            [1],
            'b-c{color:#151516;font-size:',
            [0, 28],
            ';margin-right:',
            [0, 40],
            ';white-space:nowrap}\n.',
            [1],
            'df4 .',
            [1],
            'dfs .',
            [1],
            'b-c .',
            [1],
            'r8{margin-right:',
            [0, 20],
            '}\n.',
            [1],
            'df4 .',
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
            path: './packageCenter/pages/settingNoShippingDistinct/settingNoShippingDistinct.wxss'
        }
    );
}
