$gwx7_XC_111 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_111 || [];
        function gz$gwx7_XC_111_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'bsh']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'n8']);
                Z([[6], [[7], [3, 'item']], [3, 'recentVisitStr']]);
                Z(z[4]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'userNo']],
                        [[7], [3, 'curUserNo']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isBlacklist']]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1;
        }
        function gz$gwx7_XC_111_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isSetAdminPage']],
                    [1, '管理员设置'],
                    [1, '帮卖团长设置']
                ]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[7], [3, 'searchInputText']]
                    ]
                ]);
                Z([3, 'gn8']);
                Z([[6], [[7], [3, 'followerList']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'followerList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 200]);
                Z([[7], [3, 'followerList']]);
                Z([3, 'index']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'handleItemClick']);
                Z([[7], [3, 'curUserNo']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'isSetAdminPage']]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_111 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_111 = true;
        var x = ['./packageToB/pages/setAdmin/a/a.wxml', './packageToB/pages/setAdmin/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_111_1();
            var oL7C = _mz(z, 'v', ['class', 0, 'data-item', 1], [], e, s, gg);
            var fM7C = _n('g');
            _rz(z, fM7C, 'src', 2, e, s, gg);
            _(oL7C, fM7C);
            var cN7C = _n('v');
            _rz(z, cN7C, 'class', 3, e, s, gg);
            var hO7C = _v();
            _(cN7C, hO7C);
            if (_oz(z, 4, e, s, gg)) {
                hO7C.wxVkey = 1;
                var cQ7C = _v();
                _(hO7C, cQ7C);
                if (_oz(z, 5, e, s, gg)) {
                    cQ7C.wxVkey = 1;
                }
                cQ7C.wxXCkey = 1;
            }
            var oP7C = _v();
            _(cN7C, oP7C);
            if (_oz(z, 6, e, s, gg)) {
                oP7C.wxVkey = 1;
            }
            hO7C.wxXCkey = 1;
            oP7C.wxXCkey = 1;
            _(oL7C, cN7C);
            _(r, oL7C);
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
            var z = gz$gwx7_XC_111_2();
            var lS7C = _n('r');
            _rz(z, lS7C, 'style', 0, e, s, gg);
            var tU7C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lS7C, tU7C);
            var aT7C = _v();
            _(lS7C, aT7C);
            if (_oz(z, 2, e, s, gg)) {
                aT7C.wxVkey = 1;
            }
            var eV7C = _n('v');
            _rz(z, eV7C, 'class', 3, e, s, gg);
            var bW7C = _v();
            _(eV7C, bW7C);
            if (_oz(z, 4, e, s, gg)) {
                bW7C.wxVkey = 1;
                var oX7C = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
                var xY7C = _v();
                _(oX7C, xY7C);
                var oZ7C = function (c27C, f17C, h37C, gg) {
                    var c57C = _v();
                    _(h37C, c57C);
                    if (_oz(z, 11, c27C, f17C, gg)) {
                        c57C.wxVkey = 1;
                    }
                    var o67C = _mz(z, 'mt', ['bind:handleItemClick', 12, 'curUserNo', 1, 'index', 2, 'isSetAdmin', 3, 'item', 4], [], c27C, f17C, gg);
                    _(h37C, o67C);
                    c57C.wxXCkey = 1;
                    return h37C;
                };
                xY7C.wxXCkey = 4;
                _2z(z, 9, oZ7C, e, s, gg, xY7C, 'item', 'index', 'index');
                _(bW7C, oX7C);
            } else if (_oz(z, 17, e, s, gg)) {
                bW7C.wxVkey = 2;
            }
            bW7C.wxXCkey = 1;
            bW7C.wxXCkey = 3;
            _(lS7C, eV7C);
            var l77C = _n('an');
            _rz(z, l77C, 'id', 18, e, s, gg);
            _(lS7C, l77C);
            aT7C.wxXCkey = 1;
            _(r, lS7C);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx7_XC_111';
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
    $gwx7_XC_111();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/setAdmin/a/a.wxml'] = [$gwx7_XC_111, './packageToB/pages/setAdmin/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/setAdmin/a/a.wxml'] = $gwx7_XC_111('./packageToB/pages/setAdmin/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/setAdmin/index.wxml'] = [$gwx7_XC_111, './packageToB/pages/setAdmin/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/setAdmin/index.wxml'] = $gwx7_XC_111('./packageToB/pages/setAdmin/index.wxml');
}
__wxRoute = 'packageToB/pages/setAdmin/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/setAdmin/a/a.js';
define(
    'packageToB/pages/setAdmin/a/a.js',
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

        export default {
            data() {
                return {
                    isSelf: '',
                    isSetAdminPage: '',
                    followerList: '',
                    hasMore: false,
                    realSearchText: '',
                    searchInputText: ''
                };
            },
            props: {
                isSetAdmin: {
                    type: Boolean,
                    default: true
                },
                item: {
                    type: Object,
                    default: () => ({})
                },
                curUserNo: {
                    type: String,
                    default: ''
                },
                index: {
                    type: Number,
                    default: 0
                }
            },
            methods: {
                handleItemClick(e) {
                    var t = e.currentTarget.dataset.item || {};
                    this.$emit('handleItemClick', {
                        detail: {
                            item: t,
                            index: this.index
                        }
                    });
                }
            },
            created: function () {}
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/setAdmin/a/a.js'
    }
);
require('./packageToB/pages/setAdmin/a/a.js');
__wxRoute = 'packageToB/pages/setAdmin/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/setAdmin/index.js';
define(
    'packageToB/pages/setAdmin/index.js',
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
        var r = require('../../$/a5');
        var i = require('../../c');
        require('../../../n/bh/a');
        var a = (r) => {
            if (!r) {
                return [];
            }
            var i = parseInt(new Date().getTime() / 1000, 10);
            return r.map((r) =>
                e(
                    e({}, r),
                    {},
                    {
                        recentVisitStr: r.recentVisitAt ? t.N.timeSpan(parseInt(r.recentVisitAt / 1000, 10), i) : '',
                        orderAmtStr: t.N.price(r.orderAmt, 100)
                    }
                )
            );
        };
        var { navBarHeight: n } = (0, t.H)();
        (0, r.p)({
            pageProperties: i.dM,
            mixins: [t.gZ],
            pageNumber: 1,
            data: {
                navBarHeight: n,
                isSelf: true,
                curUserNo: '',
                followerList: [],
                hasMore: true,
                total: 0,
                searchInputText: '',
                realSearchText: '',
                isSetAdminPage: false,
                freqShowStore: {
                    22: false,
                    23: false
                }
            },
            nextPullId: 1,
            listLoading: false,
            adminSetting: false,
            onLoad: (0, t._)(function (e) {
                var that = this;
                var i = (0, t.ae)();
                var { type: a } = that.$query;
                (0, t.aq)({
                    page_el_sn: 3100514,
                    extParams: {
                        type: that.$query.type
                    }
                });
                that.query = e || {};
                var n = that.$getCurrentProxyUserNo() || i;
                that.setData(
                    {
                        curUserNo: that.$getCurrentProxyUserNo() || i,
                        isSelf: n === i,
                        isSetAdminPage: 'admin' === a
                    },
                    () => {
                        that.loadFirstPage();
                    }
                );
                that.checkFrequencyShow();
                return (0, t.f)();
            }),
            loadFirstPage: (0, t._)(function (e) {
                var that = this;
                var { realSearchText: n } = that;
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            that.nextPullId = 1;
                            that.listLoading = true;
                            that.$showLoading({
                                title: '加载中'
                            });
                            return (0, t.f)(
                                (0, i.dN)({
                                    data: {
                                        pull_id: that.nextPullId,
                                        size: e || 10,
                                        search_key_word: n || ''
                                    }
                                }),
                                function (e) {
                                    that.listLoading = false;
                                    that.$hideLoading();
                                    var { list: t, nxPullId: i } = e;
                                    t && t.length
                                        ? (uni.pageScrollTo({
                                              scrollTop: 0
                                          }),
                                          (that.nextPullId = i),
                                          that.setData({
                                              followerList: a(t),
                                              hasMore: true
                                          }))
                                        : that.setData({
                                              followerList: [],
                                              hasMore: false
                                          });
                                }
                            );
                        },
                        function () {
                            that.$hideLoading();
                            that.listLoading = false;
                        }
                    )
                );
            }),
            loadMore() {
                var { followerList: e = [], realSearchText: t } = this;
                if (!this.listLoading) {
                    this.listLoading = true;
                    return (0, i.dN)({
                        data: {
                            pull_id: this.nextPullId,
                            size: 10,
                            search_key_word: t || ''
                        }
                    })
                        .then((t) => {
                            var { list: r, nxPullId: i } = t || {};
                            this.listLoading = false;
                            r && r.length
                                ? ((this.nextPullId = i),
                                  this.setData({
                                      followerList: (1 === this.nextPullId ? [] : e).concat(a(r)),
                                      hasMore: true
                                  }))
                                : this.setData({
                                      hasMore: false
                                  });
                        })
                        .catch(() => {
                            this.listLoading = false;
                        });
                }
            },
            trySearch() {
                var { searchInputText: e } = this;
                this.setData({
                    realSearchText: e
                });
                this.loadFirstPage();
            },
            onSearchTextChange(e) {
                var t = e.detail.value;
                var { realSearchText: r } = this;
                this.setData({
                    searchInputText: t
                });
                if (!t && r) {
                    this.trySearch();
                }
            },
            clearSearch() {
                var { realSearchText: e } = this;
                this.setData({
                    searchInputText: ''
                });
                if (e) {
                    this.trySearch();
                }
            },
            handleItemClick: (0, t._)(function (e) {
                var that = this;
                (0, t.y)({
                    page_el_sn: 3100514,
                    extParams: {
                        type: that.$query.type
                    }
                });
                var i = e.detail.item || {};
                var a = e.detail.index || 0;
                if (that.isSetAdminPage) {
                    that.setAdmin(i, a);
                    return (0, t.f)();
                }
                that.setHelpSell(i, a);
            }),
            setAdmin: (0, t._)(function (e, r) {
                var a = false;
                var that = this;
                var { isAdmin: o, userNo: s, isBlacklist: l, nickname: c } = e;
                return (0, t.d)(
                    function () {
                        if (!o && (0, t.k)(that, 'freqShowStore.23')) {
                            return (0, t.f)(
                                that.$showModal({
                                    title: '确认将' + c + '设为管理员？',
                                    content: '管理员可帮助团长完成开团/发货/核销/售后操作（不可提现），具体权限可在【管理员信息】页管理',
                                    cancelText: '再想想',
                                    confirmText: '设为管理员',
                                    confirmColor: '#07C160'
                                }),
                                function (e) {
                                    that.hideFrequencyShow(23);
                                    (e && e.confirm) || (a = true);
                                }
                            );
                        }
                    },
                    function (c) {
                        if (a) {
                            return c;
                        }
                        var { isSelf: d, curUserNo: u } = that;
                        var h = o ? 0 : 1;
                        return (function () {
                            if (d && s !== u && !l) {
                                var { isAdmin: a } = e || {};
                                if (that.adminSetting) {
                                    return;
                                }
                                return (0, t.G)(
                                    (0, t.o)(
                                        function () {
                                            that.adminSetting = true;
                                            return (0, t.f)(
                                                (0, i.dO)({
                                                    data: {
                                                        user_no: e.userNo,
                                                        op: h
                                                    }
                                                }),
                                                function () {
                                                    that.adminSetting = false;
                                                    (0, t.h)({
                                                        title: a ? '管理员身份已取消' : '管理员设置成功',
                                                        icon: 'none'
                                                    });
                                                    var { followerList: e } = that;
                                                    e[r].isAdmin = !e[r].isAdmin;
                                                    that.setData({
                                                        followerList: e
                                                    });
                                                }
                                            );
                                        },
                                        function () {
                                            (0, t.h)({
                                                title: '设置失败',
                                                icon: 'none'
                                            });
                                            that.adminSetting = false;
                                        }
                                    )
                                );
                            }
                        })();
                    }
                );
            }),
            setHelpSell: (0, t._)(function (e, r) {
                var a = false;
                var that = this;
                var { userNo: o = '', isHelpSell: s, nickname: l } = e || {};
                return (0, t.d)(
                    function () {
                        if (!s && (0, t.k)(that, 'freqShowStore.22')) {
                            return (0, t.f)(
                                that.$showModal({
                                    title: '确认将' + l + '设为帮卖团长？',
                                    content: '帮卖团长可以看到商品的帮卖价格与帮卖佣金，帮你卖货，并为你推荐更多帮卖团长',
                                    cancelText: '再想想',
                                    confirmText: '设为帮卖团长',
                                    confirmColor: '#07C160'
                                }),
                                function (e) {
                                    that.hideFrequencyShow(22);
                                    (e && e.confirm) || (a = true);
                                }
                            );
                        }
                    },
                    function (e) {
                        return a
                            ? e
                            : (0, t.G)(
                                  (0, t.o)(
                                      function () {
                                          return (0, t.f)(
                                              (0, i.dP)({
                                                  data: {
                                                      user_no: o,
                                                      op: s ? 0 : 1
                                                  }
                                              }),
                                              function () {
                                                  var { followerList: e } = that;
                                                  e[r].isHelpSell = !e[r].isHelpSell;
                                                  that.setData({
                                                      followerList: e
                                                  });
                                                  (0, t.h)({
                                                      title: s ? '帮卖团长身份已取消' : '帮卖团长设置成功',
                                                      icon: 'none'
                                                  });
                                              }
                                          );
                                      },
                                      function () {
                                          (0, t.h)({
                                              title: '设置失败',
                                              icon: 'none'
                                          });
                                      }
                                  )
                              );
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/setAdmin/index.js'
    }
);
require('./packageToB/pages/setAdmin/index.js');
