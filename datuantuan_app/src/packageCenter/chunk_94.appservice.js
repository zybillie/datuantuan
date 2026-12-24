$gwx8_XC_104 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_104 || [];
        function gz$gwx8_XC_104_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_104_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_104_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_104_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '提醒补货用户']);
                Z([3, 'ddw']);
                Z([3, 'adg']);
                Z([3, 'aco']);
                Z([3, 'aspectFill']);
                Z([3, '276']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'imgUrl']]);
                Z([3, 'z_']);
                Z([3, 'ddx']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'purchasedNum']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'selectSkuName']]);
                Z([3, 'dd2']);
                Z([[7], [3, 'totalRemind']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hideSelfRemind']]
                ]);
                Z([[6], [[7], [3, 'list']], [3, 'length']]);
                Z([3, 'queryGoodsRemindList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([[7], [3, 'list']]);
                Z([3, 'createdAt']);
                Z([3, 'ack']);
                Z([3, 'h']);
                Z(z[5]);
                Z([3, '96']);
                Z([[6], [[7], [3, 'item']], [3, 'userAvatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'isMember']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_104_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_104_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_104 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_104 = true;
        var x = ['./packageCenter/pages/reminderList/reminderList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_104_1();
            var a2YC = _n('r');
            _rz(z, a2YC, 'style', 0, e, s, gg);
            var t3YC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a2YC, t3YC);
            var e4YC = _n('v');
            _rz(z, e4YC, 'class', 2, e, s, gg);
            var b5YC = _n('v');
            _rz(z, b5YC, 'class', 3, e, s, gg);
            var o6YC = _n('j');
            var x7YC = _mz(z, 'g', ['externalClass', 4, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
            _(o6YC, x7YC);
            _(b5YC, o6YC);
            var o8YC = _n('v');
            _rz(z, o8YC, 'class', 8, e, s, gg);
            var c0YC = _n('v');
            _rz(z, c0YC, 'class', 9, e, s, gg);
            var hAZC = _v();
            _(c0YC, hAZC);
            if (_oz(z, 10, e, s, gg)) {
                hAZC.wxVkey = 1;
            }
            var oBZC = _v();
            _(c0YC, oBZC);
            if (_oz(z, 11, e, s, gg)) {
                oBZC.wxVkey = 1;
            }
            hAZC.wxXCkey = 1;
            oBZC.wxXCkey = 1;
            _(o8YC, c0YC);
            var f9YC = _v();
            _(o8YC, f9YC);
            if (_oz(z, 12, e, s, gg)) {
                f9YC.wxVkey = 1;
            }
            f9YC.wxXCkey = 1;
            _(b5YC, o8YC);
            _(e4YC, b5YC);
            var cCZC = _n('v');
            _rz(z, cCZC, 'class', 13, e, s, gg);
            var oDZC = _v();
            _(cCZC, oDZC);
            if (_oz(z, 14, e, s, gg)) {
                oDZC.wxVkey = 1;
                var aFZC = _v();
                _(oDZC, aFZC);
                if (_oz(z, 15, e, s, gg)) {
                    aFZC.wxVkey = 1;
                }
                aFZC.wxXCkey = 1;
            }
            var lEZC = _v();
            _(cCZC, lEZC);
            if (_oz(z, 16, e, s, gg)) {
                lEZC.wxVkey = 1;
                var tGZC = _mz(z, 's', ['bind:loadMore', 17, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var eHZC = _v();
                _(tGZC, eHZC);
                var bIZC = function (xKZC, oJZC, oLZC, gg) {
                    var cNZC = _n('v');
                    _rz(z, cNZC, 'class', 23, xKZC, oJZC, gg);
                    var oPZC = _n('j');
                    var cQZC = _mz(z, 'g', ['externalClass', 24, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], xKZC, oJZC, gg);
                    _(oPZC, cQZC);
                    _(cNZC, oPZC);
                    var hOZC = _v();
                    _(cNZC, hOZC);
                    if (_oz(z, 28, xKZC, oJZC, gg)) {
                        hOZC.wxVkey = 1;
                    }
                    hOZC.wxXCkey = 1;
                    _(oLZC, cNZC);
                    return oLZC;
                };
                eHZC.wxXCkey = 4;
                _2z(z, 21, bIZC, e, s, gg, eHZC, 'item', 'index', 'createdAt');
                _(lEZC, tGZC);
            }
            oDZC.wxXCkey = 1;
            lEZC.wxXCkey = 1;
            lEZC.wxXCkey = 3;
            _(e4YC, cCZC);
            _(a2YC, e4YC);
            _(r, a2YC);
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
                g = '$gwx8_XC_104';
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
    $gwx8_XC_104();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/reminderList/reminderList.wxml'] = [$gwx8_XC_104, './packageCenter/pages/reminderList/reminderList.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/reminderList/reminderList.wxml'] = $gwx8_XC_104('./packageCenter/pages/reminderList/reminderList.wxml');
}
__wxRoute = 'packageCenter/pages/reminderList/reminderList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/reminderList/reminderList.js';
define(
    'packageCenter/pages/reminderList/reminderList.js',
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
        var i = require('../../../c');
        var e = require('../../$/a5');
        var a = require('../../c');
        (0, e.p)({
            pageProperties: a.cQ,
            pageNum: 1,
            data: {
                goodsInfo: {},
                list: [],
                isLoading: false,
                hasMore: true
            },
            onLoad() {
                this.initData();
            },
            initData() {
                var { quantity: t } = this.$query;
                this.setData({
                    quantity: t
                });
                i.J.listen(219, (t) => {
                    var { collectionActivityNo: i, goodsInfo: e } = t;
                    this.setData({
                        goodsInfo: e,
                        collectionActivityNo: i
                    });
                    this.queryGoodsRemindList();
                });
            },
            queryGoodsRemindList() {
                var { goodsInfo: e, collectionActivityNo: s, isLoading: o, hasMore: r, list: n } = this;
                if (!o && r) {
                    this.setData({
                        isLoading: true
                    });
                    var d = 1 === this.pageNum;
                    this.$baseRequest(
                        t(
                            t({}, a.cR),
                            {},
                            {
                                data: {
                                    page_number: this.pageNum,
                                    page_size: 20,
                                    activity_no: s,
                                    goods_id: e.goodsId
                                }
                            }
                        )
                    )
                        .then((e) => {
                            var a = {
                                isLoading: false,
                                hasMore: false
                            };
                            if (e && e.result) {
                                var { remindList: s, totalRemind: o, hideSelfRemind: r, selfRemind: h } = e.result || {};
                                a = t(
                                    t({}, a),
                                    {},
                                    {
                                        totalRemind: o,
                                        hideSelfRemind: r,
                                        selfRemind: h
                                    }
                                );
                                if ((s || []).length) {
                                    var c = (s || []).map((t) => ((t.timeSpan = (0, i.hc)(t.createdAt)), t));
                                    a.list = d ? c : n.concat(c);
                                    a.hasMore = true;
                                    this.pageNum++;
                                }
                            }
                            this.setData(a);
                        })
                        .catch((t) => {
                            this.setData({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                }
            },
            goToChat(t) {
                var { userNo: e } = (0, i.g)(t);
                (0, i.Y)({
                    toUserNo: e
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/reminderList/reminderList.js'
    }
);
require('./packageCenter/pages/reminderList/reminderList.js');
