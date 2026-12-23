$gwx8_XC_74 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_74 || [];
        function gz$gwx8_XC_74_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '幸运抽奖管理']);
                Z([3, 'c8q']);
                Z([[6], [[7], [3, 'lotteryInfoList']], [3, 'length']]);
                Z([[7], [3, 'lotteryInfoList']]);
                Z([3, 'index']);
                Z([3, 'c8r']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'lotteryStatus']],
                    [[6], [[7], [3, 'LOTTERY_STATUS']], [3, 'creating']]
                ]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'lotteryStatus']],
                    [[6], [[7], [3, 'LOTTERY_STATUS']], [3, 'creating']]
                ]);
                Z([3, '0']);
                Z([3, '']);
                Z([3, 'order']);
                Z([[6], [[7], [3, 'lotteryList']], [3, 'length']]);
                Z([3, 'DQ']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#ffffff']);
                Z(z[10]);
                Z([[7], [3, 'lotteryList']]);
                Z(z[5]);
                Z([[6], [[7], [3, 'item']], [3, 'statsData']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_74_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_74 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_74 = true;
        var x = ['./packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_74_1();
            var c8FC = _n('r');
            _rz(z, c8FC, 'style', 0, e, s, gg);
            var h9FC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c8FC, h9FC);
            var o0FC = _n('v');
            _rz(z, o0FC, 'class', 2, e, s, gg);
            var cAGC = _v();
            _(o0FC, cAGC);
            if (_oz(z, 3, e, s, gg)) {
                cAGC.wxVkey = 1;
                var lCGC = _v();
                _(cAGC, lCGC);
                var aDGC = function (eFGC, tEGC, bGGC, gg) {
                    var xIGC = _n('v');
                    _rz(z, xIGC, 'class', 6, eFGC, tEGC, gg);
                    var oJGC = _v();
                    _(xIGC, oJGC);
                    if (_oz(z, 7, eFGC, tEGC, gg)) {
                        oJGC.wxVkey = 1;
                    }
                    var fKGC = _v();
                    _(xIGC, fKGC);
                    if (_oz(z, 8, eFGC, tEGC, gg)) {
                        fKGC.wxVkey = 1;
                    }
                    oJGC.wxXCkey = 1;
                    fKGC.wxXCkey = 1;
                    _(bGGC, xIGC);
                    return bGGC;
                };
                lCGC.wxXCkey = 2;
                _2z(z, 4, aDGC, e, s, gg, lCGC, 'item', 'index', 'index');
            } else {
                cAGC.wxVkey = 2;
                var cLGC = _mz(z, 'bw', ['bottomMarginRatio', 9, 'hintText', 1, 'type', 2], [], e, s, gg);
                _(cAGC, cLGC);
            }
            var oBGC = _v();
            _(o0FC, oBGC);
            if (_oz(z, 12, e, s, gg)) {
                oBGC.wxVkey = 1;
                var hMGC = _mz(z, 's', ['bind:loadMore', 13, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4], [], e, s, gg);
                var oNGC = _v();
                _(hMGC, oNGC);
                var cOGC = function (lQGC, oPGC, aRGC, gg) {
                    var eTGC = _v();
                    _(aRGC, eTGC);
                    if (_oz(z, 20, lQGC, oPGC, gg)) {
                        eTGC.wxVkey = 1;
                    }
                    eTGC.wxXCkey = 1;
                    return aRGC;
                };
                oNGC.wxXCkey = 2;
                _2z(z, 18, cOGC, e, s, gg, oNGC, 'item', 'index', 'index');
                _(oBGC, hMGC);
            }
            var bUGC = _n('t');
            _(o0FC, bUGC);
            var oVGC = _n('t');
            _(o0FC, oVGC);
            cAGC.wxXCkey = 1;
            cAGC.wxXCkey = 3;
            oBGC.wxXCkey = 1;
            oBGC.wxXCkey = 3;
            _(c8FC, o0FC);
            var xWGC = _n('an');
            _rz(z, xWGC, 'id', 21, e, s, gg);
            _(c8FC, xWGC);
            _(r, c8FC);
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
                g = '$gwx8_XC_74';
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
    $gwx8_XC_74();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml'] = [$gwx8_XC_74, './packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml'] = $gwx8_XC_74('./packageCenter/pages/luckyDrawManage/luckyDrawManage.wxml');
}
__wxRoute = 'packageCenter/pages/luckyDrawManage/luckyDrawManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawManage/luckyDrawManage.js';
define(
    'packageCenter/pages/luckyDrawManage/luckyDrawManage.js',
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
        var e = require('../../../@babel/runtime/a');
        var r = require('../../../c');
        var i = require('../../c');
        var a = {
            creating: 1,
            editing: 10,
            using: 20,
            end: 30
        };
        var s = e(
            e(e(e(e({}, i.bs.anyone, '任意用户'), i.bs.subscriber, '已订阅团长用户'), 3, '已下单团员'), i.bs.specify, '指定微信群成员或指定用户'),
            i.bs.partCustomer,
            '下单团员可参与'
        );
        var o = {
            0: '结束',
            1: '手动结束',
            2: '过期自动结束',
            3: '达到最大抽奖人次结束'
        };
        var n = {
            1: '摇一摇',
            2: '九宫格'
        };
        function l(e) {
            var { finishedAt: i, createdAt: a, playStyle: s, finishedReason: l } = e;
            return t(
                t({}, e),
                {},
                {
                    finishedAtTime: r.N.formatTime(i, 'YYYY/M/d hh:mm'),
                    createdAtTime: r.N.formatTime(a, 'YYYY/M/d hh:mm'),
                    playStyleText: n[s] || '',
                    finishedReasonText: o[l] || ''
                }
            );
        }
        class y extends r.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(t({}, i.by), e),
                    pageNumberKey: 'page',
                    pageSizeKey: 'size',
                    pageSize: 10,
                    key: 'lotteryId',
                    name: 'LotteryModel'
                });
            }
            formatData(t) {
                var { lotteryList: e } = t.result;
                this.setHasMore(t.result);
                return e.map(l);
            }
        }
        (0, r.f_)({
            pageProperties: i.bt,
            initProperties: {
                lotteryModel: null
            },
            data: {
                LOTTERY_STATUS: a,
                FINISHED_REASON: o,
                LUCKY_DRAWING_METHODS_MAP: i.bu,
                PLAY_STYLE: n,
                drawMethod: 1,
                lotteryList: [],
                hasMore: false,
                isLoading: false,
                hasMultiLotteryEntry: false,
                lotteryInfoList: []
            },
            methods: {
                onSign() {
                    this.initData();
                },
                onShow() {
                    if (this.$hasShow) {
                        this.DP();
                    }
                },
                initData() {
                    this.getModel().reset();
                    this.DQ();
                    this.DP();
                },
                DP: (0, r._)(function () {
                    var that = this;
                    return (0, r.f)(that.$baseRequest(i.bw).catch(r.e), function (a) {
                        if (a && a.result) {
                            var { lotteryInfoList: o, hasMultiLotteryEntry: n } = a.result;
                            that.s({
                                hasMultiLotteryEntry: n,
                                lotteryInfoList: (o || []).map((e) => {
                                    var { participateUserType: a, expiredAt: o, statsData: n, orderTimeType: l } = e;
                                    return t(
                                        t(t({}, e), n),
                                        {},
                                        {
                                            participateUserTypeText: (a === i.bs.partCustomer ? i.bv[l].value : '') + (s[a] || ''),
                                            expiredAtTime: r.N.formatTime(o, 'YYYY/M/d hh:mm')
                                        }
                                    );
                                })
                            });
                        }
                    });
                }),
                getModel() {
                    this.lotteryModel || (this.lotteryModel = new y());
                    return this.lotteryModel;
                },
                DQ() {
                    var t = this.getModel();
                    this.s({
                        isLoading: true
                    });
                    t.getNextPage()
                        .then((e) => {
                            var { list: r, pageNumber: i, abort: a } = e;
                            if (!a) {
                                var s = t.hasMore;
                                this.s({
                                    hasMore: s,
                                    lotteryList: 1 === i ? r : this.lotteryList.concat(r),
                                    isLoading: false
                                });
                            }
                        })
                        .catch(() => {
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                },
                handleClose: (0, r._)(function (e) {
                    var that = this;
                    var { lotteryId: s } = (0, r.g)(e);
                    return (0, r.f)(
                        that.$showModal({
                            title: '确认关闭当前抽奖吗？',
                            content: '团员已抽中的奖品不会退回',
                            confirmText: '再想想',
                            cancelText: '确认'
                        }),
                        function (e) {
                            if (!e.confirm) {
                                return (0, r.f)(
                                    that
                                        .$baseRequest(
                                            t(
                                                t({}, i.bx),
                                                {},
                                                {
                                                    data: {
                                                        lottery_id: s
                                                    }
                                                }
                                            )
                                        )
                                        .catch(r.e),
                                    function (t) {
                                        if (t && t.result) {
                                            that.$showToast({
                                                title: '已关闭'
                                            });
                                            that.initData();
                                        }
                                    }
                                );
                            }
                        }
                    );
                }),
                handleModify: (0, r._)(function (t) {
                    var that = this;
                    var { index: s } = (0, r.g)(t);
                    var { lotteryInfoList: o } = that;
                    var { winCnt: n, lotteryStatus: l, lotteryId: y, participateUserType: d } = o[s] || {};
                    if (n > 0) {
                        that.$showModal({
                            content: '当前已有奖品被抽中，不可修改抽奖设置',
                            confirmText: '知道了',
                            showCancel: false
                        });
                    } else {
                        var h = (o || []).some((t) => t.participateUserType !== i.bs.specify);
                        var u = () => {
                            that.$addNextShowCallback(() => {
                                that.DP();
                            });
                            (0, r.O)({
                                url: r.L.luckyDrawSet,
                                params: {
                                    lottery_id: y,
                                    is_modify: 1,
                                    only_specify_type: h && d === i.bs.specify ? '1' : ''
                                }
                            });
                        };
                        if (l === a.using) {
                            return (0, r.f)(
                                that.$showModal({
                                    title: '修改过程中，抽奖会被暂停',
                                    content: '你修改过程中团员无法参与抽奖，修改完成后恢复',
                                    confirmText: '去修改',
                                    cancelText: '取消'
                                }),
                                function (t) {
                                    if (t.confirm) {
                                        u();
                                    }
                                }
                            );
                        }
                        u();
                    }
                }),
                xa(t) {
                    var { lotteryId: e } = (0, r.g)(t);
                    (0, r.O)({
                        url: r.L.luckyDrawRecords,
                        params: {
                            lottery_id: e
                        }
                    });
                },
                DR(t) {
                    var { lotteryId: e } = (0, r.g)(t);
                    (0, r.O)({
                        url: r.L.myLuckyLottery,
                        params: {
                            lottery_id: e
                        }
                    });
                },
                handleCreate() {
                    var { lotteryInfoList: t, hasMultiLotteryEntry: e } = this;
                    (t.length && !e) ||
                        (0, r.O)({
                            url: r.L.luckyDrawSet
                        });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawManage/luckyDrawManage.js'
    }
);
require('./packageCenter/pages/luckyDrawManage/luckyDrawManage.js');
