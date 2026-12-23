$gwx14_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_38 || [];
        function gz$gwx14_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, 'g4d']);
                Z([[6], [[7], [3, 'tracking']], [3, 'serachArea']]);
                Z([3, 'handleSearch']);
                Z([3, 'ar4 a9d']);
                Z([[7], [3, 'focus']]);
                Z(z[1]);
                Z([3, '搜索商品名']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([[6], [[7], [3, 'searchHistoryList']], [3, 'length']]);
                Z([3, 'g2y']);
                Z([3, 'baf']);
                Z([3, 'd4']);
                Z([3, '历史搜索']);
                Z([3, 'clearSearchHistory']);
                Z([3, 'wx/7640']);
                Z([3, 'dnk']);
                Z([3, 'dd']);
                Z([[7], [3, 'searchHistoryList']]);
                Z([3, '*this']);
                Z([3, 'handleWordSearch']);
                Z([3, 'item']);
                Z([[7], [3, 'item']]);
                Z([a, [3, ' '], [[7], [3, 'item']], [3, ' ']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_38 = true;
        var x = ['./packageToC/pages/localLivingSearch/localLivingSearch.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_38_1();
            var lWME = _n('r');
            _rz(z, lWME, 'style', 0, e, s, gg);
            var aXME = _mz(z, 'el', ['hideHeader', -1, 'usePlace', -1, 'useTitleLogo', -1, 'v2', -1, 'showHeader', 1], [], e, s, gg);
            _(lWME, aXME);
            var tYME = _n('v');
            _rz(z, tYME, 'class', 2, e, s, gg);
            var b1ME = _mz(z, 'e', ['useNew', -1, 'log', 3], [], e, s, gg);
            var o2ME = _mz(
                z,
                'eg',
                ['bind:onSearch', 4, 'exClsSearchClass', 1, 'focus', 2, 'onBlurSearch', 3, 'placeholder', 4, 'placeholderStyle', 5, 'searchValue', 6],
                [],
                e,
                s,
                gg
            );
            _(b1ME, o2ME);
            _(tYME, b1ME);
            var eZME = _v();
            _(tYME, eZME);
            if (_oz(z, 11, e, s, gg)) {
                eZME.wxVkey = 1;
                var x3ME = _n('v');
                _rz(z, x3ME, 'class', 12, e, s, gg);
                var o4ME = _n('v');
                _rz(z, o4ME, 'class', 13, e, s, gg);
                var f5ME = _n('text');
                _rz(z, f5ME, 'class', 14, e, s, gg);
                var c6ME = _oz(z, 15, e, s, gg);
                _(f5ME, c6ME);
                _(o4ME, f5ME);
                var h7ME = _mz(z, 'a', ['bindtap', 16, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(o4ME, h7ME);
                _(x3ME, o4ME);
                var o8ME = _n('v');
                _rz(z, o8ME, 'class', 19, e, s, gg);
                var c9ME = _v();
                _(o8ME, c9ME);
                var o0ME = function (aBNE, lANE, tCNE, gg) {
                    var bENE = _mz(z, 'v', ['bindtap', 22, 'class', 1, 'data-value', 2], [], aBNE, lANE, gg);
                    var oFNE = _oz(z, 25, aBNE, lANE, gg);
                    _(bENE, oFNE);
                    _(tCNE, bENE);
                    return tCNE;
                };
                c9ME.wxXCkey = 2;
                _2z(z, 20, o0ME, e, s, gg, c9ME, 'item', 'index', '*this');
                _(x3ME, o8ME);
                _(eZME, x3ME);
            }
            eZME.wxXCkey = 1;
            eZME.wxXCkey = 3;
            _(lWME, tYME);
            var xGNE = _n('an');
            _rz(z, xGNE, 'id', 26, e, s, gg);
            _(lWME, xGNE);
            _(r, lWME);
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
                g = '$gwx14_XC_38';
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
    $gwx14_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/localLivingSearch/localLivingSearch.wxml'] = [$gwx14_XC_38, './packageToC/pages/localLivingSearch/localLivingSearch.wxml'];
} else {
    __wxAppCode__['packageToC/pages/localLivingSearch/localLivingSearch.wxml'] = $gwx14_XC_38('./packageToC/pages/localLivingSearch/localLivingSearch.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/localLivingSearch/localLivingSearch.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'g4d{background-color:#fff;min-height:100vh}\n.',
            [1],
            'ar4.',
            [1],
            'a9d{background:#fff;padding:',
            [0, 16],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'g2y{margin:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'g2y .',
            [1],
            'dd{display:flex;flex-wrap:wrap;max-height:',
            [0, 160],
            ';overflow:hidden}\n.',
            [1],
            'g2y .',
            [1],
            'dd .',
            [1],
            'item{background:rgba(0,0,0,.03);border-radius:',
            [0, 32],
            ';color:#58595b;font-size:',
            [0, 28],
            ';height:',
            [0, 64],
            ';line-height:',
            [0, 64],
            ';margin:',
            [0, 8],
            ' ',
            [0, 16],
            ' ',
            [0, 8],
            ' 0;max-width:',
            [0, 300],
            ';min-width:',
            [0, 64],
            ';overflow:hidden;padding:0 ',
            [0, 24],
            ';text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'baf{align-items:center;display:flex;height:',
            [0, 32],
            ';justify-content:space-between;margin:',
            [0, 24],
            ' 0 ',
            [0, 12],
            '}\n.',
            [1],
            'baf .',
            [1],
            'd4{color:#151516;font-size:',
            [0, 28],
            ';font-weight:500;line-height:1}\n.',
            [1],
            'baf .',
            [1],
            'dnk{height:',
            [0, 32],
            ';width:',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './packageToC/pages/localLivingSearch/localLivingSearch.wxss'
        }
    );
}
