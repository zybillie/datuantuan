$gwx7_XC_94 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_94 || [];
        function gz$gwx7_XC_94_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '搜索']);
                Z([3, 'handleSearch']);
                Z([3, 'epl']);
                Z([3, 'bys']);
                Z([3, '搜索微信昵称/备注']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'realSearchText']]);
                Z([[6], [[7], [3, 'followerList']], [3, 'length']]);
                Z([a, [3, 'gn8 __'], [[7], [3, 'newbieMaskTargetClass']]]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'followerList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 200]);
                Z([[7], [3, 'followerList']]);
                Z([3, 'userNo']);
                Z([3, 'follower-item-container']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'goToMemberPortrait']);
                Z([[7], [3, 'curUserNo']]);
                Z([3, '3433078']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'sortType']]);
                Z([1, 138]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'followerList']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ]
                ]);
                Z([3, '暂无数据']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_94 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_94 = true;
        var x = ['./packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_94_1();
            var eJQC = _n('r');
            _rz(z, eJQC, 'style', 0, e, s, gg);
            var xMQC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eJQC, xMQC);
            var oNQC = _mz(
                z,
                'eg',
                ['focus', -1, 'onBlurSearch', -1, 'bind:onSearch', 2, 'exClsSearchAreaClass', 1, 'exClsSearchClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5],
                [],
                e,
                s,
                gg
            );
            _(eJQC, oNQC);
            var bKQC = _v();
            _(eJQC, bKQC);
            if (_oz(z, 8, e, s, gg)) {
                bKQC.wxVkey = 1;
                var fOQC = _n('v');
                _rz(z, fOQC, 'class', 9, e, s, gg);
                var cPQC = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loadMoreError', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var hQQC = _v();
                _(cPQC, hQQC);
                var oRQC = function (oTQC, cSQC, lUQC, gg) {
                    var tWQC = _n('v');
                    _rz(z, tWQC, 'class', 17, oTQC, cSQC, gg);
                    var eXQC = _v();
                    _(tWQC, eXQC);
                    if (_oz(z, 18, oTQC, cSQC, gg)) {
                        eXQC.wxVkey = 1;
                    }
                    var bYQC = _mz(z, 'mt', ['bind:handleItemClick', 19, 'curUserNo', 1, 'data-log', 2, 'index', 3, 'item', 4, 'sortType', 5], [], oTQC, cSQC, gg);
                    _(tWQC, bYQC);
                    eXQC.wxXCkey = 1;
                    _(lUQC, tWQC);
                    return lUQC;
                };
                hQQC.wxXCkey = 4;
                _2z(z, 15, oRQC, e, s, gg, hQQC, 'item', 'index', 'userNo');
                _(fOQC, cPQC);
                var oZQC = _n('t');
                _rz(z, oZQC, 'deltaHeight', 25, e, s, gg);
                _(fOQC, oZQC);
                _(bKQC, fOQC);
            }
            var oLQC = _v();
            _(eJQC, oLQC);
            if (_oz(z, 26, e, s, gg)) {
                oLQC.wxVkey = 1;
                var x1QC = _n('bw');
                _rz(z, x1QC, 'hintText', 27, e, s, gg);
                _(oLQC, x1QC);
            }
            var o2QC = _n('an');
            _rz(z, o2QC, 'id', 28, e, s, gg);
            _(eJQC, o2QC);
            bKQC.wxXCkey = 1;
            bKQC.wxXCkey = 3;
            oLQC.wxXCkey = 1;
            oLQC.wxXCkey = 3;
            _(r, eJQC);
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
                g = '$gwx7_XC_94';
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
    $gwx7_XC_94();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml'] = [$gwx7_XC_94, './packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml'];
} else {
    __wxAppCode__['packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml'] = $gwx7_XC_94('./packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml');
}
__wxRoute = 'packageToB/pages/myGroupMemberSearch/myGroupMemberSearch';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.js';
define(
    'packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.js',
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
        var r = require('../../../@babel/runtime/a');
        var t = require('../../../c');
        var a = require('../../$/a5');
        var o = require('../../c');
        var { navBarHeight: s } = (0, t.H)();
        (0, a.p)({
            pageProperties: o.bJ,
            mixins: [t.hm, t.h9, t.hh],
            data: {
                userInfo: {
                    userNo: ''
                },
                navBarHeight: s,
                followerList: [],
                hasMore: true,
                curFollowerInfo: {},
                newbieMaskTargetClass: 'newbie-mask-target-class',
                realSearchText: ''
            },
            onUnload() {
                if (this.cancelAdminPermEditSave) {
                    this.cancelAdminPermEditSave();
                }
            },
            onShow() {
                if (this.hasLoad) {
                    this.queryGroupDetail();
                }
            },
            loadFirstPage: (0, t._)(function (e) {
                var that = this;
                that.hasLoad = true;
                var { realSearchText: a } = that;
                that.$showLoading({
                    title: '加载中'
                });
                var o = that.getUserFollowWithSortModel();
                o.reset();
                o.updateRequestParams({
                    data: {
                        pageSize: e || 10,
                        searchKeyWord: a || ''
                    }
                });
                that.setData({
                    loading: true,
                    loadMoreError: false
                });
                return (0, t.f)(
                    o
                        .getNextPage()
                        .then((e) => {
                            var { abort: t, list: a, hasMore: o } = e;
                            t ||
                                (uni.pageScrollTo({
                                    scrollTop: 0
                                }),
                                that.setData({
                                    followerList: a,
                                    hasMore: o,
                                    loading: false
                                }));
                        })
                        .catch(() => {
                            that.setData({
                                hasMore: false,
                                loading: false,
                                loadMoreError: true
                            });
                        }),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            getAdminFollowListModel() {
                this.adminFollowListModel || (this.adminFollowListModel = new o.bF());
                return this.adminFollowListModel;
            },
            loadAdminList: (0, t._)(function (e) {
                var that = this;
                var { realSearchText: a, followerList: o } = that;
                var s = that.getAdminFollowListModel();
                if (e) {
                    s.reset();
                    s.updateRequestParams({
                        data: {
                            searchKeyWord: a || ''
                        }
                    });
                }
                that.setData({
                    loading: true,
                    loadMoreError: false
                });
                s.getNextPage()
                    .then((t) => {
                        var { abort: a, hasMore: s, list: i, pageNumber: l } = t;
                        a ||
                            (that.setData({
                                followerList: 1 === l ? i : o.concat(i),
                                hasMore: s,
                                loading: false
                            }),
                            i.length > 0 &&
                                e &&
                                uni.pageScrollTo({
                                    scrollTop: 0
                                }));
                    })
                    .catch(() => {
                        that.setData({
                            hasMore: false,
                            loading: false,
                            loadMoreError: true
                        });
                    });
                return (0, t.f)();
            }),
            getUserFollowWithSortModel() {
                this.userFollowWithSortModel || (this.userFollowWithSortModel = new o.bG());
                return this.userFollowWithSortModel;
            },
            loadMore() {
                var { followerList: e = [], loadMoreError: r } = this;
                if (r) {
                    this.setData({
                        loadMoreError: false
                    });
                }
                return this.getUserFollowWithSortModel()
                    .getNextPage()
                    .then((r) => {
                        var { pageNumber: t, abort: a, list: o, hasMore: s } = r;
                        a ||
                            this.setData({
                                followerList: 1 === t ? o : e.concat(o),
                                hasMore: s
                            });
                    })
                    .catch(() => {
                        this.setData({
                            hasMore: false,
                            loadMoreError: true
                        });
                    });
            },
            handleSearch(e) {
                this.$click({
                    page_el_sn: 3497102
                });
                var { value: r } = e.detail || {};
                this.setData({
                    realSearchText: r
                });
                this.loadFirstPage();
            },
            gotoSetPerm(e) {
                if (this.$getCurrentProxyUserNo()) {
                    (0, t.h)({
                        title: '无权限',
                        icon: 'none'
                    });
                } else {
                    var { index: a, item: o } = (0, t.g)(e);
                    var { userNo: s } = o;
                    if (this.cancelAdminPermEditSave) {
                        this.cancelAdminPermEditSave();
                    }
                    this.cancelAdminPermEditSave = t.J.listenOnce(186, (e) => {
                        var { permissionMap: t = {} } = e;
                        var o = this.followerList[a];
                        o.permissionVolist = Object.keys(t).map((e) => t[e]);
                        this.setData(r({}, 'followerList[' + a + ']', o));
                    });
                    this.selectUserNo = s;
                    (0, t.O)({
                        url: t.L.setAdminPerm,
                        params: {
                            user_no: s
                        }
                    });
                }
            },
            goToMemberPortrait(e) {
                var { item: r } = (0, t.g)(e);
                this.standardLogClick(e);
                if (r && r.userNo) {
                    this.selectUserNo = r.userNo;
                    (0, t.O)({
                        url: t.L.memberPortrait,
                        params: {
                            follower_user_no: r.userNo
                        }
                    });
                }
            },
            queryGroupDetail: (0, t._)(function () {
                var that = this;
                if (that.selectUserNo) {
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, o.bI),
                                    {},
                                    {
                                        data: {
                                            userNo: that.selectUserNo
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (t) {
                            if (t && t.result) {
                                var { followerList: o } = that;
                                var { followerInfo: s } = t.result;
                                var { fromRemark: i, userNo: l } = s;
                                delete s.avatar;
                                delete s.nickName;
                                var n = o.findIndex((e) => e.userNo === l);
                                if (n < 0) {
                                    return;
                                }
                                var h = o[n] || {};
                                that.setData(
                                    r(
                                        {},
                                        'followerList[' + n + ']',
                                        e(
                                            e(e({}, h), s),
                                            {},
                                            {
                                                remark: i
                                            }
                                        )
                                    )
                                );
                            }
                        }
                    );
                }
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.js'
    }
);
require('./packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.js');
