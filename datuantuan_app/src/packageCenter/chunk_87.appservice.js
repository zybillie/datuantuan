$gwx8_XC_96 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_96 || [];
        function gz$gwx8_XC_96_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_96_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_96_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_96_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'showIntro']]);
                Z([1, false]);
                Z([3, 'hideIntro']);
                Z([3, '立即创建推广链接']);
                Z([3, '推广链接']);
                Z([3, 'promo-link-preview']);
                Z([3, 'dad']);
                Z([3, 'goTutor']);
                Z([3, 'ak1']);
                Z([
                    [2, '!'],
                    [[7], [3, 'promoLinkDYClicked']]
                ]);
                Z([3, 'doImpr']);
                Z([3, '5532560']);
                Z([
                    [2, '>'],
                    [[7], [3, 'totalCount']],
                    [1, 0]
                ]);
                Z([3, 'loadMoreScheme']);
                Z([[7], [3, 'schemeHasMore']]);
                Z([3, '']);
                Z([[7], [3, 'schemeList']]);
                Z([3, 'index']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '<='],
                    [[7], [3, 'totalCount']],
                    [1, 0]
                ]);
                Z([3, '暂无数据']);
                Z([[7], [3, 'showDYIntro']]);
                Z(z[2]);
                Z([3, 'wx/134a']);
                Z([3, 'da-']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_96_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_96_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_96 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_96 = true;
        var x = ['./packageCenter/pages/promoLinkPreview/promoLinkPreview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_96_1();
            var xWUC = _n('r');
            _rz(z, xWUC, 'style', 0, e, s, gg);
            var oXUC = _v();
            _(xWUC, oXUC);
            if (_oz(z, 1, e, s, gg)) {
                oXUC.wxVkey = 1;
                var fYUC = _n('el');
                _rz(z, fYUC, 'showHeader', 2, e, s, gg);
                _(oXUC, fYUC);
                var cZUC = _mz(z, 'hw', ['bind:confirm', 3, 'okText', 1], [], e, s, gg);
                _(oXUC, cZUC);
            } else {
                oXUC.wxVkey = 2;
                var c3UC = _mz(z, 'el', ['usePlace', -1, 'title', 5], [], e, s, gg);
                _(oXUC, c3UC);
                var o4UC = _n('v');
                _rz(z, o4UC, 'class', 6, e, s, gg);
                var a6UC = _n('v');
                _rz(z, a6UC, 'class', 7, e, s, gg);
                var t7UC = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
                var e8UC = _v();
                _(t7UC, e8UC);
                if (_oz(z, 10, e, s, gg)) {
                    e8UC.wxVkey = 1;
                }
                e8UC.wxXCkey = 1;
                _(a6UC, t7UC);
                var b9UC = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 11, 'data-elsn', 1], [], e, s, gg);
                _(a6UC, b9UC);
                _(o4UC, a6UC);
                var l5UC = _v();
                _(o4UC, l5UC);
                if (_oz(z, 13, e, s, gg)) {
                    l5UC.wxVkey = 1;
                    var o0UC = _mz(z, 's', ['bind:loadMore', 14, 'hasMore', 1, 'noMoreText', 2], [], e, s, gg);
                    var xAVC = _v();
                    _(o0UC, xAVC);
                    var oBVC = function (cDVC, fCVC, hEVC, gg) {
                        var cGVC = _n('ks');
                        _rz(z, cGVC, 'schemeData', 19, cDVC, fCVC, gg);
                        _(hEVC, cGVC);
                        return hEVC;
                    };
                    xAVC.wxXCkey = 4;
                    _2z(z, 17, oBVC, e, s, gg, xAVC, 'item', 'index', 'index');
                    _(l5UC, o0UC);
                    var oHVC = _n('t');
                    _(l5UC, oHVC);
                }
                l5UC.wxXCkey = 1;
                l5UC.wxXCkey = 3;
                _(oXUC, o4UC);
                var h1UC = _v();
                _(oXUC, h1UC);
                if (_oz(z, 20, e, s, gg)) {
                    h1UC.wxVkey = 1;
                    var lIVC = _n('bw');
                    _rz(z, lIVC, 'hintText', 21, e, s, gg);
                    _(h1UC, lIVC);
                }
                var o2UC = _v();
                _(oXUC, o2UC);
                if (_oz(z, 22, e, s, gg)) {
                    o2UC.wxVkey = 1;
                    var aJVC = _n('c');
                    _rz(z, aJVC, 'showClose', 23, e, s, gg);
                    var tKVC = _mz(z, 'a', ['src', 24, 'vClass', 1], [], e, s, gg);
                    _(aJVC, tKVC);
                    _(o2UC, aJVC);
                }
                h1UC.wxXCkey = 1;
                h1UC.wxXCkey = 3;
                o2UC.wxXCkey = 1;
                o2UC.wxXCkey = 3;
            }
            oXUC.wxXCkey = 1;
            oXUC.wxXCkey = 3;
            oXUC.wxXCkey = 3;
            _(r, xWUC);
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
                g = '$gwx8_XC_96';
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
    $gwx8_XC_96();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/promoLinkPreview/promoLinkPreview.wxml'] = [$gwx8_XC_96, './packageCenter/pages/promoLinkPreview/promoLinkPreview.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/promoLinkPreview/promoLinkPreview.wxml'] = $gwx8_XC_96('./packageCenter/pages/promoLinkPreview/promoLinkPreview.wxml');
}
__wxRoute = 'packageCenter/pages/promoLinkPreview/promoLinkPreview';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/promoLinkPreview/promoLinkPreview.js';
define(
    'packageCenter/pages/promoLinkPreview/promoLinkPreview.js',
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
        (0, a.p)({
            pageProperties: s.cw,
            data: {
                canGenerate: true,
                personalLimit: 0,
                personalLimitVideo: 0,
                schemeList: [],
                totalCount: 0,
                LINK_TYPE: s.a,
                schemeHasMore: true,
                showIntro: false,
                showDYIntro: false,
                promoLinkDYClicked: true,
                PROMO_SCENE: s.P
            },
            page: 1,
            pending: false,
            onLoad() {
                if (this.$query.from_banner) {
                    this.setData({
                        showIntro: true
                    });
                } else {
                    this.checkStorage().then((e) => {
                        var [a, s, o] = e;
                        if (a) {
                            s ||
                                (this.setData({
                                    showDYIntro: true
                                }),
                                t.w.setStorage({
                                    key: '132',
                                    data: true
                                }));
                        } else {
                            this.setData({
                                showIntro: true
                            });
                            t.w.setStorage({
                                key: '94',
                                data: true
                            });
                        }
                        this.setData({
                            promoLinkDYClicked: !!o
                        });
                    });
                }
                this.initData();
            },
            checkStorage: () =>
                Promise.all([
                    t.w
                        .getStorage({
                            key: '94'
                        })
                        .catch(() => false),
                    t.w
                        .getStorage({
                            key: '132'
                        })
                        .catch(() => false),
                    t.w
                        .getStorage({
                            key: '133'
                        })
                        .catch(() => false)
                ]),
            initData() {
                this.$baseRequest(
                    e(
                        e({}, s.cx),
                        {},
                        {
                            data: {
                                type: s.a.COMMON
                            }
                        }
                    )
                )
                    .then((e) => {
                        var a = (0, t.k)(e, 'result.personalLimit') || 0;
                        var s = (0, t.k)(e, 'result.personalCount') || 0;
                        var o = !(0, t.k)(e, 'result.reachTodayTotalLimit') && s < a;
                        this.setData({
                            canGenerate: o,
                            personalLimit: a
                        });
                    })
                    .catch(t.e);
                this.page = 1;
                this.setData(
                    {
                        schemeList: [],
                        totalCount: 0,
                        schemeHasMore: true
                    },
                    this.loadMoreScheme
                );
            },
            loadMoreScheme: (0, t._)(function () {
                var that = this;
                if (!that.pending) {
                    that.pending = true;
                    return (0, t.n)(
                        (0, t.o)(
                            function () {
                                var o = 1 === that.page;
                                return (0, t.f)(
                                    that.$baseRequest(
                                        e(
                                            e({}, s.cv),
                                            {},
                                            {
                                                data: {
                                                    page: that.page,
                                                    size: 10,
                                                    is_valid: true
                                                }
                                            }
                                        )
                                    ),
                                    function (s) {
                                        that.page++;
                                        var r = (0, t.k)(s, 'result.schemeList') || [];
                                        var i = (0, t.k)(s, 'result.totalCount') || 0;
                                        var n = (0, t.k)(s, 'result.serverTime') || 0;
                                        if (r.length > 0) {
                                            that.setData({
                                                schemeList: (o ? r : that.schemeList.concat(r)).map((t) =>
                                                    e(
                                                        e({}, t),
                                                        {},
                                                        {
                                                            serverTime: n
                                                        }
                                                    )
                                                ),
                                                totalCount: i,
                                                schemeHasMore: r.length > 0
                                            });
                                        } else {
                                            that.setData({
                                                schemeHasMore: false
                                            });
                                        }
                                    }
                                );
                            },
                            function () {
                                that.setData({
                                    schemeHasMore: false
                                });
                            }
                        ),
                        function () {
                            that.pending = false;
                        }
                    );
                }
            }),
            doImpr(e) {
                var { elsn: a } = (0, t.g)(e);
                if (a) {
                    this.$impr({
                        page_el_sn: a
                    });
                }
            },
            goPromoCreate(e) {
                var { elsn: a, promoScene: s, type: o = '' } = (0, t.g)(e);
                if (a) {
                    this.$click({
                        page_el_sn: a
                    });
                }
                this.canGenerate
                    ? (this.$eventChannel.cancel(302),
                      this.$eventChannel.on(302, this.initData.bind(this)),
                      (0, t.O)({
                          url: t.L.promoLinkCreate,
                          params: {
                              promo_scene: s,
                              type: o
                          }
                      }))
                    : this.$showToast({
                          title: '已达当天创建次数上限'
                      });
            },
            goHistory() {
                (0, t.O)({
                    url: t.L.promoLinkHistory
                });
            },
            goTutor() {
                this.setData({
                    promoLinkDYClicked: true
                });
                t.w.setStorage({
                    key: '133',
                    data: true
                });
                (0, t.T)({
                    pageName: 'ktt_promo_link_tutor'
                });
            },
            hideIntro() {
                this.setData({
                    showIntro: false
                });
            },
            hideDYIntro() {
                this.setData({
                    showDYIntro: false
                });
            },
            jumpDYVideo() {
                this.hideDYIntro();
                (0, t.T)({
                    pageName: 'ktt_promo_link_tutor'
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/promoLinkPreview/promoLinkPreview.js'
    }
);
require('./packageCenter/pages/promoLinkPreview/promoLinkPreview.js');
