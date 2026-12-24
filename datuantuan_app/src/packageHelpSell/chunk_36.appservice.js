$gwx19_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_30 || [];
        function gz$gwx19_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '专属帮卖变更历史']);
                Z([3, 'history-page']);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([3, 'loadHistoryRecord']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'a30']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'openAt']],
                    [[6], [[7], [3, 'item']], [3, 'visitAt']]
                ]);
                Z([3, 'gn']);
                Z([[6], [[7], [3, 'item']], [3, 'openAt']]);
                Z([[6], [[7], [3, 'item']], [3, 'visitAt']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, '暂无数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_30 = true;
        var x = ['./packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_30_1();
            var oF6 = _n('r');
            _rz(z, oF6, 'style', 0, e, s, gg);
            var oH6 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oF6, oH6);
            var fI6 = _n('v');
            _rz(z, fI6, 'class', 2, e, s, gg);
            var cJ6 = _v();
            _(fI6, cJ6);
            if (_oz(z, 3, e, s, gg)) {
                cJ6.wxVkey = 1;
                var hK6 = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oL6 = _v();
                _(hK6, oL6);
                var cM6 = function (lO6, oN6, aP6, gg) {
                    var eR6 = _n('v');
                    _rz(z, eR6, 'class', 11, lO6, oN6, gg);
                    var oT6 = _mz(z, 'j', ['externalClass', 12, 'src', 1], [], lO6, oN6, gg);
                    _(eR6, oT6);
                    var bS6 = _v();
                    _(eR6, bS6);
                    if (_oz(z, 14, lO6, oN6, gg)) {
                        bS6.wxVkey = 1;
                        var xU6 = _n('v');
                        _rz(z, xU6, 'class', 15, lO6, oN6, gg);
                        var oV6 = _v();
                        _(xU6, oV6);
                        if (_oz(z, 16, lO6, oN6, gg)) {
                            oV6.wxVkey = 1;
                        }
                        var fW6 = _v();
                        _(xU6, fW6);
                        if (_oz(z, 17, lO6, oN6, gg)) {
                            fW6.wxVkey = 1;
                        }
                        oV6.wxXCkey = 1;
                        fW6.wxXCkey = 1;
                        _(bS6, xU6);
                    }
                    bS6.wxXCkey = 1;
                    _(aP6, eR6);
                    return aP6;
                };
                oL6.wxXCkey = 4;
                _2z(z, 9, cM6, e, s, gg, oL6, 'item', 'index', 'index');
                _(cJ6, hK6);
            }
            var cX6 = _n('t');
            _(fI6, cX6);
            cJ6.wxXCkey = 1;
            cJ6.wxXCkey = 3;
            _(oF6, fI6);
            var xG6 = _v();
            _(oF6, xG6);
            if (_oz(z, 18, e, s, gg)) {
                xG6.wxVkey = 1;
                var hY6 = _n('bw');
                _rz(z, hY6, 'hintText', 19, e, s, gg);
                _(xG6, hY6);
            }
            xG6.wxXCkey = 1;
            xG6.wxXCkey = 3;
            _(r, oF6);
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
                g = '$gwx19_XC_30';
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
    $gwx19_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'] = [
        $gwx19_XC_30,
        './packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'] = $gwx19_XC_30(
        './packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.js';
define(
    'packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.js',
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
        var a = require('../../$/lk');
        var i = require('../../c');
        class s extends t.B {
            constructor(t) {
                super({
                    requestConfig: e(e({}, i.Z), t),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 20,
                    key: 'operateAt',
                    name: 'HistoryModel'
                });
            }
            formatData(r) {
                var { recordList: i } = r.result;
                var s = new Date().getTime() / 1000;
                return i.map((r) => {
                    var { operateAt: i, helpSellAmount: o, recentHelpSellActivityOpenAt: l, recentHelpSellActivityVisitAt: n, filterHelpSellAmount: p } = r;
                    var u = parseInt(l, 10) ? t.N.timeSpan((0, a.f)(l) / 1000, s) : '';
                    var d = parseInt(n, 10) ? t.N.timeSpan((0, a.f)(n) / 1000, s) : '';
                    return e(
                        e({}, r),
                        {},
                        {
                            operateAt: t.N.formatTime(i / 1000, 'YYYY/MM/dd'),
                            helpSellAmount: t.N.price(o, 100),
                            openAt: u,
                            visitAt: d,
                            filterHelpSellAmount: t.N.price(p, 100)
                        }
                    );
                });
            }
            filterList(e) {
                return e;
            }
        }
        (0, r.p)({
            pageProperties: i.Y,
            data: {
                isLoading: true,
                hasMore: false,
                listData: [],
                OP_TYPE: {
                    BECOME: 1,
                    CANCEL: 2,
                    QUIT: 3
                }
            },
            onLoad() {
                this.loadHistoryRecord();
            },
            getModel() {
                this.historyModel || (this.historyModel = new s());
                return this.historyModel;
            },
            loadHistoryRecord() {
                var e = this.getModel();
                this.setData({
                    isLoading: true
                });
                e.getNextPage()
                    .then((e) => {
                        var { originList: t, list: r, pageNumber: a, abort: i } = e;
                        i ||
                            this.setData({
                                listData: 1 === a ? r : this.listData.concat(r),
                                hasMore: t.length > 0,
                                isLoading: false
                            });
                    })
                    .catch(() => {
                        this.setData({
                            isLoading: false,
                            hasMore: false
                        });
                    });
            },
            goToChat(e) {
                var { userNo: r } = (0, t.g)(e);
                (0, t.Y)({
                    toUserNo: r
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.js'
    }
);
require('./packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.js');
