$gwx3_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_12 || [];
        function gz$gwx3_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '选择自提点']);
                Z([3, 'a_2']);
                Z([3, 'body']);
                Z([3, 'handleSearch']);
                Z([3, 'aea']);
                Z([3, '搜索自提点名称']);
                Z([3, 'color: #9C9C9C']);
                Z([3, 'uW']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z([1, 100]);
                Z([[7], [3, 'showList']]);
                Z([3, 'index']);
                Z([3, 'handleClick']);
                Z([3, 'a_5']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'siteNo']],
                    [[7], [3, 'selectSiteNo']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_12 = true;
        var x = ['./mainAsy/a/b6.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_12_1();
            var bYE = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var oZE = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var x1E = _mz(z, 'eg', ['bind:onSearch', 5, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(oZE, x1E);
            var o2E = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var f3E = _v();
            _(o2E, f3E);
            var c4E = function (o6E, h5E, c7E, gg) {
                var l9E = _mz(z, 'v', ['bindtap', 17, 'class', 1, 'data-item', 2], [], o6E, h5E, gg);
                var a0E = _v();
                _(l9E, a0E);
                if (_oz(z, 20, o6E, h5E, gg)) {
                    a0E.wxVkey = 1;
                }
                a0E.wxXCkey = 1;
                _(c7E, l9E);
                return c7E;
            };
            f3E.wxXCkey = 2;
            _2z(z, 15, c4E, e, s, gg, f3E, 'item', 'index', 'index');
            _(oZE, o2E);
            _(bYE, oZE);
            _(r, bYE);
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
                g = '$gwx3_XC_12';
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
    $gwx3_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b6.wxml'] = [$gwx3_XC_12, './mainAsy/a/b6.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b6.wxml'] = $gwx3_XC_12('./mainAsy/a/b6.wxml');
}
__wxRoute = 'mainAsy/a/b6';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b6.js';
define(
    'mainAsy/a/b6.js',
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
        var t = require('../../c');
        var s = {
            url: '/api/ktt_order/business/modify/self_site',
            $s: true
        };
        var i = {
            url: '/api/ktt_gateway/activity/site/page/get'
        };
        function a(s) {
            return (0, t.b)(
                e(
                    e(e({}, i), s),
                    {},
                    {
                        noErrorToast: true,
                        convertRequestToSnake: true,
                        convertToCamel: true
                    }
                )
            )
                .then(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    return e.result;
                })
                .catch(() => []);
        }
        (0, t.p)({
            p: {
                orderSn: String,
                activityNo: String,
                itemActivityNo: String,
                isHelpSellOrder: [2, false],
                selfPickSiteNo: [0, '']
            },
            componentId: t.al.mentionAddressDialog,
            d: {
                show: false,
                selectSiteNo: '',
                searchValue: '',
                showList: [],
                isLoading: false,
                selectedSiteHasSiteManager: false
            },
            isLock: false,
            pageNumber: 1,
            attached() {
                this.pageNumber = 1;
                this.uU();
                this.uV();
                this.handleSearch = (0, t.bV)(this.handleSearch, 600);
            },
            m: {
                close() {
                    this.t('close');
                },
                getListParams() {
                    var { activityNo: e, itemActivityNo: t, isHelpSellOrder: s, searchValue: i } = this;
                    return {
                        keyword: i,
                        collectionActivityNo: e,
                        helpSellActivityNo: t,
                        queryAllHelpSellSite: s
                    };
                },
                uU() {
                    var { selfPickSiteNo: t } = this;
                    this.pageNumber = 1;
                    a({
                        data: e(
                            e({}, this.getListParams()),
                            {},
                            {
                                pageNo: 1,
                                pageSize: 10
                            }
                        )
                    })
                        .then((e) => {
                            var s = (e || {}).addressInfoVos || [];
                            this.pageNumber++;
                            this.s({
                                show: true,
                                hasMore: true,
                                selectSiteNo: t,
                                showList: s
                            });
                        })
                        .catch(() => {
                            this.$showToast({
                                title: '无自提点可修改'
                            });
                        });
                },
                uV: (0, t._)(function () {
                    var that = this;
                    var { selfPickSiteNo: i } = that;
                    return (0, t.f)(
                        that.$baseRequest(
                            e(
                                e({}, t.ft),
                                {},
                                {
                                    data: {
                                        collectionSiteNos: [i]
                                    }
                                }
                            )
                        ),
                        function (e) {
                            if ((0, t.k)(e, 'result.addressInfoVos.0.siteManagerUserNo')) {
                                that.s({
                                    selectedSiteHasSiteManager: true
                                });
                            }
                        }
                    );
                }),
                handleSearch(e) {
                    var { value: s } = (0, t.g)(e);
                    if (s !== this.searchValue) {
                        this.s(
                            {
                                searchValue: s
                            },
                            () => {
                                this.pageNumber = 1;
                                this.uU();
                            }
                        );
                    }
                },
                uW() {
                    var { isLoading: t } = this;
                    if (!t) {
                        this.s({
                            isLoading: true
                        });
                        var { showList: s = [] } = this;
                        a({
                            data: e(
                                e({}, this.getListParams()),
                                {},
                                {
                                    pageNo: this.pageNumber,
                                    pageSize: 10
                                }
                            )
                        })
                            .then((e) => {
                                var t = (e || {}).addressInfoVos || [];
                                if (t && t.length > 0) {
                                    this.pageNumber++;
                                    this.s({
                                        showList: s.concat(t),
                                        hasMore: true
                                    });
                                } else {
                                    if (1 === this.pageNumber) {
                                        this.s({
                                            hasMore: false,
                                            showList: []
                                        });
                                    } else {
                                        this.s({
                                            hasMore: false
                                        });
                                    }
                                }
                                this.s({
                                    isLoading: false
                                });
                            })
                            .catch(() => {
                                this.s({
                                    isLoading: false,
                                    hasMore: false
                                });
                            });
                    }
                },
                handleClick(e) {
                    if (!this.isLock) {
                        this.isLock = true;
                        var { selectSiteNo: s } = this;
                        var { item: i } = (0, t.g)(e);
                        i.siteNo !== s
                            ? this.selectedSiteHasSiteManager
                                ? t.w
                                      .showModal({
                                          title: '确认要更换自提点吗？',
                                          content: '若该自提点已设置佣金，则佣金仍给原自提点管理员。',
                                          confirmText: '确认更换',
                                          confirmColor: '#07c160'
                                      })
                                      .then((e) => {
                                          this.isLock = false;
                                          if (e && e.confirm) {
                                              this.handleModify(i);
                                          }
                                      })
                                : this.handleModify(i)
                            : (this.isLock = false);
                    }
                },
                handleModify(i) {
                    var { orderSn: a } = this;
                    (function (i) {
                        if (void 0 === i) {
                            i = {};
                        }
                        return (0, t.b)(e(e({}, s), i));
                    })({
                        data: {
                            parentOrderSn: a,
                            selfSiteNo: i.siteNo
                        }
                    })
                        .then((e) => {
                            this.isLock = false;
                            e && e.success
                                ? (this.s({
                                      selectSiteNo: i.siteNo
                                  }),
                                  this.$showToast({
                                      title: '修改自提点成功'
                                  }),
                                  this.uX(i),
                                  this.close())
                                : this.$showToast({
                                      title: '修改自提点失败'
                                  });
                        })
                        .catch(() => {
                            this.isLock = false;
                        });
                },
                uX(e) {
                    var { mobile: t, receiveName: s, shippingAddress: i, siteName: a, siteNo: o } = e;
                    this.t('submit', {
                        selfPickSiteNo: o,
                        selfPickUpAddress: i,
                        selfPickUpContactMobile: t,
                        selfPickUpContactName: s,
                        selfPickUpSiteName: a
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b6.js'
    }
);
require('./mainAsy/a/b6.js');
