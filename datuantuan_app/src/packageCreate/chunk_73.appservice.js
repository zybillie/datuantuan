$gwx10_XC_71 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_71 || [];
        function gz$gwx10_XC_71_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择团购']);
                Z([[7], [3, 'isSelected']]);
                Z([[6], [[7], [3, 'selectItems']], [3, 'length']]);
                Z([3, 'ari']);
                Z([[7], [3, 'selectItems']]);
                Z([3, 'activityNo']);
                Z([3, 'de-']);
                Z([
                    [2, '>'],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([[9], [[10], [[7], [3, 'item']]], [[8], 'isSelect', [1, true]]]);
                Z([3, 'ActivityItem']);
                Z([3, '162']);
                Z([3, '去选择您想要展示的团购']);
                Z([3, 'goods']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, '搜索团购标题']);
                Z([3, 'color: #9c9c9c']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasMore']],
                    [[6], [[7], [3, 'activityList']], [3, 'length']]
                ]);
                Z([3, 'list-container']);
                Z([3, 'loadActivityList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '没有更多了']);
                Z([1, 300]);
                Z([[7], [3, 'activityList']]);
                Z(z[6]);
                Z([3, 'handleActivityItemSelect']);
                Z([3, 'fi']);
                Z([[7], [3, 'item']]);
                Z([[10], [[7], [3, 'item']]]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '暂无可选团购']);
                Z(z[10]);
                Z([3, 'tr']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isShow']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'goodsPicList']],
                    [[6], [[7], [3, 'goodsPicList']], [3, 'length']]
                ]);
                Z([[7], [3, 'goodsPicList']]);
                Z([3, 'index']);
                Z([3, 'fj']);
                Z([[6], [[7], [3, 'item']], [3, 'picUrl']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSelect']]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_71 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_71 = true;
        var x = ['./packageCreate/pages/setLeadActivity/setLeadActivity.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['ActivityItem'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_71_1();
            var b = x[0] + ':ActivityItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/setLeadActivity/setLeadActivity.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 36, e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 37, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 38, e, s, gg)) {
                    oD.wxVkey = 1;
                    var cF = _v();
                    _(oD, cF);
                    var hG = function (cI, oH, oJ, gg) {
                        var aL = _mz(z, 'j', ['externalClass', 41, 'src', 1], [], cI, oH, gg);
                        _(oJ, aL);
                        return oJ;
                    };
                    cF.wxXCkey = 4;
                    _2z(z, 39, hG, e, s, gg, cF, 'item', 'index', 'index');
                }
                var fE = _v();
                _(oB, fE);
                if (_oz(z, 43, e, s, gg)) {
                    fE.wxVkey = 1;
                }
                xC.wxXCkey = 1;
                oD.wxXCkey = 1;
                oD.wxXCkey = 3;
                fE.wxXCkey = 1;
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_71_1();
            var lGJC = _n('r');
            _rz(z, lGJC, 'style', 0, e, s, gg);
            var tIJC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lGJC, tIJC);
            var aHJC = _v();
            _(lGJC, aHJC);
            if (_oz(z, 2, e, s, gg)) {
                aHJC.wxVkey = 1;
                var eJJC = _v();
                _(aHJC, eJJC);
                if (_oz(z, 3, e, s, gg)) {
                    eJJC.wxVkey = 1;
                    var bKJC = _n('v');
                    _rz(z, bKJC, 'class', 4, e, s, gg);
                    var oLJC = _v();
                    _(bKJC, oLJC);
                    var xMJC = function (fOJC, oNJC, cPJC, gg) {
                        var oRJC = _n('v');
                        _rz(z, oRJC, 'class', 7, fOJC, oNJC, gg);
                        var cSJC = _v();
                        _(oRJC, cSJC);
                        if (_oz(z, 8, fOJC, oNJC, gg)) {
                            cSJC.wxVkey = 1;
                        }
                        var oTJC = _v();
                        _(oRJC, oTJC);
                        var lUJC = _oz(z, 10, fOJC, oNJC, gg);
                        var aVJC = _gd(x[0], lUJC, e_, d_);
                        if (aVJC) {
                            var tWJC = _1z(z, 9, fOJC, oNJC, gg) || {};
                            var cur_globalf = gg.f;
                            oTJC.wxXCkey = 3;
                            aVJC(tWJC, tWJC, oTJC, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(lUJC, x[0], 3, 411);
                        }
                        cSJC.wxXCkey = 1;
                        _(cPJC, oRJC);
                        return cPJC;
                    };
                    oLJC.wxXCkey = 2;
                    _2z(z, 5, xMJC, e, s, gg, oLJC, 'item', 'index', 'activityNo');
                    var eXJC = _n('t');
                    _rz(z, eXJC, 'deltaHeight', 11, e, s, gg);
                    _(bKJC, eXJC);
                    var bYJC = _n('t');
                    _(bKJC, bYJC);
                    _(eJJC, bKJC);
                } else {
                    eJJC.wxVkey = 2;
                    var oZJC = _mz(z, 'bw', ['hintText', 12, 'type', 1], [], e, s, gg);
                    _(eJJC, oZJC);
                }
                eJJC.wxXCkey = 1;
                eJJC.wxXCkey = 3;
                eJJC.wxXCkey = 3;
            } else {
                aHJC.wxVkey = 2;
                var o2JC = _mz(z, 'eg', ['bind:onSearch', 14, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(aHJC, o2JC);
                var x1JC = _v();
                _(aHJC, x1JC);
                if (_oz(z, 19, e, s, gg)) {
                    x1JC.wxVkey = 1;
                    var f3JC = _n('v');
                    _rz(z, f3JC, 'class', 20, e, s, gg);
                    var c4JC = _mz(z, 's', ['bind:loadMore', 21, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var h5JC = _v();
                    _(c4JC, h5JC);
                    var o6JC = function (o8JC, c7JC, l9JC, gg) {
                        var tAKC = _mz(z, 'v', ['bindtap', 28, 'class', 1, 'data-activity', 2], [], o8JC, c7JC, gg);
                        var eBKC = _v();
                        _(tAKC, eBKC);
                        var bCKC = _oz(z, 32, o8JC, c7JC, gg);
                        var oDKC = _gd(x[0], bCKC, e_, d_);
                        if (oDKC) {
                            var xEKC = _1z(z, 31, o8JC, c7JC, gg) || {};
                            var cur_globalf = gg.f;
                            eBKC.wxXCkey = 3;
                            oDKC(xEKC, xEKC, eBKC, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(bCKC, x[0], 5, 770);
                        }
                        _(l9JC, tAKC);
                        return l9JC;
                    };
                    h5JC.wxXCkey = 2;
                    _2z(z, 26, o6JC, e, s, gg, h5JC, 'item', 'index', 'activityNo');
                    _(f3JC, c4JC);
                    var oFKC = _n('t');
                    _rz(z, oFKC, 'deltaHeight', 33, e, s, gg);
                    _(f3JC, oFKC);
                    var fGKC = _n('t');
                    _(f3JC, fGKC);
                    _(x1JC, f3JC);
                } else {
                    x1JC.wxVkey = 2;
                    var cHKC = _n('bw');
                    _rz(z, cHKC, 'hintText', 34, e, s, gg);
                    _(x1JC, cHKC);
                }
                x1JC.wxXCkey = 1;
                x1JC.wxXCkey = 3;
                x1JC.wxXCkey = 3;
            }
            var hIKC = _n('an');
            _rz(z, hIKC, 'id', 44, e, s, gg);
            _(lGJC, hIKC);
            aHJC.wxXCkey = 1;
            aHJC.wxXCkey = 3;
            aHJC.wxXCkey = 3;
            _(r, lGJC);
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
                g = '$gwx10_XC_71';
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
    $gwx10_XC_71();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/setLeadActivity/setLeadActivity.wxml'] = [$gwx10_XC_71, './packageCreate/pages/setLeadActivity/setLeadActivity.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/setLeadActivity/setLeadActivity.wxml'] = $gwx10_XC_71('./packageCreate/pages/setLeadActivity/setLeadActivity.wxml');
}
__wxRoute = 'packageCreate/pages/setLeadActivity/setLeadActivity';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/setLeadActivity/setLeadActivity.js';
define(
    'packageCreate/pages/setLeadActivity/setLeadActivity.js',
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
        var e = require('../../../@babel/runtime/a');
        var i = require('../../../c');
        var a = require('../../$/a5');
        var s = require('../../$/gk');
        var c = require('../../c');
        var l = require('../../$/jr');
        var o = {
            url: '/api/ktt_group/activity_feeds/query_for_allowed_show_in_group',
            $c: true,
            $s: true,
            $e: true
        };
        var r = e(
            e(
                e(
                    e(
                        e({}, i.M.DOING, {
                            text: '正在跟团中',
                            class: 'is-going'
                        }),
                        i.M.NOT_STARTED,
                        {
                            text: '未开始',
                            class: 'will-going'
                        }
                    ),
                    i.M.PREVIEW,
                    {
                        text: '未发布',
                        class: 'will-going'
                    }
                ),
                i.M.STOPPED,
                {
                    text: '已结束',
                    class: 'has-going'
                }
            ),
            i.M.DELETE,
            {
                text: '已删除',
                class: 'has-going'
            }
        );
        (0, a.p)({
            mixins: [i.gf],
            pageProperties: c.dM,
            pageNumber: 1,
            data: {
                maxSelectNum: 3,
                isSelected: false,
                selectItems: [],
                selectMap: {},
                searchValue: '',
                activityList: [],
                hasMore: true,
                loading: false
            },
            onLoad() {
                var that = this;
                this.collectionActivityNo = this.$query.collection_activity_no;
                this.getLimitSelectNum();
                this.$eventChannel.on(102, function (e) {
                    var { activityList: a = [] } = void 0 === e ? {} : e;
                    a.length
                        ? a.every((t) => t.createdAt)
                            ? that.setData({
                                  isSelected: true,
                                  selectItems: (0, i.dB)(a)
                              })
                            : that.collectionActivityNo &&
                              (that.setData({
                                  isSelected: true
                              }),
                              that.loadSelectedActivityList())
                        : that.reloadActivityList();
                });
            },
            loadSelectedActivityList: (0, i._)(function () {
                var that = this;
                (0, i.i)({
                    title: '加载中...',
                    mask: true
                });
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, l.q),
                                {},
                                {
                                    data: {
                                        collection_activity_no: that.collectionActivityNo
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (t) {
                        var a = (0, i.k)(t || {}, 'result.showActivityFeedsList') || [];
                        that.setData({
                            selectItems: a.map(that.formatActivity)
                        });
                        (0, i.j)();
                    }
                );
            }),
            handleSelectItemTopSet(t) {
                var { index: e } = (0, i.g)(t);
                var { selectItems: a } = this;
                a.unshift(a.splice(e, 1)[0]);
                this.setData({
                    selectItems: a
                });
                this.$eventChannel.emit(103, {
                    activityList: (0, i.dB)(this.selectItems)
                });
            },
            showDeleteModal(t) {
                var { index: e } = (0, i.g)(t);
                this.$showModal({
                    title: '是否确认删除？',
                    content: '若删除当前选择的团购，团详情页面相应的更多团购展示也会被删除',
                    cancelText: '确认',
                    confirmText: '再想想'
                }).then((t) => {
                    if (t.cancel) {
                        var { selectItems: a } = this;
                        a.splice(e, 1);
                        this.setData({
                            selectItems: a
                        });
                        this.$eventChannel.emit(103, {
                            activityList: (0, i.dB)(this.selectItems)
                        });
                    }
                });
            },
            gotoReselect() {
                var { maxSelectNum: t, selectItems: e } = this;
                e.length >= t
                    ? (0, i.h)({
                          title: '最多可选择' + t + '个团购',
                          icon: 'none'
                      })
                    : this.setData({
                          isSelected: false,
                          selectMap: e.reduce((t, e) => ((t[e.activityNo] = true), t), {})
                      });
            },
            handleSearch(t) {
                var { value: e = '' } = (0, i.g)(t);
                if (this.searchValue !== e) {
                    this.reloadActivityList(e);
                }
            },
            reloadActivityList(t) {
                if (void 0 === t) {
                    t = '';
                }
                this.pageNumber = 1;
                this.setData({
                    isSelected: false,
                    hasMore: true,
                    searchValue: t
                });
                this.loadActivityList();
            },
            loadActivityList: (0, i._)(function () {
                var that = this;
                var { hasMore: a, loading: s, activityList: c = [], selectItems: l = [], selectMap: r = {}, searchValue: n = '' } = that;
                if (a && !s) {
                    that.setData({
                        loading: true
                    });
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, o),
                                    {},
                                    {
                                        data: {
                                            pageNumber: that.pageNumber,
                                            pageSize: 20,
                                            keyword: n
                                        }
                                    }
                                )
                            )
                            .catch(i.e),
                        function (t) {
                            var a = (0, i.k)(t || {}, 'result.activityFeeds') || [];
                            if (that.collectionActivityNo) {
                                a = a.filter((t) => t.activityNo !== that.collectionActivityNo);
                            }
                            var s = a.map(that.formatActivity);
                            s.forEach((t) => {
                                if (l.find((e) => e.activityNo === t.activityNo)) {
                                    r[t.activityNo] = true;
                                }
                            });
                            that.setData({
                                activityList: (1 === that.pageNumber ? [] : c).concat(s),
                                hasMore: !!a.length,
                                loading: false,
                                selectMap: r
                            });
                            if (a.length) {
                                that.pageNumber++;
                            }
                        }
                    );
                }
            }),
            handleActivityItemSelect(t) {
                var { activity: e } = (0, i.g)(t);
                var { activityNo: a } = e;
                var { selectMap: s, maxSelectNum: c, selectItems: l } = this;
                if (s[a]) {
                    delete s[a];
                } else {
                    if (l.length >= c) {
                        return void (0, i.h)({
                            title: '最多可选择' + c + '个团购',
                            icon: 'none'
                        });
                    }
                    s[a] = true;
                }
                var o = l.findIndex((t) => t.activityNo === a);
                s[a] && o < 0 ? l.push(e) : !s[a] && o >= 0 && l.splice(o, 1);
                this.setData({
                    selectMap: s,
                    selectItems: l
                });
            },
            gotoSeeGuide() {
                (0, i.eC)({
                    path: s.h.activityLeadGuide
                });
            },
            handleSave() {
                var { selectItems: t } = this;
                t.length
                    ? (this.$eventChannel.emit(103, {
                          activityList: (0, i.dB)(this.selectItems)
                      }),
                      (0, i.dy)())
                    : (0, i.h)({
                          title: '请先选择团购',
                          icon: 'none'
                      });
            },
            formatActivity(t) {
                if (void 0 === t) {
                    t = {};
                }
                var { goodsMaxPrice: e, goodsMinPrice: a, activityStatus: s } = t;
                var c = [i.N.price(a, 100), i.N.price(e, 100)];
                var { text: l = '', class: o = '' } = r[s] || {};
                t.goodsPriceRange = e === a ? c[0] : c.join('-');
                t.createTimeStr = (0, i.hc)(t.createdAt);
                t.statusText = l;
                t.statusClass = o;
                return t;
            },
            getLimitSelectNum: (0, i._)(function () {
                var that = this;
                return (0, i.f)((0, i.bg)().getConfig(), function (e) {
                    var a = (0, i.k)(e || {}, 'activityFeedsMaxNum.value') || 3;
                    that.setData({
                        maxSelectNum: a
                    });
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/setLeadActivity/setLeadActivity.js'
    }
);
require('./packageCreate/pages/setLeadActivity/setLeadActivity.js');
