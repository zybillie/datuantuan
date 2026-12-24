$gwx7_XC_60 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_60 || [];
        function gz$gwx7_XC_60_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [3, '选择'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isTopicActivity']],
                        [1, '专题团'],
                        [1, '团购']
                    ]
                ]);
                Z([3, 'b51']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx;']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isTopicActivity']]
                ]);
                Z([3, 'handleSearchActivity']);
                Z([3, 'bys']);
                Z([3, '搜索团购标题']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchKeyword']]);
                Z([[7], [3, 'isHelpSellAct']]);
                Z([[6], [[7], [3, 'activityFeeds']], [3, 'length']]);
                Z([3, 'loadFeeds']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '没有更多了~']);
                Z([1, 500]);
                Z([[7], [3, 'activityFeeds']]);
                Z([3, 'index']);
                Z([3, 'handleSelectActivity']);
                Z([
                    a,
                    [3, 'tr '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isTopicActivity']],
                        [1, 'gk8'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'item']], [3, 'imageUrlList']],
                            [
                                [2, '>'],
                                [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                                [1, 0]
                            ]
                        ],
                        [1, 'gk9'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'isTopicActivity']]);
                Z([3, 'navToTopic']);
                Z([3, 'cml']);
                Z(z[21]);
                Z([[7], [3, 'item']]);
                Z([3, 'small']);
                Z([3, 'picIndex']);
                Z([3, 'picItem']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPicList']]);
                Z(z[28]);
                Z([3, 'a0i']);
                Z([3, 'aco']);
                Z([[6], [[7], [3, 'picItem']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'picItem']], [3, 'type']],
                        [[6], [[7], [3, 'FEEDS_IMG_DISPLAY_TYPE']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'picItem']], [3, 'picUrl']]
                ]);
                Z([3, 'ea']);
                Z([[7], [3, 'ICON_PLAY']]);
                Z([3, 'tt']);
                Z(z[9]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isTopicActivity']],
                    [1, '暂无专题团'],
                    [1, '暂无团购']
                ]);
                Z([3, 'goods']);
                Z(z[11]);
                Z([3, '164']);
                Z(z[11]);
                Z([3, 'ha']);
                Z([[7], [3, 'showOneOnlyHint']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_60 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_60 = true;
        var x = ['./packageToB/pages/crmSelectActivity/crmSelectActivity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_60_1();
            var cCEC = _n('r');
            _rz(z, cCEC, 'style', 0, e, s, gg);
            var tGEC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cCEC, tGEC);
            var eHEC = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var bIEC = _v();
            _(eHEC, bIEC);
            if (_oz(z, 4, e, s, gg)) {
                bIEC.wxVkey = 1;
                var xKEC = _mz(z, 'eg', ['bindonSearch', 5, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(bIEC, xKEC);
            }
            var oJEC = _v();
            _(eHEC, oJEC);
            if (_oz(z, 10, e, s, gg)) {
                oJEC.wxVkey = 1;
            }
            bIEC.wxXCkey = 1;
            bIEC.wxXCkey = 3;
            oJEC.wxXCkey = 1;
            _(cCEC, eHEC);
            var oDEC = _v();
            _(cCEC, oDEC);
            if (_oz(z, 11, e, s, gg)) {
                oDEC.wxVkey = 1;
                var oLEC = _mz(z, 's', ['bindloadMore', 12, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var fMEC = _v();
                _(oLEC, fMEC);
                var cNEC = function (oPEC, hOEC, cQEC, gg) {
                    var lSEC = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-index', 2], [], oPEC, hOEC, gg);
                    var aTEC = _v();
                    _(lSEC, aTEC);
                    if (_oz(z, 22, oPEC, hOEC, gg)) {
                        aTEC.wxVkey = 1;
                        var tUEC = _mz(z, 'v', ['catchtap', 23, 'class', 1, 'data-index', 2], [], oPEC, hOEC, gg);
                        var eVEC = _mz(z, 'ny', ['item', 26, 'size', 1], [], oPEC, hOEC, gg);
                        _(tUEC, eVEC);
                        _(aTEC, tUEC);
                    } else {
                        aTEC.wxVkey = 2;
                        var bWEC = _v();
                        _(aTEC, bWEC);
                        var oXEC = function (oZEC, xYEC, f1EC, gg) {
                            var h3EC = _n('v');
                            _rz(z, h3EC, 'class', 32, oZEC, xYEC, gg);
                            var c5EC = _mz(z, 'g', ['externalClass', 33, 'src', 1], [], oZEC, xYEC, gg);
                            _(h3EC, c5EC);
                            var o4EC = _v();
                            _(h3EC, o4EC);
                            if (_oz(z, 35, oZEC, xYEC, gg)) {
                                o4EC.wxVkey = 1;
                                var o6EC = _mz(z, 'g', ['externalClass', 36, 'src', 1], [], oZEC, xYEC, gg);
                                _(o4EC, o6EC);
                            }
                            o4EC.wxXCkey = 1;
                            o4EC.wxXCkey = 3;
                            _(f1EC, h3EC);
                            return f1EC;
                        };
                        bWEC.wxXCkey = 4;
                        _2z(z, 30, oXEC, oPEC, hOEC, gg, bWEC, 'picItem', 'picIndex', 'picIndex');
                    }
                    aTEC.wxXCkey = 1;
                    aTEC.wxXCkey = 3;
                    aTEC.wxXCkey = 3;
                    _(cQEC, lSEC);
                    return cQEC;
                };
                fMEC.wxXCkey = 4;
                _2z(z, 17, cNEC, e, s, gg, fMEC, 'item', 'index', 'index');
                _(oDEC, oLEC);
            } else {
                oDEC.wxVkey = 2;
                var l7EC = _n('v');
                _rz(z, l7EC, 'class', 38, e, s, gg);
                var a8EC = _v();
                _(l7EC, a8EC);
                if (_oz(z, 39, e, s, gg)) {
                    a8EC.wxVkey = 1;
                    var t9EC = _mz(z, 'bw', ['hintText', 40, 'type', 1], [], e, s, gg);
                    _(a8EC, t9EC);
                } else {
                    a8EC.wxVkey = 2;
                    var e0EC = _mz(z, 'bw', ['hintText', 42, 'type', 1], [], e, s, gg);
                    _(a8EC, e0EC);
                }
                a8EC.wxXCkey = 1;
                a8EC.wxXCkey = 3;
                a8EC.wxXCkey = 3;
                _(oDEC, l7EC);
            }
            var lEEC = _v();
            _(cCEC, lEEC);
            if (_oz(z, 44, e, s, gg)) {
                lEEC.wxVkey = 1;
                var bAFC = _n('t');
                _rz(z, bAFC, 'deltaHeight', 45, e, s, gg);
                _(lEEC, bAFC);
            }
            var aFEC = _v();
            _(cCEC, aFEC);
            if (_oz(z, 46, e, s, gg)) {
                aFEC.wxVkey = 1;
                var oBFC = _n('v');
                _rz(z, oBFC, 'class', 47, e, s, gg);
                var xCFC = _v();
                _(oBFC, xCFC);
                if (_oz(z, 48, e, s, gg)) {
                    xCFC.wxVkey = 1;
                }
                var oDFC = _n('t');
                _(oBFC, oDFC);
                xCFC.wxXCkey = 1;
                _(aFEC, oBFC);
            }
            oDEC.wxXCkey = 1;
            oDEC.wxXCkey = 3;
            oDEC.wxXCkey = 3;
            lEEC.wxXCkey = 1;
            lEEC.wxXCkey = 3;
            aFEC.wxXCkey = 1;
            aFEC.wxXCkey = 3;
            _(r, cCEC);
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
                g = '$gwx7_XC_60';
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
    $gwx7_XC_60();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/crmSelectActivity/crmSelectActivity.wxml'] = [$gwx7_XC_60, './packageToB/pages/crmSelectActivity/crmSelectActivity.wxml'];
} else {
    __wxAppCode__['packageToB/pages/crmSelectActivity/crmSelectActivity.wxml'] = $gwx7_XC_60('./packageToB/pages/crmSelectActivity/crmSelectActivity.wxml');
}
__wxRoute = 'packageToB/pages/crmSelectActivity/crmSelectActivity';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/crmSelectActivity/crmSelectActivity.js';
define(
    'packageToB/pages/crmSelectActivity/crmSelectActivity.js',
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
        var i = require('../../../c');
        var a = require('../../$/a5');
        var s = require('../../c');
        class c extends i.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_group/activity_topic/query_topic_list',
                            auth: false,
                            $e: true,
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    pageSize: 10,
                    key: 'activityTopicNo',
                    name: 'TopicActListModel'
                });
            }
            formatList(t) {
                return t.activityTopicVolist.map((t) =>
                    e(
                        e({}, t),
                        {},
                        {
                            fmtUpdatedAt: (0, i.ao)(t.updatedAt || 0),
                            activityNo: t.activityTopicNo
                        }
                    )
                );
            }
        }
        class o extends i.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_group/activity_feeds/query_for_allowed_show_in_group',
                            auth: false,
                            $e: true,
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    pageSize: 5,
                    key: 'activityNo',
                    name: 'AllowedShowInGroupModel'
                });
                this.activityNoList = [];
            }
            formatList(t) {
                return (t.activityFeeds || []).map((t) =>
                    e(
                        e({}, (0, i.fX)(t)),
                        {},
                        {
                            createTime: i.N.formatTime(t.createdAt, 'MM月dd日')
                        }
                    )
                );
            }
        }
        class r extends i.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gateway/crm/query/feeds/activity',
                            auth: false,
                            $e: true,
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    pageNumberKey: 'page',
                    pageSizeKey: 'size',
                    pageSize: 10,
                    key: 'activityNo',
                    name: 'HelpSellActListModel'
                });
            }
            formatList(t) {
                return (t.activityBaseFeedsList || []).map((t) =>
                    e(
                        e({}, (0, i.fX)(t)),
                        {},
                        {
                            createTime: i.N.formatTime(t.createdAt, 'MM月dd日')
                        }
                    )
                );
            }
        }
        (0, a.p)({
            pageProperties: s.ay,
            mixins: [i.gf],
            data: {
                FEEDS_IMG_DISPLAY_TYPE: i.a0,
                ACTIVITY_STATUS: i.M,
                ACTIVITY_STATUS_MAP: t(t(t({}, i.M.NOT_STARTED, '未开始'), i.M.DOING, '正在跟团中'), i.M.STOPPED, '已结束'),
                ICON_PLAY: (0, i.u)('wx/3138'),
                searchKeyword: '',
                loading: false,
                hasMore: true,
                activityFeeds: [],
                activityNoList: [],
                showOneOnlyHint: false,
                activeCount: 0,
                isTopicActivity: false,
                tabList: [
                    {
                        name: '全部',
                        value: 0
                    },
                    {
                        name: '高转化率',
                        value: 2
                    },
                    {
                        name: '今日上新',
                        value: 1
                    }
                ],
                tabKey: 0,
                isHelpSellAct: false,
                canCancel: false
            },
            onSelect: null,
            onLoad() {
                this.$eventChannel.once(263, (t) => {
                    var {
                        activityNoList: e = [],
                        isTopicActivity: i = false,
                        ListModel: a,
                        showOneOnlyHint: s = false,
                        isHelpSellAct: c = false,
                        canCancel: o = false,
                        onSelect: r
                    } = t;
                    this.setData({
                        activityNoList: e,
                        showOneOnlyHint: s,
                        isTopicActivity: i,
                        isHelpSellAct: c,
                        canCancel: o
                    });
                    if (a) {
                        this.listModel = new a();
                    }
                    if (r) {
                        this.onSelect = r;
                    }
                });
                this.loadFeedsFirstPage();
            },
            onUnload() {
                this.$eventChannel.cancel(264);
            },
            loadFeedsFirstPage: (0, i._)(function () {
                var that = this;
                that.getModel().then((e) => {
                    var { isHelpSellAct: i, searchKeyword: a, tabKey: s } = that;
                    var c = {
                        keyword: a || null
                    };
                    if (i) {
                        c = {
                            keyWord: a,
                            queryType: s
                        };
                    }
                    e.reset().updateRequestParams({
                        data: c
                    });
                    that.loadFeeds();
                });
                return (0, i.f)();
            }),
            getModel: (0, i._)(function () {
                var that = this;
                return (0, i.d)(
                    function () {
                        if (!that.listModel) {
                            var { searchKeyword: e, isTopicActivity: a, isHelpSellAct: s, tabKey: n } = that;
                            return (0, i.D)(function () {
                                if (a) {
                                    return (0, i.f)(that.h(), function (i) {
                                        var { userNo: a } = i;
                                        that.listModel = new c({
                                            data: {
                                                userNo: a,
                                                keyword: e || null
                                            }
                                        });
                                    });
                                }
                                that.listModel = s
                                    ? new r({
                                          data: {
                                              keyWord: e,
                                              queryType: n
                                          }
                                      })
                                    : new o({
                                          data: {
                                              keyword: e
                                          }
                                      });
                            });
                        }
                    },
                    function () {
                        return that.listModel;
                    }
                );
            }),
            loadFeeds: (0, i._)(function () {
                var that = this;
                that.setData({
                    loading: true
                });
                that.getModel().then((i) => {
                    i.getNextPage()
                        .then((i) => {
                            var { abort: a, isFirstPage: s, list: c, originList: o } = i;
                            if (!a) {
                                var { activityFeeds: r, activityNoList: n } = that;
                                var l = c.map((t) =>
                                    e(
                                        e({}, t),
                                        {},
                                        {
                                            isActive: n.includes(t.activityNo)
                                        }
                                    )
                                );
                                that.setData({
                                    hasMore: o.length,
                                    loading: false,
                                    activityFeeds: s ? l : r.concat(l)
                                });
                            }
                        })
                        .catch(() => {
                            that.setData({
                                loading: false
                            });
                        });
                });
                that.handleUpdateActiveCount();
                return (0, i.f)();
            }),
            handleSearchActivity(t) {
                var { value: e } = (0, i.g)(t);
                this.setData({
                    searchKeyword: e,
                    tabKey: 0
                });
                this.loadFeedsFirstPage();
            },
            changeTabType(t) {
                var { key: e } = (0, i.g)(t);
                this.setData({
                    tabKey: e
                });
                this.loadFeedsFirstPage();
            },
            handleSelectActivity(e) {
                var { index: a } = (0, i.g)(e);
                var { activityFeeds: s = [], canCancel: c } = this;
                s[a].isDisabled ||
                    (c && s[a].isActive
                        ? this.setData(t({}, 'activityFeeds[' + a + '].isActive', false))
                        : this.setData({
                              activityFeeds: s.map((t, e) => ((t.isActive = a === e), t))
                          }),
                    this.handleUpdateActiveCount());
            },
            navToTopic(t) {
                var { index: e } = (0, i.g)(t);
                var { activityTopicNo: a } = this.activityFeeds[e] || {};
                (0, i.O)({
                    url: i.L.topicActivity,
                    params: {
                        activityTopicNo: a
                    }
                });
            },
            handleUpdateActiveCount() {
                var { activityFeeds: t = [] } = this;
                this.setData({
                    activeCount: t.filter((t) => t.isActive).length
                });
            },
            handleConfirm() {
                var { activityFeeds: t = [], activeCount: e, isTopicActivity: a, canCancel: s } = this;
                if (e || s) {
                    var c = t.filter((t) => t.isActive);
                    if (this.onSelect) {
                        return this.onSelect(c);
                    }
                    this.$eventChannel.emit(264, {
                        activityList: c
                    });
                    setTimeout(() => {
                        (0, i.dy)();
                    }, 250);
                } else {
                    this.$showToast({
                        title: a ? '请先勾选专题团' : '请先勾选团购活动'
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/crmSelectActivity/crmSelectActivity.js'
    }
);
require('./packageToB/pages/crmSelectActivity/crmSelectActivity.js');
