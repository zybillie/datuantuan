$gwx8_XC_75 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_75 || [];
        function gz$gwx8_XC_75_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hmg']);
                Z([3, 'b4s']);
                Z([[7], [3, 'canFetchDrawRecord']]);
                Z([[7], [3, 'showOp']]);
                Z([3, 'ctr']);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [[7], [3, 'searchKeyword']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'currentOp']], [3, 'type']],
                        [[6], [[7], [3, 'OP_TYPE']], [3, 'WIN']]
                    ]
                ]);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'hmi']);
                Z([3, '搜索兑换码/序号']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchKeyword']]);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([[7], [3, 'listData']]);
                Z([3, 'recordSn']);
                Z([
                    a,
                    [3, 'l7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'uh'],
                        [1, '']
                    ]
                ]);
                Z([3, 'left']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'currentOp']], [3, 'type']],
                    [[6], [[7], [3, 'OP_TYPE']], [3, 'WIN']]
                ]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'right']);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isCustomPrize']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'prizeStatus']],
                    [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'verify']]
                ]);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isReductionCoupon']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z([
                    [12],
                    [[6], [[7], [3, 'showController']], [3, 'isNormalCoupon']],
                    [[5], [[9], [[8], 'prizeType', [[6], [[7], [3, 'item']], [3, 'prizeType']]], [[8], 'LUCKY_DRAWING_PRIZE_TYPE', [[7], [3, 'LUCKY_DRAWING_PRIZE_TYPE']]]]]
                ]);
                Z([[7], [3, 'hasMore']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'acb']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'currentOp']], [3, 'type']],
                        [[6], [[7], [3, 'OP_TYPE']], [3, 'DRAW']]
                    ],
                    [1, '暂无抽奖记录'],
                    [
                        [2, '?:'],
                        [[7], [3, 'searchKeyword']],
                        [1, '暂无搜索结果'],
                        [1, '暂无中奖记录']
                    ]
                ]);
                Z([3, 'order']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_1;
        }
        function gz$gwx8_XC_75_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '中奖记录']);
                Z([3, 'lucky-draw-wrapper']);
                Z([[6], [[7], [3, 'lotteryInfo']], [3, 'canFetchDrawRecord']]);
                Z([[6], [[7], [3, 'lotteryInfo']], [3, 'drawMethod']]);
                Z([3, 'winRecords']);
                Z([[6], [[7], [3, 'lotteryInfo']], [3, 'lotteryId']]);
                Z([[6], [[7], [3, 'lotteryInfo']], [3, 'statsData']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_75_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_75 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_75 = true;
        var x = ['./packageCenter/pages/luckyDrawRecords/a/a.wxml', './packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml', '../../a/f/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_75_1();
            var fYGC = _n('v');
            _rz(z, fYGC, 'class', 0, e, s, gg);
            var cZGC = _n('v');
            _rz(z, cZGC, 'class', 1, e, s, gg);
            var h1GC = _v();
            _(cZGC, h1GC);
            if (_oz(z, 2, e, s, gg)) {
                h1GC.wxVkey = 1;
            }
            var o2GC = _v();
            _(cZGC, o2GC);
            if (_oz(z, 3, e, s, gg)) {
                o2GC.wxVkey = 1;
            }
            h1GC.wxXCkey = 1;
            o2GC.wxXCkey = 1;
            _(fYGC, cZGC);
            var c3GC = _n('v');
            _rz(z, c3GC, 'class', 4, e, s, gg);
            var o4GC = _v();
            _(c3GC, o4GC);
            if (_oz(z, 5, e, s, gg)) {
                o4GC.wxVkey = 1;
                var a6GC = _mz(z, 'cq', ['backStyle', 6, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(o4GC, a6GC);
            }
            var l5GC = _v();
            _(c3GC, l5GC);
            if (_oz(z, 12, e, s, gg)) {
                l5GC.wxVkey = 1;
                var e8GC = _v();
                _(l5GC, e8GC);
                var b9GC = function (xAHC, o0GC, oBHC, gg) {
                    var cDHC = _n('v');
                    _rz(z, cDHC, 'class', 15, xAHC, o0GC, gg);
                    var hEHC = _n('v');
                    _rz(z, hEHC, 'class', 16, xAHC, o0GC, gg);
                    var oFHC = _v();
                    _(hEHC, oFHC);
                    if (_oz(z, 17, xAHC, o0GC, gg)) {
                        oFHC.wxVkey = 1;
                    }
                    var cGHC = _n('a');
                    _rz(z, cGHC, 'src', 18, xAHC, o0GC, gg);
                    _(hEHC, cGHC);
                    oFHC.wxXCkey = 1;
                    _(cDHC, hEHC);
                    var oHHC = _n('v');
                    _rz(z, oHHC, 'class', 19, xAHC, o0GC, gg);
                    var lIHC = _v();
                    _(oHHC, lIHC);
                    if (_oz(z, 20, xAHC, o0GC, gg)) {
                        lIHC.wxVkey = 1;
                        var aJHC = _v();
                        _(lIHC, aJHC);
                        if (_oz(z, 21, xAHC, o0GC, gg)) {
                            aJHC.wxVkey = 1;
                        }
                        aJHC.wxXCkey = 1;
                    } else if (_oz(z, 22, xAHC, o0GC, gg)) {
                        lIHC.wxVkey = 2;
                    } else if (_oz(z, 23, xAHC, o0GC, gg)) {
                        lIHC.wxVkey = 3;
                    } else {
                        lIHC.wxVkey = 4;
                    }
                    lIHC.wxXCkey = 1;
                    _(cDHC, oHHC);
                    _(oBHC, cDHC);
                    return oBHC;
                };
                e8GC.wxXCkey = 4;
                _2z(z, 13, b9GC, e, s, gg, e8GC, 'item', 'index', 'recordSn');
                var t7GC = _v();
                _(l5GC, t7GC);
                if (_oz(z, 24, e, s, gg)) {
                    t7GC.wxVkey = 1;
                }
                t7GC.wxXCkey = 1;
            } else if (_oz(z, 25, e, s, gg)) {
                l5GC.wxVkey = 2;
                var tKHC = _mz(z, 'bw', ['exClsExternalClass', 26, 'hintText', 1, 'type', 2], [], e, s, gg);
                _(l5GC, tKHC);
            }
            o4GC.wxXCkey = 1;
            o4GC.wxXCkey = 3;
            l5GC.wxXCkey = 1;
            l5GC.wxXCkey = 3;
            l5GC.wxXCkey = 3;
            _(fYGC, c3GC);
            _(r, fYGC);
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
            var z = gz$gwx8_XC_75_2();
            var bMHC = _n('r');
            _rz(z, bMHC, 'style', 0, e, s, gg);
            var oNHC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bMHC, oNHC);
            var xOHC = _n('v');
            _rz(z, xOHC, 'class', 2, e, s, gg);
            var oPHC = e_[x[1]].j;
            var fQHC = _mz(z, 'ke', ['canFetchDrawRecord', 3, 'drawMethod', 1, 'id', 2, 'lotteryId', 3, 'lotteryStatsData', 4], [], e, s, gg);
            _(xOHC, fQHC);
            _ic(x[2], e_, x[1], e, s, xOHC, gg);
            var cRHC = _n('t');
            _(xOHC, cRHC);
            oPHC.pop();
            _(bMHC, xOHC);
            _(r, bMHC);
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
                g = '$gwx8_XC_75';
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
    $gwx8_XC_75();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/a/a.wxml'] = [$gwx8_XC_75, './packageCenter/pages/luckyDrawRecords/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/a/a.wxml'] = $gwx8_XC_75('./packageCenter/pages/luckyDrawRecords/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml'] = [$gwx8_XC_75, './packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml'] = $gwx8_XC_75('./packageCenter/pages/luckyDrawRecords/luckyDrawRecords.wxml');
}
__wxRoute = 'packageCenter/pages/luckyDrawRecords/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawRecords/a/a.js';
define(
    'packageCenter/pages/luckyDrawRecords/a/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var t = require('../../../../c');
        var a = require('../../../c');
        var r = {
            WIN: 1,
            DRAW: 2
        };
        var s = [
            {
                name: '只看中奖记录',
                type: r.WIN
            },
            {
                name: '只看抽奖记录',
                type: r.DRAW
            }
        ];
        class o extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gameplay/lottery/bis/page_win_record',
                            $s: true,
                            $c: true
                        },
                        t
                    ),
                    pageSizeKey: 'size',
                    pageNumberKey: 'page',
                    pageSize: 10,
                    key: 'recordSn',
                    name: 'WinRecordsModel'
                });
            }
            formatData(e) {
                var { records: t = [], serverTime: r, hasMore: s } = e.result || {};
                this.hasMore = s;
                return t.map((e) => (0, a.br)(e, r));
            }
        }
        class i extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gameplay/lottery/bis/page_draw_record',
                            $s: true,
                            $c: true
                        },
                        t
                    ),
                    pageSizeKey: 'size',
                    pageNumberKey: 'page',
                    pageSize: 10,
                    key: 'winRecord.recordSn',
                    allowEmptyKey: true,
                    name: 'DrawRecordsModel'
                });
            }
            formatData(t) {
                var { records: r = [], serverTime: s, hasMore: o } = t.result || {};
                this.hasMore = o;
                return r.map((t) => {
                    var { userInfo: r, createdAt: o, winRecord: i, lotteryCode: d } = t;
                    var l = e(
                        {
                            userInfo: r,
                            createdAt: o,
                            lotteryCode: d
                        },
                        i || {}
                    );
                    return (0, a.br)(l, s);
                });
            }
        }
        (0, t.p)({
            p: {
                lotteryId: [
                    0,
                    '',
                    function (e) {
                        if (e) {
                            this.resetData();
                        }
                    }
                ],
                drawMethod: [1, 1],
                lotteryStatsData: [3, {}],
                canFetchDrawRecord: [2, false]
            },
            listModel: null,
            drawModel: null,
            d: {
                LUCKY_DRAWING_PRIZE_TYPE: a.L,
                searchKeyword: '',
                listData: [],
                hasMore: true,
                loading: false,
                OP_INFO: s,
                showOp: false,
                currentOp: s[0],
                OP_TYPE: r,
                PRIZE_STATUS: a.bq
            },
            m: {
                resetData() {
                    var { currentOp: e } = this;
                    if (e.type === r.WIN) {
                        this.DT({
                            isFirstPage: true
                        });
                    } else {
                        this.DU().reset();
                        this.DV();
                    }
                },
                handleSearch(e) {
                    var { value: a } = (0, t.g)(e);
                    if (a !== this.searchKeyword) {
                        this.s({
                            searchKeyword: a
                        });
                        this.resetData();
                    }
                },
                getListModel() {
                    this.listModel || (this.listModel = new o());
                    return this.listModel;
                },
                DT: (0, t._)(function (e) {
                    var { isFirstPage: a = false } = void 0 === e ? {} : e;
                    var that = this;
                    that.s({
                        loading: true
                    });
                    var { lotteryId: s, searchKeyword: o } = that;
                    if (a) {
                        that.getListModel().reset();
                    }
                    that.getListModel().updateRequestParams({
                        data: {
                            lotteryId: s,
                            searchKeyword: o
                        }
                    });
                    return (0, t.f)(
                        that
                            .getListModel()
                            .getNextPage()
                            .catch(() => {
                                that.s({
                                    hasMore: false,
                                    loading: false
                                });
                            }),
                        function (e) {
                            if (e && !e.abort) {
                                var { list: t, pageNumber: a } = e;
                                that.s({
                                    listData: (1 === a ? [] : that.listData).concat(t),
                                    hasMore: that.getListModel().hasMore,
                                    loading: false
                                });
                            }
                        }
                    );
                }),
                handleShowOp() {
                    this.s({
                        showOp: !this.showOp
                    });
                },
                handleSelect(e) {
                    var { index: a } = (0, t.g)(e);
                    var { currentOp: r } = this;
                    var o = s[a];
                    o.type === r.type
                        ? this.handleShowOp()
                        : (this.s({
                              currentOp: o,
                              showOp: false
                          }),
                          this.resetData());
                },
                DU() {
                    var { lotteryId: e } = this;
                    this.drawModel ||
                        (this.drawModel = new i({
                            data: {
                                lotteryId: e
                            }
                        }));
                    return this.drawModel;
                },
                DV() {
                    var e = this.DU();
                    this.s({
                        loading: true
                    });
                    e.getNextPage()
                        .then((e) => {
                            var { list: t, pageNumber: a, abort: r, hasMore: s } = e;
                            r ||
                                this.s({
                                    hasMore: s,
                                    listData: 1 === a ? t : this.listData.concat(t),
                                    loading: false
                                });
                        })
                        .catch(() => {
                            this.s({
                                loading: false,
                                hasMore: false
                            });
                        });
                },
                loadMore() {
                    var { currentOp: e } = this;
                    e.type === r.WIN ? this.DT() : this.DV();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawRecords/a/a.js'
    }
);
require('./packageCenter/pages/luckyDrawRecords/a/a.js');
__wxRoute = 'packageCenter/pages/luckyDrawRecords/luckyDrawRecords';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawRecords/luckyDrawRecords.js';
define(
    'packageCenter/pages/luckyDrawRecords/luckyDrawRecords.js',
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
        var e = require('../../c');
        (0, t.f_)({
            pageProperties: e.bz,
            data: {
                LUCKY_DRAWING_PLAYING_STYLE: e.bA,
                LUCKY_DRAWING_PLAYING_STYLE_MAP: e.bB,
                LUCKY_DRAWING_JOIN_TYPE: e.bs,
                LUCKY_DRAWING_METHODS_MAP: e.bu,
                LUCKY_DRAWING_JOIN_TYPE_MAP: e.bC,
                LUCKY_DRAWING_SHARE_CHANCE: e.bD,
                WIN_RATE_TYPE: e.bE,
                LUCKY_DRAWING_SHARE_CHANCE_MAP: e.bF,
                showWinCount: true,
                lotteryInfo: {
                    lotteryId: ''
                },
                prizeList: [],
                prizeTotalCount: 0,
                luckyRate: 0
            },
            methods: {
                onSign() {
                    (0, t.g2)();
                    if (this.$query.lottery_id) {
                        this.s({
                            'lotteryInfo.lotteryId': this.$query.lottery_id
                        });
                        this.DS();
                    }
                },
                onPullDownRefresh: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        Promise.all([
                            (0, t._)(function () {
                                var r = that.zpSelectComponent('#winRecords');
                                return (0, t.f)(r && r.resetData(), function (t) {}, !r);
                            })(),
                            that.DS()
                        ]),
                        function () {
                            setTimeout(uni.stopPullDownRefresh);
                        }
                    );
                }),
                DS: (0, t._)(function () {
                    var that = this;
                    var {
                        lotteryInfo: { lotteryId: o }
                    } = that;
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/lottery/bis/get_lottery_detail',
                                $c: true,
                                $s: true,
                                $e: true,
                                data: {
                                    lotteryId: o
                                }
                            })
                            .catch(t.e),
                        function (t) {
                            if (t && t.result) {
                                var { lotteryInfo: o = {}, lotteryPrizes: i = [] } = t.result;
                                var l = e.bG.sourceToView(o);
                                var n = 0;
                                var a = i.map((t) => ((n += +t.totalQuantity), e.bH.sourceToView(t)));
                                that.s({
                                    lotteryInfo: l,
                                    prizeList: a,
                                    prizeTotalCount: n,
                                    luckyRate: (0, e.bI)(a, l.winRateType, l.totalWinRateDecimal)
                                });
                            }
                        }
                    );
                }),
                handleConfirm() {
                    (0, t.O)({
                        url: t.L.luckyDrawConfirm,
                        params: {
                            lottery_id: this.lotteryInfo.lotteryId
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawRecords/luckyDrawRecords.js'
    }
);
require('./packageCenter/pages/luckyDrawRecords/luckyDrawRecords.js');
