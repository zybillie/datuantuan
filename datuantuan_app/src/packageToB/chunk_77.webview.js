$gwx7_XC_89 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_89 || [];
        function gz$gwx7_XC_89_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_89_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'gm']);
                Z([3, 't']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'categoryId']],
                        [1, '编辑分类'],
                        [1, '添加新分类']
                    ]
                ]);
                Z([3, 'fd9']);
                Z([3, 'changeCategory']);
                Z(z[6]);
                Z([3, 'j2']);
                Z([3, '100']);
                Z([3, '30']);
                Z([3, '请输入分类名称']);
                Z([3, 'c']);
                Z([[7], [3, 'categoryName']]);
                Z([3, 'dl']);
                Z([a, [[6], [[7], [3, 'categoryName']], [3, 'length']], [3, '/10']]);
                Z([3, 'addCategory']);
                Z([3, 'btn']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_89_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_1;
        }
        function gz$gwx7_XC_89_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_89_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'deleteCategory']);
                Z([3, 'u6']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'ajk']);
                Z([3, 'h3f']);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'dl']);
                Z([a, [[7], [3, 'desc']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_89_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_2;
        }
        function gz$gwx7_XC_89_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_89_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自提点分类管理']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'categories']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'be5']);
                Z([3, 'dud']);
                Z([[7], [3, 'categories']]);
                Z([3, 'tabKey']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'isSysDefault']]
                ]);
                Z([3, 'category-item']);
                Z([3, 'due']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'categoryName']]]);
                Z([3, 'duf']);
                Z([3, 'handleDelete']);
                Z([3, 'dug b34']);
                Z([[7], [3, 'index']]);
                Z([3, '删除']);
                Z([3, 'handleEdit']);
                Z([3, 'dug ap2']);
                Z(z[14]);
                Z([3, '修改']);
                Z([3, 'handleSetTop']);
                Z([
                    a,
                    [3, 'dug p0 '],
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
                Z(z[14]);
                Z([[6], [[7], [3, 'item']], [3, 'categoryId']]);
                Z([3, '置顶']);
                Z([3, 'tt']);
                Z([3, '暂未添加分类']);
                Z([3, '138']);
                Z([3, 'ha']);
                Z([3, 'jr']);
                Z([3, 'ka']);
                Z([a, [3, '已有分类 '], [[6], [[7], [3, 'categories']], [3, 'length']]]);
                Z([a, [3, '/'], [[7], [3, 'max']]]);
                Z([3, 'handleAdd']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '>='],
                            [[6], [[7], [3, 'categories']], [3, 'length']],
                            [[7], [3, 'max']]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/1981.png.slim.png']);
                Z([3, '添加分类 ']);
                Z([[7], [3, 'showAddCategory']]);
                Z([3, 'handleCreate']);
                Z([3, 'closeAddDialog']);
                Z([3, 'fetchEdit']);
                Z([[6], [[7], [3, 'editCategorie']], [3, 'categoryId']]);
                Z([[6], [[7], [3, 'editCategorie']], [3, 'categoryName']]);
                Z([[7], [3, 'editCategorie']]);
                Z([[7], [3, 'showDeleteCategory']]);
                Z([3, 'closeDeleteDialog']);
                Z([3, 'handleOnDelete']);
                Z([[6], [[7], [3, 'deleteCategorie']], [3, 'categoryId']]);
                Z([[6], [[7], [3, 'deleteCategorie']], [3, 'categoryName']]);
                Z([3, '确认删除此分类吗']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_89_3);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_89_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_89 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_89 = true;
        var x = [
            './packageToB/pages/mentionCategoryLibrary/a/a.wxml',
            './packageToB/pages/mentionCategoryLibrary/b/a.wxml',
            './packageToB/pages/mentionCategoryLibrary/categoryLibrary.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_89_1();
            var e6SG = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var b7SG = _n('v');
            _rz(z, b7SG, 'class', 2, e, s, gg);
            var o8SG = _n('v');
            _rz(z, o8SG, 'class', 3, e, s, gg);
            var x9SG = _oz(z, 4, e, s, gg);
            _(o8SG, x9SG);
            _(b7SG, o8SG);
            var o0SG = _n('v');
            _rz(z, o0SG, 'class', 5, e, s, gg);
            var fATG = _mz(
                z,
                'input',
                ['bindblur', 6, 'bindinput', 1, 'class', 2, 'cursorSpacing', 3, 'maxlength', 4, 'placeholder', 5, 'placeholderClass', 6, 'value', 7],
                [],
                e,
                s,
                gg
            );
            _(o0SG, fATG);
            var cBTG = _n('v');
            _rz(z, cBTG, 'class', 14, e, s, gg);
            var hCTG = _oz(z, 15, e, s, gg);
            _(cBTG, hCTG);
            _(o0SG, cBTG);
            _(b7SG, o0SG);
            var oDTG = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], e, s, gg);
            var cETG = _oz(z, 18, e, s, gg);
            _(oDTG, cETG);
            _(b7SG, oDTG);
            _(e6SG, b7SG);
            _(r, e6SG);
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
            var z = gz$gwx7_XC_89_2();
            var lGTG = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelClass', 1, 'cancelText', 2, 'confirmText', 3, 'modalOptsClass', 4, 'wrapClass', 5], [], e, s, gg);
            var aHTG = _n('v');
            _rz(z, aHTG, 'class', 7, e, s, gg);
            var tITG = _oz(z, 8, e, s, gg);
            _(aHTG, tITG);
            _(lGTG, aHTG);
            var eJTG = _n('v');
            _rz(z, eJTG, 'class', 9, e, s, gg);
            var bKTG = _oz(z, 10, e, s, gg);
            _(eJTG, bKTG);
            _(lGTG, eJTG);
            _(r, lGTG);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_89_3();
            var xMTG = _n('r');
            _rz(z, xMTG, 'style', 0, e, s, gg);
            var hQTG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xMTG, hQTG);
            var oNTG = _v();
            _(xMTG, oNTG);
            if (_oz(z, 2, e, s, gg)) {
                oNTG.wxVkey = 1;
                var oRTG = _n('v');
                _rz(z, oRTG, 'class', 3, e, s, gg);
                var cSTG = _n('v');
                _rz(z, cSTG, 'class', 4, e, s, gg);
                var oTTG = _v();
                _(cSTG, oTTG);
                var lUTG = function (tWTG, aVTG, eXTG, gg) {
                    var oZTG = _v();
                    _(eXTG, oZTG);
                    if (_oz(z, 7, tWTG, aVTG, gg)) {
                        oZTG.wxVkey = 1;
                        var x1TG = _n('v');
                        _rz(z, x1TG, 'class', 8, tWTG, aVTG, gg);
                        var o2TG = _n('v');
                        _rz(z, o2TG, 'class', 9, tWTG, aVTG, gg);
                        var f3TG = _oz(z, 10, tWTG, aVTG, gg);
                        _(o2TG, f3TG);
                        _(x1TG, o2TG);
                        var c4TG = _n('v');
                        _rz(z, c4TG, 'class', 11, tWTG, aVTG, gg);
                        var h5TG = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-value', 2], [], tWTG, aVTG, gg);
                        var o6TG = _oz(z, 15, tWTG, aVTG, gg);
                        _(h5TG, o6TG);
                        _(c4TG, h5TG);
                        var c7TG = _mz(z, 'v', ['bindtap', 16, 'class', 1, 'data-index', 2], [], tWTG, aVTG, gg);
                        var o8TG = _oz(z, 19, tWTG, aVTG, gg);
                        _(c7TG, o8TG);
                        _(c4TG, c7TG);
                        var l9TG = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-index', 2, 'data-value', 3], [], tWTG, aVTG, gg);
                        var a0TG = _oz(z, 24, tWTG, aVTG, gg);
                        _(l9TG, a0TG);
                        _(c4TG, l9TG);
                        _(x1TG, c4TG);
                        _(oZTG, x1TG);
                    }
                    oZTG.wxXCkey = 1;
                    return eXTG;
                };
                oTTG.wxXCkey = 2;
                _2z(z, 5, lUTG, e, s, gg, oTTG, 'item', 'index', 'tabKey');
                _(oRTG, cSTG);
                _(oNTG, oRTG);
            } else {
                oNTG.wxVkey = 2;
                var tAUG = _n('v');
                _rz(z, tAUG, 'class', 25, e, s, gg);
                var eBUG = _n('bw');
                _rz(z, eBUG, 'hintText', 26, e, s, gg);
                _(tAUG, eBUG);
                _(oNTG, tAUG);
            }
            var bCUG = _n('t');
            _rz(z, bCUG, 'deltaHeight', 27, e, s, gg);
            _(xMTG, bCUG);
            var oDUG = _n('v');
            _rz(z, oDUG, 'class', 28, e, s, gg);
            var xEUG = _n('v');
            _rz(z, xEUG, 'class', 29, e, s, gg);
            var oFUG = _n('v');
            _rz(z, oFUG, 'class', 30, e, s, gg);
            var fGUG = _oz(z, 31, e, s, gg);
            _(oFUG, fGUG);
            var cHUG = _n('text');
            var hIUG = _oz(z, 32, e, s, gg);
            _(cHUG, hIUG);
            _(oFUG, cHUG);
            _(xEUG, oFUG);
            var oJUG = _mz(z, 'v', ['bindtap', 33, 'class', 1], [], e, s, gg);
            var cKUG = _n('g');
            _rz(z, cKUG, 'src', 35, e, s, gg);
            _(oJUG, cKUG);
            var oLUG = _oz(z, 36, e, s, gg);
            _(oJUG, oLUG);
            _(xEUG, oJUG);
            _(oDUG, xEUG);
            var lMUG = _n('t');
            _(oDUG, lMUG);
            _(xMTG, oDUG);
            var fOTG = _v();
            _(xMTG, fOTG);
            if (_oz(z, 37, e, s, gg)) {
                fOTG.wxVkey = 1;
                var aNUG = _mz(z, 'la', ['bind:add', 38, 'bind:close', 1, 'bind:edit', 2, 'categoryId', 3, 'categoryName', 4, 'editCategorie', 5], [], e, s, gg);
                _(fOTG, aNUG);
            }
            var cPTG = _v();
            _(xMTG, cPTG);
            if (_oz(z, 44, e, s, gg)) {
                cPTG.wxVkey = 1;
                var tOUG = _mz(z, 't_', ['bind:close', 45, 'bind:onDelete', 1, 'categoryId', 2, 'categoryName', 3, 'title', 4], [], e, s, gg);
                _(cPTG, tOUG);
            }
            oNTG.wxXCkey = 1;
            oNTG.wxXCkey = 3;
            fOTG.wxXCkey = 1;
            fOTG.wxXCkey = 3;
            cPTG.wxXCkey = 1;
            cPTG.wxXCkey = 3;
            _(r, xMTG);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx7_XC_89';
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
    $gwx7_XC_89();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/a/a.wxml'] = [$gwx7_XC_89, './packageToB/pages/mentionCategoryLibrary/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/a/a.wxml'] = $gwx7_XC_89('./packageToB/pages/mentionCategoryLibrary/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/b/a.wxml'] = [$gwx7_XC_89, './packageToB/pages/mentionCategoryLibrary/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/b/a.wxml'] = $gwx7_XC_89('./packageToB/pages/mentionCategoryLibrary/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/categoryLibrary.wxml'] = [$gwx7_XC_89, './packageToB/pages/mentionCategoryLibrary/categoryLibrary.wxml'];
} else {
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/categoryLibrary.wxml'] = $gwx7_XC_89('./packageToB/pages/mentionCategoryLibrary/categoryLibrary.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gm{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'gm .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'gm .',
            [1],
            'fd9{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 90],
            ';justify-content:space-between;margin-top:',
            [0, 40],
            ';padding:0 ',
            [0, 24],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'gm .',
            [1],
            'fd9 .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';width:',
            [0, 360],
            '}\n.',
            [1],
            'gm .',
            [1],
            'fd9 .',
            [1],
            'c,.',
            [1],
            'gm .',
            [1],
            'fd9 .',
            [1],
            'dl{color:#9c9c9c}\n.',
            [1],
            'gm .',
            [1],
            'fd9 .',
            [1],
            'dl{font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'gm .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 40],
            ';width:',
            [0, 500],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/mentionCategoryLibrary/a/a.wxss'
        }
    );
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/b/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'h3f{text-align:center}\n.',
            [1],
            'h3f .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            '}\n.',
            [1],
            'h3f .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 30],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'u6{border-right-color:#f0f0f0!important;font-weight:400!important}\n.',
            [1],
            'ajk{border-color:#f0f0f0!important}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/mentionCategoryLibrary/b/a.wxss'
        }
    );
    __wxAppCode__['packageToB/pages/mentionCategoryLibrary/categoryLibrary.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'dud,body{background-color:#fff}\n.',
            [1],
            'dud{line-height:1;text-align:left}\n.',
            [1],
            'category-item{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 112],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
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
            'dug{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 28],
            ';justify-content:center;margin-left:',
            [0, 48],
            '}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'dug.',
            [1],
            'ab{opacity:.3}\n.',
            [1],
            'ha{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;padding:',
            [0, 24],
            ';position:fixed;width:100%;z-index:99}\n.',
            [1],
            'ha .',
            [1],
            'jr{align-items:center;display:flex;justify-content:space-between;width:100%}\n.',
            [1],
            'ha .',
            [1],
            'jr .',
            [1],
            'ka{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'ha .',
            [1],
            'jr .',
            [1],
            'ka wx-text{color:#9c9c9c}\n.',
            [1],
            'ha .',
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
            [0, 456],
            '}\n.',
            [1],
            'ha .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'b{opacity:.5}\n.',
            [1],
            'ha .',
            [1],
            'jr .',
            [1],
            'btn wx-image{height:',
            [0, 26],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/mentionCategoryLibrary/categoryLibrary.wxss:1:1203)',
        {
            path: './packageToB/pages/mentionCategoryLibrary/categoryLibrary.wxss'
        }
    );
}
