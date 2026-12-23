$gwx15_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_38 || [];
        function gz$gwx15_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_38_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'main-content']);
                Z([[6], [[7], [3, 'itemData']], [3, 'firstGoodsImg']]);
                Z([3, 'e_']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [1, 'pending']
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_38_1;
        }
        function gz$gwx15_XC_38_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_38_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_38_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_38_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ]
                ]);
                Z([3, 'wx/bd48.png']);
                Z([3, 'e_']);
                Z([3, '团员投诉处理']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'listData']]);
                Z([3, 'complaintId']);
                Z([3, 'Qc']);
                Z([3, 'ack']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'leftTime']]);
                Z(z[15]);
                Z([[7], [3, 'activeTab']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_38_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_38_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_38 = true;
        var x = ['./packageOther/pages/revealList/b/a.wxml', './packageOther/pages/revealList/revealList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_38_1();
            var x35 = _n('v');
            _rz(z, x35, 'class', 0, e, s, gg);
            var f55 = _mz(z, 'a', ['src', 1, 'vClass', 1], [], e, s, gg);
            _(x35, f55);
            var o45 = _v();
            _(x35, o45);
            if (_oz(z, 3, e, s, gg)) {
                o45.wxVkey = 1;
            }
            o45.wxXCkey = 1;
            _(r, x35);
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
            var z = gz$gwx15_XC_38_2();
            var h75 = _n('r');
            _rz(z, h75, 'style', 0, e, s, gg);
            var o85 = _v();
            _(h75, o85);
            if (_oz(z, 1, e, s, gg)) {
                o85.wxVkey = 1;
                var c95 = _mz(z, 'a', ['src', 2, 'vClass', 1], [], e, s, gg);
                _(o85, c95);
            }
            var o05 = _mz(z, 'el', ['usePlace', -1, 'title', 4], [], e, s, gg);
            _(h75, o05);
            var lA6 = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var aB6 = _v();
            _(lA6, aB6);
            var tC6 = function (bE6, eD6, oF6, gg) {
                var oH6 = _mz(z, 'v', ['bindtap', 13, 'class', 1, 'data-item', 2], [], bE6, eD6, gg);
                var fI6 = _mz(z, 'qw', ['endTime', 16, 'itemData', 1, 'status', 2], [], bE6, eD6, gg);
                _(oH6, fI6);
                _(oF6, oH6);
                return oF6;
            };
            aB6.wxXCkey = 4;
            _2z(z, 11, tC6, e, s, gg, aB6, 'item', 'index', 'complaintId');
            _(h75, lA6);
            var cJ6 = _n('t');
            _(h75, cJ6);
            o85.wxXCkey = 1;
            o85.wxXCkey = 3;
            _(r, h75);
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
                g = '$gwx15_XC_38';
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
    $gwx15_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/revealList/b/a.wxml'] = [$gwx15_XC_38, './packageOther/pages/revealList/b/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/revealList/b/a.wxml'] = $gwx15_XC_38('./packageOther/pages/revealList/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/revealList/revealList.wxml'] = [$gwx15_XC_38, './packageOther/pages/revealList/revealList.wxml'];
} else {
    __wxAppCode__['packageOther/pages/revealList/revealList.wxml'] = $gwx15_XC_38('./packageOther/pages/revealList/revealList.wxml');
}
__wxRoute = 'packageOther/pages/revealList/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/revealList/b/a.js';
define(
    'packageOther/pages/revealList/b/a.js',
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

        var t = require('../../../../c');
        (0, t.p)({
            b: [t.du],
            p: {
                itemData: [3, {}],
                status: [0, '']
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/pages/revealList/b/a.js'
    }
);
require('./packageOther/pages/revealList/b/a.js');
__wxRoute = 'packageOther/pages/revealList/revealList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/revealList/revealList.js';
define(
    'packageOther/pages/revealList/revealList.js',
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

        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var e = require('../../c');
        require('../../../n/bh/a');
        var i = [
            {
                title: '待处理',
                type: 'pending',
                status: 3
            },
            {
                title: '已完结',
                type: 'finished',
                status: 1
            }
        ];
        (0, t.f_)({
            pageProperties: e.bu,
            behaviors: [t.Z],
            initProperties: {
                page: 1,
                pageSize: 20
            },
            data: {
                tabs: i,
                activeTab: i[0].type,
                listData: [],
                hasMore: false,
                loading: false,
                loadMoreError: false
            },
            methods: {
                onLoad() {
                    this.loadMore();
                },
                onTabChange(a) {
                    var e = (0, t.g)(a, 'type');
                    this.page = 1;
                    this.s({
                        activeTab: e,
                        listData: [],
                        hasMore: true
                    });
                    this.loadMore();
                },
                loadMore() {
                    var a;
                    var { activeTab: e, listData: r } = this;
                    var s = null === (a = i.find((a) => a.type === e)) || void 0 === a ? void 0 : a.status;
                    var { page: o, pageSize: h } = this;
                    this.s({
                        loading: true
                    });
                    this.$baseRequest({
                        url: '/api/ktt/safe/owner/publish/list',
                        $c: true,
                        $s: true,
                        data: {
                            page: o,
                            pageSize: h,
                            status: s
                        }
                    })
                        .then((a) => {
                            var e = (0, t.k)(a, 'infos') || [];
                            var i = (0, t.k)(a, 'total') || 0;
                            var s = [...(1 === o ? [] : r), ...this.formatListData(e)];
                            var h = i > s.length;
                            this.s({
                                listData: s,
                                hasMore: h,
                                loading: false,
                                loadMoreError: false
                            });
                            this.page += 1;
                        })
                        .catch(() => {
                            this.s({
                                hasMore: false,
                                loading: false,
                                loadMoreError: true
                            });
                        });
                },
                formatListData(t) {
                    return t.map((t) =>
                        a(
                            a({}, t),
                            {},
                            {
                                fmtExpiredAt: this.formatDate(t.approveAt)
                            }
                        )
                    );
                },
                formatDate(a) {
                    if (!a || 'number' != typeof a) {
                        return '';
                    }
                    var e = (0, t.dC)();
                    return a >= e ? t.N.formatTime(a / 1000, 'hh:mm') : a < e - 86400000 ? t.N.formatTime(a / 1000, 'YYYY/MM/dd') : '昨天';
                },
                Qc(a) {
                    var { item: e } = (0, t.g)(a);
                    var { complaintId: i } = e;
                    this.$addNextShowCallback(() => {
                        this.page = 1;
                        this.s({
                            listData: [],
                            hasMore: true
                        });
                        this.loadMore();
                    });
                    (0, t.T)({
                        pageName: 'ktt_complaints_pending',
                        params: {
                            ktt_alias: 'ktt_complaints_pending',
                            complaint_id: i
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/revealList/revealList.js'
    }
);
require('./packageOther/pages/revealList/revealList.js');
