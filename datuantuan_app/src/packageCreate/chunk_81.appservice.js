$gwx10_XC_80 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_80 || [];
        function gz$gwx10_XC_80_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '分类管理']);
                Z([3, 'edr']);
                Z([
                    a,
                    [3, 'bun '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '!=='],
                                [[7], [3, 'opStatus']],
                                [[6], [[7], [3, 'OP_STATUS']], [3, 'INIT']]
                            ],
                            [
                                [2, '!=='],
                                [[7], [3, 'opStatus']],
                                [[6], [[7], [3, 'OP_STATUS']], [3, 'BATCH']]
                            ]
                        ],
                        [1, 'c48'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, 'top: '], [[7], [3, 'navBarHeight']], [3, 'px']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'opStatus']],
                    [[6], [[7], [3, 'OP_STATUS']], [3, 'INIT']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'opStatus']],
                    [[6], [[7], [3, 'OP_STATUS']], [3, 'BATCH']]
                ]);
                Z([[7], [3, 'showQuitBtn']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'opStatus']],
                    [[6], [[7], [3, 'OP_STATUS']], [3, 'SORT']]
                ]);
                Z([3, 'handleTouchEnd']);
                Z([3, 'tab-container']);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '*'],
                        [[6], [[7], [3, 'sortTabs']], [3, 'length']],
                        [[7], [3, 'itemHeight']]
                    ],
                    [3, 'px;']
                ]);
                Z([[7], [3, 'sortTabs']]);
                Z([3, 'tabId']);
                Z([3, 'handleChange']);
                Z([
                    a,
                    [3, 'tab-item eds '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'targetId']],
                                [[6], [[7], [3, 'item']], [3, 'tabId']]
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
                    [2, '!'],
                    [[7], [3, 'dragging']]
                ]);
                Z([a, z[11][1], [[7], [3, 'itemHeight']], z[11][3]]);
                Z([[6], [[7], [3, 'item']], [3, 'y']]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'disable']]
                ]);
                Z([3, 'tabKey']);
                Z([[7], [3, 'tabs']]);
                Z([3, 'index']);
                Z([3, 'tab-wrap']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'opStatus']],
                        [[6], [[7], [3, 'OP_STATUS']], [3, 'INIT']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'disable']]
                    ]
                ]);
                Z([[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'isExpand']]);
                Z([3, 'unique']);
                Z([[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'doingList']]);
                Z(z[24]);
                Z([3, 'handleSelectGoods']);
                Z([3, 'adc']);
                Z([[7], [3, 'unique']]);
                Z(z[6]);
                Z([3, 'bix']);
                Z([[6], [[7], [3, 'selectedMap']], [[7], [3, 'unique']]]);
                Z([3, 'fj']);
                Z([[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'unique']]], [3, 'goodsCover']]);
                Z(z[6]);
                Z([3, 'handleConfirm']);
                Z([3, '更换分类为']);
                Z([[7], [3, 'showChangeCategory']]);
                Z([3, 'handleChangeCategoryModal']);
                Z([3, 'changeCategory']);
                Z([3, 'queryCategory']);
                Z([[7], [3, 'categoryList']]);
                Z([[7], [3, 'showAddCategory']]);
                Z([3, 'handleCloseModifyModal']);
                Z([3, 'handleModifyName']);
                Z([[7], [3, 'modifyTabKey']]);
                Z([[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'modifyTabKey']]], [3, 'tabName']]);
                Z([3, 'promotionChangeModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_80 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_80 = true;
        var x = ['./packageCreate/pages/tabsManage/tabsManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_80_1();
            var oDRC = _n('r');
            _rz(z, oDRC, 'style', 0, e, s, gg);
            var fGRC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oDRC, fGRC);
            var cHRC = _n('v');
            _rz(z, cHRC, 'class', 2, e, s, gg);
            var cKRC = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var oLRC = _v();
            _(cKRC, oLRC);
            if (_oz(z, 5, e, s, gg)) {
                oLRC.wxVkey = 1;
            } else if (_oz(z, 6, e, s, gg)) {
                oLRC.wxVkey = 2;
                var lMRC = _v();
                _(oLRC, lMRC);
                if (_oz(z, 7, e, s, gg)) {
                    lMRC.wxVkey = 1;
                }
                lMRC.wxXCkey = 1;
            } else {
                oLRC.wxVkey = 3;
            }
            oLRC.wxXCkey = 1;
            _(cHRC, cKRC);
            var hIRC = _v();
            _(cHRC, hIRC);
            if (_oz(z, 8, e, s, gg)) {
                hIRC.wxVkey = 1;
                var aNRC = _mz(z, 'movable-area', ['bindtouchend', 9, 'class', 1, 'style', 2], [], e, s, gg);
                var tORC = _v();
                _(aNRC, tORC);
                var ePRC = function (oRRC, bQRC, xSRC, gg) {
                    var fURC = _mz(z, 'movable-view', ['bindchange', 14, 'class', 1, 'damping', 2, 'direction', 3, 'disabled', 4, 'style', 5, 'y', 6], [], oRRC, bQRC, gg);
                    var cVRC = _v();
                    _(fURC, cVRC);
                    if (_oz(z, 21, oRRC, bQRC, gg)) {
                        cVRC.wxVkey = 1;
                    }
                    cVRC.wxXCkey = 1;
                    _(xSRC, fURC);
                    return xSRC;
                };
                tORC.wxXCkey = 2;
                _2z(z, 12, ePRC, e, s, gg, tORC, 'item', 'index', 'tabId');
                _(hIRC, aNRC);
            } else {
                hIRC.wxVkey = 2;
                var hWRC = _v();
                _(hIRC, hWRC);
                var oXRC = function (oZRC, cYRC, l1RC, gg) {
                    var t3RC = _n('v');
                    _rz(z, t3RC, 'class', 25, oZRC, cYRC, gg);
                    var e4RC = _v();
                    _(t3RC, e4RC);
                    if (_oz(z, 26, oZRC, cYRC, gg)) {
                        e4RC.wxVkey = 1;
                    }
                    var b5RC = _v();
                    _(t3RC, b5RC);
                    if (_oz(z, 27, oZRC, cYRC, gg)) {
                        b5RC.wxVkey = 1;
                        var o6RC = _v();
                        _(b5RC, o6RC);
                        var x7RC = function (f9RC, o8RC, c0RC, gg) {
                            var oBSC = _mz(z, 'v', ['bindtap', 31, 'class', 1, 'data-unique', 2], [], f9RC, o8RC, gg);
                            var cCSC = _v();
                            _(oBSC, cCSC);
                            if (_oz(z, 34, f9RC, o8RC, gg)) {
                                cCSC.wxVkey = 1;
                                var oDSC = _mz(z, 'm', ['class', 35, 'select', 1], [], f9RC, o8RC, gg);
                                _(cCSC, oDSC);
                            }
                            var lESC = _mz(z, 'j', ['externalClass', 37, 'src', 1], [], f9RC, o8RC, gg);
                            _(oBSC, lESC);
                            cCSC.wxXCkey = 1;
                            cCSC.wxXCkey = 3;
                            _(c0RC, oBSC);
                            return c0RC;
                        };
                        o6RC.wxXCkey = 4;
                        _2z(z, 29, x7RC, oZRC, cYRC, gg, o6RC, 'unique', 'index', 'index');
                    }
                    e4RC.wxXCkey = 1;
                    b5RC.wxXCkey = 1;
                    b5RC.wxXCkey = 3;
                    _(l1RC, t3RC);
                    return l1RC;
                };
                hWRC.wxXCkey = 4;
                _2z(z, 23, oXRC, e, s, gg, hWRC, 'tabKey', 'index', 'index');
            }
            var oJRC = _v();
            _(cHRC, oJRC);
            if (_oz(z, 39, e, s, gg)) {
                oJRC.wxVkey = 1;
                var aFSC = _mz(z, 'hw', ['bindconfirm', 40, 'okText', 1], [], e, s, gg);
                _(oJRC, aFSC);
            } else {
                oJRC.wxVkey = 2;
                var tGSC = _n('t');
                _(oJRC, tGSC);
            }
            hIRC.wxXCkey = 1;
            hIRC.wxXCkey = 3;
            oJRC.wxXCkey = 1;
            oJRC.wxXCkey = 3;
            oJRC.wxXCkey = 3;
            _(oDRC, cHRC);
            var xERC = _v();
            _(oDRC, xERC);
            if (_oz(z, 42, e, s, gg)) {
                xERC.wxVkey = 1;
                var eHSC = _mz(z, 'ld', ['showChangeCategory', -1, 'bind:close', 43, 'bind:submit', 1, 'bind:update', 2, 'categoryList', 3], [], e, s, gg);
                _(xERC, eHSC);
            }
            var oFRC = _v();
            _(oDRC, oFRC);
            if (_oz(z, 47, e, s, gg)) {
                oFRC.wxVkey = 1;
                var bISC = _mz(z, 'la', ['bind:close', 48, 'bind:edit', 1, 'categoryId', 2, 'categoryName', 3], [], e, s, gg);
                _(oFRC, bISC);
            }
            var oJSC = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'id', 52], [], e, s, gg);
            _(oDRC, oJSC);
            xERC.wxXCkey = 1;
            xERC.wxXCkey = 3;
            oFRC.wxXCkey = 1;
            oFRC.wxXCkey = 3;
            _(r, oDRC);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_80';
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
    $gwx10_XC_80();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/tabsManage/tabsManage.wxml'] = [$gwx10_XC_80, './packageCreate/pages/tabsManage/tabsManage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/tabsManage/tabsManage.wxml'] = $gwx10_XC_80('./packageCreate/pages/tabsManage/tabsManage.wxml');
}
__wxRoute = 'packageCreate/pages/tabsManage/tabsManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/tabsManage/tabsManage.js';
define(
    'packageCreate/pages/tabsManage/tabsManage.js',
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
        var a = require('../../../c');
        var e = require('../../$/kx');
        var s = require('../../c');
        var i = require('../../$/a5');
        require('../../../n/bh/a');
        var { navBarHeight: o } = (0, a.H)();
        var r = {
            INIT: 1,
            BATCH: 2,
            SORT: 3
        };
        (0, i.p)({
            pageProperties: s.dY,
            data: {
                editingIndex: -1,
                tabs: [],
                tabsMap: {},
                goodsMap: {},
                opStatus: r.INIT,
                OP_STATUS: r,
                showQuitBtn: false,
                selectedMap: {},
                showChangeCategory: false,
                showAddCategory: false,
                itemHeight: (0, a.I)(96),
                sortTabs: [],
                categoryList: [],
                categoryMap: {},
                navBarHeight: o
            },
            onLoad() {
                if (this.cancelTabsManage) {
                    this.cancelTabsManage();
                }
                this.cancelTabsManage = a.J.listenOnce(130, (t) => {
                    var { tabs: a, tabsMap: e, displayMarketTabKey: s, goodsMap: i = {}, onlyBatch: o = false } = t;
                    this.setData({
                        tabs: a.filter((t) => e[t].doingSize),
                        filterTabs: a.filter((t) => !e[t].doingSize),
                        tabsMap: e,
                        displayMarketTabKey: s,
                        goodsMap: i,
                        opStatus: o ? r.BATCH : r.INIT
                    });
                });
                this.queryCategory();
            },
            onUnload() {
                if (this.cancelTabsManage) {
                    this.cancelTabsManage();
                }
            },
            handleBatchClass() {
                this.$click({
                    page_el_sn: 6430240
                });
                this.setData({
                    opStatus: r.BATCH,
                    showQuitBtn: true
                });
            },
            handleQuitBatch() {
                this.setData({
                    opStatus: r.INIT
                });
            },
            handleChangeExpand(e) {
                var { tabKey: s } = (0, a.g)(e);
                var { tabsMap: i } = this;
                i[s] = t(
                    t({}, i[s]),
                    {},
                    {
                        isExpand: !i[s].isExpand
                    }
                );
                this.setData({
                    tabsMap: i
                });
            },
            handleSelectGoods(t) {
                var { unique: e } = (0, a.g)(t);
                var { opStatus: s, selectedMap: i } = this;
                if (s === r.BATCH) {
                    i[e] = !i[e];
                    this.setData({
                        selectedMap: i
                    });
                }
            },
            queryCategory: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that.$baseRequest(s.I).catch(() => {}),
                    function (o) {
                        if (o && o.result) {
                            var { list: r = [] } = o.result;
                            var d = {};
                            var n = (r || []).map((a) => {
                                var i = a.isSysDefault ? s.dZ : a.categoryName;
                                var o = (0, e.t)(i);
                                d[o] = true;
                                return t(
                                    t({}, a),
                                    {},
                                    {
                                        categoryName: i
                                    }
                                );
                            });
                            that.categoryList = n;
                            that.setData({
                                categoryList: (0, a.dB)(n),
                                categoryMap: d
                            });
                        }
                    }
                );
            }),
            handleChangeCategoryModal() {
                var { showChangeCategory: t, categoryMap: e, tabs: s, tabsMap: i } = this;
                if (t) {
                    this.setData({
                        showChangeCategory: false
                    });
                } else {
                    var o = (0, a.dB)(this.categoryList);
                    s.forEach((t) => {
                        if (!e[t]) {
                            var { tabName: a } = i[t];
                            o.unshift({
                                categoryName: a
                            });
                        }
                    });
                    this.setData({
                        showChangeCategory: true,
                        categoryList: o
                    });
                }
            },
            handleConfirm: (0, a._)(function () {
                var that = this;
                var { selectedMap: e, goodsMap: s } = that;
                var i = Object.keys(e).filter((t) => e[t]);
                if (i.length) {
                    that.$click({
                        page_el_sn: 6430286
                    });
                    var o = i.filter((t) => s[t].isPromotion).length;
                    return (0, a.D)(function () {
                        if (o) {
                            return (0, a.f)(
                                that.$showModal({
                                    title: '确定更换商品分类吗？',
                                    id: 'promotionChangeModal'
                                }),
                                function (a) {
                                    if (a.confirm) {
                                        that.handleChangeCategoryModal();
                                    }
                                }
                            );
                        }
                        that.handleChangeCategoryModal();
                    });
                }
                that.$showToast({
                    title: '请选择商品'
                });
            }),
            changeCategory(s) {
                var { categoryName: i } = (0, a.g)(s);
                var o = i.trim();
                var r = (0, e.t)(o);
                var { tabsMap: d, tabs: n, selectedMap: h, filterTabs: g, goodsMap: l } = this;
                Object.keys(d).forEach((a) => {
                    var { doingList: e } = d[a];
                    var s = e.filter((t) => !h[t]);
                    d[a] = t(
                        t({}, d[a]),
                        {},
                        {
                            doingList: s,
                            doingSize: s.length
                        }
                    );
                });
                d[r] ||
                    (d[r] = {
                        doingList: [],
                        deleteList: [],
                        tabName: i
                    });
                var c = Object.keys(h).filter((t) => h[t]);
                var b = d[r].doingList.concat(c);
                d[r] = t(
                    t({}, d[r]),
                    {},
                    {
                        doingList: b,
                        doingSize: b.length
                    }
                );
                if (n.findIndex((t) => t === r) < 0) {
                    n.push(r);
                }
                this.clearProGoods = c.filter((t) => l[t].isPromotion);
                this.setData({
                    tabsMap: d,
                    tabs: n.filter((t) => d[t].doingSize),
                    filterTabs: g.concat(
                        n.filter((t) => {
                            var { deleteList: a, doingSize: e } = d[t];
                            return !e && a && a.length;
                        })
                    ),
                    selectedMap: {}
                });
                this.$showToast({
                    title: '更换成功'
                });
                this.submit();
            },
            handleCloseModifyModal() {
                this.setData({
                    showAddCategory: false
                });
            },
            handleShowModifyModal(t) {
                var { tabKey: e } = (0, a.g)(t);
                this.setData({
                    modifyTabKey: e,
                    showAddCategory: true
                });
            },
            handleModifyName(s) {
                var { categoryName: i } = (0, a.g)(s);
                var { tabs: o, tabsMap: r, modifyTabKey: d } = this;
                var n = o.findIndex((t) => t === d);
                var h = (0, e.t)(i);
                if (h === d) {
                    this.$showToast({
                        title: '修改成功'
                    });
                    return void this.setData({
                        showAddCategory: false
                    });
                }
                if (o.includes(h)) {
                    this.$showToast({
                        title: '分类已存在'
                    });
                } else {
                    o[n] = h;
                    if (r[h]) {
                        var g = r[h].doingList.concat(r[d].doingList);
                        var l = r[h].deleteList.concat(r[d].deleteList);
                        r[h] = t(
                            t({}, r[h]),
                            {},
                            {
                                doingSize: g.length,
                                doingList: g,
                                deleteList: l
                            }
                        );
                    } else {
                        r[h] = t(
                            t({}, (0, a.dB)(r[d])),
                            {},
                            {
                                tabName: i
                            }
                        );
                    }
                    delete r[d];
                    this.setData({
                        tabsMap: r,
                        tabs: o,
                        showAddCategory: false
                    });
                    this.$showToast({
                        title: '修改成功'
                    });
                    this.submit();
                }
            },
            handleSortOrder() {
                this.$click({
                    page_el_sn: 6430241
                });
                var { tabs: e, tabsMap: s, itemHeight: i } = this;
                var o = e.map((a, e) =>
                    t(
                        t({}, s[a]),
                        {},
                        {
                            y: e * i,
                            tabId: a
                        }
                    )
                );
                this.originList = (0, a.dB)(o);
                this.setData({
                    opStatus: r.SORT,
                    sortTabs: o
                });
            },
            handleDragStart(t) {
                var { index: e, id: s } = (0, a.g)(t);
                this.dragging ||
                    this.setData({
                        targetId: s,
                        targetIndex: e,
                        lastIndex: e,
                        dragging: true
                    });
            },
            handleChange(e) {
                var { y: s, source: i } = (0, a.g)(e);
                var { dragging: o, targetIndex: r, lastIndex: d, itemHeight: n, displayMarketTabKey: h } = this;
                if ('touch' === i && o) {
                    var g = (0, a.dB)(this.originList);
                    var l = Math.floor((s + n / 2) / n);
                    if (l !== d) {
                        if (l !== r && !(h === g[0].tabId && l < 1)) {
                            var c = g.splice(r, 1)[0];
                            g.splice(l, 0, c);
                        }
                        var b = this.formatSortList(g);
                        this.setData(
                            t(
                                {
                                    lastIndex: l
                                },
                                b.reduce(
                                    (t, a, e) =>
                                        e !== l
                                            ? ((t['sortTabs[' + e + ']'] = a), t)
                                            : (Object.keys(a).forEach((s) => {
                                                  ['y'].includes(s) || (t['sortTabs[' + e + '].' + s] = a[s]);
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
                var { dragging: t, sortTabs: e } = this;
                if (t) {
                    var s = this.formatSortList(e);
                    this.originList = (0, a.dB)(s);
                    this.setData({
                        dragging: false,
                        sortTabs: s
                    });
                }
            },
            formatSortList(a) {
                return a.map((a, e) =>
                    t(
                        t({}, a),
                        {},
                        {
                            y: e * this.itemHeight
                        }
                    )
                );
            },
            handleSubmitSort() {
                this.setData({
                    opStatus: r.INIT,
                    tabs: this.sortTabs.map((t) => t.tabId)
                });
                this.submit(true);
            },
            submit(t) {
                if (void 0 === t) {
                    t = false;
                }
                var { tabs: e, tabsMap: s, filterTabs: i } = this;
                a.J.triggerOnce(131, {
                    newTabs: [...new Set(e.concat(i))],
                    newTabsMap: s,
                    isSort: t,
                    clearProGoods: this.clearProGoods || []
                });
                this.clearProGoods = null;
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/tabsManage/tabsManage.js'
    }
);
require('./packageCreate/pages/tabsManage/tabsManage.js');
