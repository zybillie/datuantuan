$gwx10_XC_27 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_27 || [];
        function gz$gwx10_XC_27_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[6], [[7], [3, 'formatRecommend']], [3, 'length']]);
                Z([3, 'b5j']);
                Z([3, 'e1b']);
                Z([3, '你可能想添加：']);
                Z([3, 'ci_']);
                Z([[7], [3, 'formatRecommend']]);
                Z([3, '*this']);
                Z([3, 'Gv']);
                Z([3, 'yb']);
                Z([[7], [3, 'item']]);
                Z([a, [3, ' '], [[7], [3, 'item']], [3, ' ']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1;
        }
        function gz$gwx10_XC_27_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '商品库分类管理']);
                Z([3, 'be5']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSorting']]
                ]);
                Z([3, 'fo']);
                Z([3, 'l4']);
                Z([3, '已有分类']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'categories']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'handleChangeSort']);
                Z([3, 'a1a']);
                Z([3, '调整顺序']);
                Z(z[4]);
                Z(z[5]);
                Z(z[10]);
                Z([3, 'handleSortSubmit']);
                Z([3, 'a1a hk']);
                Z([3, '完成']);
                Z([[6], [[7], [3, 'categories']], [3, 'length']]);
                Z([3, 'handleTouchEnd']);
                Z([3, 'dud']);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '*'],
                        [[6], [[7], [3, 'categories']], [3, 'length']],
                        [[7], [3, 'itemHeight']]
                    ],
                    [3, 'px;']
                ]);
                Z([[7], [3, 'categories']]);
                Z([3, 'tabKey']);
                Z([3, 'handleChange']);
                Z([
                    a,
                    [3, 'category-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'targetId']],
                                [[6], [[7], [3, 'item']], [3, 'tabKey']]
                            ],
                            [[7], [3, 'dragging']]
                        ],
                        [1, 'p0'],
                        [1, '']
                    ]
                ]);
                Z([1, 40]);
                Z([3, 'vertical']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'isSorting']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'dragging']]
                    ]
                ]);
                Z([a, z[20][1], [[7], [3, 'itemHeight']], z[20][3]]);
                Z([[6], [[7], [3, 'item']], [3, 'y']]);
                Z([3, 'a-4']);
                Z([3, 'due']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'value']]]);
                Z([a, [3, '('], [[6], [[7], [3, 'item']], [3, 'goodsMaterialCount']], [3, ') ']]);
                Z([[7], [3, 'isSorting']]);
                Z([3, 'handleDragStart']);
                Z([3, 'dlh']);
                Z([[6], [[7], [3, 'item']], [3, 'tabKey']]);
                Z([[7], [3, 'index']]);
                Z([3, 'cpe']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'isSysDefault']]
                ]);
                Z([3, 'duf']);
                Z([3, 'handleDelete']);
                Z([3, 'dug b34']);
                Z(z[38]);
                Z([3, '删除']);
                Z([3, 'h9']);
                Z([3, 'handleEdit']);
                Z([3, 'dug ap2']);
                Z(z[38]);
                Z([3, '修改']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'dui']);
                Z([3, ' 您还没有添加任何分类 ']);
                Z(z[3]);
                Z([3, 'duh']);
                Z([3, 'handleRecommendChoose']);
                Z(z[21]);
                Z([[7], [3, 'recommend']]);
                Z(z[3]);
                Z([3, 'handleAdd']);
                Z([
                    a,
                    [3, '添加分类('],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'categories']], [3, 'length']],
                            [1, 0]
                        ],
                        [[6], [[7], [3, 'categories']], [3, 'length']],
                        [1, 0]
                    ],
                    [3, '/'],
                    [[7], [3, 'max']],
                    [3, ')']
                ]);
                Z([3, 'cancel']);
                Z([[7], [3, 'showAddCategory']]);
                Z(z[56]);
                Z([3, 'closeAddDialog']);
                Z([3, 'fetchEdit']);
                Z([[6], [[7], [3, 'editCategorie']], [3, 'tabKey']]);
                Z([[6], [[7], [3, 'editCategorie']], [3, 'value']]);
                Z([[7], [3, 'editCategorie']]);
                Z([[7], [3, 'showDeleteCategory']]);
                Z([3, 'closeDeleteDialog']);
                Z([3, 'handleOnDelete']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'lt']);
                Z([3, 'dl']);
                Z([3, '确定删除']);
                Z([a, [3, '“'], [[6], [[7], [3, 'deleteCategorie']], [3, 'value']], [3, '”']]);
                Z([3, '这个分类吗']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_27 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_27 = true;
        var x = ['./packageCreate/pages/categoryLibrary/a/a.wxml', './packageCreate/pages/categoryLibrary/categoryLibrary.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_27_1();
            var o6JE = _v();
            _(r, o6JE);
            if (_oz(z, 0, e, s, gg)) {
                o6JE.wxVkey = 1;
                var l7JE = _n('v');
                _rz(z, l7JE, 'class', 1, e, s, gg);
                var a8JE = _n('v');
                _rz(z, a8JE, 'class', 2, e, s, gg);
                var t9JE = _oz(z, 3, e, s, gg);
                _(a8JE, t9JE);
                _(l7JE, a8JE);
                var e0JE = _n('v');
                _rz(z, e0JE, 'class', 4, e, s, gg);
                var bAKE = _v();
                _(e0JE, bAKE);
                var oBKE = function (oDKE, xCKE, fEKE, gg) {
                    var hGKE = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-value', 2], [], oDKE, xCKE, gg);
                    var oHKE = _oz(z, 10, oDKE, xCKE, gg);
                    _(hGKE, oHKE);
                    _(fEKE, hGKE);
                    return fEKE;
                };
                bAKE.wxXCkey = 2;
                _2z(z, 5, oBKE, e, s, gg, bAKE, 'item', 'index', '*this');
                _(l7JE, e0JE);
                _(o6JE, l7JE);
            }
            o6JE.wxXCkey = 1;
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
            var z = gz$gwx10_XC_27_2();
            var oJKE = _n('r');
            _rz(z, oJKE, 'style', 0, e, s, gg);
            var bOKE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oJKE, bOKE);
            var oPKE = _n('v');
            _rz(z, oPKE, 'class', 2, e, s, gg);
            var xQKE = _v();
            _(oPKE, xQKE);
            if (_oz(z, 3, e, s, gg)) {
                xQKE.wxVkey = 1;
                var fSKE = _n('v');
                _rz(z, fSKE, 'class', 4, e, s, gg);
                var hUKE = _n('v');
                _rz(z, hUKE, 'class', 5, e, s, gg);
                var oVKE = _oz(z, 6, e, s, gg);
                _(hUKE, oVKE);
                _(fSKE, hUKE);
                var cTKE = _v();
                _(fSKE, cTKE);
                if (_oz(z, 7, e, s, gg)) {
                    cTKE.wxVkey = 1;
                    var cWKE = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
                    var oXKE = _oz(z, 10, e, s, gg);
                    _(cWKE, oXKE);
                    _(cTKE, cWKE);
                }
                cTKE.wxXCkey = 1;
                _(xQKE, fSKE);
            } else {
                xQKE.wxVkey = 2;
                var lYKE = _n('v');
                _rz(z, lYKE, 'class', 11, e, s, gg);
                var aZKE = _n('v');
                _rz(z, aZKE, 'class', 12, e, s, gg);
                var t1KE = _oz(z, 13, e, s, gg);
                _(aZKE, t1KE);
                _(lYKE, aZKE);
                var e2KE = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
                var b3KE = _oz(z, 16, e, s, gg);
                _(e2KE, b3KE);
                _(lYKE, e2KE);
                _(xQKE, lYKE);
            }
            var oRKE = _v();
            _(oPKE, oRKE);
            if (_oz(z, 17, e, s, gg)) {
                oRKE.wxVkey = 1;
                var o4KE = _mz(z, 'movable-area', ['bindtouchend', 18, 'class', 1, 'style', 2], [], e, s, gg);
                var x5KE = _v();
                _(o4KE, x5KE);
                var o6KE = function (c8KE, f7KE, h9KE, gg) {
                    var cALE = _mz(z, 'movable-view', ['bindchange', 23, 'class', 1, 'damping', 2, 'direction', 3, 'disabled', 4, 'style', 5, 'y', 6], [], c8KE, f7KE, gg);
                    var lCLE = _n('v');
                    _rz(z, lCLE, 'class', 30, c8KE, f7KE, gg);
                    var aDLE = _n('v');
                    _rz(z, aDLE, 'class', 31, c8KE, f7KE, gg);
                    var tELE = _oz(z, 32, c8KE, f7KE, gg);
                    _(aDLE, tELE);
                    _(lCLE, aDLE);
                    var eFLE = _oz(z, 33, c8KE, f7KE, gg);
                    _(lCLE, eFLE);
                    _(cALE, lCLE);
                    var oBLE = _v();
                    _(cALE, oBLE);
                    if (_oz(z, 34, c8KE, f7KE, gg)) {
                        oBLE.wxVkey = 1;
                        var bGLE = _mz(z, 'v', ['bindtouchstart', 35, 'class', 1, 'data-id', 2, 'data-index', 3], [], c8KE, f7KE, gg);
                        var oHLE = _n('v');
                        _rz(z, oHLE, 'class', 39, c8KE, f7KE, gg);
                        _(bGLE, oHLE);
                        _(oBLE, bGLE);
                    } else if (_oz(z, 40, c8KE, f7KE, gg)) {
                        oBLE.wxVkey = 2;
                        var xILE = _n('v');
                        _rz(z, xILE, 'class', 41, c8KE, f7KE, gg);
                        var oJLE = _mz(z, 'v', ['bindtap', 42, 'class', 1, 'data-value', 2], [], c8KE, f7KE, gg);
                        var fKLE = _oz(z, 45, c8KE, f7KE, gg);
                        _(oJLE, fKLE);
                        _(xILE, oJLE);
                        var cLLE = _n('v');
                        _rz(z, cLLE, 'class', 46, c8KE, f7KE, gg);
                        _(xILE, cLLE);
                        var hMLE = _mz(z, 'v', ['bindtap', 47, 'class', 1, 'data-index', 2], [], c8KE, f7KE, gg);
                        var oNLE = _oz(z, 50, c8KE, f7KE, gg);
                        _(hMLE, oNLE);
                        _(xILE, hMLE);
                        _(oBLE, xILE);
                    }
                    oBLE.wxXCkey = 1;
                    _(h9KE, cALE);
                    return h9KE;
                };
                x5KE.wxXCkey = 2;
                _2z(z, 21, o6KE, e, s, gg, x5KE, 'item', 'index', 'tabKey');
                _(oRKE, o4KE);
            } else if (_oz(z, 51, e, s, gg)) {
                oRKE.wxVkey = 2;
                var cOLE = _n('v');
                _rz(z, cOLE, 'class', 52, e, s, gg);
                var oPLE = _oz(z, 53, e, s, gg);
                _(cOLE, oPLE);
                _(oRKE, cOLE);
            }
            xQKE.wxXCkey = 1;
            oRKE.wxXCkey = 1;
            _(oJKE, oPKE);
            var lKKE = _v();
            _(oJKE, lKKE);
            if (_oz(z, 54, e, s, gg)) {
                lKKE.wxVkey = 1;
                var lQLE = _n('v');
                _rz(z, lQLE, 'class', 55, e, s, gg);
                var aRLE = _mz(z, 'lp', ['bind:onRecommendChoose', 56, 'categories', 1, 'recommend', 2], [], e, s, gg);
                _(lQLE, aRLE);
                _(lKKE, lQLE);
            }
            var aLKE = _v();
            _(oJKE, aLKE);
            if (_oz(z, 59, e, s, gg)) {
                aLKE.wxVkey = 1;
                var tSLE = _mz(z, 'hw', ['bind:cancel', 60, 'cancelText', 1, 'type', 2], [], e, s, gg);
                _(aLKE, tSLE);
            } else {
                aLKE.wxVkey = 2;
                var eTLE = _n('t');
                _(aLKE, eTLE);
            }
            var tMKE = _v();
            _(oJKE, tMKE);
            if (_oz(z, 63, e, s, gg)) {
                tMKE.wxVkey = 1;
                var bULE = _mz(z, 'la', ['bind:add', 64, 'bind:close', 1, 'bind:edit', 2, 'categoryId', 3, 'categoryName', 4, 'editCategorie', 5], [], e, s, gg);
                _(tMKE, bULE);
            }
            var eNKE = _v();
            _(oJKE, eNKE);
            if (_oz(z, 70, e, s, gg)) {
                eNKE.wxVkey = 1;
                var oVLE = _mz(z, 'i', ['bind:cancel', 71, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                var xWLE = _n('v');
                _rz(z, xWLE, 'class', 76, e, s, gg);
                var oXLE = _oz(z, 77, e, s, gg);
                _(xWLE, oXLE);
                var fYLE = _n('text');
                var cZLE = _oz(z, 78, e, s, gg);
                _(fYLE, cZLE);
                _(xWLE, fYLE);
                var h1LE = _oz(z, 79, e, s, gg);
                _(xWLE, h1LE);
                _(oVLE, xWLE);
                _(eNKE, oVLE);
            }
            lKKE.wxXCkey = 1;
            lKKE.wxXCkey = 3;
            aLKE.wxXCkey = 1;
            aLKE.wxXCkey = 3;
            aLKE.wxXCkey = 3;
            tMKE.wxXCkey = 1;
            tMKE.wxXCkey = 3;
            eNKE.wxXCkey = 1;
            eNKE.wxXCkey = 3;
            _(r, oJKE);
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
                g = '$gwx10_XC_27';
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
    $gwx10_XC_27();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/categoryLibrary/a/a.wxml'] = [$gwx10_XC_27, './packageCreate/pages/categoryLibrary/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/categoryLibrary/a/a.wxml'] = $gwx10_XC_27('./packageCreate/pages/categoryLibrary/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/categoryLibrary/categoryLibrary.wxml'] = [$gwx10_XC_27, './packageCreate/pages/categoryLibrary/categoryLibrary.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/categoryLibrary/categoryLibrary.wxml'] = $gwx10_XC_27('./packageCreate/pages/categoryLibrary/categoryLibrary.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/categoryLibrary/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b5j{padding:',
            [0, 32],
            '}\n.',
            [1],
            'b5j .',
            [1],
            'e1b{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'b5j .',
            [1],
            'ci_{align-items:center;display:flex;flex-wrap:wrap}\n.',
            [1],
            'b5j .',
            [1],
            'yb{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 60],
            ';margin:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;padding:0 ',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/categoryLibrary/a/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/categoryLibrary/categoryLibrary.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'be5{background-color:#fff}\n.',
            [1],
            'fo{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'fo .',
            [1],
            'l4{font-weight:700}\n.',
            [1],
            'fo .',
            [1],
            'a1a{align-items:center;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;padding:0 ',
            [0, 12],
            '}\n.',
            [1],
            'fo .',
            [1],
            'a1a.',
            [1],
            'hk{padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'dud{width:100%}\n.',
            [1],
            'category-item{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:space-between;line-height:',
            [0, 36],
            ';margin-left:',
            [0, 32],
            ';width:',
            [0, 718],
            '}\n.',
            [1],
            'category-item:last-child{border-bottom:none}\n.',
            [1],
            'category-item.',
            [1],
            'p0{box-shadow:0 ',
            [0, 4],
            ' ',
            [0, 12],
            ' 0 #f4f4f4;z-index:2}\n.',
            [1],
            'category-item .',
            [1],
            'a-4{align-items:center;display:flex}\n.',
            [1],
            'category-item .',
            [1],
            'due{max-width:',
            [0, 450],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'category-item .',
            [1],
            'dlh{align-items:center;display:flex;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            ' 0 ',
            [0, 64],
            '}\n.',
            [1],
            'category-item .',
            [1],
            'cpe{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/13db.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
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
            ';height:',
            [0, 96],
            ';justify-content:center;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'dug.',
            [1],
            'ap2{padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'category-item .',
            [1],
            'duf .',
            [1],
            'h9{background:rgba(0,0,0,.12);height:',
            [0, 28],
            ';width:',
            [0, 2],
            '}\n.',
            [1],
            'duh{background:#fff;margin:',
            [0, 24],
            ' 0}\n.',
            [1],
            'dui{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';padding:',
            [0, 40],
            ' 0;text-align:center}\n.',
            [1],
            'lt{padding:',
            [0, 48],
            ' ',
            [0, 56],
            '!important}\n.',
            [1],
            'lt .',
            [1],
            'dl{color:#151516;font-size:#151516;font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'lt .',
            [1],
            'dl wx-text{color:#ff6722}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/categoryLibrary/categoryLibrary.wxss:1:1798)',
        {
            path: './packageCreate/pages/categoryLibrary/categoryLibrary.wxss'
        }
    );
}
