$gwx19_XC_64 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_64 || [];
        function gz$gwx19_XC_64_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_64_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_64_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_64_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团长评价']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'b69']);
                Z([[7], [3, 'supplyNotReadNum']]);
                Z([3, '7175128']);
                Z([3, 'aiy eo6']);
                Z([3, 'commentList']);
                Z([[6], [[7], [3, 'helpSellList']], [3, 'length']]);
                Z([3, 'handleInviteComment']);
                Z([3, 'handleSpecialInvite']);
                Z([3, '直接分享邀评']);
                Z([3, '定向专属邀评']);
                Z([3, 'cancel-confirm']);
                Z(z[9]);
                Z(z[11]);
                Z([[7], [3, 'showInviteCommentDialog']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'inner']);
                Z([3, 'showInviteCommentDialog']);
                Z([3, 'heightFix']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'statData']], [3, 'womLvlIcon']],
                    [[7], [3, 'defaultIcon']]
                ]);
                Z([3, 'eyf']);
                Z([1, false]);
                Z([3, 'u']);
                Z([[7], [3, 'shareParams']]);
                Z([[6], [[7], [3, '$shareConfig']], [3, 'show']]);
                Z(z[10]);
                Z([[7], [3, 'showSpecialInvitePanel']]);
                Z(z[12]);
                Z([3, 'bk_']);
                Z([3, 'dd']);
                Z([3, 'body']);
                Z([3, 'queryInviteHsellList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isloading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'helpSellList']]);
                Z([3, 'changeSelect']);
                Z([3, 'group-item']);
                Z([[6], [[7], [3, 'item']], [3, 'isInvited']]);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]);
                Z([3, 'ur']);
                Z([3, 'h']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'item']], [3, 'isInvited']],
                    [1, 'bjb'],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z(z[41]);
                Z([3, 'handleAllSelect']);
                Z([3, 'c3w']);
                Z([[7], [3, 'selectAll']]);
                Z([[7], [3, 'showIntrDialog']]);
                Z(z[17]);
                Z(z[18]);
                Z([3, 'showIntrDialog']);
                Z([3, 'wx/0d4c.png']);
                Z([3, 'eym']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_64_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_64_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_64 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_64 = true;
        var x = ['./packageHelpSell/pages/hsAllComments/hsAllComments.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_64_1();
            var eRXB = _n('r');
            _rz(z, eRXB, 'style', 0, e, s, gg);
            var xUXB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eRXB, xUXB);
            var oVXB = _mz(z, 'v', ['bind:touchend', 2, 'class', 1], [], e, s, gg);
            var fWXB = _v();
            _(oVXB, fWXB);
            if (_oz(z, 4, e, s, gg)) {
                fWXB.wxVkey = 1;
                var hYXB = _mz(z, 'e', ['useNew', -1, 'log', 5], [], e, s, gg);
                _(fWXB, hYXB);
            }
            var oZXB = _mz(z, 'n0', ['class', 6, 'id', 1], [], e, s, gg);
            _(oVXB, oZXB);
            var cXXB = _v();
            _(oVXB, cXXB);
            if (_oz(z, 8, e, s, gg)) {
                cXXB.wxVkey = 1;
                var c1XB = _mz(z, 'hw', ['bindcancel', 9, 'bindconfirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
                _(cXXB, c1XB);
            } else {
                cXXB.wxVkey = 2;
                var o2XB = _mz(z, 'hw', ['bindconfirm', 14, 'okText', 1], [], e, s, gg);
                _(cXXB, o2XB);
            }
            fWXB.wxXCkey = 1;
            fWXB.wxXCkey = 3;
            cXXB.wxXCkey = 1;
            cXXB.wxXCkey = 3;
            cXXB.wxXCkey = 3;
            _(eRXB, oVXB);
            var bSXB = _v();
            _(eRXB, bSXB);
            if (_oz(z, 16, e, s, gg)) {
                bSXB.wxVkey = 1;
                var l3XB = _mz(z, 'c', ['bind:close', 17, 'closeType', 1, 'data-path', 2], [], e, s, gg);
                var a4XB = _mz(z, 'a', ['mode', 20, 'src', 1, 'vClass', 2, 'webp', 3], [], e, s, gg);
                _(l3XB, a4XB);
                _(bSXB, l3XB);
            }
            var t5XB = _mz(z, 'eu', ['newVersion', -1, 'bind:close', 24, 'shareParams', 1, 'show', 2], [], e, s, gg);
            _(eRXB, t5XB);
            var e6XB = _mz(z, 'p', ['slow', -1, 'bind:close', 27, 'show', 1, 'title', 2, 'titleClass', 3], [], e, s, gg);
            var b7XB = _mz(z, 'v', ['class', 31, 'slot', 1], [], e, s, gg);
            var o8XB = _mz(z, 's', ['bind:loadMore', 33, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
            var x9XB = _v();
            _(o8XB, x9XB);
            var o0XB = function (cBYB, fAYB, hCYB, gg) {
                var cEYB = _mz(z, 'v', ['bindtap', 39, 'class', 1, 'data-is-invited', 2, 'data-user-no', 3], [], cBYB, fAYB, gg);
                var oFYB = _n('m');
                _rz(z, oFYB, 'select', 44, cBYB, fAYB, gg);
                _(cEYB, oFYB);
                var lGYB = _n('v');
                _rz(z, lGYB, 'class', 45, cBYB, fAYB, gg);
                var tIYB = _mz(z, 'j', ['externalClass', 46, 'maskClass', 1, 'src', 2], [], cBYB, fAYB, gg);
                _(lGYB, tIYB);
                var aHYB = _v();
                _(lGYB, aHYB);
                if (_oz(z, 49, cBYB, fAYB, gg)) {
                    aHYB.wxVkey = 1;
                }
                aHYB.wxXCkey = 1;
                _(cEYB, lGYB);
                _(hCYB, cEYB);
                return hCYB;
            };
            x9XB.wxXCkey = 4;
            _2z(z, 38, o0XB, e, s, gg, x9XB, 'item', 'index', '');
            _(b7XB, o8XB);
            var eJYB = _mz(z, 'v', ['bindtap', 50, 'class', 1], [], e, s, gg);
            var bKYB = _n('m');
            _rz(z, bKYB, 'select', 52, e, s, gg);
            _(eJYB, bKYB);
            _(b7XB, eJYB);
            _(e6XB, b7XB);
            _(eRXB, e6XB);
            var oTXB = _v();
            _(eRXB, oTXB);
            if (_oz(z, 53, e, s, gg)) {
                oTXB.wxVkey = 1;
                var oLYB = _mz(z, 'c', ['bind:close', 54, 'closeType', 1, 'data-path', 2], [], e, s, gg);
                var xMYB = _mz(z, 'a', ['src', 57, 'vClass', 1], [], e, s, gg);
                _(oLYB, xMYB);
                _(oTXB, oLYB);
            }
            bSXB.wxXCkey = 1;
            bSXB.wxXCkey = 3;
            oTXB.wxXCkey = 1;
            oTXB.wxXCkey = 3;
            _(r, eRXB);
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
                g = '$gwx19_XC_64';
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
    $gwx19_XC_64();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/hsAllComments/hsAllComments.wxml'] = [$gwx19_XC_64, './packageHelpSell/pages/hsAllComments/hsAllComments.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/hsAllComments/hsAllComments.wxml'] = $gwx19_XC_64('./packageHelpSell/pages/hsAllComments/hsAllComments.wxml');
}
__wxRoute = 'packageHelpSell/pages/hsAllComments/hsAllComments';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/hsAllComments/hsAllComments.js';
define(
    'packageHelpSell/pages/hsAllComments/hsAllComments.js',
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
        var i = require('../../$/a5');
        var a = require('../../c');
        var l = require('../../$/jb');
        class n extends s.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_gateway/business/statistics/invite_comment/help_sell_list',
                            $c: true,
                            $s: true
                        },
                        e
                    ),
                    name: 'InviteHelpSellModel',
                    key: 'userNo',
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10
                });
                this.commentsCntDiff = 0;
                this.noCommentsHsellCnt = 0;
            }
            formatList(e) {
                var { noCommentsHsellCnt: i, commentsCntDiff: a, helpSellList: l } = e;
                this.noCommentsHsellCnt = i;
                this.commentsCntDiff = a;
                return (l || []).map((e) =>
                    t(
                        t({}, e),
                        {},
                        {
                            hsellOrderAmt60d: s.N.price(e.hsellOrderAmt60d, 100)
                        }
                    )
                );
            }
        }
        var r = {
            4: s.cp[62].icon,
            1: s.cp[65].icon,
            2: s.cp[64].icon,
            3: s.cp[63].icon
        };
        (0, i.p)({
            mixins: [s.gl, a.bh, s.gf],
            pageProperties: a.H,
            inviteModel: null,
            data: {
                statData: {},
                shareParams: {},
                showIntrDialog: false,
                showSpecialInvitePanel: false,
                selectMap: {},
                selectSize: 0,
                selectAll: false,
                helpSellList: [],
                isloading: false,
                hasMore: false,
                defaultIcon: s.cp[62].icon
            },
            onLoad() {
                this.loadExrcsInfo();
                this.loadCommentList();
                this.getScoreReplyMsgNum();
                this.queryInviteHsellList();
                (0, s.g2)();
            },
            onPullDownRefresh: (0, s._)(function () {
                this.loadExrcsInfo();
                return (0, s.f)(this.loadCommentList(), function () {
                    uni.stopPullDownRefresh();
                });
            }),
            onShareAppMessage(e) {
                var { type: t } = (0, s.g)(e);
                return this.$share({
                    type: t || 54
                });
            },
            loadCommentList: (0, s._)(function () {
                var e = this.zpSelectComponent('#commentList');
                return (0, s.f)(e && e.reloadCommentList(), function (e) {}, !e);
            }),
            loadExrcsInfo() {
                var e = this.$getCurrentProxyUserNo() || (0, s.ae)();
                this.$baseRequest({
                    url: '/api/supplier/supplier_uid_comment_rate_v2',
                    $c: true,
                    $s: true,
                    $e: true,
                    data: {
                        supplierActivityUin: e
                    }
                })
                    .then((e) => {
                        if (!e.result) {
                            return this.setData({
                                statData: {}
                            });
                        }
                        var t;
                        var { ngtiveScrRtoThreshold: s, womLvl: i = 0 } = e.result;
                        var a = 3 === i;
                        var l = a ? i : i + 1;
                        var n = {
                            ngtiveScrRtoThreshold: ((t = s), Math.max(+t || 0, 0) || 6),
                            womLvlIcon: r[l],
                            isTopLvl: a
                        };
                        this.setData({
                            statData: n
                        });
                    })
                    .catch(s.e);
            },
            handleToReplayMessage(e) {
                this.gJ({}, e);
            },
            handleShowShare() {
                var e = this.$getCurrentProxyUserNo() || (0, s.ae)();
                this.setData({
                    showInviteCommentDialog: false,
                    shareParams: {
                        path: s.L.evaluateSingleSupply,
                        shareScene: 54,
                        params: {
                            user_no: e
                        }
                    }
                });
                this.$showShare();
            },
            handleInviteComment() {
                this.setData({
                    showInviteCommentDialog: true
                });
            },
            handleSpecialInvite() {
                this.setData({
                    showSpecialInvitePanel: !this.showSpecialInvitePanel
                });
            },
            getModel() {
                this.inviteModel || (this.inviteModel = new n());
                return this.inviteModel;
            },
            queryInviteHsellList() {
                var e = this.getModel();
                this.setData({
                    isloading: true
                });
                return e
                    .getNextPage()
                    .then((s) => {
                        var { list: i = [], isFirstPage: a, abort: l, hasMore: n } = s;
                        if (!l) {
                            console.log('hasMore', n);
                            var r = {};
                            if (a) {
                                r = {
                                    noCommentsHsellCnt: e.noCommentsHsellCnt,
                                    commentsCntDiff: e.commentsCntDiff
                                };
                            }
                            this.setData(
                                t(
                                    {
                                        isloading: false,
                                        helpSellList: (a ? [] : this.helpSellList).concat(i),
                                        hasMore: n
                                    },
                                    r
                                )
                            );
                        }
                    })
                    .catch(() => {
                        this.setData({
                            isloading: false,
                            hasMore: false
                        });
                    });
            },
            changeSelect(t) {
                var { userNo: i, isInvited: a } = (0, s.g)(t);
                var { selectMap: l, selectSize: n } = this;
                if (a) {
                    this.$showToast({
                        title: '您已向该团长发送过邀评申请'
                    });
                } else {
                    var r = l[i];
                    this.setData(e(e({}, 'selectMap.' + i, !r), 'selectSize', r ? n - 1 : n + 1));
                }
            },
            handleAllSelect() {
                var { selectAll: e, helpSellList: t } = this;
                if (e) {
                    this.setData({
                        selectMap: {},
                        selectSize: 0,
                        selectAll: false
                    });
                } else {
                    var s = t.reduce((e, t) => {
                        var { isInvited: s, userNo: i } = t;
                        s || (e[i] = true);
                        return e;
                    }, {});
                    this.setData({
                        selectMap: s,
                        selectSize: Object.keys(s).length,
                        selectAll: true
                    });
                }
            },
            handleSendInvite: (0, s.bM)(
                (0, s._)(function () {
                    var that = this;
                    var { selectMap: i, helpSellList: a } = that;
                    var n = Object.keys(i).filter((e) => i[e]);
                    if (!(n.length <= 0)) {
                        return (0, s.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, l.b),
                                        {},
                                        {
                                            data: {
                                                scene: 1005,
                                                help_sell_user_no_list: n
                                            }
                                        }
                                    )
                                )
                                .catch(s.e),
                            function (s) {
                                if (null == s ? void 0 : s.success) {
                                    that.$showToast({
                                        title: '邀评成功'
                                    });
                                    that.setData({
                                        selectMap: {},
                                        selectSize: 0,
                                        selectAll: false,
                                        helpSellList: a.map((e) => {
                                            var { isInvited: s, userNo: a } = e;
                                            return t(
                                                t({}, e),
                                                {},
                                                {
                                                    isInvited: s || !!i[a]
                                                }
                                            );
                                        })
                                    });
                                }
                            }
                        );
                    }
                    that.$showToast({
                        title: '请选择团长'
                    });
                })
            )
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/hsAllComments/hsAllComments.js'
    }
);
require('./packageHelpSell/pages/hsAllComments/hsAllComments.js');
