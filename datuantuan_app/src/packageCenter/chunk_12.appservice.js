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
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1;
        }
        function gz$gwx8_XC_14_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置分类']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'activityCategoryVolist']],
                    [[6], [[7], [3, 'activityCategoryVolist']], [3, 'length']]
                ]);
                Z([[7], [3, 'isSorting']]);
                Z([
                    [2, '+'],
                    [1, 140],
                    [1, 24]
                ]);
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
            var oDDB = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            _(r, oDDB);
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
            var oFDB = _n('r');
            _rz(z, oFDB, 'style', 0, e, s, gg);
            var tIDB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oFDB, tIDB);
            var lGDB = _v();
            _(oFDB, lGDB);
            if (_oz(z, 2, e, s, gg)) {
                lGDB.wxVkey = 1;
                var eJDB = _v();
                _(lGDB, eJDB);
                if (_oz(z, 3, e, s, gg)) {
                    eJDB.wxVkey = 1;
                }
                eJDB.wxXCkey = 1;
            }
            var bKDB = _n('t');
            _rz(z, bKDB, 'deltaHeight', 4, e, s, gg);
            _(oFDB, bKDB);
            var oLDB = _n('t');
            _(oFDB, oLDB);
            var aHDB = _v();
            _(oFDB, aHDB);
            if (_oz(z, 5, e, s, gg)) {
                aHDB.wxVkey = 1;
                var xMDB = _mz(z, 'j_', ['bind:close', 6, 'bind:confirm', 1, 'originValue', 2, 'title', 3], [], e, s, gg);
                _(aHDB, xMDB);
            }
            var oNDB = _n('an');
            _rz(z, oNDB, 'id', 10, e, s, gg);
            _(oFDB, oNDB);
            lGDB.wxXCkey = 1;
            aHDB.wxXCkey = 1;
            aHDB.wxXCkey = 3;
            _(r, oFDB);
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
                g = '$gwx8_XC_14';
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
__wxRoute = 'packageCenter/$/cv';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/cv.js';
define(
    'packageCenter/$/cv.js',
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

        var t = require('../../c');
        (0, t.p)({
            p: {
                title: [0, ''],
                originValue: [0, '']
            },
            d: {
                inputValue: '',
                MAX_LENGTH: 6
            },
            attached() {
                var { originValue: t } = this;
                if (t) {
                    this.s({
                        inputValue: t
                    });
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                lC(a) {
                    var { value: i } = (0, t.g)(a);
                    this.s({
                        inputValue: i || ''
                    });
                },
                oX(a) {
                    var { value: i } = (0, t.g)(a);
                    this.s({
                        inputValue: i || ''
                    });
                },
                confirm: (0, t._)(function () {
                    var that = this;
                    var { inputValue: i = '' } = that;
                    if (!(i.length > that.MAX_LENGTH)) {
                        that.t('confirm', {
                            inputValue: i
                        });
                        return (0, t.f)();
                    }
                    that.$showToast({
                        title: '分类名称长度超过上限'
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/cv.js'
    }
);
require('./packageCenter/$/cv.js');
__wxRoute = 'packageCenter/pages/groupCateShowSetting/groupCateShowSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/groupCateShowSetting/groupCateShowSetting.js';
define(
    'packageCenter/pages/groupCateShowSetting/groupCateShowSetting.js',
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
        var i = require('../../../@babel/runtime/a');
        var e = require('../../../c');
        var a = require('../../$/a5');
        var r = require('../../c');
        var o = require('../../$/kq');
        var s = {
            ADD: 1,
            MODIFY: 2,
            DELETE: 3,
            SORT: 4
        };
        var n = i(i(i(i({}, s.ADD, 'add'), s.MODIFY, 'modify'), s.DELETE, 'delete'), s.SORT, 'sort');
        (0, a.p)({
            pageProperties: r.aX,
            data: {
                LIST_LIMITED: 30,
                EDIT_STATUS_MAP: i(i(i(i({}, s.ADD, '添加'), s.MODIFY, '修改'), s.DELETE, '删除'), s.SORT, '排序'),
                EDIT_STATUS: s,
                GROUP_CATE_SHOW_TYPE: r.aY,
                groupCateShowType: r.aY.NO_SHOW,
                activityCategoryVolist: [],
                editStatus: s.ADD,
                itemHeight: Math.round((0, e.I)(78)),
                lastIndex: 1
            },
            onSignIn() {
                this.queryGroupCateSetting();
                this.loadCategoryList();
            },
            queryGroupCateSetting: (0, e._)(function () {
                var that = this;
                return (0, e.f)(
                    (0, o.g)({
                        data: {
                            settingGroup: 10
                        }
                    }).catch(e.e),
                    function (i) {
                        var a = (0, e.k)(i || {}, 'result.groupCateShowMod');
                        that.setData({
                            groupCateShowType: a
                        });
                    }
                );
            }),
            handleChangeGroupCate: (0, e._)(function () {
                var that = this;
                var { groupCateShowType: i } = that;
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            var a = i === r.aY.SHOW_CATE ? r.aY.NO_SHOW : r.aY.SHOW_CATE;
                            return (0, e.f)(
                                that.$baseRequest({
                                    url: '/api/ktt_gateway/user/setting/common/modify',
                                    $s: true,
                                    $c: true,
                                    $e: true,
                                    data: {
                                        groupCateShowMod: a
                                    }
                                }),
                                function (i) {
                                    if (i.success) {
                                        that.setData({
                                            groupCateShowType: a
                                        });
                                        that.$showToast({
                                            title: '设置成功'
                                        });
                                    }
                                }
                            );
                        },
                        function () {
                            that.$showToast({
                                title: '设置失败，请稍后重试'
                            });
                        }
                    )
                );
            }),
            loadCategoryList: (0, e._)(function () {
                var that = this;
                return (0, e.f)(
                    that.$baseRequest(
                        t(
                            t({}, r.aZ),
                            {},
                            {
                                data: {
                                    platform: 'xcx'
                                }
                            }
                        )
                    ),
                    function (t) {
                        if (t && t.success) {
                            var { activityCategoryVolist: e = [] } = t.result || {};
                            that.setData({
                                activityCategoryVolist: that.getSortList(e)
                            });
                            that.originList = that.getSortList(e);
                        }
                    }
                );
            }),
            handleEdit: (0, e._)(function (t) {
                if (void 0 === t) {
                    t = {};
                }
                var i;
                var a = false;
                var that = this;
                var { inputValue: o } = (0, e.g)(t);
                var { editStatus: u, curCateItem: d } = that;
                var { activityCategoryId: c, activityCategoryName: g, activityCount: l } = d || {};
                return (0, e.n)(
                    (0, e.c3)(u, [
                        [
                            function () {
                                return s.ADD;
                            },
                            function () {
                                return o
                                    ? (0, e.f)(
                                          that.createCate({
                                              name: o
                                          }),
                                          function (t) {
                                              i = t;
                                          }
                                      )
                                    : (that.$showToast({
                                          title: '请输入分类名称'
                                      }),
                                      void (a = true));
                            }
                        ],
                        [
                            function () {
                                return s.MODIFY;
                            },
                            function () {
                                return null == c
                                    ? void (a = true)
                                    : o
                                    ? (0, e.f)(
                                          that.modifyCate({
                                              id: c,
                                              name: o
                                          }),
                                          function (t) {
                                              i = t;
                                          }
                                      )
                                    : (that.$showToast({
                                          title: '请输入分类名称'
                                      }),
                                      void (a = true));
                            }
                        ],
                        [
                            function () {
                                return s.DELETE;
                            },
                            function () {
                                if (null != c) {
                                    var t = {};
                                    l
                                        ? ((t.title = '确定删除“' + g + '”这个分类吗？'), (t.content = '删除后该分类下的团购将会迁移至“未分类”下'))
                                        : (t.content = '确定删除“' + g + '”这个分类吗？');
                                    return (0, e.f)(that.$showModal(t), function (t) {
                                        return (0, e.d)(
                                            function () {
                                                if (t.confirm) {
                                                    return (0, e.f)(
                                                        that.deleteCate({
                                                            id: c
                                                        }),
                                                        function (t) {
                                                            i = t;
                                                        }
                                                    );
                                                }
                                            },
                                            function () {}
                                        );
                                    });
                                }
                                a = true;
                            }
                        ],
                        [
                            void 0,
                            function () {
                                a = true;
                            }
                        ]
                    ]),
                    function (t) {
                        if (a) {
                            return t;
                        }
                        that.$eventChannel.emit(275, {
                            type: n[u],
                            activityCategory: {
                                activityCategoryId: i,
                                activityCategoryName: o,
                                activityCount: l
                            }
                        });
                    }
                );
            }),
            createCate: (0, e._)(function (i) {
                var { name: a } = i;
                var that = this;
                if (a) {
                    return (0, e.f)(
                        that.$baseRequest(
                            t(
                                t({}, r.a_),
                                {},
                                {
                                    data: {
                                        platform: 'xcx',
                                        activityCategoryName: a
                                    }
                                }
                            )
                        ),
                        function (t) {
                            if (t && t.success) {
                                that.$showToast({
                                    title: '添加成功'
                                });
                                that.loadCategoryList();
                                that.hideEditDialog();
                                var { activityCategoryId: i } = t.result || {};
                                return i;
                            }
                        }
                    );
                }
            }),
            modifyCate: (0, e._)(function (i) {
                var { id: a, name: o } = i;
                var that = this;
                if (null != a && o) {
                    return (0, e.f)(
                        that.$baseRequest(
                            t(
                                t({}, r.a$),
                                {},
                                {
                                    data: {
                                        platform: 'xcx',
                                        activityCategoryId: a,
                                        activityCategoryName: o
                                    }
                                }
                            )
                        ),
                        function (t) {
                            if (t && t.success) {
                                that.$showToast({
                                    title: '修改成功'
                                });
                                that.loadCategoryList();
                                that.hideEditDialog();
                                var { activityCategoryId: i } = t.result || {};
                                return i;
                            }
                        }
                    );
                }
            }),
            deleteCate: (0, e._)(function (i) {
                var { id: a } = i;
                var that = this;
                if (null != a) {
                    return (0, e.f)(
                        that.$baseRequest(
                            t(
                                t({}, r.b0),
                                {},
                                {
                                    data: {
                                        platform: 'xcx',
                                        activityCategoryId: a
                                    }
                                }
                            )
                        ),
                        function (t) {
                            if (t && t.success) {
                                that.$showToast({
                                    title: '删除成功'
                                });
                                that.loadCategoryList();
                                var { activityCategoryId: i } = t.result || {};
                                return i;
                            }
                        }
                    );
                }
            }),
            showEditDialog() {
                this.setData({
                    editDialogVisible: true
                });
            },
            hideEditDialog() {
                this.setData({
                    editDialogVisible: false
                });
            },
            handleClickAdd() {
                var { isSorting: t, activityCategoryVolist: i = [] } = this;
                i.length >= 30
                    ? this.$showToast({
                          title: '分类已达上限'
                      })
                    : t ||
                      (this.setData({
                          editStatus: s.ADD
                      }),
                      this.showEditDialog());
            },
            handleClickModify(t) {
                var { cateItem: i } = (0, e.g)(t);
                this.setData({
                    editStatus: s.MODIFY,
                    curCateItem: i
                });
                this.showEditDialog();
            },
            handleClickDel(t) {
                var { cateItem: i } = (0, e.g)(t);
                this.setData({
                    editStatus: s.DELETE,
                    curCateItem: i
                });
                this.handleEdit();
            },
            enterSort() {
                this.$click({
                    page_el_sn: 5960082
                });
                this.setData({
                    isSorting: true
                });
            },
            exitSort() {
                this.setData({
                    isSorting: false
                });
            },
            getSortList(i, e) {
                var { keepIndex: a = false } = void 0 === e ? {} : e;
                return i.map((i, e) =>
                    t(
                        t({}, i),
                        {},
                        {
                            index: a ? i.index : e,
                            y: e * this.itemHeight
                        }
                    )
                );
            },
            handleDragStart(t) {
                if (this.isSorting) {
                    var { index: i, id: a } = (0, e.g)(t);
                    this.dragging ||
                        this.setData({
                            targetId: a,
                            targetIndex: i,
                            lastIndex: i,
                            dragging: true
                        });
                }
            },
            handleChange(i) {
                var { y: a, source: r } = (0, e.g)(i);
                var { dragging: o, targetIndex: s, lastIndex: n, itemHeight: u } = this;
                if ('touch' === r && o) {
                    var d = Math.floor((a + u / 2) / u);
                    if (d !== n) {
                        var c = (0, e.dB)(this.originList);
                        if (d !== s) {
                            var g = c.splice(s, 1)[0];
                            c.splice(d, 0, g);
                        }
                        var l = this.getSortList(c, {
                            keepIndex: true
                        });
                        this.setData(
                            t(
                                {
                                    lastIndex: d
                                },
                                l.reduce(
                                    (t, i, e) =>
                                        e !== d
                                            ? ((t['activityCategoryVolist[' + e + ']'] = i), t)
                                            : (Object.keys(i).forEach((a) => {
                                                  ['y'].includes(a) || (t['activityCategoryVolist[' + e + '].' + a] = i[a]);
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
                    this.originList = this.getSortList(this.activityCategoryVolist);
                    this.setData({
                        dragging: false,
                        activityCategoryVolist: (0, e.dB)(this.originList)
                    });
                }
            },
            handleSortCategories: (0, e._)(function () {
                var that = this;
                var { activityCategoryVolist: a = [] } = that;
                var o = a.map((t) => t.activityCategoryId);
                return (0, e.f)(
                    that.$baseRequest(
                        t(
                            t({}, r.b1),
                            {},
                            {
                                data: {
                                    activityCategoryIdList: o
                                }
                            }
                        )
                    ),
                    function (t) {
                        if (t && t.success) {
                            that.exitSort();
                            that.loadCategoryList();
                            that.$eventChannel.emit(275, {
                                type: n[s.SORT]
                            });
                        }
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/groupCateShowSetting/groupCateShowSetting.js'
    }
);
require('./packageCenter/pages/groupCateShowSetting/groupCateShowSetting.js');
