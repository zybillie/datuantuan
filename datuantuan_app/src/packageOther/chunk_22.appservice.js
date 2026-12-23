$gwx15_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_15 || [];
        function gz$gwx15_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'handleSearch']);
                Z([3, 'bys']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isB']],
                    [1, '搜索快团团昵称/微信昵称/聊天记录'],
                    [1, '搜索快团团昵称/微信昵称']
                ]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isB']],
                        [[6], [[7], [3, 'conversations']], [3, 'length']]
                    ],
                    [[6], [[7], [3, 'messageConversations']], [3, 'length']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '=='],
                        [[7], [3, 'selected']],
                        [[6], [[7], [3, 'SEARCH_TAB_TYPE']], [3, 'member']]
                    ],
                    [[6], [[7], [3, 'conversations']], [3, 'length']]
                ]);
                Z([3, 'searchMoreList']);
                Z([[7], [3, 'hasMoreLeaderGroup']]);
                Z([[7], [3, 'isLoading']]);
                Z([1, '#f0f0f0']);
                Z([3, '没有更多了']);
                Z([1, 400]);
                Z([[7], [3, 'conversations']]);
                Z([3, 'tapChatItem']);
                Z([[7], [3, 'item']]);
                Z(z[17]);
                Z(z[6]);
                Z([
                    [2, '&&'],
                    [
                        [2, '=='],
                        [[7], [3, 'selected']],
                        [[6], [[7], [3, 'SEARCH_TAB_TYPE']], [3, 'messageHistory']]
                    ],
                    [[6], [[7], [3, 'messageConversations']], [3, 'length']]
                ]);
                Z(z[9]);
                Z([[7], [3, 'hasMoreMessage']]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z([[7], [3, 'messageConversations']]);
                Z(z[16]);
                Z(z[17]);
                Z(z[17]);
                Z(z[6]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_15 = true;
        var x = ['./packageOther/pages/chatSearch/chatSearch.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_15_1();
            var fCQ = _n('r');
            _rz(z, fCQ, 'style', 0, e, s, gg);
            var cGQ = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fCQ, cGQ);
            var oHQ = _mz(z, 'eg', ['focus', -1, 'bindonSearch', 2, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(fCQ, oHQ);
            var cDQ = _v();
            _(fCQ, cDQ);
            if (_oz(z, 7, e, s, gg)) {
                cDQ.wxVkey = 1;
            }
            var hEQ = _v();
            _(fCQ, hEQ);
            if (_oz(z, 8, e, s, gg)) {
                hEQ.wxVkey = 1;
                var lIQ = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var aJQ = _v();
                _(lIQ, aJQ);
                var tKQ = function (bMQ, eLQ, oNQ, gg) {
                    var oPQ = _mz(z, 'qi', ['bind:tap', 16, 'chatItem', 1, 'data-item', 2, 'keyword', 3], [], bMQ, eLQ, gg);
                    _(oNQ, oPQ);
                    return oNQ;
                };
                aJQ.wxXCkey = 4;
                _2z(z, 15, tKQ, e, s, gg, aJQ, 'item', 'index', '');
                _(hEQ, lIQ);
            }
            var oFQ = _v();
            _(fCQ, oFQ);
            if (_oz(z, 20, e, s, gg)) {
                oFQ.wxVkey = 1;
                var fQQ = _mz(z, 's', ['bind:loadMore', 21, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var cRQ = _v();
                _(fQQ, cRQ);
                var hSQ = function (cUQ, oTQ, oVQ, gg) {
                    var aXQ = _mz(z, 'qi', ['bind:tap', 28, 'chatItem', 1, 'data-item', 2, 'keyword', 3], [], cUQ, oTQ, gg);
                    _(oVQ, aXQ);
                    return oVQ;
                };
                cRQ.wxXCkey = 4;
                _2z(z, 27, hSQ, e, s, gg, cRQ, 'item', 'index', '');
                _(oFQ, fQQ);
            }
            var tYQ = _n('t');
            _(fCQ, tYQ);
            cDQ.wxXCkey = 1;
            hEQ.wxXCkey = 1;
            hEQ.wxXCkey = 3;
            oFQ.wxXCkey = 1;
            oFQ.wxXCkey = 3;
            _(r, fCQ);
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
                g = '$gwx15_XC_15';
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
    $gwx15_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatSearch/chatSearch.wxml'] = [$gwx15_XC_15, './packageOther/pages/chatSearch/chatSearch.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatSearch/chatSearch.wxml'] = $gwx15_XC_15('./packageOther/pages/chatSearch/chatSearch.wxml');
}
__wxRoute = 'packageOther/pages/chatSearch/chatSearch';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatSearch/chatSearch.js';
define(
    'packageOther/pages/chatSearch/chatSearch.js',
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
        var s = require('../../$/a5');
        var t = require('../../c');
        var r = {
            member: 'member',
            messageHistory: 'messageHistory'
        };
        (0, s.p)({
            pageProperties: t.a5,
            data: {
                title: '',
                SEARCH_TAB_TYPE: r,
                selected: 'member',
                isB: false,
                focus: true,
                isLoading: false,
                hasMoreLeaderGroup: true,
                hasMoreMessage: true,
                conversations: [],
                messageConversations: [],
                searchValue: ''
            },
            onSignIn() {},
            onLoad() {
                var { chat_search_type: e } = this.$query;
                this.setData({
                    title: 'isB' === e ? '在我是团长中搜索' : '在我是团员中搜索',
                    isB: 'isB' === e
                });
            },
            selectedPanel(e) {
                var { type: s } = (0, a.g)(e);
                s === r.member
                    ? this.setData({
                          selected: r.member
                      })
                    : this.setData({
                          selected: r.messageHistory
                      });
            },
            resetData() {
                this.pageNumber = 1;
                this.messagePageNumber = 1;
                this.setData({
                    conversations: [],
                    messageConversations: [],
                    hasMoreLeaderGroup: true,
                    hasMoreMessage: true
                });
            },
            handleSearch: (0, a.bX)(
                (0, a.bM)(
                    (0, a._)(function (e) {
                        var that = this;
                        var { value: t } = (0, a.g)(e);
                        if (t !== that.searchValue) {
                            that.resetData();
                            that.setData({
                                searchValue: t
                            });
                            if (t) {
                                Promise.all([that.loadMoreGroup(true), that.csSearchConversationsReq(true)]).then((e) => {
                                    that.handleResetSearch();
                                });
                            }
                            return (0, a.f)();
                        }
                    })
                ),
                1000,
                {
                    trailing: true
                }
            ),
            handleResetSearch() {
                var { messageConversations: e, conversations: s } = this;
                s.length
                    ? this.selectedPanel({
                          detail: {
                              type: r.member
                          }
                      })
                    : e.length &&
                      !s.length &&
                      this.selectedPanel({
                          detail: {
                              type: r.messageHistory
                          }
                      });
                e.length ||
                    s.length ||
                    (0, a.h)({
                        title: '未搜索到结果'
                    });
            },
            searchMoreList() {
                this.selected === r.member ? this.loadMoreGroup() : this.csSearchConversationsReq();
            },
            pageNumber: 1,
            messagePageNumber: 1,
            csSearchConversationsReq: (0, a._)(function (s) {
                if (void 0 === s) {
                    s = false;
                }
                var that = this;
                var { searchValue: o, hasMoreMessage: n, messageConversations: u } = that;
                if (
                    (!s && o) ||
                    (that.setData({
                        messageConversations: [],
                        noConversations: true,
                        hasMoreMessage: true
                    }),
                    (that.messagePageNumber = 1),
                    o)
                ) {
                    var h = e(
                        e({}, t.a6),
                        {},
                        {
                            data: {
                                page: that.messagePageNumber,
                                size: 10,
                                keyword: o
                            }
                        }
                    );
                    return (0, a.o)(
                        function () {
                            if (n) {
                                that.setData({
                                    isLoading: true
                                });
                                return (0, a.f)(that.$baseRequest(h), function (e) {
                                    that.setData({
                                        isLoading: false
                                    });
                                    var a = e.result;
                                    var t = a.visitorList || [];
                                    that.messagePageNumber++;
                                    that.setData({
                                        hasMoreMessage: a.hasMore,
                                        messageConversations: u.concat(t),
                                        noConversations: 1 === that.messagePageNumber && !t.length
                                    });
                                    return {
                                        isReset: s,
                                        type: r.messageHistory
                                    };
                                });
                            }
                        },
                        function (e) {
                            that.setData({
                                isLoading: false
                            });
                            (0, a.h)({
                                title: (e && e.errMsg) || '未搜索到结果'
                            });
                        }
                    );
                }
            }),
            tapChatItem(e) {
                var { item: s = {} } = (0, a.g)(e);
                var { isB: t } = this;
                if (this.selected === r.messageHistory) {
                    (0, a.O)({
                        url: a.L.chatSearchMessage,
                        params: {
                            user_no: s.userNo,
                            avatar: s.avatar,
                            isB: t,
                            nickname: s.nickname,
                            title: this.title,
                            search_value: this.searchValue
                        }
                    });
                } else {
                    var i = s.userNo;
                    if (!i) {
                        return;
                    }
                    t
                        ? (0, a.Y)({
                              toUserNo: i
                          })
                        : (0, a.jh)(i);
                }
            },
            loadMoreGroup: (0, a._)(function (s) {
                if (void 0 === s) {
                    s = false;
                }
                var that = this;
                var { isB: o, searchValue: n, hasMoreLeaderGroup: u, conversations: h } = that;
                var g = e(
                    e({}, o ? t.a7 : t.a8),
                    {},
                    {
                        data: {
                            pageNumber: that.pageNumber,
                            pageSize: 10,
                            keyword: n,
                            searchType: 2
                        }
                    }
                );
                if (
                    (!s && n) ||
                    (that.setData({
                        conversations: [],
                        noConversations: true,
                        hasMoreLeaderGroup: true
                    }),
                    (that.pageNumber = 1),
                    n)
                ) {
                    return (0, a.o)(
                        function () {
                            if (u) {
                                var e = {};
                                return (0, a.n)(
                                    (0, a.o)(
                                        function () {
                                            that.setData({
                                                isLoading: true
                                            });
                                            return (0, a.f)(that.$baseRequest(g), function (a) {
                                                e = a;
                                                that.setData({
                                                    isLoading: false
                                                });
                                            });
                                        },
                                        function (e) {
                                            that.setData({
                                                isLoading: false
                                            });
                                            (0, a.h)({
                                                title: e.errMsg
                                            });
                                        }
                                    ),
                                    function () {
                                        var t = o ? (0, a.k)(e, 'result.followers') : e.result;
                                        var n = that.formatGroupList(t);
                                        that.pageNumber++;
                                        that.setData({
                                            hasMoreLeaderGroup: 10 === t.length,
                                            conversations: h.concat(n),
                                            noConversations: 1 === that.pageNumber && !n.length
                                        });
                                        return {
                                            isReset: s,
                                            type: r.member
                                        };
                                    }
                                );
                            }
                        },
                        function (e) {
                            that.setData({
                                isLoading: false
                            });
                            (0, a.h)({
                                title: (e && e.errMsg) || '未搜索到结果'
                            });
                        }
                    );
                }
            }),
            formatGroupList: function (a, s) {
                if (void 0 === a) {
                    a = [];
                }
                return a.map((a) => {
                    var s = {
                        nickname: a.nickName || a.nickname
                    };
                    return e(e({}, a), s);
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatSearch/chatSearch.js'
    }
);
require('./packageOther/pages/chatSearch/chatSearch.js');
