$gwx3_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_12 || [];
        function gz$gwx3_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '选择自提点']);
                Z([3, 'a_2']);
                Z([3, 'body']);
                Z([3, 'handleSearch']);
                Z([3, 'aea']);
                Z([3, '搜索自提点名称']);
                Z([3, 'color: #9C9C9C']);
                Z([3, 'a_3']);
                Z([3, 'uW']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z([1, 100]);
                Z([3, 'list-container']);
                Z([[7], [3, 'showList']]);
                Z([3, 'index']);
                Z([3, 'handleClick']);
                Z([3, 'a_5']);
                Z([[7], [3, 'item']]);
                Z([3, 'a_6']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'siteName']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'siteNo']],
                    [[7], [3, 'selectSiteNo']]
                ]);
                Z([3, 'icon-small']);
                Z([3, '#07C160']);
                Z([3, '18']);
                Z([3, 'success_no_circle']);
                Z([3, 'a_4']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_12 = true;
        var x = ['./mainAsy/a/b6.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_12_1();
            var fWK = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var cXK = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var hYK = _mz(z, 'eg', ['bind:onSearch', 5, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(cXK, hYK);
            var oZK = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 9], [], e, s, gg);
            var c1K = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var o2K = _n('v');
            _rz(z, o2K, 'class', 16, e, s, gg);
            var l3K = _v();
            _(o2K, l3K);
            var a4K = function (e6K, t5K, b7K, gg) {
                var x9K = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-item', 2], [], e6K, t5K, gg);
                var fAL = _n('v');
                _rz(z, fAL, 'class', 22, e6K, t5K, gg);
                var cBL = _oz(z, 23, e6K, t5K, gg);
                _(fAL, cBL);
                _(x9K, fAL);
                var o0K = _v();
                _(x9K, o0K);
                if (_oz(z, 24, e6K, t5K, gg)) {
                    o0K.wxVkey = 1;
                    var hCL = _mz(z, 'icon', ['class', 25, 'color', 1, 'size', 2, 'type', 3], [], e6K, t5K, gg);
                    _(o0K, hCL);
                }
                o0K.wxXCkey = 1;
                _(b7K, x9K);
                return b7K;
            };
            l3K.wxXCkey = 2;
            _2z(z, 17, a4K, e, s, gg, l3K, 'item', 'index', 'index');
            _(c1K, o2K);
            _(oZK, c1K);
            _(cXK, oZK);
            var oDL = _n('v');
            _rz(z, oDL, 'class', 29, e, s, gg);
            _(cXK, oDL);
            _(fWK, cXK);
            _(r, fWK);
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
                g = '$gwx3_XC_12';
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
    $gwx3_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b6.wxml'] = [$gwx3_XC_12, './mainAsy/a/b6.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b6.wxml'] = $gwx3_XC_12('./mainAsy/a/b6.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/b6.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a_2{background:#fff;overflow:hidden;width:100%}\n.',
            [1],
            'a_2 .',
            [1],
            'a_3{height:50vh;padding-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'a_2 .',
            [1],
            'a_4{height:',
            [0, 68],
            ';height:calc(env(safe-area-inset-bottom) + ',
            [0, 20],
            ')}\n.',
            [1],
            'list-container .',
            [1],
            'a_5{align-items:center;border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.05);color:#151516;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;padding:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'list-container .',
            [1],
            'a_5:last-child{border-bottom:none}\n.',
            [1],
            'list-container .',
            [1],
            'a_6{line-height:',
            [0, 36],
            ';max-width:',
            [0, 500],
            ';word-break:break-all}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/b6.wxss'
        }
    );
}
