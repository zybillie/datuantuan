$gwx10_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_37 || [];
        function gz$gwx10_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([a, [3, '已删除'], [[7], [3, 'goodsName']]]);
                Z([3, 'fo']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
                Z([3, 'handleSearch']);
                Z([3, 't7 d50']);
                Z([a, [3, '搜索'], z[1][2], [3, '名称']]);
                Z([3, 'color: #9c9c9c']);
                Z([[7], [3, 'searchKey']]);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'tabList']], [3, 'length']],
                        [1, 1]
                    ],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'tabList']], [1, 0]],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'tabList']], [1, 0]],
                            [[7], [3, 'defaultCategoryKey']]
                        ]
                    ]
                ]);
                Z([3, 'w_']);
                Z([3, 'd51']);
                Z([[7], [3, 'tabList']]);
                Z([3, '*this']);
                Z([3, 'handleTabChange']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTabIndex']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'categoryName']], [3, ' ']]);
                Z([3, 'ak1']);
                Z([a, [3, '('], [[6], [[7], [3, 'item']], [3, 'goodsNumber']], [3, ')']]);
                Z(z[11]);
                Z([[6], [[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'list']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'hasMore']]);
                Z([[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'loadMoreError']]);
                Z([[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'loading']]);
                Z([1, 300]);
                Z([3, 'd5w']);
                Z([[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'list']]);
                Z(z[13]);
                Z([3, 'gotoGoodsDetail']);
                Z([
                    a,
                    [3, 'dx8 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'uh'],
                        [1, '']
                    ]
                ]);
                Z(z[16]);
                Z([[7], [3, 'item']]);
                Z([3, 'd52']);
                Z([[6], [[7], [3, 'item']], [3, 'isGoodsBlocked']]);
                Z([3, 'd53']);
                Z([3, '商品屏蔽中']);
                Z([3, 'd54']);
                Z([3, 'handleGoodsRestore']);
                Z([3, 'bcz']);
                Z(z[16]);
                Z([3, '6708838']);
                Z([3, '恢复']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSignUpActivity']]
                ]);
                Z(z[30]);
                Z(z[40]);
                Z(z[16]);
                Z([3, '6708839']);
                Z([3, '查看详情']);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'tabList']], [3, 'length']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchKey']],
                    [1, '暂无搜索结果'],
                    [
                        [2, '+'],
                        [1, '暂无删除'],
                        [[7], [3, 'goodsName']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchKey']],
                    [1, 'search'],
                    [1, 'order']
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_37 = true;
        var x = ['./packageCreate/pages/deletedGoods/deletedGoods.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_37_1();
            var x56E = _n('r');
            _rz(z, x56E, 'style', 0, e, s, gg);
            var f76E = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x56E, f76E);
            var c86E = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var o06E = _mz(z, 'eg', ['bind:onSearch', 4, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(c86E, o06E);
            var h96E = _v();
            _(c86E, h96E);
            if (_oz(z, 9, e, s, gg)) {
                h96E.wxVkey = 1;
                var cA7E = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollX', -1, 'class', 10], [], e, s, gg);
                var oB7E = _n('v');
                _rz(z, oB7E, 'class', 11, e, s, gg);
                _(cA7E, oB7E);
                var lC7E = _v();
                _(cA7E, lC7E);
                var aD7E = function (eF7E, tE7E, bG7E, gg) {
                    var xI7E = _mz(z, 'v', ['bind:tap', 14, 'class', 1, 'data-index', 2], [], eF7E, tE7E, gg);
                    var oJ7E = _oz(z, 17, eF7E, tE7E, gg);
                    _(xI7E, oJ7E);
                    var fK7E = _n('v');
                    _rz(z, fK7E, 'class', 18, eF7E, tE7E, gg);
                    var cL7E = _oz(z, 19, eF7E, tE7E, gg);
                    _(fK7E, cL7E);
                    _(xI7E, fK7E);
                    _(bG7E, xI7E);
                    return bG7E;
                };
                lC7E.wxXCkey = 2;
                _2z(z, 12, aD7E, e, s, gg, lC7E, 'item', 'index', '*this');
                var hM7E = _n('v');
                _rz(z, hM7E, 'class', 20, e, s, gg);
                _(cA7E, hM7E);
                _(h96E, cA7E);
            }
            h96E.wxXCkey = 1;
            _(x56E, c86E);
            var o66E = _v();
            _(x56E, o66E);
            if (_oz(z, 21, e, s, gg)) {
                o66E.wxVkey = 1;
                var oN7E = _mz(z, 's', ['bind:loadMore', 22, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'rootMargin', 4], [], e, s, gg);
                var cO7E = _n('v');
                _rz(z, cO7E, 'class', 27, e, s, gg);
                var oP7E = _v();
                _(cO7E, oP7E);
                var lQ7E = function (tS7E, aR7E, eT7E, gg) {
                    var oV7E = _mz(z, 'v', ['bind:tap', 30, 'class', 1, 'data-index', 2], [], tS7E, aR7E, gg);
                    var xW7E = _n('dp');
                    _rz(z, xW7E, 'goodsInfo', 33, tS7E, aR7E, gg);
                    _(oV7E, xW7E);
                    var oX7E = _n('v');
                    _rz(z, oX7E, 'class', 34, tS7E, aR7E, gg);
                    var fY7E = _v();
                    _(oX7E, fY7E);
                    if (_oz(z, 35, tS7E, aR7E, gg)) {
                        fY7E.wxVkey = 1;
                        var cZ7E = _n('v');
                        _rz(z, cZ7E, 'class', 36, tS7E, aR7E, gg);
                        var h17E = _oz(z, 37, tS7E, aR7E, gg);
                        _(cZ7E, h17E);
                        _(fY7E, cZ7E);
                    }
                    var o27E = _n('v');
                    _rz(z, o27E, 'class', 38, tS7E, aR7E, gg);
                    var o47E = _mz(z, 'v', ['catch:tap', 39, 'class', 1, 'data-index', 2, 'data-log', 3], [], tS7E, aR7E, gg);
                    var l57E = _oz(z, 43, tS7E, aR7E, gg);
                    _(o47E, l57E);
                    _(o27E, o47E);
                    var c37E = _v();
                    _(o27E, c37E);
                    if (_oz(z, 44, tS7E, aR7E, gg)) {
                        c37E.wxVkey = 1;
                        var a67E = _mz(z, 'v', ['catch:tap', 45, 'class', 1, 'data-index', 2, 'data-log', 3], [], tS7E, aR7E, gg);
                        var t77E = _oz(z, 49, tS7E, aR7E, gg);
                        _(a67E, t77E);
                        _(c37E, a67E);
                    }
                    c37E.wxXCkey = 1;
                    _(oX7E, o27E);
                    fY7E.wxXCkey = 1;
                    _(oV7E, oX7E);
                    _(eT7E, oV7E);
                    return eT7E;
                };
                oP7E.wxXCkey = 4;
                _2z(z, 28, lQ7E, e, s, gg, oP7E, 'item', 'index', '*this');
                _(oN7E, cO7E);
                _(o66E, oN7E);
            } else if (_oz(z, 50, e, s, gg)) {
                o66E.wxVkey = 2;
                var e87E = _n('v');
                _rz(z, e87E, 'class', 51, e, s, gg);
                var b97E = _mz(z, 'bw', ['hintText', 52, 'type', 1], [], e, s, gg);
                _(e87E, b97E);
                _(o66E, e87E);
            }
            var o07E = _n('t');
            _(x56E, o07E);
            o66E.wxXCkey = 1;
            o66E.wxXCkey = 3;
            o66E.wxXCkey = 3;
            _(r, x56E);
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
                g = '$gwx10_XC_37';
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
    $gwx10_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deletedGoods/deletedGoods.wxml'] = [$gwx10_XC_37, './packageCreate/pages/deletedGoods/deletedGoods.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deletedGoods/deletedGoods.wxml'] = $gwx10_XC_37('./packageCreate/pages/deletedGoods/deletedGoods.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/deletedGoods/deletedGoods.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            't7.',
            [1],
            'd50{padding:',
            [0, 16],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fo{position:-webkit-sticky;position:sticky;z-index:201}\n.',
            [1],
            'w_{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'w_,.',
            [1],
            'w_ .',
            [1],
            'tab-item{display:flex;height:',
            [0, 96],
            '}\n.',
            [1],
            'w_ .',
            [1],
            'tab-item{align-items:center;color:#58595b;flex-shrink:0;font-size:',
            [0, 32],
            ';justify-content:center;line-height:',
            [0, 32],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'w_ .',
            [1],
            'tab-item .',
            [1],
            'ak1{color:#2e2323;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'w_ .',
            [1],
            'tab-item.',
            [1],
            'lz{color:var(--theme-color-green,#07c160);font-weight:700;position:relative}\n.',
            [1],
            'w_ .',
            [1],
            'tab-item.',
            [1],
            'lz .',
            [1],
            'ak1{color:var(--theme-color-green,#07c160);font-weight:400}\n.',
            [1],
            'w_ .',
            [1],
            'tab-item.',
            [1],
            'lz::after{background-color:var(--theme-color-green,#07c160);bottom:0;content:"";display:block;height:',
            [0, 4],
            ';left:',
            [0, 56],
            ';position:absolute;right:',
            [0, 56],
            '}\n.',
            [1],
            'w_ .',
            [1],
            'd51{flex-shrink:0;width:',
            [0, 32],
            '}\n.',
            [1],
            'dx8{background-color:#fff;margin-top:',
            [0, 24],
            ';padding:',
            [0, 24],
            '}\n.',
            [1],
            'dx8.',
            [1],
            'uh{margin-top:0}\n.',
            [1],
            'dx8 .',
            [1],
            'd52{align-items:center;display:flex;justify-content:space-between;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'dx8 .',
            [1],
            'd52 .',
            [1],
            'd53{color:#fa5151;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'dx8 .',
            [1],
            'd54{display:flex;flex-grow:1;justify-content:flex-end}\n.',
            [1],
            'dx8 .',
            [1],
            'd54 .',
            [1],
            'bcz{border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';line-height:',
            [0, 56],
            ';margin-left:',
            [0, 16],
            ';min-width:',
            [0, 120],
            ';padding:0 ',
            [0, 16],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/deletedGoods/deletedGoods.wxss:1:1)',
        {
            path: './packageCreate/pages/deletedGoods/deletedGoods.wxss'
        }
    );
}
