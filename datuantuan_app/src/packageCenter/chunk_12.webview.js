$gwx8_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_14 || [];
        function gz$gwx8_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'y2']);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']], [3, '分类']]);
                Z([3, 'y3']);
                Z([3, 'oX']);
                Z([3, 'lC']);
                Z([3, 'y4']);
                Z([3, '120']);
                Z([
                    [2, '+'],
                    [[7], [3, 'MAX_LENGTH']],
                    [1, 30]
                ]);
                Z([3, '请输入分类名称']);
                Z([3, 'c']);
                Z([[7], [3, 'inputValue']]);
                Z([3, 'y5']);
                Z([a, [[6], [[7], [3, 'inputValue']], [3, 'length']], [3, '/'], [[7], [3, 'MAX_LENGTH']]]);
                Z([3, 'confirm']);
                Z([3, 'lm']);
                Z([a, [3, '确认'], z[4][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1;
        }
        function gz$gwx8_XC_14_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置分类']);
                Z([3, 'c44']);
                Z([3, 'left']);
                Z([3, 't']);
                Z([3, '团购分类展示']);
                Z([
                    [2, '==='],
                    [[7], [3, 'groupCateShowType']],
                    [[6], [[7], [3, 'GROUP_CATE_SHOW_TYPE']], [3, 'SHOW_CATE']]
                ]);
                Z([3, 'dl']);
                Z([3, '已开启，团长主页按以下分类展示给团员']);
                Z(z[7]);
                Z([3, '开启后，团长主页会分类展示给团员']);
                Z([3, 'handleChangeGroupCate']);
                Z(z[6]);
                Z([3, '#07C160']);
                Z([3, 'scale: 0.88']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'activityCategoryVolist']],
                    [[6], [[7], [3, 'activityCategoryVolist']], [3, 'length']]
                ]);
                Z([3, 'c45']);
                Z([
                    a,
                    [3, 'c46 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSorting']],
                        [1, 'c48'],
                        [1, '']
                    ]
                ]);
                Z([3, 'c47']);
                Z([3, '分类管理 ']);
                Z([[7], [3, 'isSorting']]);
                Z([3, 'c49']);
                Z([3, '长按拖拽可移动顺序']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSorting']]
                ]);
                Z([3, 'enterSort']);
                Z([3, 'c4_']);
                Z([3, '调整顺序']);
                Z([3, 'handleSortCategories']);
                Z([3, 'c5a']);
                Z([3, '完成']);
                Z([3, 'handleTouchEnd']);
                Z([3, 'c5b']);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '*'],
                        [[6], [[7], [3, 'activityCategoryVolist']], [3, 'length']],
                        [[7], [3, 'itemHeight']]
                    ],
                    [3, 'px;']
                ]);
                Z([[7], [3, 'activityCategoryVolist']]);
                Z([3, 'activityCategoryId']);
                Z([3, 'handleChange']);
                Z([
                    a,
                    [3, 'a-7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'targetId']],
                                [[6], [[7], [3, 'item']], [3, 'activityCategoryId']]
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
                Z([a, z[32][1], [[7], [3, 'itemHeight']], z[32][3]]);
                Z([[6], [[7], [3, 'item']], [3, 'y']]);
                Z([3, 'c5c']);
                Z([3, 'cate-name']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityCategoryName']]]);
                Z([3, 'cate-amount']);
                Z([a, [3, '（'], [[6], [[7], [3, 'item']], [3, 'activityCount']], [3, '）']]);
                Z([3, 'c5d']);
                Z(z[20]);
                Z([3, 'cpf']);
                Z([3, 'handleDragStart']);
                Z([3, 'cpe']);
                Z([[6], [[7], [3, 'item']], [3, 'activityCategoryId']]);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'activityCategoryId']],
                    [1, 0]
                ]);
                Z([3, 'handleClickDel']);
                Z([3, 'c5e']);
                Z([[7], [3, 'item']]);
                Z([3, 'c5f c5g']);
                Z([3, 'operation-text']);
                Z([3, '删除']);
                Z([3, 'handleClickModify']);
                Z(z[56]);
                Z(z[57]);
                Z([3, 'c5f c5h']);
                Z(z[59]);
                Z([3, '修改']);
                Z([
                    [2, '+'],
                    [1, 140],
                    [1, 24]
                ]);
                Z([3, 'cy5']);
                Z([3, 'handleClickAdd']);
                Z([
                    a,
                    [3, 'lm '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [[7], [3, 'isSorting']],
                            [
                                [2, '>='],
                                [[6], [[7], [3, 'activityCategoryVolist']], [3, 'length']],
                                [[7], [3, 'LIST_LIMITED']]
                            ]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, ' 添加分类 ']);
                Z([[7], [3, 'editDialogVisible']]);
                Z([3, 'hideEditDialog']);
                Z([3, 'handleEdit']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'editStatus']],
                        [[6], [[7], [3, 'EDIT_STATUS']], [3, 'MODIFY']]
                    ],
                    [[6], [[7], [3, 'curCateItem']], [3, 'activityCategoryName']],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'EDIT_STATUS_MAP']], [[7], [3, 'editStatus']]]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_14 = true;
        var x = ['./packageCenter/$/cv.wxml', './packageCenter/pages/groupCateShowSetting/groupCateShowSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_14_1();
            var a0ID = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var tAJD = _n('v');
            _rz(z, tAJD, 'class', 2, e, s, gg);
            var eBJD = _n('v');
            _rz(z, eBJD, 'class', 3, e, s, gg);
            var bCJD = _oz(z, 4, e, s, gg);
            _(eBJD, bCJD);
            _(tAJD, eBJD);
            var oDJD = _n('v');
            _rz(z, oDJD, 'class', 5, e, s, gg);
            var xEJD = _mz(
                z,
                'input',
                ['bind:blur', 6, 'bind:input', 1, 'class', 2, 'cursorSpacing', 3, 'maxlength', 4, 'placeholder', 5, 'placeholderClass', 6, 'value', 7],
                [],
                e,
                s,
                gg
            );
            _(oDJD, xEJD);
            var oFJD = _n('v');
            _rz(z, oFJD, 'class', 14, e, s, gg);
            var fGJD = _oz(z, 15, e, s, gg);
            _(oFJD, fGJD);
            _(oDJD, oFJD);
            _(tAJD, oDJD);
            var cHJD = _mz(z, 'v', ['bind:tap', 16, 'class', 1], [], e, s, gg);
            var hIJD = _oz(z, 18, e, s, gg);
            _(cHJD, hIJD);
            _(tAJD, cHJD);
            _(a0ID, tAJD);
            _(r, a0ID);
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
            var z = gz$gwx8_XC_14_2();
            var cKJD = _n('r');
            _rz(z, cKJD, 'style', 0, e, s, gg);
            var aNJD = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cKJD, aNJD);
            var tOJD = _n('v');
            _rz(z, tOJD, 'class', 2, e, s, gg);
            var ePJD = _n('v');
            _rz(z, ePJD, 'class', 3, e, s, gg);
            var oRJD = _n('v');
            _rz(z, oRJD, 'class', 4, e, s, gg);
            var xSJD = _oz(z, 5, e, s, gg);
            _(oRJD, xSJD);
            _(ePJD, oRJD);
            var bQJD = _v();
            _(ePJD, bQJD);
            if (_oz(z, 6, e, s, gg)) {
                bQJD.wxVkey = 1;
                var oTJD = _n('v');
                _rz(z, oTJD, 'class', 7, e, s, gg);
                var fUJD = _oz(z, 8, e, s, gg);
                _(oTJD, fUJD);
                _(bQJD, oTJD);
            } else {
                bQJD.wxVkey = 2;
                var cVJD = _n('v');
                _rz(z, cVJD, 'class', 9, e, s, gg);
                var hWJD = _oz(z, 10, e, s, gg);
                _(cVJD, hWJD);
                _(bQJD, cVJD);
            }
            bQJD.wxXCkey = 1;
            _(tOJD, ePJD);
            var oXJD = _mz(z, 'switch', ['bindtap', 11, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
            _(tOJD, oXJD);
            _(cKJD, tOJD);
            var oLJD = _v();
            _(cKJD, oLJD);
            if (_oz(z, 15, e, s, gg)) {
                oLJD.wxVkey = 1;
                var cYJD = _n('v');
                _rz(z, cYJD, 'class', 16, e, s, gg);
                var oZJD = _n('v');
                _rz(z, oZJD, 'class', 17, e, s, gg);
                var a2JD = _n('v');
                _rz(z, a2JD, 'class', 18, e, s, gg);
                var e4JD = _oz(z, 19, e, s, gg);
                _(a2JD, e4JD);
                var t3JD = _v();
                _(a2JD, t3JD);
                if (_oz(z, 20, e, s, gg)) {
                    t3JD.wxVkey = 1;
                    var b5JD = _n('v');
                    _rz(z, b5JD, 'class', 21, e, s, gg);
                    var o6JD = _oz(z, 22, e, s, gg);
                    _(b5JD, o6JD);
                    _(t3JD, b5JD);
                }
                t3JD.wxXCkey = 1;
                _(oZJD, a2JD);
                var l1JD = _v();
                _(oZJD, l1JD);
                if (_oz(z, 23, e, s, gg)) {
                    l1JD.wxVkey = 1;
                    var x7JD = _mz(z, 'v', ['bind:tap', 24, 'class', 1], [], e, s, gg);
                    var o8JD = _n('v');
                    var f9JD = _oz(z, 26, e, s, gg);
                    _(o8JD, f9JD);
                    _(x7JD, o8JD);
                    _(l1JD, x7JD);
                } else {
                    l1JD.wxVkey = 2;
                    var c0JD = _mz(z, 'v', ['bindtap', 27, 'class', 1], [], e, s, gg);
                    var hAKD = _oz(z, 29, e, s, gg);
                    _(c0JD, hAKD);
                    _(l1JD, c0JD);
                }
                l1JD.wxXCkey = 1;
                _(cYJD, oZJD);
                var oBKD = _mz(z, 'movable-area', ['bindtouchend', 30, 'class', 1, 'style', 2], [], e, s, gg);
                var cCKD = _v();
                _(oBKD, cCKD);
                var oDKD = function (aFKD, lEKD, tGKD, gg) {
                    var bIKD = _mz(z, 'movable-view', ['bindchange', 35, 'class', 1, 'damping', 2, 'direction', 3, 'disabled', 4, 'style', 5, 'y', 6], [], aFKD, lEKD, gg);
                    var oJKD = _n('v');
                    _rz(z, oJKD, 'class', 42, aFKD, lEKD, gg);
                    var xKKD = _n('v');
                    _rz(z, xKKD, 'class', 43, aFKD, lEKD, gg);
                    var oLKD = _oz(z, 44, aFKD, lEKD, gg);
                    _(xKKD, oLKD);
                    _(oJKD, xKKD);
                    var fMKD = _n('v');
                    _rz(z, fMKD, 'class', 45, aFKD, lEKD, gg);
                    var cNKD = _oz(z, 46, aFKD, lEKD, gg);
                    _(fMKD, cNKD);
                    _(oJKD, fMKD);
                    _(bIKD, oJKD);
                    var hOKD = _n('v');
                    _rz(z, hOKD, 'class', 47, aFKD, lEKD, gg);
                    var oPKD = _v();
                    _(hOKD, oPKD);
                    if (_oz(z, 48, aFKD, lEKD, gg)) {
                        oPKD.wxVkey = 1;
                        var cQKD = _n('v');
                        _rz(z, cQKD, 'class', 49, aFKD, lEKD, gg);
                        var oRKD = _mz(z, 'v', ['bindtouchstart', 50, 'class', 1, 'data-id', 2, 'data-index', 3], [], aFKD, lEKD, gg);
                        _(cQKD, oRKD);
                        _(oPKD, cQKD);
                    } else if (_oz(z, 54, aFKD, lEKD, gg)) {
                        oPKD.wxVkey = 2;
                        var lSKD = _mz(z, 'v', ['bind:tap', 55, 'class', 1, 'data-cate-item', 2], [], aFKD, lEKD, gg);
                        var aTKD = _n('v');
                        _rz(z, aTKD, 'class', 58, aFKD, lEKD, gg);
                        _(lSKD, aTKD);
                        var tUKD = _n('v');
                        _rz(z, tUKD, 'class', 59, aFKD, lEKD, gg);
                        var eVKD = _oz(z, 60, aFKD, lEKD, gg);
                        _(tUKD, eVKD);
                        _(lSKD, tUKD);
                        _(oPKD, lSKD);
                        var bWKD = _mz(z, 'v', ['bind:tap', 61, 'class', 1, 'data-cate-item', 2], [], aFKD, lEKD, gg);
                        var oXKD = _n('v');
                        _rz(z, oXKD, 'class', 64, aFKD, lEKD, gg);
                        _(bWKD, oXKD);
                        var xYKD = _n('v');
                        _rz(z, xYKD, 'class', 65, aFKD, lEKD, gg);
                        var oZKD = _oz(z, 66, aFKD, lEKD, gg);
                        _(xYKD, oZKD);
                        _(bWKD, xYKD);
                        _(oPKD, bWKD);
                    }
                    oPKD.wxXCkey = 1;
                    _(bIKD, hOKD);
                    _(tGKD, bIKD);
                    return tGKD;
                };
                cCKD.wxXCkey = 2;
                _2z(z, 33, oDKD, e, s, gg, cCKD, 'item', 'index', 'activityCategoryId');
                _(cYJD, oBKD);
                _(oLJD, cYJD);
            }
            var f1KD = _n('t');
            _rz(z, f1KD, 'deltaHeight', 67, e, s, gg);
            _(cKJD, f1KD);
            var c2KD = _n('v');
            _rz(z, c2KD, 'class', 68, e, s, gg);
            var h3KD = _mz(z, 'button', ['bindtap', 69, 'class', 1], [], e, s, gg);
            var o4KD = _oz(z, 71, e, s, gg);
            _(h3KD, o4KD);
            _(c2KD, h3KD);
            var c5KD = _n('t');
            _(c2KD, c5KD);
            _(cKJD, c2KD);
            var lMJD = _v();
            _(cKJD, lMJD);
            if (_oz(z, 72, e, s, gg)) {
                lMJD.wxVkey = 1;
                var o6KD = _mz(z, 'j_', ['bind:close', 73, 'bind:confirm', 1, 'originValue', 2, 'title', 3], [], e, s, gg);
                _(lMJD, o6KD);
            }
            var l7KD = _n('an');
            _rz(z, l7KD, 'id', 77, e, s, gg);
            _(cKJD, l7KD);
            oLJD.wxXCkey = 1;
            lMJD.wxXCkey = 1;
            lMJD.wxXCkey = 3;
            _(r, cKJD);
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
                g = '$gwx8_XC_14';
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
    $gwx8_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/cv.wxml'] = [$gwx8_XC_14, './packageCenter/$/cv.wxml'];
} else {
    __wxAppCode__['packageCenter/$/cv.wxml'] = $gwx8_XC_14('./packageCenter/$/cv.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/groupCateShowSetting/groupCateShowSetting.wxml'] = [$gwx8_XC_14, './packageCenter/pages/groupCateShowSetting/groupCateShowSetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/groupCateShowSetting/groupCateShowSetting.wxml'] = $gwx8_XC_14('./packageCenter/pages/groupCateShowSetting/groupCateShowSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/cv.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'y2{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;height:auto;padding:',
            [0, 48],
            ' ',
            [0, 44],
            ';width:',
            [0, 590],
            '}\n.',
            [1],
            'y2 .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700}\n.',
            [1],
            'y2 .',
            [1],
            't,.',
            [1],
            'y2 .',
            [1],
            'y3{margin-bottom:',
            [0, 48],
            '}\n.',
            [1],
            'y2 .',
            [1],
            'y3{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 90],
            ';padding:0 ',
            [0, 24],
            ';position:relative;width:100%}\n.',
            [1],
            'y2 .',
            [1],
            'y3 .',
            [1],
            'y4{color:#151516;height:',
            [0, 30],
            '}\n.',
            [1],
            'y2 .',
            [1],
            'y3 .',
            [1],
            'c,.',
            [1],
            'y2 .',
            [1],
            'y3 .',
            [1],
            'y5{color:#9c9c9c}\n.',
            [1],
            'y2 .',
            [1],
            'y3 .',
            [1],
            'y5{font-size:',
            [0, 30],
            ';position:absolute;right:',
            [0, 24],
            '}\n.',
            [1],
            'y2 .',
            [1],
            'lm{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 502],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/$/cv.wxss'
        }
    );
    __wxAppCode__['packageCenter/pages/groupCateShowSetting/groupCateShowSetting.wxss'] = setCssToHead(
        [
            'wx-button,wx-button::after{border:none}\n.',
            [1],
            'c44{align-items:center;background-color:#fff;display:flex;height:',
            [0, 136],
            ';justify-content:space-between;margin-bottom:',
            [0, 24],
            ';padding:0 ',
            [0, 15],
            ' 0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'c44 .',
            [1],
            'left .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'c44 .',
            [1],
            'left .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'c45{line-height:1}\n.',
            [1],
            'c46{align-items:center;background-color:#fff;display:flex;height:',
            [0, 92],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'c46 .',
            [1],
            'c47{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'c46.',
            [1],
            'c48{height:',
            [0, 140],
            '!important}\n.',
            [1],
            'c46 .',
            [1],
            'c49{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 16],
            ';text-align:justify}\n.',
            [1],
            'c46 .',
            [1],
            'c4_,.',
            [1],
            'c46 .',
            [1],
            'c5a{align-items:center;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:#07c160;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';padding:0 ',
            [0, 12],
            '}\n.',
            [1],
            'c46 .',
            [1],
            'c5a{justify-content:center;width:',
            [0, 100],
            '}\n.',
            [1],
            'a-7,.',
            [1],
            'c5b{box-sizing:border-box;width:100%}\n.',
            [1],
            'a-7{align-items:center;background-color:#fff;border-top:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;overflow:hidden;padding:0 ',
            [0, 32],
            ';z-index:1}\n.',
            [1],
            'a-7.',
            [1],
            'p0{box-shadow:0 ',
            [0, 4],
            ' ',
            [0, 12],
            ' 0 #f4f4f4;z-index:2}\n.',
            [1],
            'a-7 .',
            [1],
            'c5c{color:#151516}\n.',
            [1],
            'a-7 .',
            [1],
            'c5c,.',
            [1],
            'a-7 .',
            [1],
            'c5d{align-items:center;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d{color:#9c9c9c}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'c5e{align-items:center;display:flex;margin-left:',
            [0, 18],
            '}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'c5f{margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'c5g{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8d4d.png.slim.png")}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'c5g,.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'c5h{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'c5h{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a56f.png.slim.png")}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'cpe{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c826.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';position:relative;width:',
            [0, 36],
            '}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'cpe::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 40],
            ' ',
            [0, 80],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'cpe{margin-right:',
            [0, 20],
            '}\n.',
            [1],
            'a-7 .',
            [1],
            'c5d .',
            [1],
            'cpf{display:flex;justify-content:flex-end;min-width:',
            [0, 240],
            '}\n.',
            [1],
            'cy5{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:10}\n.',
            [1],
            'cy5 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            '}\n.',
            [1],
            'cy5 .',
            [1],
            'lm.',
            [1],
            'b{opacity:.3}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/groupCateShowSetting/groupCateShowSetting.wxss:1:1)',
        {
            path: './packageCenter/pages/groupCateShowSetting/groupCateShowSetting.wxss'
        }
    );
}
