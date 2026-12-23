$gwx6_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_14 || [];
        function gz$gwx6_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'byq']);
                Z([3, 'bun']);
                Z([3, 'byr']);
                Z([3, 'handleSearch']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'showCategory']],
                    [1, 'byt'],
                    [1, 'bys']
                ]);
                Z([3, '搜索团名称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'showCategory']]);
                Z([3, 'b3']);
                Z([3, 'byu']);
                Z([3, 'byv']);
                Z([a, [[7], [3, 'categoryName']]]);
                Z([3, 'byw']);
                Z([3, 'tab-wrap']);
                Z([[7], [3, 'TAB_LIST']]);
                Z([3, 'type']);
                Z([3, 'handleChangeTab']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'item']], [3, 'type']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([3, 'activeTab']);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 'second-tab']);
                Z([[7], [3, 'SECOND_TAB']]);
                Z(z[15]);
                Z(z[16]);
                Z([
                    a,
                    [3, 'byx '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'secondActiveTab']],
                            [[6], [[7], [3, 'item']], [3, 'type']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, 'secondActiveTab']);
                Z(z[19]);
                Z([a, z[20][1]]);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([3, 'loadMoreActivity']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'handleSelectGoods']);
                Z([[6], [[7], [3, 'selectMap']], [[7], [3, 'item']]]);
                Z([[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]]);
                Z([3, 's-']);
                Z([3, 'jr']);
                Z([3, 'oH']);
                Z([3, 'left']);
                Z([3, 'dj']);
                Z([3, '已选']);
                Z([a, [[6], [[7], [3, 'selectList']], [3, 'length']]]);
                Z([3, '个团购']);
                Z([3, 'im']);
                Z([3, 'handleSubmit']);
                Z([3, 'btn']);
                Z([3, '确认选择']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无团购']);
                Z([[7], [3, 'activityCategory']]);
                Z([[7], [3, 'activityCategoryStatList']]);
                Z(z[8]);
                Z([3, 'vY']);
                Z([[7], [3, 'showGroupCatePanel']]);
                Z([3, 'handleMove']);
                Z(z[37]);
                Z([3, 'hidePanel']);
                Z([[7], [3, 'goodsMap']]);
                Z([[7], [3, 'selectList']]);
                Z([[7], [3, 'showPanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_14 = true;
        var x = ['./packageA/a/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_14_1();
            var t12B = _n('v');
            _rz(z, t12B, 'class', 0, e, s, gg);
            var b32B = _n('v');
            _rz(z, b32B, 'class', 1, e, s, gg);
            var o42B = _n('v');
            _rz(z, o42B, 'class', 2, e, s, gg);
            var o62B = _mz(z, 'eg', ['bind:onSearch', 3, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(o42B, o62B);
            var x52B = _v();
            _(o42B, x52B);
            if (_oz(z, 7, e, s, gg)) {
                x52B.wxVkey = 1;
                var f72B = _mz(z, 'v', ['bind:tap', 8, 'class', 1], [], e, s, gg);
                var c82B = _n('v');
                _rz(z, c82B, 'class', 10, e, s, gg);
                var h92B = _oz(z, 11, e, s, gg);
                _(c82B, h92B);
                _(f72B, c82B);
                var o02B = _n('v');
                _rz(z, o02B, 'class', 12, e, s, gg);
                _(f72B, o02B);
                _(x52B, f72B);
            }
            x52B.wxXCkey = 1;
            _(b32B, o42B);
            var cA3B = _n('v');
            _rz(z, cA3B, 'class', 13, e, s, gg);
            var oB3B = _v();
            _(cA3B, oB3B);
            var lC3B = function (tE3B, aD3B, eF3B, gg) {
                var oH3B = _mz(z, 'v', ['catchtap', 16, 'class', 1, 'data-key', 2, 'data-type', 3], [], tE3B, aD3B, gg);
                var xI3B = _oz(z, 20, tE3B, aD3B, gg);
                _(oH3B, xI3B);
                _(eF3B, oH3B);
                return eF3B;
            };
            oB3B.wxXCkey = 2;
            _2z(z, 14, lC3B, e, s, gg, oB3B, 'item', 'index', 'type');
            _(b32B, cA3B);
            var oJ3B = _n('v');
            _rz(z, oJ3B, 'class', 21, e, s, gg);
            var fK3B = _v();
            _(oJ3B, fK3B);
            var cL3B = function (oN3B, hM3B, cO3B, gg) {
                var lQ3B = _mz(z, 'v', ['catchtap', 24, 'class', 1, 'data-key', 2, 'data-type', 3], [], oN3B, hM3B, gg);
                var aR3B = _oz(z, 28, oN3B, hM3B, gg);
                _(lQ3B, aR3B);
                _(cO3B, lQ3B);
                return cO3B;
            };
            fK3B.wxXCkey = 2;
            _2z(z, 22, cL3B, e, s, gg, fK3B, 'item', 'index', 'type');
            _(b32B, oJ3B);
            _(t12B, b32B);
            var e22B = _v();
            _(t12B, e22B);
            if (_oz(z, 29, e, s, gg)) {
                e22B.wxVkey = 1;
                var tS3B = _mz(z, 's', ['bind:loadMore', 30, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var eT3B = _v();
                _(tS3B, eT3B);
                var bU3B = function (xW3B, oV3B, oX3B, gg) {
                    var cZ3B = _mz(z, 'gx', ['isPageItem', -1, 'bind:handleSelectGoods', 37, 'isSelected', 1, 'item', 2], [], xW3B, oV3B, gg);
                    _(oX3B, cZ3B);
                    return oX3B;
                };
                eT3B.wxXCkey = 4;
                _2z(z, 35, bU3B, e, s, gg, eT3B, 'item', 'index', 'index');
                _(e22B, tS3B);
            }
            var h13B = _n('v');
            _rz(z, h13B, 'class', 40, e, s, gg);
            var o23B = _n('v');
            _rz(z, o23B, 'class', 41, e, s, gg);
            var c33B = _mz(z, 'v', ['catchtap', 42, 'class', 1], [], e, s, gg);
            var o43B = _n('v');
            _rz(z, o43B, 'class', 44, e, s, gg);
            var l53B = _oz(z, 45, e, s, gg);
            _(o43B, l53B);
            var a63B = _n('text');
            var t73B = _oz(z, 46, e, s, gg);
            _(a63B, t73B);
            _(o43B, a63B);
            var e83B = _oz(z, 47, e, s, gg);
            _(o43B, e83B);
            _(c33B, o43B);
            var b93B = _n('v');
            _rz(z, b93B, 'class', 48, e, s, gg);
            _(c33B, b93B);
            _(o23B, c33B);
            var o03B = _mz(z, 'v', ['catchtap', 49, 'class', 1], [], e, s, gg);
            var xA4B = _oz(z, 51, e, s, gg);
            _(o03B, xA4B);
            _(o23B, o03B);
            _(h13B, o23B);
            var oB4B = _n('t');
            _(h13B, oB4B);
            _(t12B, h13B);
            var fC4B = _n('t');
            _(t12B, fC4B);
            e22B.wxXCkey = 1;
            e22B.wxXCkey = 3;
            _(r, t12B);
            var aZ2B = _v();
            _(r, aZ2B);
            if (_oz(z, 52, e, s, gg)) {
                aZ2B.wxVkey = 1;
                var cD4B = _n('v');
                _rz(z, cD4B, 'class', 53, e, s, gg);
                var hE4B = _n('bw');
                _rz(z, hE4B, 'hintText', 54, e, s, gg);
                _(cD4B, hE4B);
                _(aZ2B, cD4B);
            }
            var oF4B = _mz(
                z,
                'gw',
                ['noShowNum', -1, 'activityCategory', 55, 'activityCategoryStatList', 1, 'bind:close', 2, 'bind:handleSelectCate', 3, 'showGroupCatePanel', 4],
                [],
                e,
                s,
                gg
            );
            _(r, oF4B);
            var cG4B = _mz(z, 'gy', ['bind:handleMove', 60, 'bind:handleSelectGoods', 1, 'bind:hidePanel', 2, 'goodsMap', 3, 'selectList', 4, 'showPanel', 5], [], e, s, gg);
            _(r, cG4B);
            aZ2B.wxXCkey = 1;
            aZ2B.wxXCkey = 3;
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
                g = '$gwx6_XC_14';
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
    $gwx6_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/a/a.wxml'] = [$gwx6_XC_14, './packageA/a/a/a.wxml'];
} else {
    __wxAppCode__['packageA/a/a/a.wxml'] = $gwx6_XC_14('./packageA/a/a/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/a/a/a.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'byq{padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'bun{background:#fff}\n.',
            [1],
            'bun .',
            [1],
            'byr{align-items:center;display:flex}\n.',
            [1],
            'bun .',
            [1],
            'bys{padding:',
            [0, 24],
            ' ',
            [0, 32],
            '!important;width:',
            [0, 750],
            '}\n.',
            [1],
            'bun .',
            [1],
            'byt{padding:',
            [0, 16],
            ' ',
            [0, 24],
            ' ',
            [0, 16],
            ' ',
            [0, 32],
            '!important;width:',
            [0, 566],
            '}\n.',
            [1],
            'bun .',
            [1],
            'byu{align-items:center;display:flex}\n.',
            [1],
            'bun .',
            [1],
            'byu .',
            [1],
            'byv{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';text-align:center;width:',
            [0, 112],
            '}\n.',
            [1],
            'bun .',
            [1],
            'byu .',
            [1],
            'byw{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5d43.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 20],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'bun .',
            [1],
            'tab-wrap,.',
            [1],
            'bun .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;display:flex}\n.',
            [1],
            'bun .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{color:#58595b;flex:1;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:center;position:relative}\n.',
            [1],
            'bun .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'a0l{color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            'bun .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'a0l::after{background:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:',
            [0, 140],
            ';position:absolute;width:',
            [0, 96],
            '}\n.',
            [1],
            'bun .',
            [1],
            'second-tab{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'bun .',
            [1],
            'second-tab .',
            [1],
            'byx{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 58],
            ';justify-content:center;width:',
            [0, 220],
            '}\n.',
            [1],
            'bun .',
            [1],
            'second-tab .',
            [1],
            'byx.',
            [1],
            'lz{background:rgba(7,193,96,.12);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'im{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            's-{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;width:100%;z-index:11}\n.',
            [1],
            's- .',
            [1],
            'jr{justify-content:space-between}\n.',
            [1],
            's- .',
            [1],
            'jr,.',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'left{align-items:center;display:flex}\n.',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'dj{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'dj wx-text{color:var(--theme-color-green,#07c160);margin:0 ',
            [0, 4],
            '}\n.',
            [1],
            's- .',
            [1],
            'jr .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 234],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/a/a/a.wxss:1:1999)',
        {
            path: './packageA/a/a/a.wxss'
        }
    );
}
