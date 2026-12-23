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
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'byq']);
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
                Z([3, '暂无团购']);
                Z([[7], [3, 'activityCategory']]);
                Z([[7], [3, 'activityCategoryStatList']]);
                Z([3, 'b3']);
                Z([3, 'vY']);
                Z([[7], [3, 'showGroupCatePanel']]);
                Z([3, 'handleMove']);
                Z(z[15]);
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
            var o8Z = _n('v');
            _rz(z, o8Z, 'class', 0, e, s, gg);
            var a0Z = _n('v');
            _rz(z, a0Z, 'class', 1, e, s, gg);
            var eB1 = _mz(z, 'eg', ['bind:onSearch', 2, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(a0Z, eB1);
            var tA1 = _v();
            _(a0Z, tA1);
            if (_oz(z, 6, e, s, gg)) {
                tA1.wxVkey = 1;
            }
            tA1.wxXCkey = 1;
            _(o8Z, a0Z);
            var l9Z = _v();
            _(o8Z, l9Z);
            if (_oz(z, 7, e, s, gg)) {
                l9Z.wxVkey = 1;
                var bC1 = _mz(z, 's', ['bind:loadMore', 8, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oD1 = _v();
                _(bC1, oD1);
                var xE1 = function (fG1, oF1, cH1, gg) {
                    var oJ1 = _mz(z, 'gx', ['isPageItem', -1, 'bind:handleSelectGoods', 15, 'isSelected', 1, 'item', 2], [], fG1, oF1, gg);
                    _(cH1, oJ1);
                    return cH1;
                };
                oD1.wxXCkey = 4;
                _2z(z, 13, xE1, e, s, gg, oD1, 'item', 'index', 'index');
                _(l9Z, bC1);
            }
            var cK1 = _n('t');
            _(o8Z, cK1);
            var oL1 = _n('t');
            _(o8Z, oL1);
            l9Z.wxXCkey = 1;
            l9Z.wxXCkey = 3;
            _(r, o8Z);
            var c7Z = _v();
            _(r, c7Z);
            if (_oz(z, 18, e, s, gg)) {
                c7Z.wxVkey = 1;
                var lM1 = _n('bw');
                _rz(z, lM1, 'hintText', 19, e, s, gg);
                _(c7Z, lM1);
            }
            var aN1 = _mz(
                z,
                'gw',
                ['noShowNum', -1, 'activityCategory', 20, 'activityCategoryStatList', 1, 'bind:close', 2, 'bind:handleSelectCate', 3, 'showGroupCatePanel', 4],
                [],
                e,
                s,
                gg
            );
            _(r, aN1);
            var tO1 = _mz(z, 'gy', ['bind:handleMove', 25, 'bind:handleSelectGoods', 1, 'bind:hidePanel', 2, 'goodsMap', 3, 'selectList', 4, 'showPanel', 5], [], e, s, gg);
            _(r, tO1);
            c7Z.wxXCkey = 1;
            c7Z.wxXCkey = 3;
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
                g = '$gwx6_XC_14';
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
    $gwx6_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/a/a.wxml'] = [$gwx6_XC_14, './packageA/a/a/a.wxml'];
} else {
    __wxAppCode__['packageA/a/a/a.wxml'] = $gwx6_XC_14('./packageA/a/a/a.wxml');
}
__wxRoute = 'packageA/a/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/a/a/a.js';
define(
    'packageA/a/a/a.js',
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
        var i = require('../../c');
        class s extends a.B {
            constructor(t) {
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_group/activity_feeds/query_for_personal_center_old',
                            $c: true
                        },
                        t
                    ),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    key: 'activityNo',
                    name: 'GroupGoodsModel'
                });
            }
            formatData(t) {
                var { activityFeeds: e } = t.result;
                return e.map(a.fV);
            }
        }
        (0, a.p)({
            p: {
                selectList: [
                    4,
                    [],
                    function (t) {
                        if (t && t.length) {
                            var e = {};
                            t.forEach((t) => {
                                e[t] = true;
                            });
                            this.s({
                                selectMap: e
                            });
                        }
                    }
                ],
                maxSelectCnt: [1, i.M]
            },
            b: [a.fT],
            groupGoodsModel: void 0,
            d: {
                playIcon: (0, a.u)('wx/3138'),
                TAB_LIST: [
                    {
                        name: '跟团中',
                        type: 1
                    },
                    {
                        name: '未开始',
                        type: 3
                    }
                ],
                activeTab: 1,
                SECOND_TAB: a.fU,
                secondActiveTab: -122,
                searchValue: '',
                listData: [],
                selectMap: {},
                goodsMap: {},
                hasMore: false,
                isLoading: true,
                showPanel: false
            },
            lifetimes: {
                attached() {
                    this.loadMoreActivity();
                    this.getPersonData();
                }
            },
            m: {
                getPersonData: (0, a._)(function () {
                    var that = this;
                    return (0, a.f)(that.$baseRequest(a.fW), function (e) {
                        var i = e.result || {};
                        that.b2({
                            activityCategoryStatList: (0, a.k)(i, 'activityCategoryStatList') || [],
                            showCategory: (0, a.k)(i, 'showCategory') || false
                        });
                    });
                }),
                handleChangeTab(e) {
                    var { type: i, key: s } = (0, a.g)(e);
                    this.s(t(t({}, s, i), 'isLoading', true));
                    this.initData();
                },
                handleSearch(t) {
                    var { value: e } = (0, a.g)(t);
                    this.s({
                        searchValue: e,
                        isLoading: true
                    });
                    this.initData();
                },
                vY(t) {
                    var { id: e, name: a } = t.detail;
                    this.s({
                        categoryName: a,
                        activityCategory: e,
                        isLoading: true
                    });
                    this.initData();
                },
                initData() {
                    this.getModel().reset();
                    this.loadMoreActivity();
                },
                getModel() {
                    this.groupGoodsModel || (this.groupGoodsModel = new s());
                    return this.groupGoodsModel;
                },
                loadMoreActivity() {
                    var t = this.getModel();
                    var { searchValue: a, activeTab: i, secondActiveTab: s, activityCategory: o } = this;
                    var r = {};
                    if (-122 !== s) {
                        r.opened_activity_type = s;
                    }
                    this.s({
                        isLoading: true
                    });
                    t.getNextPage({
                        data: e(
                            {
                                keyword: a,
                                query_type: i,
                                activity_category: o >= 0 ? o : void 0
                            },
                            r
                        )
                    })
                        .then((t) => {
                            var { originList: e = [], list: a = [], pageNumber: i, abort: s } = t;
                            if (!s) {
                                var { goodsMap: o, listData: r } = this;
                                var n = a.map((t) => {
                                    var { activityNo: e } = t;
                                    o[e] = t;
                                    return e;
                                });
                                this.s({
                                    hasMore: e.length > 0,
                                    isLoading: false,
                                    listData: 1 === i ? n : r.concat(n),
                                    goodsMap: o
                                });
                            }
                        })
                        .catch(() => {
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                },
                handleSelectGoods(t) {
                    var e;
                    var { selectList: i, selectMap: s } = this;
                    var { activityNo: o, select: r } = (0, a.g)(t);
                    if (r) {
                        if (i.length >= this.maxSelectCnt) {
                            return void this.$showToast({
                                title: '团购个数不能超过' + this.maxSelectCnt + '个',
                                icon: 'none'
                            });
                        }
                        e = i.concat(o);
                        s[o] = true;
                    } else {
                        e = i.filter((t) => t !== o);
                        s[o] = false;
                    }
                    this.s({
                        selectList: e,
                        selectMap: s
                    });
                },
                handleMove(t) {
                    var { type: e, index: i } = (0, a.g)(t);
                    var { selectList: s } = this;
                    var o = s[i];
                    'down' === e && i !== s.length - 1
                        ? ((s[i] = s[i + 1]), (s[i + 1] = o))
                        : 'up' === e && 0 !== i
                        ? ((s[i] = s[i - 1]), (s[i - 1] = o))
                        : 'top' === e && 0 !== i && (s.splice(i, 1), s.unshift(o));
                    this.s({
                        selectList: s
                    });
                },
                oH: (0, a._)(function () {
                    var that = this;
                    var { selectList: s, goodsMap: o } = that;
                    if (s.length) {
                        that.$impr({
                            page_el_sn: 5690260
                        });
                        var r = s.filter((t) => !o[t]);
                        return (0, a.D)(function () {
                            if (r.length) {
                                return (0, a.f)(
                                    that
                                        .$baseRequest(
                                            e(
                                                e({}, i.q),
                                                {},
                                                {
                                                    data: {
                                                        activity_no_list: r
                                                    }
                                                }
                                            )
                                        )
                                        .catch(a.e),
                                    function (e) {
                                        var { result: i } = e || {};
                                        var { activityFeeds: s } = i || {};
                                        (s || []).forEach((t) => {
                                            var e = (0, a.fV)(t);
                                            var { activityNo: i, activityTitle: s, goodsPicList: r } = e;
                                            e.title = s;
                                            e.displayImageList = r || [];
                                            o[i] = e;
                                        });
                                        that.s({
                                            goodsMap: o,
                                            showPanel: true
                                        });
                                    }
                                );
                            }
                            that.s({
                                showPanel: true
                            });
                        });
                    }
                }),
                hidePanel() {
                    this.s({
                        showPanel: false
                    });
                },
                handleSubmit() {
                    var { selectList: t, goodsMap: e } = this;
                    var a = (t || []).reduce((t, a) => ((t[a] = e[a]), t), {});
                    this.t('onSubmit', {
                        selectList: t,
                        activityInfo: a
                    });
                },
                refresh() {
                    this.s({
                        activeTab: 1,
                        secondActiveTab: -122,
                        searchValue: ''
                    });
                    this.initData();
                },
                checkCloseInnerPanel() {
                    var { showGroupCatePanel: t, showPanel: e } = this;
                    var a = false;
                    t ? (this.b3(), (a = true)) : e && (this.hidePanel(), (a = true));
                    return a;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/a/a/a.js'
    }
);
require('./packageA/a/a/a.js');
