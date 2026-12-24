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
                Z([[7], [3, 'categoryName']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1;
        }
        function gz$gwx16_XC_5_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '分类管理']);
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
            var oDG = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelClass', 1, 'cancelText', 2, 'confirmText', 3, 'modalOptsClass', 4, 'wrapClass', 5], [], e, s, gg);
            var lEG = _v();
            _(oDG, lEG);
            if (_oz(z, 7, e, s, gg)) {
                lEG.wxVkey = 1;
            }
            lEG.wxXCkey = 1;
            _(r, oDG);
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
            var tGG = _n('r');
            _rz(z, tGG, 'style', 0, e, s, gg);
            var bIG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tGG, bIG);
            var oJG = _n('t');
            _(tGG, oJG);
            var eHG = _v();
            _(tGG, eHG);
            if (_oz(z, 2, e, s, gg)) {
                eHG.wxVkey = 1;
                var xKG = _mz(z, 'la', ['bind:close', 3, 'bind:edit', 1, 'categoryId', 2, 'categoryName', 3, 'editCategories', 4], [], e, s, gg);
                _(eHG, xKG);
            }
            eHG.wxXCkey = 1;
            eHG.wxXCkey = 3;
            _(r, tGG);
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
                g = '$gwx16_XC_5';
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
__wxRoute = 'packageMallToB/a/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/a/a/a.js';
define(
    'packageMallToB/a/a/a.js',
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

        var e = require('../../$/az');
        var t = require('../../../c');
        require('../../../n/bh/a');
        export default {
            data() {
                return {
                    focus: true
                };
            },
            props: {
                categoryId: {
                    type: String,
                    default: ''
                },
                categoryName: {
                    type: String,
                    default: ''
                }
            },
            methods: {
                close() {
                    this.$emit('close');
                },
                changeCategory(t) {
                    for (var a = t.detail.value || ''; a.length > 10; ) {
                        var r = (0, e.g)(a, 10);
                        a = (0, e.g)(a, r.length - 1).join('');
                    }
                    this.setData({
                        categoryName: a
                    });
                },
                addCategory() {
                    var { categoryName: e, categoryId: a } = this;
                    if (e) {
                        if (e.length > 10) {
                            (0, t.h)({
                                title: '分类名称不能大于10个字',
                                icon: 'none'
                            });
                        } else {
                            a
                                ? this.$emit('edit', {
                                      detail: {
                                          categoryId: a,
                                          categoryName: e
                                      }
                                  })
                                : this.$emit('add', {
                                      detail: {
                                          value: e
                                      }
                                  });
                        }
                    } else {
                        (0, t.h)({
                            title: '请填写分类名称',
                            icon: 'none'
                        });
                    }
                },
                handleInputClear() {
                    this.setData({
                        categoryName: '',
                        focus: false
                    });
                }
            },
            created: function () {}
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMallToB/a/a/a.js'
    }
);
require('./packageMallToB/a/a/a.js');
__wxRoute = 'packageMallToB/pages/mallCategory/mallCategory';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallCategory/mallCategory.js';
define(
    'packageMallToB/pages/mallCategory/mallCategory.js',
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

        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var t = require('../../c');
        var i = require('../../$/aa');
        (0, a.f_)({
            behaviors: [i.s],
            pageProperties: t.M,
            data: {
                categories: [],
                showAddCategory: false,
                editCategories: {}
            },
            methods: {
                onLoad() {
                    a.J.listen(49, (a) => {
                        this.s({
                            categories: a.map((a) =>
                                e(
                                    e({}, a),
                                    {},
                                    {
                                        oldCategory: a.value
                                    }
                                )
                            )
                        });
                    });
                },
                onUnload() {
                    a.J.trigger(48, this.categories);
                },
                handleEdit(e) {
                    var t = (0, a.g)(e, 'index');
                    var { categories: i } = this;
                    this.s(
                        {
                            editCategories: i[t] || {}
                        },
                        () => {
                            this.openAddDialog();
                        }
                    );
                },
                fetchEdit(e) {
                    var { categoryId: a, categoryName: t } = e.detail;
                    var i = this.categories.map((e) => ((null == e ? void 0 : e.tabKey) === a && (e.value = t), e));
                    this.s({
                        categories: i,
                        showAddCategory: false
                    });
                },
                handleAdd() {
                    this.s(
                        {
                            editCategories: {}
                        },
                        () => {
                            this.openAddDialog();
                        }
                    );
                },
                openAddDialog() {
                    this.s({
                        showAddCategory: true
                    });
                },
                closeAddDialog() {
                    this.s({
                        showAddCategory: false
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/mallCategory/mallCategory.js'
    }
);
require('./packageMallToB/pages/mallCategory/mallCategory.js');
