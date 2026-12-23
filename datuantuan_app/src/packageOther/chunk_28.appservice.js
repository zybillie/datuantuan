$gwx15_XC_21 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_21 || [];
        function gz$gwx15_XC_21_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '||'],
                    [[7], [3, 'noAccess']],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'loading']]
                        ]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, 'wx/bd48.png']);
                Z([3, 'e_']);
                Z([[7], [3, 'noAccess']]);
                Z([[7], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, '投诉处理']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'noAccess']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'noAccess']]
                ]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'listData']]);
                Z([3, 'orderComplaintId']);
                Z([3, 'Qc']);
                Z([3, 'ack']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'extParams']]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'listItem']]);
                Z([3, 'ah-']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsImg']]);
                Z([3, 'm4']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [1, 'processing']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'appealStatus']],
                    [[6], [[7], [3, 'APPEAL_STATUS']], [3, 'PENDING']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'appealStatus']],
                    [[6], [[7], [3, 'APPEAL_STATUS']], [3, 'FAIL']]
                ]);
                Z([3, 'ak4']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTab']],
                    [1, 'pending']
                ]);
                Z(z[22]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'listHandleBtn']]);
                Z(z[27]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_21_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_21 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_21 = true;
        var x = ['./packageOther/pages/complaintsList/complaintsList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_21_1();
            var oBU = _n('r');
            _rz(z, oBU, 'style', 0, e, s, gg);
            var cCU = _v();
            _(oBU, cCU);
            if (_oz(z, 1, e, s, gg)) {
                cCU.wxVkey = 1;
                var aFU = _n('v');
                _rz(z, aFU, 'class', 2, e, s, gg);
                var eHU = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
                _(aFU, eHU);
                var tGU = _v();
                _(aFU, tGU);
                if (_oz(z, 5, e, s, gg)) {
                    tGU.wxVkey = 1;
                    var bIU = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
                    _(tGU, bIU);
                } else {
                    tGU.wxVkey = 2;
                }
                tGU.wxXCkey = 1;
                tGU.wxXCkey = 3;
                _(cCU, aFU);
            }
            var oJU = _mz(z, 'el', ['usePlace', -1, 'title', 8], [], e, s, gg);
            _(oBU, oJU);
            var oDU = _v();
            _(oBU, oDU);
            if (_oz(z, 9, e, s, gg)) {
                oDU.wxVkey = 1;
            }
            var lEU = _v();
            _(oBU, lEU);
            if (_oz(z, 10, e, s, gg)) {
                lEU.wxVkey = 1;
                var xKU = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var oLU = _v();
                _(xKU, oLU);
                var fMU = function (hOU, cNU, oPU, gg) {
                    var oRU = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-item', 2], [], hOU, cNU, gg);
                    var lSU = _mz(z, 'e', ['useNew', -1, 'extParams', 22, 'log', 1], [], hOU, cNU, gg);
                    var aTU = _n('v');
                    _rz(z, aTU, 'class', 24, hOU, cNU, gg);
                    var eVU = _mz(z, 'a', ['src', 25, 'vClass', 1], [], hOU, cNU, gg);
                    _(aTU, eVU);
                    var tUU = _v();
                    _(aTU, tUU);
                    if (_oz(z, 27, hOU, cNU, gg)) {
                        tUU.wxVkey = 1;
                        var bWU = _v();
                        _(tUU, bWU);
                        if (_oz(z, 28, hOU, cNU, gg)) {
                            bWU.wxVkey = 1;
                        }
                        var oXU = _v();
                        _(tUU, oXU);
                        if (_oz(z, 29, hOU, cNU, gg)) {
                            oXU.wxVkey = 1;
                        }
                        bWU.wxXCkey = 1;
                        oXU.wxXCkey = 1;
                    }
                    tUU.wxXCkey = 1;
                    _(lSU, aTU);
                    var xYU = _n('v');
                    _rz(z, xYU, 'class', 30, hOU, cNU, gg);
                    var oZU = _v();
                    _(xYU, oZU);
                    if (_oz(z, 31, hOU, cNU, gg)) {
                        oZU.wxVkey = 1;
                        var c2U = _mz(z, 'e', ['useNew', -1, 'extParams', 32, 'log', 1], [], hOU, cNU, gg);
                        _(oZU, c2U);
                    }
                    var f1U = _v();
                    _(xYU, f1U);
                    if (_oz(z, 34, hOU, cNU, gg)) {
                        f1U.wxVkey = 1;
                    }
                    oZU.wxXCkey = 1;
                    oZU.wxXCkey = 3;
                    f1U.wxXCkey = 1;
                    _(lSU, xYU);
                    _(oRU, lSU);
                    _(oPU, oRU);
                    return oPU;
                };
                oLU.wxXCkey = 4;
                _2z(z, 17, fMU, e, s, gg, oLU, 'item', 'index', 'orderComplaintId');
                _(lEU, xKU);
            }
            var h3U = _n('t');
            _(oBU, h3U);
            cCU.wxXCkey = 1;
            cCU.wxXCkey = 3;
            oDU.wxXCkey = 1;
            lEU.wxXCkey = 1;
            lEU.wxXCkey = 3;
            _(r, oBU);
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
                g = '$gwx15_XC_21';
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
    $gwx15_XC_21();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/complaintsList/complaintsList.wxml'] = [$gwx15_XC_21, './packageOther/pages/complaintsList/complaintsList.wxml'];
} else {
    __wxAppCode__['packageOther/pages/complaintsList/complaintsList.wxml'] = $gwx15_XC_21('./packageOther/pages/complaintsList/complaintsList.wxml');
}
__wxRoute = 'packageOther/pages/complaintsList/complaintsList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/complaintsList/complaintsList.js';
define(
    'packageOther/pages/complaintsList/complaintsList.js',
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
        var t = require('../../../@babel/runtime/a');
        var e = require('../../../c');
        var s = require('../../c');
        var i = [
            {
                title: '待处理',
                type: 'pending',
                status: 0
            },
            {
                title: '处理中',
                type: 'processing',
                status: 1
            },
            {
                title: '已完结',
                type: 'finished',
                status: 2
            }
        ];
        (0, e.f_)({
            pageProperties: s.aq,
            behaviors: [e.Z],
            initProperties: {
                page: 1,
                pageSize: 20
            },
            data: {
                tabs: i,
                activeTab: i[0].type,
                listData: [],
                hasMore: false,
                loading: true,
                loadMoreError: false,
                APPEAL_STATUS: s.ai,
                APPEAL_STATUS_MAP: s.ah,
                COMPLAINT_2ND_TYPE_MAP: s.al,
                PAGE_EL_SN: s.am,
                noAccess: false,
                type2Total: {}
            },
            methods: {
                onLoad() {
                    this.Qa();
                    this.loadMore();
                    this.Qb();
                },
                onTabChange(a) {
                    var t = (0, e.g)(a, 'type');
                    this.page = 1;
                    this.s({
                        activeTab: t,
                        listData: [],
                        hasMore: true
                    });
                    this.loadMore();
                },
                Qa() {
                    this.noAccess ||
                        i.forEach((a) => {
                            var { type: s, status: i } = a;
                            this.$baseRequest({
                                url: '/api/ktt_gateway/safe/order/complaint/list',
                                $c: true,
                                $s: true,
                                $e: true,
                                data: {
                                    page: 1,
                                    pageSize: 1,
                                    status: i
                                }
                            }).then((a) => {
                                var i = (0, e.k)(a, 'result.total') || 0;
                                this.s(t({}, 'type2Total.' + s, i));
                            }, e.e);
                        });
                },
                loadMore() {
                    var a;
                    var { activeTab: s, listData: r } = this;
                    var o = null === (a = i.find((a) => a.type === s)) || void 0 === a ? void 0 : a.status;
                    var { page: l, pageSize: n } = this;
                    this.s({
                        loading: true
                    });
                    this.$baseRequest({
                        url: '/api/ktt_gateway/safe/order/complaint/list',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            page: l,
                            pageSize: n,
                            status: o
                        }
                    })
                        .then((a) => {
                            var i = (0, e.k)(a, 'result.orderComplaints') || [];
                            var o = (0, e.k)(a, 'result.total');
                            var n = [...(1 === l ? [] : r), ...this.formatListData(i)];
                            var p = o > n.length;
                            this.s(
                                t(
                                    {
                                        listData: n,
                                        hasMore: p,
                                        loading: false,
                                        loadMoreError: false
                                    },
                                    'type2Total.' + s,
                                    o
                                )
                            );
                            this.page += 1;
                        })
                        .catch((a) => {
                            var t = 40006 === a.errorCode;
                            var e = {
                                hasMore: false,
                                loading: false,
                                loadMoreError: true
                            };
                            if (t) {
                                Object.assign(e, {
                                    noAccess: t
                                });
                            }
                            this.s(e);
                        });
                },
                Qb: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(that.g(), function (t) {
                        var { avatar: e, nickName: s } = t;
                        that.s({
                            avatar: e,
                            nickName: s
                        });
                    });
                }),
                formatListData(t) {
                    return t.map((t) => {
                        var s;
                        var { orderComplaintId: r, appealStatus: o } = t;
                        var { activeTab: l } = this;
                        return a(
                            a({}, t),
                            {},
                            {
                                fmtComplaintAt: t.complaintAt ? e.N.formatTime(t.complaintAt, 'YYYY/MM/dd hh:mm') : '',
                                extParams: {
                                    order_complaint_id: r,
                                    appeal_status: o,
                                    order_complaint_status: null === (s = i.find((a) => a.type === l)) || void 0 === s ? void 0 : s.status
                                }
                            }
                        );
                    });
                },
                Qc(a) {
                    var { item: t } = (0, e.g)(a);
                    var { orderComplaintId: i, extParams: r } = t;
                    var { activeTab: o } = this;
                    this.$click({
                        page_el_sn: 'pending' === o ? s.am.listHandleBtn : s.am.listItem,
                        extParams: r
                    });
                    if ('pending' === o) {
                        this.$baseRequest({
                            url: '/api/ktt_gateway/safe/order/complaint/deal',
                            $s: true,
                            $e: true,
                            data: {
                                orderComplaintId: i,
                                dealType: s.ap.HANDLE
                            }
                        });
                    }
                    this.$addNextShowCallback(() => {
                        this.page = 1;
                        this.s({
                            listData: [],
                            hasMore: true
                        });
                        this.Qa();
                        this.loadMore();
                    });
                    (0, e.O)({
                        url: e.L.complaintDetail,
                        params: {
                            order_complaint_id: i,
                            order_complaint_role: 'b'
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/complaintsList/complaintsList.js'
    }
);
require('./packageOther/pages/complaintsList/complaintsList.js');
