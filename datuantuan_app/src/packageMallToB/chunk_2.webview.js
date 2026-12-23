$gwx16_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_5 || [];
        function gz$gwx16_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'addCategory']);
                Z([3, 'u6']);
                Z([3, '取消']);
                Z([3, '确认']);
                Z([3, 'ajk']);
                Z([3, 'fd8']);
                Z([3, 'eet']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'categoryId']],
                        [1, '修改分类'],
                        [1, '添加新分类']
                    ]
                ]);
                Z([3, 'fd9']);
                Z([3, 'changeCategory']);
                Z([3, 'j2']);
                Z([[7], [3, 'focus']]);
                Z([3, '30']);
                Z([3, '请输入分类名称']);
                Z([3, 'c']);
                Z([[7], [3, 'categoryName']]);
                Z(z[16]);
                Z([3, 'handleInputClear']);
                Z([3, 'bq']);
                Z([3, 'dl']);
                Z([a, [[6], [[7], [3, 'categoryName']], [3, 'length']]]);
                Z([3, 'gn']);
                Z([3, '/10']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1;
        }
        function gz$gwx16_XC_5_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '分类管理']);
                Z([3, 'be5']);
                Z([3, 'dud']);
                Z([[7], [3, 'categories']]);
                Z([3, 'tabKey']);
                Z([3, 'category-item']);
                Z([3, 'due']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'value']]]);
                Z([3, 'duf']);
                Z([3, 'handleEdit']);
                Z([3, 'dug ap2']);
                Z([[7], [3, 'index']]);
                Z([3, '修改']);
                Z([3, 'positionMoveUp']);
                Z([
                    a,
                    [3, 'dug feg '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z(z[12]);
                Z([3, 'categories']);
                Z([3, '上移']);
                Z([3, 'positionMoveDown']);
                Z([
                    a,
                    [3, 'dug fef '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [
                                [2, '-'],
                                [[6], [[7], [3, 'categories']], [3, 'length']],
                                [1, 1]
                            ]
                        ],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z(z[12]);
                Z(z[17]);
                Z([3, '下移']);
                Z([[7], [3, 'showAddCategory']]);
                Z([3, 'closeAddDialog']);
                Z([3, 'fetchEdit']);
                Z([[6], [[7], [3, 'editCategories']], [3, 'tabKey']]);
                Z([[6], [[7], [3, 'editCategories']], [3, 'value']]);
                Z([[7], [3, 'editCategories']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_2);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_5 = true;
        var x = ['./packageMallToB/a/a/a.wxml', './packageMallToB/pages/mallCategory/mallCategory.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_5_1();
            var xCO = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelClass', 1, 'cancelText', 2, 'confirmText', 3, 'modalOptsClass', 4, 'wrapClass', 5], [], e, s, gg);
            var oDO = _n('v');
            _rz(z, oDO, 'class', 7, e, s, gg);
            var fEO = _oz(z, 8, e, s, gg);
            _(oDO, fEO);
            _(xCO, oDO);
            var cFO = _n('v');
            _rz(z, cFO, 'class', 9, e, s, gg);
            var oHO = _mz(z, 'input', ['bindinput', 10, 'class', 1, 'focus', 2, 'maxlength', 3, 'placeholder', 4, 'placeholderClass', 5, 'value', 6], [], e, s, gg);
            _(cFO, oHO);
            var hGO = _v();
            _(cFO, hGO);
            if (_oz(z, 17, e, s, gg)) {
                hGO.wxVkey = 1;
                var cIO = _mz(z, 'v', ['catch:tap', 18, 'class', 1], [], e, s, gg);
                _(hGO, cIO);
            }
            var oJO = _n('v');
            _rz(z, oJO, 'class', 20, e, s, gg);
            var lKO = _oz(z, 21, e, s, gg);
            _(oJO, lKO);
            var aLO = _n('text');
            _rz(z, aLO, 'class', 22, e, s, gg);
            var tMO = _oz(z, 23, e, s, gg);
            _(aLO, tMO);
            _(oJO, aLO);
            _(cFO, oJO);
            hGO.wxXCkey = 1;
            _(xCO, cFO);
            _(r, xCO);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_5_2();
            var bOO = _n('r');
            _rz(z, bOO, 'style', 0, e, s, gg);
            var xQO = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bOO, xQO);
            var oRO = _n('v');
            _rz(z, oRO, 'class', 2, e, s, gg);
            var fSO = _n('v');
            _rz(z, fSO, 'class', 3, e, s, gg);
            var cTO = _v();
            _(fSO, cTO);
            var hUO = function (cWO, oVO, oXO, gg) {
                var aZO = _n('v');
                _rz(z, aZO, 'class', 6, cWO, oVO, gg);
                var t1O = _n('v');
                _rz(z, t1O, 'class', 7, cWO, oVO, gg);
                var e2O = _oz(z, 8, cWO, oVO, gg);
                _(t1O, e2O);
                _(aZO, t1O);
                var b3O = _n('v');
                _rz(z, b3O, 'class', 9, cWO, oVO, gg);
                var o4O = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-index', 2], [], cWO, oVO, gg);
                var x5O = _oz(z, 13, cWO, oVO, gg);
                _(o4O, x5O);
                _(b3O, o4O);
                var o6O = _mz(z, 'v', ['bindtap', 14, 'class', 1, 'data-index', 2, 'data-path', 3], [], cWO, oVO, gg);
                var f7O = _oz(z, 18, cWO, oVO, gg);
                _(o6O, f7O);
                _(b3O, o6O);
                var c8O = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-index', 2, 'data-path', 3], [], cWO, oVO, gg);
                var h9O = _oz(z, 23, cWO, oVO, gg);
                _(c8O, h9O);
                _(b3O, c8O);
                _(aZO, b3O);
                _(oXO, aZO);
                return oXO;
            };
            cTO.wxXCkey = 2;
            _2z(z, 4, hUO, e, s, gg, cTO, 'item', 'index', 'tabKey');
            _(oRO, fSO);
            _(bOO, oRO);
            var o0O = _n('t');
            _(bOO, o0O);
            var oPO = _v();
            _(bOO, oPO);
            if (_oz(z, 24, e, s, gg)) {
                oPO.wxVkey = 1;
                var cAP = _mz(z, 'la', ['bind:close', 25, 'bind:edit', 1, 'categoryId', 2, 'categoryName', 3, 'editCategories', 4], [], e, s, gg);
                _(oPO, cAP);
            }
            oPO.wxXCkey = 1;
            oPO.wxXCkey = 3;
            _(r, bOO);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx16_XC_5';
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
    $gwx16_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/a/a/a.wxml'] = [$gwx16_XC_5, './packageMallToB/a/a/a.wxml'];
} else {
    __wxAppCode__['packageMallToB/a/a/a.wxml'] = $gwx16_XC_5('./packageMallToB/a/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallCategory/mallCategory.wxml'] = [$gwx16_XC_5, './packageMallToB/pages/mallCategory/mallCategory.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallCategory/mallCategory.wxml'] = $gwx16_XC_5('./packageMallToB/pages/mallCategory/mallCategory.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/a/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fd8{text-align:center}\n.',
            [1],
            'fd8 .',
            [1],
            'eet{color:#151516;font-size:',
            [0, 34],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            'fd9{align-items:center;border-bottom:1px solid rgba(0,0,0,.04);display:flex;height:',
            [0, 82],
            ';justify-content:space-between;margin:',
            [0, 36],
            ' auto 0;width:',
            [0, 500],
            '}\n.',
            [1],
            'fd9 .',
            [1],
            'j2{color:#58595b;text-align:left;width:',
            [0, 410],
            '}\n.',
            [1],
            'fd9 .',
            [1],
            'dl,.',
            [1],
            'fd9 .',
            [1],
            'j2{font-size:',
            [0, 30],
            ';font-weight:400;height:',
            [0, 82],
            ';line-height:',
            [0, 82],
            '}\n.',
            [1],
            'fd9 .',
            [1],
            'dl{color:#151516}\n.',
            [1],
            'fd9 .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/efb9.png.slim.png");background-position:0;background-repeat:no-repeat;background-size:',
            [0, 40],
            ' ',
            [0, 40],
            ';height:',
            [0, 80],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'fd9 .',
            [1],
            'c,.',
            [1],
            'fd9 .',
            [1],
            'gn{color:#9c9c9c}\n.',
            [1],
            'u6{border-right-color:#f0f0f0!important;font-weight:400!important}\n.',
            [1],
            'ajk{border-color:#f0f0f0!important}\n'
        ],
        undefined,
        {
            path: './packageMallToB/a/a/a.wxss'
        }
    );
    __wxAppCode__['packageMallToB/pages/mallCategory/mallCategory.wxss'] = setCssToHead(
        [
            'body{background-color:#f5f5f5}\n.',
            [1],
            'be5{background-color:#fff;overflow:hidden;position:relative;text-align:center}\n.',
            [1],
            'dud{line-height:1;padding-left:',
            [0, 40],
            ';text-align:left}\n.',
            [1],
            'category-item{align-items:center;border-bottom:1px solid #f4f4f4;color:#151516;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 110],
            ';justify-content:space-between}\n.',
            [1],
            'category-item .',
            [1],
            'due{margin-right:',
            [0, 24],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'category-item .',
            [1],
            'duf{align-items:center;display:flex;flex-shrink:0}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'dug{align-items:center;color:rgba(0,0,0,.5);display:flex;font-size:',
            [0, 28],
            ';justify-content:center;margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'dug::before{background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 36],
            ';margin-right:',
            [0, 2],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'dug.',
            [1],
            'ab{opacity:.5}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'ap2::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b407.png.slim.png")}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'fef::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bda2.png.slim.png")}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'feg::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6810.png.slim.png")}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMallToB/pages/mallCategory/mallCategory.wxss:1:1)',
        {
            path: './packageMallToB/pages/mallCategory/mallCategory.wxss'
        }
    );
}
