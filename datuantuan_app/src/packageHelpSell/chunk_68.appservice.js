$gwx19_XC_65 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_65 || [];
        function gz$gwx19_XC_65_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '邀请推荐人']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isEmpty']]
                ]);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'no-margin-search']);
                Z([3, '请输入团员昵称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([[7], [3, 'listData']]);
                Z([3, 'userNo']);
                Z([3, 'select']);
                Z([3, 'exa']);
                Z([[7], [3, 'index']]);
                Z([3, 'gn']);
                Z([[7], [3, 'isBatchInvite']]);
                Z([[6], [[7], [3, 'item']], [3, 'disabled']]);
                Z([[6], [[7], [3, 'item']], [3, 'select']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isBatchInvite']]
                ]);
                Z([3, 'standardLogClick']);
                Z([3, 'btn']);
                Z([3, '8223232']);
                Z([3, 'share']);
                Z(z[22]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ],
                    [[7], [3, 'finishLoading']]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂无可邀请团员']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, 'search'],
                    [1, 'default']
                ]);
                Z([1, 144]);
                Z(z[2]);
                Z([[7], [3, 'pageSn']]);
                Z([[7], [3, 'showInviteDialog']]);
                Z([3, 'closeInviteDialog']);
                Z([3, 'inner']);
                Z([3, 'em0']);
                Z([3, 'as-']);
                Z([[7], [3, 'previewShareImg']]);
                Z([3, 'handleSendInvite']);
                Z([3, 'fp']);
                Z([3, '8223233']);
                Z(z[39]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_65_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_65 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_65 = true;
        var x = ['./packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_65_1();
            var fOYB = _n('r');
            _rz(z, fOYB, 'style', 0, e, s, gg);
            var oTYB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fOYB, oTYB);
            var cPYB = _v();
            _(fOYB, cPYB);
            if (_oz(z, 2, e, s, gg)) {
                cPYB.wxVkey = 1;
                var lUYB = _mz(z, 'cq', ['backStyle', 3, 'bind:onSearch', 1, 'customClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(cPYB, lUYB);
            }
            var aVYB = _v();
            _(fOYB, aVYB);
            var tWYB = function (bYYB, eXYB, oZYB, gg) {
                var o2YB = _mz(z, 'v', ['bind:tap', 11, 'class', 1, 'data-idx', 2], [], bYYB, eXYB, gg);
                var c4YB = _n('v');
                _rz(z, c4YB, 'class', 14, bYYB, eXYB, gg);
                var h5YB = _v();
                _(c4YB, h5YB);
                if (_oz(z, 15, bYYB, eXYB, gg)) {
                    h5YB.wxVkey = 1;
                    var o6YB = _mz(z, 'm', ['disabled', 16, 'select', 1], [], bYYB, eXYB, gg);
                    _(h5YB, o6YB);
                }
                var c7YB = _n('j');
                _rz(z, c7YB, 'src', 18, bYYB, eXYB, gg);
                _(c4YB, c7YB);
                h5YB.wxXCkey = 1;
                h5YB.wxXCkey = 3;
                _(o2YB, c4YB);
                var f3YB = _v();
                _(o2YB, f3YB);
                if (_oz(z, 19, bYYB, eXYB, gg)) {
                    f3YB.wxVkey = 1;
                    var o8YB = _mz(z, 'button', ['catchtap', 20, 'class', 1, 'data-log', 2, 'openType', 3], [], bYYB, eXYB, gg);
                    var l9YB = _mz(z, 'e', ['useNew', -1, 'log', 24], [], bYYB, eXYB, gg);
                    _(o8YB, l9YB);
                    _(f3YB, o8YB);
                }
                f3YB.wxXCkey = 1;
                f3YB.wxXCkey = 3;
                _(oZYB, o2YB);
                return oZYB;
            };
            aVYB.wxXCkey = 4;
            _2z(z, 9, tWYB, e, s, gg, aVYB, 'item', 'index', 'userNo');
            var hQYB = _v();
            _(fOYB, hQYB);
            if (_oz(z, 25, e, s, gg)) {
                hQYB.wxVkey = 1;
                var a0YB = _mz(z, 'bw', ['hintText', 26, 'type', 1], [], e, s, gg);
                _(hQYB, a0YB);
            }
            var tAZB = _n('t');
            _rz(z, tAZB, 'deltaHeight', 28, e, s, gg);
            _(fOYB, tAZB);
            var oRYB = _v();
            _(fOYB, oRYB);
            if (_oz(z, 29, e, s, gg)) {
                oRYB.wxVkey = 1;
                var eBZB = _n('t');
                _(oRYB, eBZB);
            }
            var bCZB = _n('e7');
            _rz(z, bCZB, 'pageSn', 30, e, s, gg);
            _(fOYB, bCZB);
            var cSYB = _v();
            _(fOYB, cSYB);
            if (_oz(z, 31, e, s, gg)) {
                cSYB.wxVkey = 1;
                var oDZB = _mz(z, 'c', ['bind:close', 32, 'closeType', 1], [], e, s, gg);
                var xEZB = _n('v');
                _rz(z, xEZB, 'class', 34, e, s, gg);
                var oFZB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 35, 'src', 1], [], e, s, gg);
                _(xEZB, oFZB);
                var fGZB = _mz(z, 'v', ['catchtap', 37, 'class', 1, 'data-log', 2], [], e, s, gg);
                var cHZB = _mz(z, 'e', ['useNew', -1, 'log', 40], [], e, s, gg);
                _(fGZB, cHZB);
                _(xEZB, fGZB);
                _(oDZB, xEZB);
                _(cSYB, oDZB);
            }
            cPYB.wxXCkey = 1;
            cPYB.wxXCkey = 3;
            hQYB.wxXCkey = 1;
            hQYB.wxXCkey = 3;
            oRYB.wxXCkey = 1;
            oRYB.wxXCkey = 3;
            cSYB.wxXCkey = 1;
            cSYB.wxXCkey = 3;
            _(r, fOYB);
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
                g = '$gwx19_XC_65';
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
    $gwx19_XC_65();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'] = [
        $gwx19_XC_65,
        './packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'] = $gwx19_XC_65(
        './packageHelpSell/pages/invitationRecommender/invitationRecommender.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/invitationRecommender/invitationRecommender';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/invitationRecommender/invitationRecommender.js';
define(
    'packageHelpSell/pages/invitationRecommender/invitationRecommender.js',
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
        var t = require('../../../c');
        var a = require('../../$/a5');
        var s = require('../../c');
        var i = require('../../$/jb');
        (0, a.p)({
            pageProperties: s.bi,
            mixins: [t.hh, t.hu],
            data: {
                listData: [],
                isBatchInvite: false,
                selectUserNoMap: {},
                finishLoading: false,
                searchValue: '',
                showInviteDialog: false,
                pageSn: s.bi.page_sn,
                shareMessage: {},
                userNoMap: {},
                selectCnt: 0,
                previewShareImg: ''
            },
            originListData: [],
            expireTime: 0,
            onLoad() {
                this.handleSendInvite = (0, t.bM)(this.handleSendInvite);
                this.initData();
                this.aC('facePopup');
            },
            initData() {
                this.initShare();
                this.queryPtkList();
                this.getBatchPreviewImg();
            },
            getBatchPreviewImg: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    that.$generalShareTicket({
                        data: {
                            shareType: 0,
                            shareScene: 106,
                            ownerUserNo: that.$getCurrentUserNo(),
                            params: {
                                chatCard: true
                            }
                        }
                    }),
                    function (a) {
                        that.setData({
                            previewShareImg: (0, t.k)(a, 'result.imageUrl')
                        });
                    }
                );
            }),
            initShare: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    that.$prepareShare(
                        {
                            cardMsgFromServer: {
                                shareScene: 106,
                                ownerUserNo: that.$getCurrentUserNo(),
                                path: t.L.captain,
                                params: {
                                    user_no: that.$getCurrentUserNo(),
                                    auto_show_recommend_help_sell_dialog: 1
                                }
                            }
                        },
                        106
                    ),
                    function (t) {
                        var { nextMessage: a } = t;
                        that.setData({
                            shareMessage: a
                        });
                    }
                );
            }),
            onShareAppMessage() {
                return this.$share({
                    type: 106
                });
            },
            queryPtkList: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.$baseRequest(e({}, s.bj)).catch(t.e), function (e) {
                    var { result: { userBaseInfoVolist: s = [] } = {}, success: i } = e || {};
                    if (i) {
                        that.originListData = s;
                        var r = !s.length;
                        var n = {
                            listData: s,
                            isEmpty: r,
                            finishLoading: true
                        };
                        if (!r) {
                            var h = Date.now();
                            var o = t.w.getStorageSync('131') || {};
                            var l = o.expireTime || 0;
                            var c = o.userNoMap || {};
                            that.expireTime = l;
                            if (l < h) {
                                c = {};
                                that.expireTime = 0;
                            }
                            n.userNoMap = c;
                            n.listData.forEach((e) => {
                                var { userNo: t } = e;
                                if (t && c[t]) {
                                    e.disabled = true;
                                }
                            });
                        }
                        that.setData(n);
                    }
                });
            }),
            handleBatchInvite() {
                var { listData: e, searchValue: t } = this;
                var a = '';
                var s = e.every((e) => e.disabled);
                if (!e.length && t) {
                    a = '暂无搜索结果';
                } else {
                    if (s) {
                        a = '小程序消息已达邀请上限，每天最多邀20人，每人1次';
                    }
                }
                if (a) {
                    return this.$showToast({
                        title: a
                    });
                }
                this.setData({
                    isBatchInvite: true
                });
            },
            quitBatch() {
                var { listData: e } = this;
                e.forEach((e) => {
                    if (e.select) {
                        e.select = false;
                    }
                });
                this.setData({
                    isBatchInvite: false,
                    listData: e,
                    selectUserNoMap: {},
                    selectCnt: 0
                });
            },
            select(e) {
                var { isBatchInvite: a, listData: s, selectUserNoMap: i } = this;
                var { selectCnt: r } = this;
                if (a) {
                    var { idx: n } = (0, t.g)(e);
                    var h = s[n];
                    h.disabled ||
                        ((h.select = !h.select),
                        h.userNo && (h.select ? (r++, (i[h.userNo] = 1)) : (delete i[h.userNo], r--)),
                        this.setData({
                            listData: s,
                            selectUserNoMap: i,
                            selectCnt: r
                        }));
                }
            },
            handleSearch(e) {
                var { value: a } = (0, t.g)(e);
                var s = this.originListData;
                if (a) {
                    s = this.originListData.filter((e) => {
                        var t;
                        return null === (t = e.nickName) || void 0 === t ? void 0 : t.includes(a);
                    });
                }
                this.setData({
                    listData: s,
                    searchValue: a
                });
            },
            handleShowInviteDialog() {
                var { selectUserNoMap: e, previewShareImg: a } = this;
                (0, t.aE)(e) ||
                    (a
                        ? this.setData({
                              showInviteDialog: true
                          })
                        : this.handleSendInvite());
            },
            closeInviteDialog() {
                this.setData({
                    showInviteDialog: false
                });
            },
            handleSendInvite: (0, t._)(function (a) {
                var that = this;
                if (a) {
                    that.standardLogClick(a);
                }
                var { selectUserNoMap: r, userNoMap: n, listData: h } = that;
                if (!(0, t.aE)(r)) {
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, i.b),
                                    {},
                                    {
                                        data: {
                                            scene: 1008,
                                            help_sell_user_no_list: Object.keys(r)
                                        }
                                    }
                                )
                            )
                            .catch((e) => {
                                that.$showToast({
                                    title: e.error_msg || '发送失败，请重试'
                                });
                            }),
                        function (e) {
                            var { success: a } = e || {};
                            if (a) {
                                that.$showToast({
                                    title: '发送邀请成功'
                                });
                                h.forEach((e) => {
                                    if (e.select) {
                                        e.select = false;
                                    }
                                    if (e.userNo && r[e.userNo]) {
                                        e.disabled = true;
                                        n[e.userNo] = 1;
                                    }
                                });
                                that.setData({
                                    selectUserNoMap: {},
                                    selectCnt: 0,
                                    listData: h,
                                    isBatchInvite: false,
                                    showInviteDialog: false
                                });
                                var i = {
                                    userNoMap: n,
                                    expireTime: that.expireTime
                                };
                                if (0 === that.expireTime) {
                                    i.expireTime = (0, t.dC)() + 86400000;
                                }
                                t.w.setStorageSync('131', i);
                            }
                        }
                    );
                }
                that.$showToast({
                    title: '请选择推荐人'
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/invitationRecommender/invitationRecommender.js'
    }
);
require('./packageHelpSell/pages/invitationRecommender/invitationRecommender.js');
