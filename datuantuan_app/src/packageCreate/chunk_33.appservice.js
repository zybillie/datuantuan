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
                function Z(ops) {
                    z.push(ops);
                }
                Z([[6], [[7], [3, 'formatRecommend']], [3, 'length']]);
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
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'categories']], [3, 'length']],
                    [1, 1]
                ]);
                Z(z[3]);
                Z([3, 'handleRecommendChoose']);
                Z([[7], [3, 'categories']]);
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
                Z(z[6]);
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
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_27 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_27 = true;
        var x = ['./packageCreate/pages/categoryLibrary/a/a.wxml', './packageCreate/pages/categoryLibrary/categoryLibrary.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_27_1();
            var fQPB = _v();
            _(r, fQPB);
            if (_oz(z, 0, e, s, gg)) {
                fQPB.wxVkey = 1;
            }
            fQPB.wxXCkey = 1;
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
            var hSPB = _n('r');
            _rz(z, hSPB, 'style', 0, e, s, gg);
            var aXPB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hSPB, aXPB);
            var tYPB = _n('v');
            _rz(z, tYPB, 'class', 2, e, s, gg);
            var eZPB = _v();
            _(tYPB, eZPB);
            if (_oz(z, 3, e, s, gg)) {
                eZPB.wxVkey = 1;
                var b1PB = _v();
                _(eZPB, b1PB);
                if (_oz(z, 4, e, s, gg)) {
                    b1PB.wxVkey = 1;
                }
                b1PB.wxXCkey = 1;
            } else {
                eZPB.wxVkey = 2;
            }
            eZPB.wxXCkey = 1;
            _(hSPB, tYPB);
            var oTPB = _v();
            _(hSPB, oTPB);
            if (_oz(z, 5, e, s, gg)) {
                oTPB.wxVkey = 1;
                var o2PB = _mz(z, 'lp', ['bind:onRecommendChoose', 6, 'categories', 1, 'recommend', 2], [], e, s, gg);
                _(oTPB, o2PB);
            }
            var cUPB = _v();
            _(hSPB, cUPB);
            if (_oz(z, 9, e, s, gg)) {
                cUPB.wxVkey = 1;
                var x3PB = _mz(z, 'hw', ['bind:cancel', 10, 'cancelText', 1, 'type', 2], [], e, s, gg);
                _(cUPB, x3PB);
            } else {
                cUPB.wxVkey = 2;
                var o4PB = _n('t');
                _(cUPB, o4PB);
            }
            var oVPB = _v();
            _(hSPB, oVPB);
            if (_oz(z, 13, e, s, gg)) {
                oVPB.wxVkey = 1;
                var f5PB = _mz(z, 'la', ['bind:add', 14, 'bind:close', 1, 'bind:edit', 2, 'categoryId', 3, 'categoryName', 4, 'editCategorie', 5], [], e, s, gg);
                _(oVPB, f5PB);
            }
            var lWPB = _v();
            _(hSPB, lWPB);
            if (_oz(z, 20, e, s, gg)) {
                lWPB.wxVkey = 1;
                var c6PB = _mz(z, 'i', ['bind:cancel', 21, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                _(lWPB, c6PB);
            }
            oTPB.wxXCkey = 1;
            oTPB.wxXCkey = 3;
            cUPB.wxXCkey = 1;
            cUPB.wxXCkey = 3;
            cUPB.wxXCkey = 3;
            oVPB.wxXCkey = 1;
            oVPB.wxXCkey = 3;
            lWPB.wxXCkey = 1;
            lWPB.wxXCkey = 3;
            _(r, hSPB);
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
                try {
                    main(env, {}, root, global);
                    _tsd(root);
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
__wxRoute = 'packageCreate/pages/categoryLibrary/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/categoryLibrary/a/a.js';
define(
    'packageCreate/pages/categoryLibrary/a/a.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('../../../../@babel/runtime/w');
        var r = require('../../../../c');
        (0, r.p)({
            p: {
                recommend: [4, []],
                categories: [4, []]
            },
            d: {
                formatRecommend: []
            },
            observers: {
                'categories, recommend': function (e, r) {
                    var m = e.reduce((e, r) => ((e[r.value] = true), e), {});
                    var o = r.filter((e) => !m[e]);
                    this.s({
                        formatRecommend: o
                    });
                }
            },
            m: {
                Gv(m) {
                    this.t(
                        'onRecommendChoose',
                        e(
                            e({}, (0, r.g)(m)),
                            {},
                            {
                                isEnd: this.formatRecommend.length <= 1
                            }
                        )
                    );
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/categoryLibrary/a/a.js'
    }
);
require('./packageCreate/pages/categoryLibrary/a/a.js');
__wxRoute = 'packageCreate/pages/categoryLibrary/categoryLibrary';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/categoryLibrary/categoryLibrary.js';
define(
    'packageCreate/pages/categoryLibrary/categoryLibrary.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var a = require('../../$/a5');
        var i = require('../../c');
        require('../../../n/bh/a');
        (0, a.p)({
            pageProperties: i.au,
            data: {
                max: 0,
                categories: [],
                hasRecommend: true,
                recommend: [],
                showDeleteCategory: false,
                showAddCategory: false,
                editCategorie: {},
                deleteCategorie: {},
                itemHeight: (0, e.I)(96),
                isSorting: false,
                isLoading: true
            },
            onLoad: (0, e._)(function () {
                var that = this;
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, i.I),
                            {},
                            {
                                data: {
                                    is_show_goods_count: true
                                }
                            }
                        )
                    ).catch(() => {
                        that.setData({
                            isLoading: false
                        });
                    }),
                    function (t) {
                        if ((t = t || {}).success) {
                            var {
                                result: { list: e, predefinedCategoryNames: i, upperLimit: s }
                            } = t;
                            that.dataAvaliable = true;
                            var r = that.formatCateList(e);
                            that.setData({
                                categories: r,
                                recommend: i,
                                max: s,
                                isLoading: false
                            });
                        }
                    }
                );
            }),
            onUnload() {
                if (this.dataAvaliable) {
                    (0, e.b5)(
                        (0, e.hp)({
                            tabBarList: this.categories
                        })
                    );
                    e.J.triggerOnce(112, this.categories);
                }
            },
            formatCategory: (t) => {
                var { isSysDefault: e = false, categoryId: a, categoryName: i, goodsMaterialCount: s = 0 } = t;
                return {
                    value: i,
                    tabKey: '' + a,
                    isSysDefault: e,
                    goodsMaterialCount: s
                };
            },
            formatCateList(e) {
                return e.map((e, a) =>
                    t(
                        t(t({}, this.formatCategory(e)), e),
                        {},
                        {
                            y: a * this.itemHeight
                        }
                    )
                );
            },
            handleRecommendChoose: (0, e._)(function (a) {
                var that = this;
                var { value: r, isEnd: o } = (0, e.g)(a);
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, i.a),
                            {},
                            {
                                data: {
                                    categoryName: r
                                }
                            }
                        )
                    ).catch((t) => {}),
                    function (t) {
                        if ((t = t || {}).success) {
                            var {
                                result: { categoryId: a }
                            } = t;
                            var i = that.categories;
                            var d = i.length;
                            var g = that.formatCategory({
                                categoryId: a,
                                categoryName: r
                            });
                            i.splice(d, 0, g);
                            that.setData({
                                categories: that.formatCateList(i),
                                hasRecommend: !o
                            });
                            (0, e.h)({
                                title: '添加成功',
                                icon: 'none'
                            });
                            that.closeAddDialog();
                        }
                    }
                );
            }),
            handleDelete(t) {
                var a = (0, e.g)(t, 'value');
                this.setData({
                    showDeleteCategory: true,
                    deleteCategorie: this.categories[a]
                });
            },
            handleOnDelete: (0, e._)(function () {
                var that = this;
                var { deleteCategorie: s } = that;
                var r = (0, e.k)(s, 'tabKey');
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, i.av),
                            {},
                            {
                                data: {
                                    categoryId: r
                                }
                            }
                        )
                    ).catch((t) => {}),
                    function (t) {
                        t = t || {};
                        that.closeDeleteDialog();
                        if (t.success) {
                            (0, e.h)({
                                title: '分类已删除',
                                icon: 'none'
                            });
                            var i = that.categories.filter((t) => t.tabKey !== r);
                            that.setData({
                                categories: that.formatCateList(i)
                            });
                        }
                    }
                );
            }),
            closeDeleteDialog() {
                this.setData({
                    showDeleteCategory: false
                });
            },
            handleEdit(t) {
                var a = (0, e.g)(t, 'index');
                var { categories: i } = this;
                this.setData(
                    {
                        editCategorie: i[a] || {}
                    },
                    () => {
                        this.openAddDialog();
                    }
                );
            },
            fetchEdit: (0, e._)(function (a) {
                var that = this;
                var { categoryId: r, categoryName: o } = a.detail;
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, i.aw),
                            {},
                            {
                                data: {
                                    categoryName: o,
                                    categoryId: r
                                }
                            }
                        )
                    ).catch((t) => {}),
                    function (t) {
                        if ((t = t || {}).success) {
                            that.closeAddDialog();
                            (0, e.h)({
                                title: '修改成功',
                                icon: 'none'
                            });
                            var a = that.categories.map((t) => ((null == t ? void 0 : t.tabKey) === r && (t.value = o), t));
                            that.setData({
                                categories: a
                            });
                        }
                    }
                );
            }),
            handleAdd() {
                this.setData(
                    {
                        editCategorie: {}
                    },
                    () => {
                        this.openAddDialog();
                    }
                );
            },
            openAddDialog() {
                this.setData({
                    showAddCategory: true
                });
            },
            closeAddDialog() {
                this.setData({
                    showAddCategory: false
                });
            },
            handleChangeSort() {
                this.$click({
                    page_el_sn: 6430334
                });
                this.originList = (0, e.dB)(this.categories);
                this.setData({
                    isSorting: true
                });
            },
            handleSortSubmit: (0, e._)(function () {
                var that = this;
                var { categories: s } = that;
                that.$baseRequest(
                    t(
                        t({}, i.ax),
                        {},
                        {
                            data: {
                                category_id_list: s.map((t) => t.tabKey)
                            }
                        }
                    )
                ).then(() => {
                    that.$showToast({
                        title: '顺序调整成功'
                    });
                    that.setData({
                        isSorting: false
                    });
                });
                return (0, e.f)();
            }),
            handleDragStart(t) {
                if (this.isSorting) {
                    var { index: a, id: i } = (0, e.g)(t);
                    this.dragging ||
                        this.setData({
                            targetId: i,
                            targetIndex: a,
                            lastIndex: a,
                            dragging: true
                        });
                }
            },
            handleChange(a) {
                var { y: i, source: s } = (0, e.g)(a);
                var { dragging: r, targetIndex: o, lastIndex: d, itemHeight: g } = this;
                if ('touch' === s && r) {
                    var n = Math.floor((i + g / 2) / g);
                    if (n !== d) {
                        var c = (0, e.dB)(this.originList);
                        if (n !== o) {
                            var h = c.splice(o, 1)[0];
                            c.splice(n, 0, h);
                        }
                        var l = this.formatCateList(c);
                        this.setData(
                            t(
                                {
                                    lastIndex: n
                                },
                                l.reduce(
                                    (t, e, a) =>
                                        a !== n
                                            ? ((t['categories[' + a + ']'] = e), t)
                                            : (Object.keys(e).forEach((i) => {
                                                  ['y'].includes(i) || (t['categories[' + a + '].' + i] = e[i]);
                                              }),
                                              t),
                                    {}
                                )
                            )
                        );
                    }
                }
            },
            handleTouchEnd() {
                if (this.dragging) {
                    var t = this.formatCateList(this.categories);
                    this.originList = t;
                    this.setData({
                        dragging: false,
                        categories: (0, e.dB)(t)
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/categoryLibrary/categoryLibrary.js'
    }
);
require('./packageCreate/pages/categoryLibrary/categoryLibrary.js');
