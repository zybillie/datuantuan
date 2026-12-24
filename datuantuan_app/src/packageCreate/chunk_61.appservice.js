$gwx10_XC_58 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_58 || [];
        function gz$gwx10_XC_58_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '立享免单']);
                Z([3, 'er2']);
                Z([3, 'bww']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'ASSIST_FREE_STATUS']], [3, 'init']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'ASSIST_FREE_STATUS']], [3, 'close']]
                ]);
                Z([[7], [3, 'isEnd']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'ASSIST_FREE_STATUS']], [3, 'open']]
                ]);
                Z([[7], [3, 'endTime']]);
                Z([[7], [3, 'startTime']]);
                Z([3, 'dq']);
                Z([3, 'handleClose']);
                Z([3, 'fp']);
                Z([3, '9667011']);
                Z(z[4]);
                Z([3, 'handleDelete']);
                Z([3, 'handleModify']);
                Z([3, '删除']);
                Z([3, '修改']);
                Z([3, 'cancel-confirm']);
                Z([3, 'xb']);
                Z([[7], [3, 'showRecordPanel']]);
                Z([3, '免单券领取详情']);
                Z([3, 'dns']);
                Z([3, 'body']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'recordList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreRecord']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, '暂无数据']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_58 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_58 = true;
        var x = ['./packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_58_1();
            var oP0B = _n('r');
            _rz(z, oP0B, 'style', 0, e, s, gg);
            var lQ0B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oP0B, lQ0B);
            var aR0B = _n('v');
            _rz(z, aR0B, 'class', 2, e, s, gg);
            var eT0B = _n('v');
            _rz(z, eT0B, 'class', 3, e, s, gg);
            var bU0B = _v();
            _(eT0B, bU0B);
            if (_oz(z, 4, e, s, gg)) {
                bU0B.wxVkey = 1;
            } else if (_oz(z, 5, e, s, gg)) {
                bU0B.wxVkey = 2;
            } else if (_oz(z, 6, e, s, gg)) {
                bU0B.wxVkey = 3;
            } else if (_oz(z, 7, e, s, gg)) {
                bU0B.wxVkey = 4;
                var oV0B = _mz(z, 'q', ['endTime', 8, 'startTime', 1, 'timeWrapStyle', 2], [], e, s, gg);
                _(bU0B, oV0B);
                var xW0B = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
                var oX0B = _mz(z, 'e', ['useNew', -1, 'log', 13], [], e, s, gg);
                _(xW0B, oX0B);
                _(bU0B, xW0B);
            }
            bU0B.wxXCkey = 1;
            bU0B.wxXCkey = 3;
            _(aR0B, eT0B);
            var tS0B = _v();
            _(aR0B, tS0B);
            if (_oz(z, 14, e, s, gg)) {
                tS0B.wxVkey = 1;
                var fY0B = _mz(z, 'hw', ['bind:cancel', 15, 'bind:confirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
                _(tS0B, fY0B);
            }
            tS0B.wxXCkey = 1;
            tS0B.wxXCkey = 3;
            _(oP0B, aR0B);
            var cZ0B = _mz(z, 'p', ['slow', -1, 'bindclose', 20, 'show', 1, 'title', 2], [], e, s, gg);
            var h10B = _mz(z, 'v', ['class', 23, 'slot', 1], [], e, s, gg);
            var o20B = _v();
            _(h10B, o20B);
            if (_oz(z, 25, e, s, gg)) {
                o20B.wxVkey = 1;
                var c30B = _mz(z, 's', ['bind:loadMore', 26, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var o40B = _v();
                _(c30B, o40B);
                var l50B = function (t70B, a60B, e80B, gg) {
                    var o00B = _mz(z, 'j', ['externalClass', 33, 'src', 1], [], t70B, a60B, gg);
                    _(e80B, o00B);
                    return e80B;
                };
                o40B.wxXCkey = 4;
                _2z(z, 31, l50B, e, s, gg, o40B, 'item', 'index', 'index');
                _(o20B, c30B);
            } else if (_oz(z, 35, e, s, gg)) {
                o20B.wxVkey = 2;
                var xAAC = _n('bw');
                _rz(z, xAAC, 'hintText', 36, e, s, gg);
                _(o20B, xAAC);
            }
            var oBAC = _n('t');
            _(h10B, oBAC);
            o20B.wxXCkey = 1;
            o20B.wxXCkey = 3;
            o20B.wxXCkey = 3;
            _(cZ0B, h10B);
            _(oP0B, cZ0B);
            var fCAC = _n('an');
            _rz(z, fCAC, 'id', 37, e, s, gg);
            _(oP0B, fCAC);
            _(r, oP0B);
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
                g = '$gwx10_XC_58';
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
    $gwx10_XC_58();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml'] = [$gwx10_XC_58, './packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml'] = $gwx10_XC_58('./packageCreate/pages/luckyOrderDetail/luckyOrderDetail.wxml');
}
__wxRoute = 'packageCreate/pages/luckyOrderDetail/luckyOrderDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/luckyOrderDetail/luckyOrderDetail.js';
define(
    'packageCreate/pages/luckyOrderDetail/luckyOrderDetail.js',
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
        var s = require('../../c');
        function a(s) {
            var { awardTime: a } = s;
            return e(
                e({}, s),
                {},
                {
                    awardTime: t.N.formatTime(a / 1000, 'YYYY/MM/dd hh:mm:ss')
                }
            );
        }
        class r extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gameplay/assist_order_free/bis/award_record/page_query',
                            $c: true
                        },
                        t
                    ),
                    pageSizeKey: 'size',
                    pageNumberKey: 'page',
                    pageSize: 20,
                    name: 'RecordListModel'
                });
            }
            formatList(e) {
                var { awardRecordList: t } = e;
                return (t || []).map(a);
            }
        }
        var i = {
            init: 0,
            open: 1,
            close: 2
        };
        (0, t.f_)({
            pageProperties: s.d2,
            behaviors: [],
            initProperties: {
                recordListModel: null
            },
            data: {
                assistOrderFreeSn: '',
                activityNo: '',
                activityTitle: '',
                couponPackAmount: '',
                totalRewards: '',
                sentRewards: '',
                serverTime: 0,
                startTime: 0,
                endTime: 0,
                assistCnt: 0,
                assistType: 0,
                couponType: 0,
                durationDays: 0,
                startDay: 0,
                status: i.init,
                sentCouponAmount: '',
                ASSIST_FREE_STATUS: i,
                couponText: '',
                recordList: [],
                hasMore: false,
                isLoading: true,
                showRecordPanel: false,
                isEnd: false
            },
            methods: {
                onSign() {
                    var { assist_order_free_sn: e } = this.$query;
                    this.s({
                        assistOrderFreeSn: e
                    });
                    this.lE();
                },
                lE: (0, t._)(function () {
                    var that = this;
                    var { assistOrderFreeSn: a } = that;
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/assist_order_free/bis/base_info/detail_query',
                                $c: true,
                                data: {
                                    assist_order_free_sn: a
                                }
                            })
                            .catch(t.e),
                        function (a) {
                            if (null == a ? void 0 : a.result) {
                                var { assistOrderFreeBaseInfoVo: r } = a.result;
                                var {
                                    activityNo: i,
                                    activityTitle: o,
                                    startTime: n,
                                    endTime: d,
                                    status: u,
                                    inviteConfig: { couponPack: c },
                                    assistConfig: l
                                } = r || {};
                                var { couponPackAmount: p, totalRewards: m, sentRewards: h, couponList: _ } = c || {};
                                var { assistCnt: f, assistType: y } = l || {};
                                var { couponType: T, durationDays: v } = (_ || [])[0] || {};
                                var g = (0, t.am)() || Date.now();
                                var w = n > g ? 0 : Math.floor((g - n) / 86400000);
                                var R = (_ || []).reduce((s, a) => {
                                    var { discountAmount: r, minAmount: i } = a;
                                    s[r]
                                        ? (s[r].couponNum = s[r].couponNum + 1)
                                        : (s[r] = e(
                                              e({}, a),
                                              {},
                                              {
                                                  couponNum: 1,
                                                  discountAmountYuan: t.N.price(r, 100),
                                                  minAmountYuan: t.N.price(i, 100)
                                              }
                                          ));
                                    return s;
                                }, {});
                                var b = Object.values(R)
                                    .sort((e, t) => t.discountAmount - e.discountAmount)
                                    .map((e) => {
                                        var { couponNum: t, minAmountYuan: s, discountAmountYuan: a, couponType: r } = e;
                                        return 0 === r ? a + '元 x' + t : '满' + s + '减' + a + '元 x' + t;
                                    });
                                that.s({
                                    activityNo: i,
                                    activityTitle: o,
                                    couponPackAmount: t.N.price(p, 100),
                                    totalRewards: m,
                                    sentRewards: h,
                                    serverTime: g,
                                    startTime: n,
                                    endTime: d,
                                    assistCnt: f,
                                    assistType: y,
                                    couponType: T,
                                    durationDays: v,
                                    startDay: w,
                                    status: u,
                                    sentCouponAmount: t.N.price(h * p, 100),
                                    couponText: b.join('、'),
                                    isEnd: g >= d
                                });
                            }
                        }
                    );
                }),
                w9() {
                    this.recordListModel || (this.recordListModel = new r());
                    return this.recordListModel;
                },
                loadMoreRecord() {
                    var e = this.w9();
                    var { assistOrderFreeSn: t } = this;
                    this.s({
                        isLoading: true
                    });
                    e.getNextPage({
                        data: {
                            assist_order_free_sn: t
                        }
                    })
                        .then((e) => {
                            var { originList: t = [], list: s = [], pageNumber: a, abort: r } = e;
                            r ||
                                this.s({
                                    hasMore: t.length > 0,
                                    isLoading: false,
                                    recordList: 1 === a ? s : this.recordList.concat(s)
                                });
                        })
                        .catch(() => {
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                },
                handleToRecord: (0, t._)(function () {
                    var that = this;
                    that.$showLoading();
                    return (0, t.f)(that.loadMoreRecord(), function () {
                        that.$hideLoading();
                        that.s({
                            showRecordPanel: true
                        });
                    });
                }),
                xb() {
                    this.s({
                        showRecordPanel: false
                    });
                },
                handleDelete: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that.$showModal({
                            title: '确定删除吗？',
                            content: '操作不可撤销，请谨慎操作',
                            cancelText: '我再想想',
                            confirmText: '确认'
                        }),
                        function (s) {
                            var { assistOrderFreeSn: a } = that;
                            if (null == s ? void 0 : s.confirm) {
                                that.$baseRequest({
                                    url: '/api/ktt_gameplay/assist_order_free/bis/base_info/delete',
                                    $c: true,
                                    data: {
                                        assist_order_free_sn: a
                                    }
                                })
                                    .then(
                                        (0, t._)(function () {
                                            return (0, t.f)(
                                                (0, t.aj)({
                                                    title: '已删除'
                                                }),
                                                function () {
                                                    that.$eventChannel.emitPromise(184, {
                                                        assistOrderFreeSn: ''
                                                    });
                                                    (0, t.dy)();
                                                }
                                            );
                                        })
                                    )
                                    .catch(t.e);
                            }
                        }
                    );
                }),
                handleModify() {
                    var { assistOrderFreeSn: e, couponPackAmount: s, totalRewards: a, durationDays: r, assistCnt: i, assistType: o, couponType: n } = this;
                    this.$eventChannel.cancel(185);
                    this.$eventChannel.emitPromise(185, {
                        assistOrderFreeSn: e,
                        couponPackAmount: s,
                        totalRewards: a,
                        durationDays: r,
                        assistCnt: i,
                        assistType: o,
                        couponType: n
                    });
                    this.$addNextShowCallback(() => {
                        this.lE();
                    });
                    (0, t.O)({
                        url: t.L.luckyOrderSet,
                        params: {
                            assist_order_free_sn: e
                        }
                    });
                },
                handleClose: (0, t._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: 9667011
                    });
                    return (0, t.f)(
                        that.$showModal({
                            title: '确认关闭【立享免单】吗？',
                            content: '关闭后不可恢复，请谨慎操作',
                            cancelText: '我再想想',
                            confirmText: '确认'
                        }),
                        function (s) {
                            var { assistOrderFreeSn: a } = that;
                            if (null == s ? void 0 : s.confirm) {
                                that.$baseRequest({
                                    url: '/api/ktt_gameplay/assist_order_free/bis/base_info/close',
                                    $c: true,
                                    data: {
                                        assist_order_free_sn: a
                                    }
                                })
                                    .then(() => {
                                        that.$showToast({
                                            title: '活动已关闭'
                                        });
                                        that.s({
                                            status: i.close
                                        });
                                    })
                                    .catch(t.e);
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/luckyOrderDetail/luckyOrderDetail.js'
    }
);
require('./packageCreate/pages/luckyOrderDetail/luckyOrderDetail.js');
