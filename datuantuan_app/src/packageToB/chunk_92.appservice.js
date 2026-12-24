$gwx7_XC_106 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_106 || [];
        function gz$gwx7_XC_106_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_106_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_106_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_106_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleSelect']);
                Z([3, 'h74']);
                Z([[7], [3, 'disabled']]);
                Z([[7], [3, 'select']]);
                Z([3, 'h75']);
                Z([3, 'a48']);
                Z([[6], [[7], [3, 'noticeInfo']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'noticeInfo']], [3, 'userNo']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_106_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_106_1;
        }
        function gz$gwx7_XC_106_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_106_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_106_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_106_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '待付款名单']);
                Z([
                    [2, '+'],
                    [[6], [[7], [3, 'userList']], [3, 'length']],
                    [[6], [[7], [3, 'hasNoticeList']], [3, 'length']]
                ]);
                Z([3, 'loadUnpayList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'userList']]);
                Z([3, 'userNo']);
                Z([3, 'handleSelect']);
                Z([3, 'sendSingleNotice']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]);
                Z([[7], [3, 'hasNoticeList']]);
                Z(z[9]);
                Z(z[12]);
                Z(z[13]);
                Z([3, '164']);
                Z([3, 'tl']);
                Z([3, 'handleSelectAll']);
                Z([3, 'b-c']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'userList']], [3, 'length']]
                ]);
                Z([[7], [3, 'selectAll']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_106_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_106_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_106 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_106 = true;
        var x = ['./packageToB/pages/pendingPayList/b/a.wxml', './packageToB/pages/pendingPayList/pendingPayList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_106_1();
            var tQ4C = _mz(z, 'v', ['bind:tap', 0, 'class', 1], [], e, s, gg);
            var eR4C = _mz(z, 'm', ['disabled', 2, 'select', 1], [], e, s, gg);
            _(tQ4C, eR4C);
            var bS4C = _n('v');
            _rz(z, bS4C, 'class', 4, e, s, gg);
            var xU4C = _mz(z, 'g', ['externalClass', 5, 'src', 1], [], e, s, gg);
            _(bS4C, xU4C);
            var oT4C = _v();
            _(bS4C, oT4C);
            if (_oz(z, 7, e, s, gg)) {
                oT4C.wxVkey = 1;
            }
            oT4C.wxXCkey = 1;
            _(tQ4C, bS4C);
            _(r, tQ4C);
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
            var z = gz$gwx7_XC_106_2();
            var fW4C = _n('r');
            _rz(z, fW4C, 'style', 0, e, s, gg);
            var hY4C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fW4C, hY4C);
            var cX4C = _v();
            _(fW4C, cX4C);
            if (_oz(z, 2, e, s, gg)) {
                cX4C.wxVkey = 1;
                var oZ4C = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var c14C = _v();
                _(oZ4C, c14C);
                var o24C = function (a44C, l34C, t54C, gg) {
                    var b74C = _mz(z, 'u6', ['bind:onselect', 10, 'bind:onsendNotice', 1, 'noticeInfo', 2, 'select', 3], [], a44C, l34C, gg);
                    _(t54C, b74C);
                    return t54C;
                };
                c14C.wxXCkey = 4;
                _2z(z, 8, o24C, e, s, gg, c14C, 'item', 'index', 'userNo');
                var o84C = _v();
                _(oZ4C, o84C);
                var x94C = function (fA5C, o04C, cB5C, gg) {
                    var oD5C = _mz(z, 'u6', ['disabled', -1, 'noticeInfo', 16, 'select', 1], [], fA5C, o04C, gg);
                    _(cB5C, oD5C);
                    return cB5C;
                };
                o84C.wxXCkey = 4;
                _2z(z, 14, x94C, e, s, gg, o84C, 'item', 'index', 'userNo');
                _(cX4C, oZ4C);
            }
            var cE5C = _n('t');
            _rz(z, cE5C, 'deltaHeight', 18, e, s, gg);
            _(fW4C, cE5C);
            var oF5C = _n('v');
            _rz(z, oF5C, 'class', 19, e, s, gg);
            var lG5C = _mz(z, 'v', ['bind:tap', 20, 'class', 1], [], e, s, gg);
            var aH5C = _mz(z, 'm', ['disabled', 22, 'select', 1], [], e, s, gg);
            _(lG5C, aH5C);
            _(oF5C, lG5C);
            var tI5C = _n('t');
            _(oF5C, tI5C);
            _(fW4C, oF5C);
            cX4C.wxXCkey = 1;
            cX4C.wxXCkey = 3;
            _(r, fW4C);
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
                g = '$gwx7_XC_106';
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
    $gwx7_XC_106();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/pendingPayList/b/a.wxml'] = [$gwx7_XC_106, './packageToB/pages/pendingPayList/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/pendingPayList/b/a.wxml'] = $gwx7_XC_106('./packageToB/pages/pendingPayList/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/pendingPayList/pendingPayList.wxml'] = [$gwx7_XC_106, './packageToB/pages/pendingPayList/pendingPayList.wxml'];
} else {
    __wxAppCode__['packageToB/pages/pendingPayList/pendingPayList.wxml'] = $gwx7_XC_106('./packageToB/pages/pendingPayList/pendingPayList.wxml');
}
__wxRoute = 'packageToB/pages/pendingPayList/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/pendingPayList/b/a.js';
define(
    'packageToB/pages/pendingPayList/b/a.js',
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

        var e = require('../../../../c');
        (0, e.p)({
            p: {
                noticeInfo: [3, {}],
                select: [2, false],
                disabled: [2, false]
            },
            d: {},
            m: {
                handleSelect() {
                    var { userNo: e } = this.noticeInfo;
                    this.t('onselect', {
                        userNo: e
                    });
                },
                sendNotice() {
                    var { userNo: e } = this.noticeInfo;
                    this.t('onsendNotice', {
                        userNo: e
                    });
                },
                goToChat() {
                    var { userNo: t } = this.noticeInfo;
                    (0, e.Y)({
                        toUserNo: t
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/pendingPayList/b/a.js'
    }
);
require('./packageToB/pages/pendingPayList/b/a.js');
__wxRoute = 'packageToB/pages/pendingPayList/pendingPayList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/pendingPayList/pendingPayList.js';
define(
    'packageToB/pages/pendingPayList/pendingPayList.js',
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
        var e = require('../../$/a5');
        require('../../../n/bh/a');
        var s = require('../../c');
        (0, e.p)({
            pageProperties: s.dy,
            data: {
                collectionActivityNo: '',
                userList: [],
                hasNoticeList: [],
                hasMore: true,
                selectMap: {},
                selectAll: false,
                isLoading: false,
                selectCnt: 0
            },
            pageNumber: 1,
            pageSize: 20,
            loading: false,
            onLoad() {
                var { collection_activity_no: t } = this.$query;
                this.setData({
                    collectionActivityNo: t
                });
                this.loadUnpayList({
                    isInit: true
                });
            },
            loadUnpayList(e) {
                var { isInit: s = false } = e;
                var { collectionActivityNo: i, hasMore: a, isLoading: c } = this;
                if (a && i && !c) {
                    this.setData({
                        isLoading: true
                    });
                    if (s) {
                        (0, t.i)({
                            title: '加载中',
                            mask: true
                        });
                    }
                    var n = 1 === this.pageNumber;
                    this.$baseRequest({
                        url: '/api/ktt_group/draw/query_unpurchase_user_list',
                        $c: true,
                        $s: true,
                        data: {
                            activity_no: i,
                            page_number: this.pageNumber,
                            page_size: this.pageSize
                        }
                    })
                        .then((e) => {
                            if (s) {
                                (0, t.j)();
                            }
                            var { unPurchasedDrawWinnerList: i = [], hasMore: a } = (0, t.k)(e || {}, 'result') || {};
                            var { userList: c, hasNoticeList: l } = (i || []).reduce(
                                (t, e) => {
                                    var { userList: s, hasNoticeList: i } = t;
                                    var { canSendMsg: a } = e;
                                    if (a) {
                                        s.push(e);
                                    } else {
                                        i.push(e);
                                    }
                                    return {
                                        userList: s,
                                        hasNoticeList: i
                                    };
                                },
                                {
                                    userList: n ? [] : this.userList,
                                    hasNoticeList: n ? [] : this.hasNoticeList
                                }
                            );
                            if (a) {
                                this.pageNumber++;
                            }
                            this.setData({
                                userList: c,
                                hasNoticeList: l,
                                hasMore: a,
                                isLoading: false
                            });
                        })
                        .catch((e) => {
                            if (s) {
                                (0, t.j)();
                            }
                            this.setData({
                                isLoading: false
                            });
                        });
                }
            },
            handleSelect(e) {
                var { userNo: s } = (0, t.g)(e);
                var { selectMap: i, userList: a, selectCnt: c } = this;
                if (!i[s] && c >= 20) {
                    this.$showToast({
                        title: '最多只能选择20',
                        icon: 'none'
                    });
                } else {
                    i[s] = !i[s];
                    var n = Object.values(i || {}).filter((t) => t).length;
                    this.setData({
                        selectMap: i,
                        selectCnt: n,
                        selectAll: n === a.length
                    });
                }
            },
            sendSingleNotice(e) {
                var { userNo: s } = (0, t.g)(e);
                var i = [s];
                this.$click({
                    page_el_sn: 5705997
                });
                this.sendRemindMsg(i)
                    .then((t) => {
                        this.$showToast({
                            title: '已发送站内信给该团员',
                            icon: 'none'
                        });
                        this.initSelectData(i);
                    })
                    .catch((t) => {
                        this.$showToast({
                            title: t.errMsg || '发送站内信失败',
                            icon: 'none'
                        });
                    });
            },
            initSelectData(t) {
                var {
                    userList: e,
                    hasNoticeList: s,
                    selectMap: i
                } = t.reduce(
                    (t, e) => {
                        var s = t.userList.findIndex((t) => t.userNo === e);
                        if (s > -1) {
                            var i = t.userList.splice(s, 1) || [];
                            t.hasNoticeList.push(...i);
                            t.selectMap[e] = false;
                        }
                        return t;
                    },
                    {
                        userList: this.userList,
                        hasNoticeList: this.hasNoticeList,
                        selectMap: this.selectMap
                    }
                );
                this.setData({
                    selectCnt: Object.values(i || {}).filter((t) => t).length,
                    selectMap: i,
                    userList: e,
                    hasNoticeList: s,
                    selectAll: false
                });
            },
            sendRemindMsg(t) {
                var { collectionActivityNo: e } = this;
                return this.$baseRequest({
                    url: '/api/ktt_group/draw/send_remind_msg',
                    $c: true,
                    $s: true,
                    data: {
                        activity_no: e,
                        user_no_list: t
                    }
                });
            },
            handleSubmit() {
                var { selectMap: t, selectCnt: e } = this;
                var s = Object.keys(t || {}).filter((e) => t[e]);
                e
                    ? (this.$click({
                          page_el_sn: 5705998,
                          extParams: {
                              batch_notify_count: e
                          }
                      }),
                      this.sendRemindMsg(s)
                          .then((t) => {
                              this.$showToast({
                                  title: '已发送站内信给' + e + '位团员',
                                  icon: 'none'
                              });
                              this.initSelectData(s);
                          })
                          .catch((t) => {
                              this.$showToast({
                                  title: t.errMsg || '发送站内信失败',
                                  icon: 'none'
                              });
                          }))
                    : this.$showToast({
                          title: '请选择发送团员',
                          icon: 'none'
                      });
            },
            handleSelectAll() {
                var { userList: t, selectAll: e } = this;
                if (t.length) {
                    var s = !e;
                    var i = {
                        selectAll: s,
                        selectCnt: 0,
                        selectMap: {}
                    };
                    if (s) {
                        var { selectMap: a, selectCnt: c } = t.reduce(
                            (t, e) => {
                                if (t.selectCnt < 20) {
                                    var { userNo: s } = e;
                                    t.selectMap[s] = true;
                                    t.selectCnt += 1;
                                }
                                return t;
                            },
                            {
                                selectMap: {},
                                selectCnt: 0
                            }
                        );
                        if (c >= 20 && t.length > 20) {
                            this.$showToast({
                                title: '最多只能选择20名团员',
                                icon: 'none'
                            });
                        }
                        i.selectMap = a;
                        i.selectCnt = c;
                    }
                    this.setData(i);
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/pendingPayList/pendingPayList.js'
    }
);
require('./packageToB/pages/pendingPayList/pendingPayList.js');
