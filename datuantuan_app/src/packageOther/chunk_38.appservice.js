$gwx15_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_32 || [];
        function gz$gwx15_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isMallForbid']],
                    [1, '店铺封禁通知'],
                    [1, '团购封禁通知']
                ]);
                Z([[6], [[7], [3, 'activityList']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'activityList']]);
                Z([3, 'activityNo']);
                Z([3, 'handle2ChainDetail']);
                Z([3, 'tr']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'firstGoodsImg']]);
                Z([3, 's7']);
                Z([3, '138']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_32 = true;
        var x = ['./packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_32_1();
            var o81 = _n('r');
            _rz(z, o81, 'style', 0, e, s, gg);
            var c01 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o81, c01);
            var f91 = _v();
            _(o81, f91);
            if (_oz(z, 2, e, s, gg)) {
                f91.wxVkey = 1;
                var hA2 = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oB2 = _v();
                _(hA2, oB2);
                var cC2 = function (lE2, oD2, aF2, gg) {
                    var eH2 = _mz(z, 'v', ['bind:tap', 10, 'class', 1, 'data-idx', 2], [], lE2, oD2, gg);
                    var bI2 = _mz(z, 'a', ['src', 13, 'vClass', 1], [], lE2, oD2, gg);
                    _(eH2, bI2);
                    _(aF2, eH2);
                    return aF2;
                };
                oB2.wxXCkey = 4;
                _2z(z, 8, cC2, e, s, gg, oB2, 'item', 'index', 'activityNo');
                _(f91, hA2);
            }
            var oJ2 = _n('t');
            _rz(z, oJ2, 'deltaHeight', 15, e, s, gg);
            _(o81, oJ2);
            var xK2 = _n('t');
            _(o81, xK2);
            f91.wxXCkey = 1;
            f91.wxXCkey = 3;
            _(r, o81);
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
                g = '$gwx15_XC_32';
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
    $gwx15_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'] = [
        $gwx15_XC_32,
        './packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'] = $gwx15_XC_32(
        './packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'
    );
}
__wxRoute = 'packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.js';
define(
    'packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.js',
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

        var t = require('../../../c');
        var i = require('../../$/a5');
        var a = require('../../c');
        (0, i.p)({
            pageProperties: a.aV,
            data: {
                isloading: false,
                hasMore: true,
                activityList: [],
                userInfo: {},
                isMallForbid: false,
                BTL_TYPE: {
                    EXPIRED: 8,
                    NO_LICENSE: 9
                },
                btlType: null
            },
            pageSize: 20,
            pageNum: 1,
            onLoad() {
                var { isMall: t = '', btl_type: i } = this.$query;
                var a = '1' === t;
                this.setData({
                    btlType: i ? parseFloat(i) : null,
                    isMallForbid: a
                });
                a || this.loadMore();
            },
            loadMore() {
                var { isloading: i, hasMore: a, activityList: e, btlType: s } = this;
                if (!i && a) {
                    this.setData({
                        isloading: false
                    });
                    this.$baseRequest({
                        url: '/api/ktt/safe/today_ban/activity/info',
                        $c: true,
                        $s: true,
                        data: {
                            page: this.pageNum,
                            pageSize: this.pageSize,
                            btlType: s
                        }
                    })
                        .then((i) => {
                            var { list: a } = i || {};
                            if (null == a ? void 0 : a.length) {
                                var s = a.map((i) => {
                                    var { firstGoodsImg: a } = i;
                                    i.firstGoodsImg = a || (0, t.ed)();
                                    return i;
                                });
                                this.setData({
                                    activityList: 1 === this.pageNum ? s : e.concat(s),
                                    isloading: false
                                });
                                this.pageNum++;
                            } else {
                                this.setData({
                                    hasMore: false,
                                    isloading: false
                                });
                            }
                        })
                        .catch((t) => {
                            this.setData({
                                isloading: false
                            });
                        });
                }
            },
            handleViewBanRule() {
                (0, t.T)({
                    pageName: 'ktt_create_chain_ban_rule'
                });
            },
            forwardToArticle: (0, t._)(function () {
                var i = false;
                var that = this;
                var e = '';
                return (0, t.n)(
                    (0, t.o)(
                        function () {
                            var { activityList: s } = that;
                            return (function () {
                                if (null == s ? void 0 : s.length) {
                                    var { activityNo: r } = s[0];
                                    return r
                                        ? (0, t.f)(
                                              that.n({
                                                  collectionActivityNo: r,
                                                  keyList: ['risk_management_article']
                                              }),
                                              function (t) {
                                                  e = (t = t || {}).riskManagementArticle || {};
                                              }
                                          )
                                        : void (i = true);
                                }
                            })();
                        },
                        function (t) {
                            that.$error({
                                e: t,
                                msg: 'fail: get activity level gray'
                            });
                        }
                    ),
                    function (a) {
                        if (i) {
                            return a;
                        }
                        (0, t.O)({
                            url: t.L.web,
                            params: {
                                src: e || 'https://mp.weixin.qq.com/s/_nclryt0YJywdw35Xn869Q'
                            }
                        });
                    }
                );
            }),
            handle2ChainDetail(i) {
                var { idx: a } = (0, t.g)(i);
                var { activityNo: e } = this.activityList[a];
                (0, t.O)({
                    url: t.L.chainDetail,
                    params: {
                        collection_activity_no: e
                    }
                });
            },
            handleToViolationList() {
                (0, t.T)({
                    pageName: 'ktt_violation_list'
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.js'
    }
);
require('./packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.js');
