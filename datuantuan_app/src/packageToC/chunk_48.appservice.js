$gwx14_XC_43 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_43 || [];
        function gz$gwx14_XC_43_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([a, [3, '共'], [[7], [3, 'followingCount']], [3, '个社群']]);
                Z([3, 'group-list-container']);
                Z([3, 'handleSearch']);
                Z([3, 'g5t']);
                Z([3, 'search-input']);
                Z([3, '输入社群名']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([[6], [[7], [3, 'groupList']], [3, 'length']]);
                Z([3, 'loadMoreGroup']);
                Z([3, 'f1a']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'groupList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 300]);
                Z([[7], [3, 'groupList']]);
                Z([3, 'index']);
                Z([3, 'handleItemClick']);
                Z([
                    a,
                    [3, 'g3g '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isTop']],
                        [1, 'c51'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([
                    a,
                    [3, 'a48 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isLiveShowNow']],
                        [1, 'g3h'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'isLiveShowNow']]);
                Z([3, 'position: absolute;']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'a49']);
                Z([3, 'g3i']);
                Z([3, 'g3j']);
                Z([[6], [[7], [3, 'item']], [3, 'isEnterpriseTagUser']]);
                Z([3, 'wx/297a']);
                Z([3, 'adj']);
                Z([[6], [[7], [3, 'item']], [3, 'vipTagBg']]);
                Z([3, 'heightFix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [[6], [[7], [3, 'item']], [3, 'vipTagBg']]]]);
                Z([3, 'ado']);
                Z([3, 'g5u']);
                Z(z[21]);
                Z([
                    [2, '>='],
                    [[6], [[7], [3, 'item']], [3, 'followerCount']],
                    [1, 0]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'self']]
                ]);
                Z(z[39]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'groupList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([3, 'Z3']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'chooseMaskVisible']]);
                Z([3, '_wxModal']);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_43 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_43 = true;
        var x = ['./packageToC/pages/myJoinGroup/myJoinGroup.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_43_1();
            var aF8B = _n('r');
            _rz(z, aF8B, 'style', 0, e, s, gg);
            var eH8B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aF8B, eH8B);
            var bI8B = _n('v');
            _rz(z, bI8B, 'class', 2, e, s, gg);
            var xK8B = _mz(z, 'eg', ['bind:onSearch', 3, 'exClsSearchClass', 1, 'inputClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
            _(bI8B, xK8B);
            var oJ8B = _v();
            _(bI8B, oJ8B);
            if (_oz(z, 9, e, s, gg)) {
                oJ8B.wxVkey = 1;
                var oL8B = _mz(
                    z,
                    's',
                    ['bind:loadMore', 10, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5, 'rootMargin', 6],
                    [],
                    e,
                    s,
                    gg
                );
                var fM8B = _v();
                _(oL8B, fM8B);
                var cN8B = function (oP8B, hO8B, cQ8B, gg) {
                    var lS8B = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-item', 2], [], oP8B, hO8B, gg);
                    var eV8B = _n('v');
                    _rz(z, eV8B, 'class', 22, oP8B, hO8B, gg);
                    var bW8B = _v();
                    _(eV8B, bW8B);
                    if (_oz(z, 23, oP8B, hO8B, gg)) {
                        bW8B.wxVkey = 1;
                        var oX8B = _n('bs');
                        _rz(z, oX8B, 'style', 24, oP8B, hO8B, gg);
                        _(bW8B, oX8B);
                    }
                    var xY8B = _mz(z, 'a', ['src', 25, 'vClass', 1], [], oP8B, hO8B, gg);
                    _(eV8B, xY8B);
                    bW8B.wxXCkey = 1;
                    bW8B.wxXCkey = 3;
                    _(lS8B, eV8B);
                    var oZ8B = _n('v');
                    _rz(z, oZ8B, 'class', 27, oP8B, hO8B, gg);
                    var c28B = _n('v');
                    _rz(z, c28B, 'class', 28, oP8B, hO8B, gg);
                    var h38B = _v();
                    _(c28B, h38B);
                    if (_oz(z, 29, oP8B, hO8B, gg)) {
                        h38B.wxVkey = 1;
                        var c58B = _mz(z, 'a', ['src', 30, 'vClass', 1], [], oP8B, hO8B, gg);
                        _(h38B, c58B);
                    }
                    var o48B = _v();
                    _(c28B, o48B);
                    if (_oz(z, 32, oP8B, hO8B, gg)) {
                        o48B.wxVkey = 1;
                        var o68B = _mz(z, 'a', ['mode', 33, 'src', 1, 'vClass', 2], [], oP8B, hO8B, gg);
                        _(o48B, o68B);
                    }
                    var l78B = _mz(z, 'cp', ['externalClass', 36, 'organizer', 1], [], oP8B, hO8B, gg);
                    _(c28B, l78B);
                    h38B.wxXCkey = 1;
                    h38B.wxXCkey = 3;
                    o48B.wxXCkey = 1;
                    o48B.wxXCkey = 3;
                    _(oZ8B, c28B);
                    var f18B = _v();
                    _(oZ8B, f18B);
                    if (_oz(z, 38, oP8B, hO8B, gg)) {
                        f18B.wxVkey = 1;
                    }
                    f18B.wxXCkey = 1;
                    _(lS8B, oZ8B);
                    var aT8B = _v();
                    _(lS8B, aT8B);
                    if (_oz(z, 39, oP8B, hO8B, gg)) {
                        aT8B.wxVkey = 1;
                    }
                    var tU8B = _v();
                    _(lS8B, tU8B);
                    if (_oz(z, 40, oP8B, hO8B, gg)) {
                        tU8B.wxVkey = 1;
                    }
                    aT8B.wxXCkey = 1;
                    tU8B.wxXCkey = 1;
                    _(cQ8B, lS8B);
                    return cQ8B;
                };
                fM8B.wxXCkey = 4;
                _2z(z, 17, cN8B, e, s, gg, fM8B, 'item', 'index', 'index');
                _(oJ8B, oL8B);
            }
            oJ8B.wxXCkey = 1;
            oJ8B.wxXCkey = 3;
            _(aF8B, bI8B);
            var tG8B = _v();
            _(aF8B, tG8B);
            if (_oz(z, 41, e, s, gg)) {
                tG8B.wxVkey = 1;
                var a88B = _mz(z, 'bw', ['hintText', 42, 'type', 1], [], e, s, gg);
                _(tG8B, a88B);
            }
            var t98B = _n('t');
            _(aF8B, t98B);
            var e08B = _mz(z, 'd2', ['bind:cancel', 44, 'bind:chooseChange', 1, 'options', 2, 'show', 3], [], e, s, gg);
            _(aF8B, e08B);
            var bA9B = _n('an');
            _rz(z, bA9B, 'id', 48, e, s, gg);
            _(aF8B, bA9B);
            var oB9B = _mz(z, 'bp', ['bind:onSubscribeChange', 49, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(aF8B, oB9B);
            tG8B.wxXCkey = 1;
            tG8B.wxXCkey = 3;
            _(r, aF8B);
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
                g = '$gwx14_XC_43';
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
    $gwx14_XC_43();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/myJoinGroup/myJoinGroup.wxml'] = [$gwx14_XC_43, './packageToC/pages/myJoinGroup/myJoinGroup.wxml'];
} else {
    __wxAppCode__['packageToC/pages/myJoinGroup/myJoinGroup.wxml'] = $gwx14_XC_43('./packageToC/pages/myJoinGroup/myJoinGroup.wxml');
}
__wxRoute = 'packageToC/pages/myJoinGroup/myJoinGroup';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/myJoinGroup/myJoinGroup.js';
define(
    'packageToC/pages/myJoinGroup/myJoinGroup.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var s = require('../../../c');
        var i = require('../../$/fb');
        var o = require('../../$/r');
        var a = require('../../c');
        function r(e) {
            if (void 0 === e) {
                e = {};
            }
            return s.b
                .call(
                    this,
                    t(
                        t(
                            {
                                url: '/api/ktt_gateway/user/info/home_page'
                            },
                            e
                        ),
                        {},
                        {
                            $c: true,
                            $s: true,
                            $e: true,
                            logFilter: s.jO
                        }
                    )
                )
                .then(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    return e.result;
                });
        }
        var { navBarHeight: n } = (0, s.H)();
        var u = (e) => {
            var { vipLevel: i, followerCount: o } = e;
            return t(
                t({}, e),
                {},
                {
                    self: (0, s.cf)(e.userNo),
                    isSub: !!e.subscribed,
                    vipTagBg: (0, s.h4)(i),
                    followerCountStr: o >= 1000000 ? '10万+' : (0, s.fJ)(o)
                }
            );
        };
        (0, s.f_)({
            behaviors: [
                (0, s.bI)({
                    mapState: {
                        lockSubStatusVal: s.gX
                    }
                }),
                o.m,
                s.dF,
                s.jP
            ],
            noNeedProxy: true,
            pageProperties: a.a2,
            data: {
                SUBSCRIBE_STATUS: s.cl,
                navBarHeight: n,
                chooseMaskVisible: false,
                selectGroup: null,
                selectIndex: 0,
                groupList: [],
                isLoading: false,
                hasMore: true,
                searchValue: '',
                followingCount: 0,
                operateList: [],
                $gray: {
                    locationSubscribeMessage: false
                }
            },
            initProperties: {
                noNeedProxy: true,
                pageNumber: 1,
                isFetching: false,
                listHelper: null,
                followComponent: null
            },
            methods: {
                onSignIn() {
                    var { following_count: e = 0 } = this.$query;
                    this.s({
                        followingCount: e
                    });
                    this.getSubscribeInfo();
                    this.initData();
                    this.updateUserInfo();
                },
                onShow() {
                    if (this.hasShow) {
                        this.ax();
                    }
                },
                onUnload() {
                    this.listHelper = null;
                },
                initData() {
                    this.pageNumber = 1;
                    this.listHelper
                        ? this.listHelper.reset()
                        : (this.listHelper = new s.ap({
                              uniqueKey: 'userNo'
                          }));
                    this.loadMoreGroup();
                },
                updateUserInfo: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(r.call(that).catch(s.e), function (t) {
                        var { followingCount: s = 0 } = t || {};
                        that.s({
                            followingCount: s
                        });
                    });
                }),
                Jo(e) {
                    var { groupList: t } = this;
                    var s = e.currentTarget.dataset.index;
                    var i = t[s] || {};
                    var o = ['退出社群'];
                    i.isTop ? o.unshift('取消置顶') : o.unshift('置顶该团长');
                    i.banActivity ? o.push('看TA的团') : o.push('不看TA的团');
                    this.s({
                        chooseMaskVisible: true,
                        selectGroup: i,
                        selectIndex: s,
                        operateList: o
                    });
                },
                onChooseChange(e) {
                    var { type: t } = e.detail;
                    var { selectGroup: s, selectIndex: i } = this;
                    switch ((this.Z3(), t)) {
                        case '退出社群':
                            this.Z4();
                            break;
                        case '置顶该团长':
                            this.handleSetTop(true);
                            break;
                        case '取消置顶':
                            this.handleSetTop(false);
                            break;
                        case '看TA的团':
                            this._ao(null == s ? void 0 : s.userNo, 0, i);
                            break;
                        case '不看TA的团':
                            this._ao(null == s ? void 0 : s.userNo, 1, i);
                    }
                },
                _overWriteHandleAfterBlackGroup: function () {
                    var { selectIndex: t, selectGroup: i } = this;
                    this.s(e(e({}, 'groupList[' + t + '].banActivity', !(null == i ? void 0 : i.banActivity)), 'chooseMaskVisible', false));
                    s.J.trigger(305);
                },
                Z3() {
                    this.s({
                        chooseMaskVisible: false
                    });
                },
                Z4: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(
                        that.$showModal({
                            title: '确认退出该社群吗？',
                            content: '退出后该团长将不在列表中显示，您将无法继续享受团长的优质好货',
                            cancelText: '再想想',
                            confirmText: '确认'
                        }),
                        function (t) {
                            if (t.confirm) {
                                var { selectGroup: i } = that;
                                var { groupList: o } = that;
                                return (0, s.d)(
                                    function () {
                                        if (i && i.userNo) {
                                            return (0, s.f)(
                                                (0, a.a3)({
                                                    data: {
                                                        toUserNo: i.userNo
                                                    }
                                                }),
                                                function (t) {
                                                    if (t && t.success) {
                                                        o = o.filter((e) => e.userNo !== i.userNo);
                                                        that.updateUserInfo();
                                                    }
                                                }
                                            );
                                        }
                                    },
                                    function () {
                                        that.s({
                                            chooseMaskVisible: false,
                                            groupList: o,
                                            selectGroup: null
                                        });
                                    }
                                );
                            }
                        }
                    );
                }),
                Z5(e) {
                    var { index: t } = (0, s.g)(e);
                    var { groupList: i } = this;
                    var { userNo: o, isSub: a } = i[t];
                    this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
                    if (this.followComponent) {
                        this.followComponent.s({
                            userNo: o,
                            isFollow: a,
                            hasFollow: a
                        });
                        var r = this.followComponent.getSubscribeMsgComp();
                        if (r) {
                            r.s({
                                bizData: {
                                    groupUserNo: o
                                }
                            });
                        }
                        this.s({
                            selectIndex: t
                        });
                        this.followComponent.handleFollow();
                    }
                },
                handleItemClick(e) {
                    var t = e.currentTarget.dataset.item;
                    if (t && t.userNo) {
                        (0, s.O)({
                            url: s.L.captain,
                            params: {
                                user_no: t.userNo
                            }
                        });
                    }
                },
                onSubscribeChange(t) {
                    var { isFollow: i } = (0, s.g)(t);
                    var { selectIndex: o } = this;
                    this.s(e({}, 'groupList[' + o + '].isSub', i));
                },
                loadMoreGroup() {
                    if (!this.isFetching) {
                        this.isFetching = true;
                        this.s({
                            isLoading: true
                        });
                        var e = this.pageNumber;
                        var { searchValue: i, groupList: o } = this;
                        this.$baseRequest(
                            t(
                                t({}, s.i1),
                                {},
                                {
                                    data: {
                                        pageNumber: e,
                                        pageSize: 10,
                                        keyword: i
                                    }
                                }
                            )
                        )
                            .then((t) => {
                                var s = (t.result || [] || []).map(u);
                                var i = this.listHelper.formatListData(s);
                                this.pageNumber++;
                                this.isFetching = false;
                                this.s({
                                    isLoading: false,
                                    hasMore: s.length > 0,
                                    groupList: 1 === e ? i : o.concat(i)
                                });
                            })
                            .catch(() => {
                                this.isFetching = false;
                                this.s({
                                    isLoading: false
                                });
                            });
                    }
                },
                handleAddSubscribe(i) {
                    var { groupList: o, showSubscribeGuide: a } = this;
                    var { index: r } = (0, s.g)(i);
                    var { userNo: n } = o[r];
                    this.$click({
                        page_el_sn: 4460310
                    });
                    if (!this.isSubscribeGuideInit) {
                        this.getSubscribeInfo();
                        return void (0, s.aJ)({
                            msg: 'getSubscribeInfo fail myJoinGroup'
                        });
                    }
                    if (a && this._bK) {
                        this._bK();
                    }
                    this.$baseRequest(
                        t(
                            t({}, s.z),
                            {},
                            {
                                data: {
                                    user_no: n,
                                    type: 1
                                }
                            }
                        )
                    )
                        .then(() => {
                            this.s(e({}, 'groupList[' + r + '].isSub', true));
                            if (!a) {
                                this.showToast('订阅成功');
                            }
                        })
                        .catch(s.e);
                },
                o1(i) {
                    var { index: o } = (0, s.g)(i);
                    var { groupList: a } = this;
                    var { userNo: r } = a[o];
                    this.$baseRequest(
                        t(
                            t({}, s.z),
                            {},
                            {
                                data: {
                                    user_no: r,
                                    type: 2
                                }
                            }
                        )
                    )
                        .then(() => {
                            this.s(e({}, 'groupList[' + o + '].isSub', false));
                            this.showToast('已退订');
                        })
                        .catch(s.e);
                },
                showToast(e) {
                    (0, s.h)({
                        title: e,
                        icon: 'none'
                    });
                },
                getSubscribeInfo() {
                    if (this._bI) {
                        this._bI(i.M.FOLLOW_LEADER_GUIDE);
                    }
                },
                handleSearch: (0, s.t)(function (e) {
                    var { value: t } = (0, s.g)(e);
                    this.s({
                        searchValue: t
                    });
                    this.initData();
                }),
                handleSetTop: (0, s._)(function (e) {
                    var that = this;
                    var { selectIndex: o, groupList: r } = that;
                    var n = r[o];
                    var { userNo: u } = n;
                    return (0, s.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, a.a4),
                                    {},
                                    {
                                        data: {
                                            owner_user_no: u,
                                            op: e ? 1 : 0
                                        }
                                    }
                                )
                            )
                            .catch(s.e),
                        function (t) {
                            if ((t = t || {}).success) {
                                (0, s.h)({
                                    title: e ? '置顶成功' : '取消置顶成功'
                                });
                                r.splice(o, 1);
                                e ? ((n.isTop = true), r.unshift(n)) : ((n.isTop = false), r.push(n));
                                that.s({
                                    groupList: r
                                });
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/myJoinGroup/myJoinGroup.js'
    }
);
require('./packageToC/pages/myJoinGroup/myJoinGroup.js');
