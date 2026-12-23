$gwx19_XC_71 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_71 || [];
        function gz$gwx19_XC_71_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '新消息']);
                Z([3, 'ezg']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'messageList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'queryReplyMsg']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([[7], [3, 'messageList']]);
                Z([3, 'index']);
                Z([3, 'handleImpr']);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([3, 'handleToDetail']);
                Z([3, 'message-item']);
                Z([[6], [[7], [3, 'item']], [3, 'contentNo']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'fj']);
                Z(z[17]);
                Z(z[17]);
                Z([3, 'aspectFill']);
                Z([3, '132']);
                Z([[6], [[7], [3, 'item']], [3, 'activityPicUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'messageList']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '当前暂无新消息']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_71 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_71 = true;
        var x = ['./packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_71_1();
            var cU4B = _n('r');
            _rz(z, cU4B, 'style', 0, e, s, gg);
            var lW4B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cU4B, lW4B);
            var aX4B = _n('v');
            _rz(z, aX4B, 'class', 2, e, s, gg);
            var tY4B = _v();
            _(aX4B, tY4B);
            if (_oz(z, 3, e, s, gg)) {
                tY4B.wxVkey = 1;
                var eZ4B = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var b14B = _v();
                _(eZ4B, b14B);
                var o24B = function (o44B, x34B, f54B, gg) {
                    var h74B = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 10, 'data-id', 1], [], o44B, x34B, gg);
                    var o84B = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-content-no', 2], [], o44B, x34B, gg);
                    var c94B = _mz(z, 'j', ['externalClass', 15, 'src', 1], [], o44B, x34B, gg);
                    _(o84B, c94B);
                    var o04B = _n('j');
                    _rz(z, o04B, 'externalClass', 17, o44B, x34B, gg);
                    var lA5B = _mz(z, 'g', ['class', 18, 'externalClass', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], o44B, x34B, gg);
                    _(o04B, lA5B);
                    _(o84B, o04B);
                    _(h74B, o84B);
                    _(f54B, h74B);
                    return f54B;
                };
                b14B.wxXCkey = 4;
                _2z(z, 8, o24B, e, s, gg, b14B, 'item', 'index', 'index');
                _(tY4B, eZ4B);
            }
            var aB5B = _n('t');
            _(aX4B, aB5B);
            tY4B.wxXCkey = 1;
            tY4B.wxXCkey = 3;
            _(cU4B, aX4B);
            var oV4B = _v();
            _(cU4B, oV4B);
            if (_oz(z, 23, e, s, gg)) {
                oV4B.wxVkey = 1;
                var tC5B = _n('bw');
                _rz(z, tC5B, 'hintText', 24, e, s, gg);
                _(oV4B, tC5B);
            }
            oV4B.wxXCkey = 1;
            oV4B.wxXCkey = 3;
            _(r, cU4B);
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
                g = '$gwx19_XC_71';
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
    $gwx19_XC_71();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml'] = [$gwx19_XC_71, './packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml'] = $gwx19_XC_71('./packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml');
}
__wxRoute = 'packageHelpSell/pages/newReplyMessage/newReplyMessage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/newReplyMessage/newReplyMessage.js';
define(
    'packageHelpSell/pages/newReplyMessage/newReplyMessage.js',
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
        var s = require('../../../c');
        var t = require('../../$/a5');
        var i = require('../../c');
        class r extends s.B {
            constructor(s) {
                if (void 0 === s) {
                    s = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_scm/message_box/supply/score_reply_msg',
                            $e: true,
                            $c: true,
                            $s: true
                        },
                        s
                    ),
                    pageNumberKey: 'pageNo',
                    pageSizeKey: 'pageSize',
                    pageSize: 20,
                    useListId: true,
                    key: 'id',
                    name: 'MessageModel'
                });
            }
            formatList(t) {
                return t.messageList.map((t) =>
                    (function (t) {
                        return e(
                            e({}, t),
                            {},
                            {
                                activityPicUrl: t.activityPicUrl || (0, s.ed)(),
                                pushTime: s.N.formatTime(t.pushTs / 1000, 'YYYY/MM/dd hh:mm')
                            }
                        );
                    })(t)
                );
            }
        }
        (0, t.p)({
            pageProperties: i.bt,
            data: {
                messageList: [],
                isLoading: true,
                hasMore: false
            },
            model: void 0,
            isHelpSeller: '',
            userNo: '',
            readTimer: null,
            imprMsgMp: {},
            onLoad() {
                var { is_help_seller: e, user_no: s } = this.$query;
                this.isHelpSeller = e || '';
                this.userNo = s || '';
                this.queryReplyMsg();
            },
            onUnload() {
                if (this.readTimer) {
                    clearTimeout(this.readTimer);
                }
                this.readSupplyMessage();
            },
            getModel() {
                this.model ||
                    (this.model = new r({
                        data: {
                            type: this.isHelpSeller ? 0 : 1,
                            from_uin: this.userNo
                        }
                    }));
                return this.model;
            },
            queryReplyMsg: (0, s._)(function () {
                var that = this;
                var t = that.getModel();
                that.setData({
                    isLoading: true
                });
                t.getNextPage()
                    .then((s) => {
                        var { hasMore: t, list: i, pageNumber: r, abort: a } = s;
                        a ||
                            that.setData({
                                hasMore: t,
                                messageList: 1 === r ? i : that.messageList.concat(i || []),
                                isLoading: false
                            });
                    })
                    .catch(() => {
                        that.setData({
                            isLoading: false,
                            hasMore: false
                        });
                    });
                return (0, s.f)();
            }),
            readSupplyMessage() {
                var e = Object.keys(this.imprMsgMp);
                if (e.length) {
                    this.$baseRequest({
                        url: '/api/ktt_scm/message_box/read',
                        $c: true,
                        $s: true,
                        data: {
                            msgIdList: e
                        }
                    })
                        .then(() => {
                            e.forEach((e) => {
                                delete this.imprMsgMp[e];
                            });
                        })
                        .catch(s.e);
                }
            },
            handleToDetail(e) {
                this.$click({
                    page_el_sn: 7175080
                });
                var { contentNo: t } = (0, s.g)(e);
                (0, s.O)({
                    url: s.L.commentDetail,
                    params: {
                        comment_content_no: t,
                        is_help_seller: this.isHelpSeller
                    }
                });
            },
            handleImpr(e) {
                this.$impr({
                    page_el_sn: 7175080
                });
                var { id: t } = (0, s.g)(e);
                this.imprMsgMp[t] = true;
                if (this.readTimer) {
                    clearTimeout(this.readTimer);
                }
                Object.keys(this.imprMsgMp).length > 20
                    ? this.readSupplyMessage()
                    : (this.readTimer = setTimeout(() => {
                          this.readSupplyMessage();
                      }, 2000));
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/newReplyMessage/newReplyMessage.js'
    }
);
require('./packageHelpSell/pages/newReplyMessage/newReplyMessage.js');
