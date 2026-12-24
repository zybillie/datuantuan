$gwx8_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_17 || [];
        function gz$gwx8_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'sk']);
                Z([[7], [3, 'enableFlex']]);
                Z([3, 'tabs']);
                Z([[7], [3, 'scrollLeft']]);
                Z([[7], [3, 'scrollTop']]);
                Z([[7], [3, 'scrollWithAnimation']]);
                Z([[7], [3, 'scrollX']]);
                Z([[7], [3, 'scrollY']]);
                Z([
                    [2, '+'],
                    [
                        [2, '?:'],
                        [[7], [3, 'enableFlex']],
                        [1, 'display: flex;'],
                        [1, '']
                    ],
                    [[7], [3, 'wrapStyle']]
                ]);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1;
        }
        function gz$gwx8_XC_17_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'tl']);
                Z([3, 'tab-item-wrap']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_2;
        }
        function gz$gwx8_XC_17_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '历史生成记录']);
                Z([3, 'daz']);
                Z([3, 'height: 60rpx;']);
                Z([[7], [3, 'TAB_LIST']]);
                Z([3, 'index']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '<='],
                        [[6], [[7], [3, 'schemeList']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'schemeHasMore']]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'schemeList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'loadMoreScheme']);
                Z([[7], [3, 'schemeHasMore']]);
                Z([3, '']);
                Z([[7], [3, 'schemeList']]);
                Z(z[5]);
                Z([[7], [3, 'item']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_17 = true;
        var x = ['./packageCenter/$/eq.wxml', './packageCenter/$/mx.wxml', './packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_17_1();
            var c4DB = _mz(
                z,
                'scroll-view',
                ['bindscroll', 0, 'enableFlex', 1, 'id', 1, 'scrollLeft', 2, 'scrollTop', 3, 'scrollWithAnimation', 4, 'scrollX', 5, 'scrollY', 6, 'style', 7, 'throttle', 8],
                [],
                e,
                s,
                gg
            );
            var h5DB = _n('slot');
            _(c4DB, h5DB);
            _(r, c4DB);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_17_2();
            var c7DB = _mz(z, 'v', ['bind:tap', 0, 'id', 1], [], e, s, gg);
            var o8DB = _n('slot');
            _(c7DB, o8DB);
            _(r, c7DB);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_17_3();
            var a0DB = _n('r');
            _rz(z, a0DB, 'style', 0, e, s, gg);
            var tAEB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a0DB, tAEB);
            var eBEB = _n('v');
            _rz(z, eBEB, 'class', 2, e, s, gg);
            var oDEB = _mz(z, 'do', ['enableFlex', -1, 'scrollWithAnimation', -1, 'scrollXAnchor', -1, 'wrapStyle', 3], [], e, s, gg);
            var xEEB = _v();
            _(oDEB, xEEB);
            var oFEB = function (cHEB, fGEB, hIEB, gg) {
                var cKEB = _n('kt');
                _rz(z, cKEB, 'key', 6, cHEB, fGEB, gg);
                _(hIEB, cKEB);
                return hIEB;
            };
            xEEB.wxXCkey = 4;
            _2z(z, 4, oFEB, e, s, gg, xEEB, 'item', 'index', 'index');
            _(eBEB, oDEB);
            var bCEB = _v();
            _(eBEB, bCEB);
            if (_oz(z, 7, e, s, gg)) {
                bCEB.wxVkey = 1;
            } else if (_oz(z, 8, e, s, gg)) {
                bCEB.wxVkey = 2;
                var oLEB = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'noMoreText', 2], [], e, s, gg);
                var lMEB = _v();
                _(oLEB, lMEB);
                var aNEB = function (ePEB, tOEB, bQEB, gg) {
                    var xSEB = _n('ks');
                    _rz(z, xSEB, 'schemeData', 14, ePEB, tOEB, gg);
                    _(bQEB, xSEB);
                    return bQEB;
                };
                lMEB.wxXCkey = 4;
                _2z(z, 12, aNEB, e, s, gg, lMEB, 'item', 'index', 'index');
                _(bCEB, oLEB);
            }
            var oTEB = _n('t');
            _(eBEB, oTEB);
            bCEB.wxXCkey = 1;
            bCEB.wxXCkey = 3;
            _(a0DB, eBEB);
            _(r, a0DB);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx8_XC_17';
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
    $gwx8_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/eq.wxml'] = [$gwx8_XC_17, './packageCenter/$/eq.wxml'];
} else {
    __wxAppCode__['packageCenter/$/eq.wxml'] = $gwx8_XC_17('./packageCenter/$/eq.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/mx.wxml'] = [$gwx8_XC_17, './packageCenter/$/mx.wxml'];
} else {
    __wxAppCode__['packageCenter/$/mx.wxml'] = $gwx8_XC_17('./packageCenter/$/mx.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml'] = [$gwx8_XC_17, './packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml'] = $gwx8_XC_17('./packageCenter/pages/promoLinkHistory/promoLinkHistory.wxml');
}
__wxRoute = 'packageCenter/$/eq';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/eq.js';
define(
    'packageCenter/$/eq.js',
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

        var t = require('../../@babel/runtime/w');
        var e = require('../../c');
        var r = {
            width: {
                tabsWrapKey: 'tabsWrapWidth',
                scrollKey: 'scrollLeft',
                lastTabsKey: 'lastTabsHeight'
            },
            height: {
                tabsWrapKey: 'tabsWrapHeight',
                scrollKey: 'scrollTop',
                lastTabsKey: 'lastTabsWidth'
            }
        };
        (0, e.p)({
            relations: {
                mx: {
                    type: 'child',
                    linked: function (t) {
                        if ('function' == typeof (null == t ? void 0 : t.getSelfTabRect)) {
                            this.tk(t);
                        }
                    }
                }
            },
            p: {
                scrollXAnchor: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.s({
                                scrollX: true
                            });
                        }
                    }
                ],
                scrollYAnchor: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.s({
                                scrollY: true
                            });
                        }
                    }
                ],
                anchorDelta: [1, 0],
                wrapStyle: [0, ''],
                enableFlex: [2, false],
                scrollX: [2, false],
                scrollY: [2, false],
                scrollWithAnimation: [2, false],
                reCalcDomInfoTrigger: [
                    2,
                    false,
                    (0, e._)(function (t, r) {
                        var that = this;
                        return (0, e.D)(function () {
                            if (t !== r) {
                                if (that.tabsRect) {
                                    var { width: l, height: o } = that.tabsRect;
                                    that.lastTabsWidth = l;
                                    that.lastTabsHeight = o;
                                }
                                return (0, e.f)(that.ti(), function (t) {
                                    that.tabsRect = t;
                                    that.tabsWrapWidth = 0;
                                    that.tabsWrapHeight = 0;
                                    var r = (that.getRelationNodes('./tabItem/tabItem') || []).map((t) => that.tk(t));
                                    return (0, e.f)(Promise.all(r), function () {
                                        if (that.curSelectKey) {
                                            that.tabScroll(that.curSelectKey);
                                        }
                                    });
                                });
                            }
                        });
                    })
                ]
            },
            d: {
                scrollLeft: 0,
                scrollTop: 0
            },
            scrollTop: 0,
            scrollLeft: 0,
            domInfoMap: {},
            tabsRect: void 0,
            lastTabsWidth: 0,
            lastTabsHeight: 0,
            tabsWrapWidth: 0,
            tabsWrapHeight: 0,
            curSelectKey: '',
            lifetimes: {
                attached() {
                    this.domInfoMap = {};
                    this.scrollTop = 0;
                    this.scrollLeft = 0;
                    this.sk = (0, e.bV)(this.sk, 200);
                }
            },
            m: {
                tabScroll: (0, e._)(function (t) {
                    var r = false;
                    var that = this;
                    var { anchorDelta: l, scrollXAnchor: o, scrollYAnchor: i } = that;
                    if (o || i) {
                        return (0, e.d)(
                            function () {
                                if (that.domInfoMap && that.domInfoMap[t]) {
                                    var { left: a, top: c, width: n, height: f } = that.domInfoMap[t];
                                    return (0, e.d)(
                                        function () {
                                            if (!that.tabsRect) {
                                                return (0, e.f)(that.ti(), function (t) {
                                                    that.tabsRect = t;
                                                });
                                            }
                                        },
                                        function () {
                                            if (that.tabsRect) {
                                                var { top: t, left: h, width: u, height: b } = that.tabsRect;
                                                var p = {};
                                                if (o) {
                                                    p.scrollLeft = a - h + n / 2 - u / 2 + l;
                                                }
                                                if (i) {
                                                    p.scrollTop = c - t + f / 2 - b / 2 + l;
                                                }
                                                (0, e.aE)(p) || that.s(p);
                                            } else {
                                                r = true;
                                            }
                                        }
                                    );
                                }
                            },
                            function (e) {
                                if (r) {
                                    return e;
                                }
                                that.curSelectKey = t;
                            }
                        );
                    }
                }),
                ti() {
                    return new Promise((t) => {
                        uni.createSelectorQuery()
                            .in(this)
                            .select('#tabs')
                            .boundingClientRect((e) => {
                                e ? t(e) : t();
                            })
                            .exec();
                    });
                },
                tj: (0, e._)(function (t) {
                    var that = this;
                    var l = that[r[t].scrollKey];
                    return that.tabsRect
                        ? (0, e.d)(
                              function () {
                                  if (that.tabsRect[t] > that[r[t].lastTabsKey]) {
                                      var o = r[t].tabsWrapKey;
                                      return (0, e.d)(
                                          function () {
                                              if (!that[o]) {
                                                  return (0, e.f)(
                                                      (0, e.eW)({
                                                          $this: that,
                                                          selector: '#tabs-wrap',
                                                          field: t
                                                      }),
                                                      function (t) {
                                                          that[o] = t;
                                                      }
                                                  );
                                              }
                                          },
                                          function () {
                                              var e = that[o] - that.tabsRect[t];
                                              if (that[r[t].scrollKey] > e) {
                                                  l = e;
                                              }
                                          }
                                      );
                                  }
                              },
                              function () {
                                  return l;
                              }
                          )
                        : l;
                }),
                tk(r) {
                    var that = this;
                    return new Promise(
                        (0, e._)(function (l) {
                            return (0, e.f)(r.getSelfTabRect(), function (r) {
                                var { key: o, left: i, top: a } = r;
                                return (0, e.f)(that.tj('width'), function (c) {
                                    return (0, e.f)(that.tj('height'), function (e) {
                                        that.domInfoMap[o] = t(
                                            t({}, r),
                                            {},
                                            {
                                                left: i + c,
                                                top: a + e
                                            }
                                        );
                                        l('done');
                                    });
                                });
                            });
                        })
                    );
                },
                sk(t) {
                    var { scrollTop: r, scrollLeft: s } = (0, e.g)(t);
                    this.scrollTop = r;
                    this.scrollLeft = s;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/eq.js'
    }
);
require('./packageCenter/$/eq.js');
__wxRoute = 'packageCenter/$/mx';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/mx.js';
define(
    'packageCenter/$/mx.js',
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

        var e = require('../../@babel/runtime/w');
        (0, require('../../c').p)({
            relations: {
                eq: {
                    type: 'parent'
                }
            },
            p: {
                key: [0, '']
            },
            d: {},
            lifetimes: {
                attached() {}
            },
            m: {
                getSelfTabRect() {
                    return new Promise((t) => {
                        uni.createSelectorQuery()
                            .in(this)
                            .select('#tab-item-wrap')
                            .boundingClientRect((r) => {
                                if (r) {
                                    t(
                                        e(
                                            {
                                                key: this.key
                                            },
                                            r
                                        )
                                    );
                                }
                            })
                            .exec();
                    });
                },
                tl() {
                    (this.getRelationNodes('eq') || []).forEach((e) => {
                        e.tabScroll(this.key);
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/mx.js'
    }
);
require('./packageCenter/$/mx.js');
__wxRoute = 'packageCenter/pages/promoLinkHistory/promoLinkHistory';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/promoLinkHistory/promoLinkHistory.js';
define(
    'packageCenter/pages/promoLinkHistory/promoLinkHistory.js',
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
        var i = require('../../c');
        require('../../../n/bh/a');
        var { navBarHeight: r } = (0, t.H)();
        var n = [
            {
                index: 0,
                key: i.P.ACTIVITY,
                text: '团购页',
                type: i.a.COMMON
            },
            {
                index: 1,
                key: i.P.CAPTAIN,
                text: '个人主页',
                type: i.a.COMMON
            },
            {
                index: 2,
                key: i.P.WORK_WECHAT,
                text: '添加企微页'
            },
            {
                index: 3,
                key: i.P.ACTIVITY,
                text: 'H5落地页',
                type: i.a.OUT_H5_LINK,
                list: [i.P.CAPTAIN, i.P.ACTIVITY]
            },
            {
                index: 4,
                key: i.P.LOCAL_LIFE,
                type: i.a.GROUP_PASSWORD,
                text: '团口令',
                list: [i.P.CAPTAIN, i.P.ACTIVITY]
            },
            {
                index: 5,
                key: i.P.LOCAL_LIFE,
                text: '本地生活',
                list: [12, 13, 14]
            }
        ];
        (0, a.p)({
            pageProperties: i.cu,
            data: {
                schemeList: [],
                currentTab: i.P.ACTIVITY,
                currentIdx: 0,
                TAB_LIST: n,
                type: 1,
                navBarHeight: r,
                LINK_TYPE: i.a
            },
            page: 1,
            pending: false,
            onLoad() {
                this.initData();
            },
            initData() {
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
                    var { currentTab: r, currentIdx: s, type: c } = that;
                    that.pending = true;
                    return (0, t.n)(
                        (0, t.o)(
                            function () {
                                var u = 1 === that.page;
                                var h = (0, t.k)(n, s + '.list') || [];
                                var o = {
                                    page: that.page,
                                    size: 10
                                };
                                if (c) {
                                    o.type = c;
                                }
                                h.length ? (o.scene_list = h) : (o.scene = r);
                                return (0, t.f)(
                                    that.$baseRequest(
                                        e(
                                            e({}, i.cv),
                                            {},
                                            {
                                                data: o
                                            }
                                        )
                                    ),
                                    function (i) {
                                        that.page++;
                                        var r = (0, t.k)(i, 'result.schemeList') || [];
                                        var n = (0, t.k)(i, 'result.totalCount') || 0;
                                        var s = (0, t.k)(i, 'result.serverTime') || 0;
                                        r.length > 0
                                            ? that.setData({
                                                  schemeList: (u ? r : that.schemeList.concat(r)).map((t) =>
                                                      e(
                                                          e({}, t),
                                                          {},
                                                          {
                                                              serverTime: s
                                                          }
                                                      )
                                                  ),
                                                  totalCount: n,
                                                  schemeHasMore: r.length > 0
                                              })
                                            : that.setData({
                                                  schemeHasMore: false
                                              });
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
            switchTab(e) {
                var { tab: a, idx: i, type: r = 0 } = (0, t.g)(e);
                this.setData(
                    {
                        currentTab: a,
                        currentIdx: i,
                        type: r
                    },
                    this.initData
                );
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/promoLinkHistory/promoLinkHistory.js'
    }
);
require('./packageCenter/pages/promoLinkHistory/promoLinkHistory.js');
