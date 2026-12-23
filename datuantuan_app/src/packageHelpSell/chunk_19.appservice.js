$gwx19_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_11 || [];
        function gz$gwx19_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showDetailTab']]);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([1, 300]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'tracking']], [3, 'cardEle']]);
                Z([3, 'updateMessageList']);
                Z([
                    a,
                    [3, 'ek7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'a82'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'isHelpSeller']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'supplyActivityNo']]);
                Z([[7], [3, 'tracking']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'showDetailTab']]
                    ],
                    [[7], [3, 'showToComment']]
                ]);
                Z([3, '你还未评价过该团长，快去评价吧']);
                Z([
                    a,
                    [3, '暂无'],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'tabMap']], [[7], [3, 'activeTab']]], [3, 'hint']],
                        [[6], [[6], [[7], [3, 'tabMap']], [[7], [3, 'activeTab']]], [3, 'label']]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_11_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_11 = true;
        var x = ['./packageHelpSell/c/h/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_11_1();
            var oLM = _v();
            _(r, oLM);
            if (_oz(z, 0, e, s, gg)) {
                oLM.wxVkey = 1;
            }
            var lMM = _v();
            _(r, lMM);
            if (_oz(z, 1, e, s, gg)) {
                lMM.wxVkey = 1;
                var tOM = _mz(z, 's', ['bindloadMore', 2, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'rootMargin', 4], [], e, s, gg);
                var ePM = _v();
                _(tOM, ePM);
                var bQM = function (xSM, oRM, oTM, gg) {
                    var cVM = _mz(z, 'e', ['useNew', -1, 'log', 9], [], xSM, oRM, gg);
                    var hWM = _mz(
                        z,
                        'nx',
                        ['bind:updateMessageList', 10, 'externalClass', 1, 'index', 2, 'isHelpSeller', 3, 'item', 4, 'supplyActivityNo', 5, 'tracking', 6],
                        [],
                        xSM,
                        oRM,
                        gg
                    );
                    _(cVM, hWM);
                    var oXM = _n('slot');
                    _(cVM, oXM);
                    _(oTM, cVM);
                    return oTM;
                };
                ePM.wxXCkey = 4;
                _2z(z, 7, bQM, e, s, gg, ePM, 'item', 'index', 'index');
                _(lMM, tOM);
            }
            var aNM = _v();
            _(r, aNM);
            if (_oz(z, 17, e, s, gg)) {
                aNM.wxVkey = 1;
                var cYM = _n('v');
                _rz(z, cYM, 'class', 18, e, s, gg);
                var oZM = _v();
                _(cYM, oZM);
                if (_oz(z, 19, e, s, gg)) {
                    oZM.wxVkey = 1;
                    var l1M = _n('bw');
                    _rz(z, l1M, 'hintText', 20, e, s, gg);
                    _(oZM, l1M);
                } else {
                    oZM.wxVkey = 2;
                    var a2M = _n('bw');
                    _rz(z, a2M, 'hintText', 21, e, s, gg);
                    _(oZM, a2M);
                }
                oZM.wxXCkey = 1;
                oZM.wxXCkey = 3;
                oZM.wxXCkey = 3;
                _(aNM, cYM);
            }
            oLM.wxXCkey = 1;
            lMM.wxXCkey = 1;
            lMM.wxXCkey = 3;
            aNM.wxXCkey = 1;
            aNM.wxXCkey = 3;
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
                g = '$gwx19_XC_11';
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
    $gwx19_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/h/a.wxml'] = [$gwx19_XC_11, './packageHelpSell/c/h/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/h/a.wxml'] = $gwx19_XC_11('./packageHelpSell/c/h/a.wxml');
}
__wxRoute = 'packageHelpSell/c/h/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/h/a.js';
define(
    'packageHelpSell/c/h/a.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        require('../../../n/bh/a');
        var o = require('../../c');
        class i extends a.B {
            constructor(t) {
                super({
                    requestConfig: e(
                        {
                            url: t.url,
                            convertRequestToSnake: true,
                            convertToCamel: true
                        },
                        t
                    ),
                    pageNumberKey: 'cursorId',
                    key: 'contentNo',
                    name: 'CommentListModel'
                });
            }
            formatData(t) {
                var e = t.result || {};
                var { activityScoreResponseList: a = [], totalCount: i, praiseCount: r, mediumCount: s, poorCount: l } = e;
                Object.assign(this, {
                    hasMore: !!a.length,
                    statistics: {
                        totalCount: i,
                        praiseCount: r,
                        mediumCount: s,
                        poorCount: l
                    },
                    activity: (0, o.e)(e.activity)
                });
                return a.map(o.g);
            }
            formatNextPage(t) {
                this.pageNumber = (0, a.k)(t, 'result.cursorId') || this.pageNumber;
            }
        }
        var r = {
            all: -1,
            good: 1,
            middle: 4,
            poor: 5
        };
        (0, a.p)({
            p: {
                supplyActivityNo: [0, ''],
                isHelpSeller: [2, false],
                supplierUserNo: [0, ''],
                showToComment: [2, false]
            },
            d: {
                activeTab: r.all,
                tabList: [r.all, r.good, r.middle, r.poor],
                tabMap: t(
                    t(
                        t(
                            t({}, r.all, {
                                label: '全部',
                                prop: 'totalCount',
                                count: 0,
                                hint: '评价'
                            }),
                            r.good,
                            {
                                label: '好评',
                                prop: 'praiseCount',
                                count: 0
                            }
                        ),
                        r.middle,
                        {
                            label: '中评',
                            prop: 'mediumCount',
                            count: 0
                        }
                    ),
                    r.poor,
                    {
                        label: '差评',
                        prop: 'poorCount',
                        count: 0
                    }
                ),
                hasMore: true,
                loading: false,
                listData: [],
                showDetailTab: false,
                tracking: {}
            },
            lifetimes: {
                attached() {
                    var e = this.$currentPage;
                    if (e) {
                        var a = e.pageProperties.page_sn;
                        this.s({
                            tracking:
                                t(
                                    t(
                                        t(
                                            t(
                                                {},
                                                o.E.page_sn,
                                                t(
                                                    t(
                                                        t(
                                                            t(
                                                                {
                                                                    cardEle: 6712048
                                                                },
                                                                r.all,
                                                                6712053
                                                            ),
                                                            r.good,
                                                            6712054
                                                        ),
                                                        r.notGood,
                                                        6712055
                                                    ),
                                                    'toActBtn',
                                                    6712048
                                                )
                                            ),
                                            o.H.page_sn,
                                            {
                                                replyIcon: 7175127,
                                                chatIcon: 7175126,
                                                cardEle: 7175114,
                                                toActBtn: 7175113
                                            }
                                        ),
                                        o.I.page_sn,
                                        {
                                            toActBtn: 7175111,
                                            cardEle: 7175110,
                                            replyIcon: 7175104,
                                            chatIcon: 7175103
                                        }
                                    ),
                                    o.C.page_sn,
                                    {
                                        toActBtn: 7175082,
                                        replyEle: 7175086
                                    }
                                )[a] || {}
                        });
                    }
                }
            },
            m: {
                handleTabSelect(t) {
                    var { tab: e } = (0, a.g)(t);
                    var { tracking: o, activeTab: i } = this;
                    if (e !== i) {
                        if (o[e]) {
                            this.$click({
                                page_el_sn: o[e]
                            });
                        }
                        this.s({
                            activeTab: e
                        });
                        this.reloadCommentList();
                    }
                },
                reloadCommentList: (0, a._)(function () {
                    return (0, a.a8)(
                        this.loadMore({
                            isFirstPage: true
                        })
                    );
                }),
                ahb() {
                    return this.$getCurrentProxyUserNo() || (0, a.ae)() || '';
                },
                getListModel() {
                    var { supplyActivityNo: t, isHelpSeller: e } = this;
                    return (
                        this.commentListModel ||
                        (this.commentListModel = new i({
                            url: e ? o.l.url : t ? '/api/supplier/query_supplier_activity_score' : '/api/supplier/query_supplier_score'
                        }))
                    );
                },
                loadMore: (0, a._)(function (t) {
                    var { isFirstPage: e = false } = void 0 === t ? {} : t;
                    var that = this;
                    var { supplyActivityNo: i, activeTab: r, hasMore: s, loading: l, supplierUserNo: n } = that;
                    if (!l) {
                        that.s({
                            loading: true,
                            hasMore: s || e
                        });
                        var p = that.getListModel();
                        var c = {
                            data: {
                                supplyActivityUid: that.ahb(),
                                parseLevel: r,
                                supplyActivityNo: i || void 0,
                                supplierUserNo: n || ''
                            }
                        };
                        if (e) {
                            p.reset();
                            c.data.cursorId = void 0;
                        }
                        return (0, a.f)(
                            p.getNextPage(c).catch(() => {
                                that.s({
                                    hasMore: false,
                                    loading: false
                                });
                            }),
                            function (t) {
                                if (t && !t.abort) {
                                    var i = p.statistics || {};
                                    var { list: r, hasMore: s } = t;
                                    var { tabList: l, tabMap: n, showDetailTab: c } = that;
                                    var { listData: u } = that;
                                    if (e) {
                                        u = [];
                                    }
                                    if (r.length > 0) {
                                        l.forEach((t) => {
                                            n[t].count = a.N.sales(i[n[t].prop] || 0);
                                        });
                                        if (e && p.activity) {
                                            that.t('activityLoad', p.activity);
                                        }
                                    }
                                    that.s({
                                        tabMap: n,
                                        listData: u.concat(r),
                                        hasMore: !!s,
                                        loading: false,
                                        showDetailTab: c || r.length > 0
                                    });
                                }
                            }
                        );
                    }
                }),
                updateMessageList(e) {
                    var { replyMessageList: o, index: i } = (0, a.g)(e);
                    this.s(t({}, 'listData[' + i + '].replyMessageList', o));
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/h/a.js'
    }
);
require('./packageHelpSell/c/h/a.js');
