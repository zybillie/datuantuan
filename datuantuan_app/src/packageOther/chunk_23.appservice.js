$gwx15_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_16 || [];
        function gz$gwx15_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'handleSearch']);
                Z([3, 'bys']);
                Z([3, '搜索快团团昵称/微信昵称/聊天记录']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'tapChatItem']);
                Z([[7], [3, 'chatItem']]);
                Z([[7], [3, 'userNo']]);
                Z([3, 'loadMessageList']);
                Z([[7], [3, 'hasMoreMessageList']]);
                Z([[7], [3, 'isLoading']]);
                Z([1, '#f0f0f0']);
                Z([3, '没有更多了']);
                Z([1, 400]);
                Z([[7], [3, 'conversations']]);
                Z(z[7]);
                Z([[7], [3, 'item']]);
                Z(z[18]);
                Z(z[9]);
                Z([[7], [3, 'idx']]);
                Z(z[6]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'conversations']], [3, 'length']]
                ]);
                Z([3, 'wx/16e9.png']);
                Z([3, 'epk']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_16 = true;
        var x = ['./packageOther/pages/chatSearchMessage/chatSearchMessage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_16_1();
            var b1Q = _n('r');
            _rz(z, b1Q, 'style', 0, e, s, gg);
            var x3Q = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(b1Q, x3Q);
            var o4Q = _mz(z, 'eg', ['bindonSearch', 2, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(b1Q, o4Q);
            var f5Q = _mz(z, 'qi', ['hasRightArrow', -1, 'bind:tap', 7, 'chatItem', 1, 'data-user-no', 2], [], e, s, gg);
            _(b1Q, f5Q);
            var c6Q = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var h7Q = _v();
            _(c6Q, h7Q);
            var o8Q = function (o0Q, c9Q, lAR, gg) {
                var tCR = _mz(z, 'ox', ['bind:tap', 17, 'conversation', 1, 'data-item', 2, 'data-user-no', 3, 'idx', 4, 'keyword', 5], [], o0Q, c9Q, gg);
                _(lAR, tCR);
                return lAR;
            };
            h7Q.wxXCkey = 4;
            _2z(z, 16, o8Q, e, s, gg, h7Q, 'item', 'index', '');
            _(b1Q, c6Q);
            var o2Q = _v();
            _(b1Q, o2Q);
            if (_oz(z, 23, e, s, gg)) {
                o2Q.wxVkey = 1;
                var eDR = _mz(z, 'a', ['src', 24, 'vClass', 1], [], e, s, gg);
                _(o2Q, eDR);
            }
            var bER = _n('t');
            _(b1Q, bER);
            o2Q.wxXCkey = 1;
            o2Q.wxXCkey = 3;
            _(r, b1Q);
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
                g = '$gwx15_XC_16';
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
    $gwx15_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatSearchMessage/chatSearchMessage.wxml'] = [$gwx15_XC_16, './packageOther/pages/chatSearchMessage/chatSearchMessage.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatSearchMessage/chatSearchMessage.wxml'] = $gwx15_XC_16('./packageOther/pages/chatSearchMessage/chatSearchMessage.wxml');
}
__wxRoute = 'packageOther/pages/chatSearchMessage/chatSearchMessage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatSearchMessage/chatSearchMessage.js';
define(
    'packageOther/pages/chatSearchMessage/chatSearchMessage.js',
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
        (0, s.p)({
            pageProperties: t.a5,
            data: {
                title: '',
                SEARCH_TAB_TYPE: {
                    member: 'member',
                    messageHistory: 'messageHistory'
                },
                selected: 'member',
                isB: false,
                hasMoreMessageList: true,
                chatItem: {},
                searchValue: '',
                userNo: '',
                conversations: [],
                nickname: '',
                isLoading: false,
                avatar: '',
                userInfo: {}
            },
            onSignIn() {},
            pageNumber: 1,
            onLoad() {
                var { user_no: e, avatar: a, title: s, search_value: t, nickname: r, isB: i } = this.$query;
                this.setData({
                    title: s,
                    chatItem: {
                        avatar: a,
                        nickname: r
                    },
                    userNo: e,
                    nickname: r,
                    searchValue: t,
                    isB: i,
                    avatar: a
                });
                this.loadMessageList({
                    reset: true
                });
            },
            loadMessageList: (0, a._)(function (s) {
                var { reset: r = false } = void 0 === s ? {} : s;
                var that = this;
                var { searchValue: o, hasMoreMessageList: n, userNo: u, conversations: g } = that;
                if (r) {
                    that.setData({
                        hasMoreMessageList: false,
                        conversations: []
                    });
                }
                var m = e(
                    e({}, t.a9),
                    {},
                    {
                        data: {
                            page: that.pageNumber,
                            size: 10,
                            keyword: o,
                            visitorUserNo: u
                        }
                    }
                );
                return (0, a.o)(
                    function () {
                        if (n) {
                            that.setData({
                                isLoading: true
                            });
                            return (0, a.f)(that.$baseRequest(m), function (e) {
                                that.setData({
                                    isLoading: false
                                });
                                var s = e.result;
                                var t = s.messageRecords;
                                if (r && !t.length) {
                                    (0, a.h)({
                                        title: '未搜索到消息'
                                    });
                                }
                                t.map((e) => {
                                    that.formatNewMessageItem(e);
                                });
                                that.pageNumber++;
                                that.setData({
                                    hasMoreMessageList: s.hasMore,
                                    conversations: g.concat(t),
                                    noConversations: 1 === that.pageNumber && !t.length
                                });
                            });
                        }
                    },
                    function () {
                        that.setData({
                            isLoading: false,
                            hasMoreMessageList: false
                        });
                    }
                );
            }),
            handleSearch: (0, a.bX)(
                (0, a.bM)(
                    (0, a._)(function (e) {
                        var that = this;
                        var { value: t } = (0, a.g)(e);
                        t
                            ? ((that.pageNumber = 1),
                              that.setData({
                                  searchValue: t,
                                  conversations: [],
                                  hasMoreMessageList: true
                              }),
                              that.loadMessageList({
                                  reset: true
                              }))
                            : ((that.pageNumber = 1),
                              that.setData({
                                  conversations: [],
                                  hasMoreMessageList: true,
                                  searchValue: ''
                              }));
                        return (0, a.f)();
                    })
                ),
                1000,
                {
                    trailing: true
                }
            ),
            tapChatItem(e) {
                var { userNo: s } = (0, a.g)(e);
                var { isB: t } = this;
                t
                    ? (0, a.Y)({
                          toUserNo: s
                      })
                    : (0, a.jh)(s);
            },
            formatNewMessageItem(e) {
                var { message: s, fromUserInfo: r } = e;
                if (s && s.ts) {
                    s.time = t.t.formateDate(s.ts, 'YYYY年MM月DD日');
                }
                s = (0, a.gA)(s);
                r.name = r.nickname;
                r.unreadCount = 0;
                var i = r;
                e.convInfo = i;
                e.message = s;
                return {
                    convInfo: i,
                    message: s
                };
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatSearchMessage/chatSearchMessage.js'
    }
);
require('./packageOther/pages/chatSearchMessage/chatSearchMessage.js');
