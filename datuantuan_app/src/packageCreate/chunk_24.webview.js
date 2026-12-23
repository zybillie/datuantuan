$gwx10_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_17 || [];
        function gz$gwx10_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '常用角色添加']);
                Z([3, 'b69']);
                Z([3, 'byr']);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']],
                        [1, 1]
                    ],
                    [3, 'px']
                ]);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'tabType']],
                        [[6], [[7], [3, 'TAB_TYPE']], [3, 'ip']]
                    ],
                    [1, '搜索关键词'],
                    [1, '搜索角色组名称']
                ]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadListData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([3, 'dua']);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'dp0']);
                Z([3, 'FQ']);
                Z([3, 'dp1']);
                Z([[7], [3, 'index']]);
                Z([3, 'role-left']);
                Z([3, 'dp2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'roleGroupName']]]);
                Z([3, 'dp3']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'roleNameStr']]]);
                Z([3, 'ahu']);
                Z([3, '使用']);
                Z([3, 'cxm']);
                Z([3, 'FR']);
                Z([3, 'by1']);
                Z(z[21]);
                Z([3, '修改']);
                Z([3, 'FS']);
                Z(z[31]);
                Z(z[21]);
                Z([3, '删除']);
                Z([
                    [2, '==='],
                    [[7], [3, 'tabType']],
                    [[6], [[7], [3, 'TAB_TYPE']], [3, 'role']]
                ]);
                Z([3, 'jr']);
                Z([3, 'FP']);
                Z([3, 'a1a']);
                Z([3, 'ax3']);
                Z([3, '添加常用角色组 ']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isLoading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂无常用角色']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, 'search'],
                    [1, 'default']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'tabType']],
                        [[6], [[7], [3, 'TAB_TYPE']], [3, 'role']]
                    ],
                    [1, 138],
                    [1, 0]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_17 = true;
        var x = ['./packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_17_1();
            var o4MC = _n('r');
            _rz(z, o4MC, 'style', 0, e, s, gg);
            var o6MC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o4MC, o6MC);
            var f7MC = _n('v');
            _rz(z, f7MC, 'class', 2, e, s, gg);
            var o0MC = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var cANC = _mz(z, 'eg', ['bind:onSearch', 5, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(o0MC, cANC);
            _(f7MC, o0MC);
            var c8MC = _v();
            _(f7MC, c8MC);
            if (_oz(z, 10, e, s, gg)) {
                c8MC.wxVkey = 1;
                var oBNC = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var lCNC = _n('v');
                _rz(z, lCNC, 'class', 15, e, s, gg);
                var aDNC = _v();
                _(lCNC, aDNC);
                var tENC = function (bGNC, eFNC, oHNC, gg) {
                    var oJNC = _n('v');
                    _rz(z, oJNC, 'class', 18, bGNC, eFNC, gg);
                    var fKNC = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-index', 2], [], bGNC, eFNC, gg);
                    var cLNC = _n('v');
                    _rz(z, cLNC, 'class', 22, bGNC, eFNC, gg);
                    var hMNC = _n('v');
                    _rz(z, hMNC, 'class', 23, bGNC, eFNC, gg);
                    var oNNC = _oz(z, 24, bGNC, eFNC, gg);
                    _(hMNC, oNNC);
                    _(cLNC, hMNC);
                    var cONC = _n('v');
                    _rz(z, cONC, 'class', 25, bGNC, eFNC, gg);
                    var oPNC = _oz(z, 26, bGNC, eFNC, gg);
                    _(cONC, oPNC);
                    _(cLNC, cONC);
                    _(fKNC, cLNC);
                    var lQNC = _n('v');
                    _rz(z, lQNC, 'class', 27, bGNC, eFNC, gg);
                    var aRNC = _oz(z, 28, bGNC, eFNC, gg);
                    _(lQNC, aRNC);
                    _(fKNC, lQNC);
                    _(oJNC, fKNC);
                    var tSNC = _n('v');
                    _rz(z, tSNC, 'class', 29, bGNC, eFNC, gg);
                    var eTNC = _mz(z, 'v', ['bindtap', 30, 'class', 1, 'data-index', 2], [], bGNC, eFNC, gg);
                    var bUNC = _oz(z, 33, bGNC, eFNC, gg);
                    _(eTNC, bUNC);
                    _(tSNC, eTNC);
                    var oVNC = _mz(z, 'v', ['bindtap', 34, 'class', 1, 'data-index', 2], [], bGNC, eFNC, gg);
                    var xWNC = _oz(z, 37, bGNC, eFNC, gg);
                    _(oVNC, xWNC);
                    _(tSNC, oVNC);
                    _(oJNC, tSNC);
                    _(oHNC, oJNC);
                    return oHNC;
                };
                aDNC.wxXCkey = 2;
                _2z(z, 16, tENC, e, s, gg, aDNC, 'item', 'index', 'index');
                _(oBNC, lCNC);
                _(c8MC, oBNC);
            }
            var h9MC = _v();
            _(f7MC, h9MC);
            if (_oz(z, 38, e, s, gg)) {
                h9MC.wxVkey = 1;
                var oXNC = _n('v');
                _rz(z, oXNC, 'class', 39, e, s, gg);
                var fYNC = _mz(z, 'v', ['bindtap', 40, 'class', 1], [], e, s, gg);
                var cZNC = _n('v');
                _rz(z, cZNC, 'class', 42, e, s, gg);
                _(fYNC, cZNC);
                var h1NC = _oz(z, 43, e, s, gg);
                _(fYNC, h1NC);
                _(oXNC, fYNC);
                var o2NC = _n('t');
                _(oXNC, o2NC);
                _(h9MC, oXNC);
            }
            c8MC.wxXCkey = 1;
            c8MC.wxXCkey = 3;
            h9MC.wxXCkey = 1;
            h9MC.wxXCkey = 3;
            _(o4MC, f7MC);
            var x5MC = _v();
            _(o4MC, x5MC);
            if (_oz(z, 44, e, s, gg)) {
                x5MC.wxVkey = 1;
                var c3NC = _n('v');
                _rz(z, c3NC, 'class', 45, e, s, gg);
                var o4NC = _mz(z, 'bw', ['hintText', 46, 'type', 1], [], e, s, gg);
                _(c3NC, o4NC);
                _(x5MC, c3NC);
            }
            var l5NC = _n('t');
            _rz(z, l5NC, 'deltaHeight', 48, e, s, gg);
            _(o4MC, l5NC);
            var a6NC = _n('an');
            _rz(z, a6NC, 'id', 49, e, s, gg);
            _(o4MC, a6NC);
            x5MC.wxXCkey = 1;
            x5MC.wxXCkey = 3;
            _(r, o4MC);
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
                g = '$gwx10_XC_17';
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
    $gwx10_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml'] = [$gwx10_XC_17, './packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml'] = $gwx10_XC_17('./packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'b69 .',
            [1],
            'byr{background:#fff;border-bottom:1px solid rgba(0,0,0,.03);position:-webkit-sticky;position:sticky;width:100%;z-index:99}\n.',
            [1],
            'b69 .',
            [1],
            'byr .',
            [1],
            'tab-wrap{align-items:center;display:flex;width:100%}\n.',
            [1],
            'b69 .',
            [1],
            'byr .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:center;line-height:1;width:50%}\n.',
            [1],
            'b69 .',
            [1],
            'byr .',
            [1],
            'ar4{padding:',
            [0, 16],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'dp0{background:#fff;margin-bottom:',
            [0, 16],
            ';padding-left:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'dp0 .',
            [1],
            'dp1{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'dp0 .',
            [1],
            'dp1 .',
            [1],
            'dp2{color:#151517;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1;white-space:nowrap}\n.',
            [1],
            'dp0 .',
            [1],
            'dp1 .',
            [1],
            'dp2,.',
            [1],
            'dp0 .',
            [1],
            'dp1 .',
            [1],
            'dp3{overflow:hidden;text-overflow:ellipsis;width:',
            [0, 552],
            '}\n.',
            [1],
            'dp0 .',
            [1],
            'dp1 .',
            [1],
            'dp3{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#58595b;display:-webkit-box;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 16],
            ';white-space:normal;word-break:break-all}\n.',
            [1],
            'dp0 .',
            [1],
            'dp1 .',
            [1],
            'ahu{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;line-height:1;width:',
            [0, 104],
            '}\n.',
            [1],
            'dp0 .',
            [1],
            'cxm,.',
            [1],
            'dp0 .',
            [1],
            'dp1 .',
            [1],
            'ahu{align-items:center;display:flex}\n.',
            [1],
            'dp0 .',
            [1],
            'cxm{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            ' 0}\n.',
            [1],
            'dp0 .',
            [1],
            'cxm .',
            [1],
            'by1{align-items:center;border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 42],
            ';justify-content:center;line-height:1;margin-right:',
            [0, 16],
            ';width:',
            [0, 84],
            '}\n.',
            [1],
            'jr{background:#fff;bottom:0;padding:',
            [0, 24],
            ';position:fixed;z-index:99}\n.',
            [1],
            'a1a{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:1;width:',
            [0, 702],
            '}\n.',
            [1],
            'a1a .',
            [1],
            'ax3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/92ba.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 34],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 34],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxss:1:1)',
        {
            path: './packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxss'
        }
    );
}
