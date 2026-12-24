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
                Z([[6], [[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'list']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'hasMore']]);
                Z([[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'loadMoreError']]);
                Z([[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'loading']]);
                Z([1, 300]);
                Z([[6], [[6], [[7], [3, 'tabList']], [[7], [3, 'activeTabIndex']]], [3, 'list']]);
                Z([3, '*this']);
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
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, 'd52']);
                Z([[6], [[7], [3, 'item']], [3, 'isGoodsBlocked']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSignUpActivity']]
                ]);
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
            var tYWB = _n('r');
            _rz(z, tYWB, 'style', 0, e, s, gg);
            var b1WB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tYWB, b1WB);
            var o2WB = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var o4WB = _mz(z, 'eg', ['bind:onSearch', 4, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(o2WB, o4WB);
            var x3WB = _v();
            _(o2WB, x3WB);
            if (_oz(z, 9, e, s, gg)) {
                x3WB.wxVkey = 1;
            }
            x3WB.wxXCkey = 1;
            _(tYWB, o2WB);
            var eZWB = _v();
            _(tYWB, eZWB);
            if (_oz(z, 10, e, s, gg)) {
                eZWB.wxVkey = 1;
                var f5WB = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'rootMargin', 4], [], e, s, gg);
                var c6WB = _v();
                _(f5WB, c6WB);
                var h7WB = function (c9WB, o8WB, o0WB, gg) {
                    var aBXB = _mz(z, 'v', ['bind:tap', 18, 'class', 1, 'data-index', 2], [], c9WB, o8WB, gg);
                    var tCXB = _n('dp');
                    _rz(z, tCXB, 'goodsInfo', 21, c9WB, o8WB, gg);
                    _(aBXB, tCXB);
                    var eDXB = _n('v');
                    _rz(z, eDXB, 'class', 22, c9WB, o8WB, gg);
                    var bEXB = _v();
                    _(eDXB, bEXB);
                    if (_oz(z, 23, c9WB, o8WB, gg)) {
                        bEXB.wxVkey = 1;
                    }
                    var oFXB = _v();
                    _(eDXB, oFXB);
                    if (_oz(z, 24, c9WB, o8WB, gg)) {
                        oFXB.wxVkey = 1;
                    }
                    bEXB.wxXCkey = 1;
                    oFXB.wxXCkey = 1;
                    _(aBXB, eDXB);
                    _(o0WB, aBXB);
                    return o0WB;
                };
                c6WB.wxXCkey = 4;
                _2z(z, 16, h7WB, e, s, gg, c6WB, 'item', 'index', '*this');
                _(eZWB, f5WB);
            } else if (_oz(z, 25, e, s, gg)) {
                eZWB.wxVkey = 2;
                var xGXB = _mz(z, 'bw', ['hintText', 26, 'type', 1], [], e, s, gg);
                _(eZWB, xGXB);
            }
            var oHXB = _n('t');
            _(tYWB, oHXB);
            eZWB.wxXCkey = 1;
            eZWB.wxXCkey = 3;
            eZWB.wxXCkey = 3;
            _(r, tYWB);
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
                g = '$gwx10_XC_37';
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
    $gwx10_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deletedGoods/deletedGoods.wxml'] = [$gwx10_XC_37, './packageCreate/pages/deletedGoods/deletedGoods.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deletedGoods/deletedGoods.wxml'] = $gwx10_XC_37('./packageCreate/pages/deletedGoods/deletedGoods.wxml');
}
__wxRoute = 'packageCreate/pages/deletedGoods/deletedGoods';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/deletedGoods/deletedGoods.js';
define(
    'packageCreate/pages/deletedGoods/deletedGoods.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var o = require('../../$/a5');
        var s = require('../../c');
        var i = require('../../$/kx');
        class r extends a.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_group/group_query/query_hide_goods_list',
                            $s: true,
                            $c: true
                        },
                        t
                    ),
                    pageSize: 20,
                    key: 'goodsId',
                    name: 'HideGoodsListModal'
                });
            }
            formatList(t) {
                var { goodsInfoWithSkuVoList: a = [] } = t;
                return a.map((t) =>
                    e(
                        e({}, (0, s.bd)(t).goodsInfo),
                        {},
                        {
                            isBackEnd: true
                        }
                    )
                );
            }
            setHasMore(t) {
                var e;
                this.hasMore = !!(null === (e = null == t ? void 0 : t.goodsInfoWithSkuVoList) || void 0 === e ? void 0 : e.length);
            }
        }
        (0, o.p)({
            mixins: [a.gf, a.hh],
            pageProperties: s.ce,
            data: {
                goodsName: '商品',
                searchKey: '',
                defaultCategoryKey: s.ba,
                activeTabIndex: 0,
                tabList: [],
                hasMore: true,
                loading: false
            },
            localTabsMap: {},
            listModelMap: {},
            allGoodsMap: {},
            selectTabKey: '',
            isSupplyChain: false,
            scInfoForEdit: {},
            onLoad() {
                this.$eventChannel.once(35, (t) => {
                    var { allGoodsMap: e, deleteGoodsListMap: a, selectTabKey: o, isSupplyChain: s, scInfoForEdit: i } = t;
                    this.localTabsMap = a;
                    this.allGoodsMap = e;
                    this.selectTabKey = o;
                    this.isSupplyChain = s;
                    this.scInfoForEdit = i;
                });
                this.queryTab();
            },
            handleSearch(t) {
                var { value: e } = (0, a.g)(t);
                var o = (e || '').trim();
                if (o !== this.searchKey) {
                    this.setData({
                        searchKey: o
                    });
                    Object.values(this.listModelMap).forEach((t) =>
                        t
                            .updateRequestParams({
                                data: {
                                    keyword: this.searchKey
                                }
                            })
                            .reset()
                    );
                    this.queryTab();
                }
            },
            handleTabChange(t) {
                var { index: e } = (0, a.g)(t);
                this.setData({
                    activeTabIndex: e
                });
                this.loadMore();
            },
            queryTab() {
                var { searchKey: t } = this;
                this.$baseRequest(
                    e(
                        e({}, s.b6),
                        {},
                        {
                            data: {
                                collectionActivityNo: this.$query.collection_activity_no,
                                goodsNameLike: t
                            }
                        }
                    )
                ).then((a) => {
                    var { result: { categoryGoodsNumberList: o = [] } = {} } = a;
                    var s = e({}, this.localTabsMap);
                    var r = o
                        .map((e) => {
                            var { categoryName: a = '', goodsNumber: o = 0 } = e;
                            var r = (0, i.t)(a);
                            var d = ((s[r] || {}).list || []).filter((e) => !t || e.goodsName.indexOf(t) > -1);
                            delete s[r];
                            return {
                                categoryName: a,
                                tabKey: r,
                                list: d,
                                loading: false,
                                hasMore: true,
                                loadMoreError: false,
                                goodsNumber: d.filter((t) => !t.isBackEnd).length + o - Object.values(this.allGoodsMap).filter((t) => t && !t.isDeleted && t.tabKey === r).length
                            };
                        })
                        .concat(
                            Object.keys(s).map((e) => {
                                var a = ((s[e] || {}).list || []).filter((e) => !t || e.goodsName.indexOf(t) > -1);
                                return {
                                    categoryName: (0, i.a)(e),
                                    tabKey: e,
                                    list: a,
                                    loading: false,
                                    hasMore: true,
                                    loadMoreError: false,
                                    goodsNumber: a.length
                                };
                            })
                        )
                        .filter((t) => t.goodsNumber);
                    this.setData({
                        tabList: r.reduce((t, e) => ((null == e ? void 0 : e.tabKey) === this.selectTabKey ? t.unshift(e) : t.push(e), t), []),
                        activeTabIndex: 0
                    });
                    this.loadMore();
                });
            },
            handleGoodsRestore(t) {
                this.standardLogClick(t);
                var { index: e } = (0, a.g)(t);
                var { tabList: o, activeTabIndex: s } = this;
                var i = o[s].list[e];
                this._handleGoodsRestore({
                    index: e,
                    activeTabIndex: s,
                    goodsInfo: i
                });
            },
            _handleGoodsRestore: (0, a._)(function (e) {
                var { index: o, activeTabIndex: s, goodsInfo: i } = e;
                var r = false;
                var that = this;
                var { tabList: l } = that;
                var { goodsId: n, unique: c, supplierRestrict: { canResume: h = true } = {} } = i;
                var { list: u, goodsNumber: g, tabKey: b } = l[s];
                var y = that.$query.collection_activity_no;
                return h
                    ? (0, a.d)(
                          function () {
                              if (that.isSupplyChain) {
                                  return (0, a.f)(
                                      that
                                          .$baseRequest({
                                              url: '/api/ktt_group/supplychain/group/goods_can_sell',
                                              $e: true,
                                              data: {
                                                  ktt_goods_id: n,
                                                  collection_activity_no: y
                                              }
                                          })
                                          .then((t) => {
                                              var {
                                                  result: { can: e }
                                              } = t;
                                              e ||
                                                  (that.scInfoForEdit && that.scInfoForEdit.scResourceSn
                                                      ? that.$showToast({
                                                            title: '该商品已不在活动中，暂无法恢复'
                                                        })
                                                      : that.$showToast({
                                                            title: '该商品属于活动商品，暂无法恢复，请前往活动页开团'
                                                        }));
                                              return e;
                                          })
                                          .catch(
                                              (t) => (
                                                  that.$showToast({
                                                      title: t.errMsg || '恢复失败，请稍后再试'
                                                  }),
                                                  false
                                              )
                                          ),
                                      function (t) {
                                          t || (r = true);
                                      }
                                  );
                              }
                          },
                          function (e) {
                              if (r) {
                                  return e;
                              }
                              var a = that.localTabsMap[b];
                              if (a) {
                                  a.list = a.list.filter((t) => t.unique !== c);
                              }
                              u.splice(o, 1);
                              that.setData(t(t({}, 'tabList[' + s + '].list', u), 'tabList[' + s + '].goodsNumber', g - 1));
                              that.allGoodsMap[n] = {
                                  tabKey: b,
                                  isDeleted: false
                              };
                              that.$eventChannel.emit(34, {
                                  goodsInfo: i
                              });
                              that.$showToast({
                                  title: '已恢复至团编辑页'
                              });
                          }
                      )
                    : that.$showToast({
                          title: '该商品不可恢复'
                      });
            }),
            gotoGoodsDetail(t) {
                this.standardLogClick(t);
                var { index: o } = (0, a.g)(t);
                var { tabList: i, activeTabIndex: r } = this;
                var d = i[r].list[o];
                var l = (0, s.o)();
                Object.keys(l).forEach((t) => {
                    l[t][s.m.canEdit] = false;
                });
                this.$eventChannel.onceOnShow(106, (t) => {
                    var {
                        goodsInfo: { unique: e }
                    } = t;
                    if (d.unique === e) {
                        this._handleGoodsRestore({
                            index: o,
                            activeTabIndex: r,
                            goodsInfo: d
                        });
                    }
                });
                a.J.trigger(107, {
                    goodsInfo: e(
                        e({}, d),
                        {},
                        {
                            goodsConfig: l
                        }
                    ),
                    isDeleteGoods: true,
                    disableMsg: '已删除商品不可编辑，如需编辑请先恢复'
                });
                (0, a.O)({
                    url: a.L.goodsEdit,
                    params: {
                        is_modify: 1
                    }
                });
            },
            loadMore: (0, a._)(function () {
                var that = this;
                var { activeTabIndex: o, tabList: s } = that;
                var i = s[o];
                if (i) {
                    var { categoryName: r, tabKey: d } = i;
                    that.setData(t({}, 'tabList[' + o + '].loading', true));
                    that.$showLoading();
                    return (0, a.f)(
                        that
                            .getListModel(r, d)
                            .getNextPage()
                            .then((a) => {
                                var { abort: s, list: i = [], hasMore: r } = a;
                                s ||
                                    ((i = that.tabList[o].list.concat(
                                        i.filter((t) => {
                                            var { goodsId: a } = t;
                                            return !that.allGoodsMap[a];
                                        })
                                    )),
                                    that.setData(t(t({}, 'tabList[' + o + '].list', i), 'tabList[' + o + '].hasMore', r)));
                            })
                            .catch(() => {
                                that.setData(t(t({}, 'tabList[' + o + '].loadMoreError', true), 'tabList[' + o + '].hasMore', false));
                            }),
                        function () {
                            that.$hideLoading();
                            that.setData(t({}, 'tabList[' + o + '].loading', false));
                        }
                    );
                }
            }),
            getListModel(t, e) {
                this.listModelMap[e] ||
                    (this.listModelMap[e] = new r({
                        data: {
                            categoryName: t,
                            keyword: this.searchKey,
                            collectionActivityNo: this.$query.collection_activity_no
                        }
                    }));
                return this.listModelMap[e];
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/deletedGoods/deletedGoods.js'
    }
);
require('./packageCreate/pages/deletedGoods/deletedGoods.js');
