$gwx19_XC_87 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_87 || [];
        function gz$gwx19_XC_87_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '管理供货团长']);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'activeTab']],
                        [[6], [[7], [3, 'TAB_MAP']], [3, 'HAS']]
                    ],
                    [1, 7615307],
                    [1, 7615308]
                ]);
                Z([3, 'loadSupplyerData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([1, 400]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'changeSelect']);
                Z([3, 'e2f']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerUserNo']]);
                Z([[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'ownerUserNo']]]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'remark']]);
                Z([3, 'aya']);
                Z([3, 'handleAllSelect']);
                Z([3, 'gu']);
                Z([[7], [3, 'allSelect']]);
                Z([
                    [2, '&&'],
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
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '暂无供货团长']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_87_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_87 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_87 = true;
        var x = ['./packageHelpSell/pages/supplyerManage/supplyerManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_87_1();
            var tQIC = _n('r');
            _rz(z, tQIC, 'style', 0, e, s, gg);
            var oTIC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tQIC, oTIC);
            var eRIC = _v();
            _(tQIC, eRIC);
            if (_oz(z, 2, e, s, gg)) {
                eRIC.wxVkey = 1;
                var xUIC = _mz(z, 'e', ['useNew', -1, 'log', 3], [], e, s, gg);
                var oVIC = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'rootMargin', 3], [], e, s, gg);
                var fWIC = _v();
                _(oVIC, fWIC);
                var cXIC = function (oZIC, hYIC, c1IC, gg) {
                    var l3IC = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-user-no', 2], [], oZIC, hYIC, gg);
                    var t5IC = _n('m');
                    _rz(z, t5IC, 'select', 13, oZIC, hYIC, gg);
                    _(l3IC, t5IC);
                    var e6IC = _mz(z, 'j', ['externalClass', 14, 'src', 1], [], oZIC, hYIC, gg);
                    _(l3IC, e6IC);
                    var a4IC = _v();
                    _(l3IC, a4IC);
                    if (_oz(z, 16, oZIC, hYIC, gg)) {
                        a4IC.wxVkey = 1;
                    }
                    a4IC.wxXCkey = 1;
                    _(c1IC, l3IC);
                    return c1IC;
                };
                fWIC.wxXCkey = 4;
                _2z(z, 8, cXIC, e, s, gg, fWIC, 'item', 'index', 'index');
                _(xUIC, oVIC);
                _(eRIC, xUIC);
                var b7IC = _n('t');
                _(eRIC, b7IC);
                var o8IC = _n('v');
                _rz(z, o8IC, 'class', 17, e, s, gg);
                var x9IC = _mz(z, 'v', ['bindtap', 18, 'class', 1], [], e, s, gg);
                var o0IC = _n('m');
                _rz(z, o0IC, 'select', 20, e, s, gg);
                _(x9IC, o0IC);
                _(o8IC, x9IC);
                var fAJC = _n('t');
                _(o8IC, fAJC);
                _(eRIC, o8IC);
            }
            var bSIC = _v();
            _(tQIC, bSIC);
            if (_oz(z, 21, e, s, gg)) {
                bSIC.wxVkey = 1;
                var cBJC = _n('bw');
                _rz(z, cBJC, 'hintText', 22, e, s, gg);
                _(bSIC, cBJC);
            }
            var hCJC = _n('an');
            _rz(z, hCJC, 'id', 23, e, s, gg);
            _(tQIC, hCJC);
            eRIC.wxXCkey = 1;
            eRIC.wxXCkey = 3;
            bSIC.wxXCkey = 1;
            bSIC.wxXCkey = 3;
            _(r, tQIC);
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
                g = '$gwx19_XC_87';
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
    $gwx19_XC_87();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/supplyerManage/supplyerManage.wxml'] = [$gwx19_XC_87, './packageHelpSell/pages/supplyerManage/supplyerManage.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/supplyerManage/supplyerManage.wxml'] = $gwx19_XC_87('./packageHelpSell/pages/supplyerManage/supplyerManage.wxml');
}
__wxRoute = 'packageHelpSell/pages/supplyerManage/supplyerManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/supplyerManage/supplyerManage.js';
define(
    'packageHelpSell/pages/supplyerManage/supplyerManage.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var l = require('../../$/a5');
        var i = require('../../c');
        function s(e) {
            var { lstPayTime: l = '', helpSellOrderAmt: i } = e;
            var s = l ? (0, a.ao)((0, a.bW)(l).getTime()) : '';
            return t(
                t({}, e),
                {},
                {
                    helpSellOrderAmtYuan: a.N.price(i, 100),
                    timeSpan: s
                }
            );
        }
        class n extends a.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_gateway/help_sell/page_query_supply_owner_for_manage',
                            $c: true
                        },
                        e
                    ),
                    name: 'SupplyerModel',
                    key: 'ownerUserNo',
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 50
                });
                this.showCaptLevelEntry = false;
            }
            formatList(e) {
                var t = e.supplyOwnerManageVos || [];
                this.showCaptLevelEntry = e.showCaptLevelEntry;
                return t.map(s);
            }
        }
        function r(e) {
            var { createdAt: l, userNo: i, nickname: s } = e;
            var n = l ? (0, a.ao)(l) : '';
            return t(
                t({}, e),
                {},
                {
                    timeSpan: n,
                    ownerUserNo: i,
                    nickName: s
                }
            );
        }
        class o extends a.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_gateway/rec_help_sell/page_query_audit_owner',
                            $c: true
                        },
                        e
                    ),
                    name: 'SupplyerAuditModel',
                    key: 'userNo',
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 50
                });
            }
            formatList(e) {
                return (e.recAuditOwnerInfoVolist || []).map(r);
            }
        }
        var u = {
            HAS: 1,
            APPLY: 2,
            NOT: 3
        };
        (0, l.p)({
            pageProperties: i.bY,
            supplyModel: null,
            suppltyAuditModel: null,
            notSupplyAuditModel: null,
            data: {
                oneNum: 20,
                listData: [],
                loading: true,
                hasMore: false,
                selectNum: 0,
                selectMap: {},
                allSelect: false,
                auditOwnerCnt: 0,
                refuseOwnerCnt: 0,
                cntLimit: 0,
                ownerCnt: 0,
                showCaptLevelEntry: false,
                activeTab: u.HAS,
                TAB_MAP: u
            },
            onLoad() {
                var e = +this.$query.active_tab;
                this._handleChangeTab(Object.values(u).indexOf(e) > -1 ? e : u.HAS);
            },
            initData: (0, a._)(function () {
                var that = this;
                var t = that.getModel();
                that.loadRelaCntWithLimit();
                t.reset();
                that.$showLoading({
                    title: '加载中...'
                });
                return (0, a.f)(that.loadSupplyerData().catch(a.e), function () {
                    that.$hideLoading();
                });
            }),
            loadRelaCntWithLimit: (0, a._)(function () {
                var that = this;
                return (0, a.f)(that.$baseRequest(i.bZ).catch(a.e), function (t) {
                    var { result: a } = t || {};
                    if (a) {
                        var { auditOwnerCnt: l = 0, cntLimit: i = 0, ownerCnt: s = 0, refuseOwnerCnt: n = 0 } = a;
                        that.setData({
                            auditOwnerCnt: l,
                            refuseOwnerCnt: n,
                            cntLimit: i,
                            ownerCnt: s
                        });
                    }
                });
            }),
            getModel() {
                var { activeTab: e } = this;
                return e === u.HAS ? this.getSupplyModel() : e === u.NOT ? this.getNotAuditSupplyModel() : this.getAuditSupplyModel();
            },
            getSupplyModel() {
                this.supplyModel || (this.supplyModel = new n());
                return this.supplyModel;
            },
            getAuditSupplyModel() {
                this.suppltyAuditModel ||
                    (this.suppltyAuditModel = new o({
                        data: {
                            audit_status: 0
                        }
                    }));
                return this.suppltyAuditModel;
            },
            getNotAuditSupplyModel() {
                this.notSupplyAuditModel ||
                    (this.notSupplyAuditModel = new o({
                        data: {
                            audit_status: 2
                        }
                    }));
                return this.notSupplyAuditModel;
            },
            loadSupplyerData: (0, a._)(function () {
                var that = this;
                var a = that.getModel();
                that.setData({
                    loading: true
                });
                return a
                    .getNextPage()
                    .then((l) => {
                        var { list: i = [], isFirstPage: s, abort: n, originList: r = [] } = l;
                        if (!n) {
                            var { activeTab: o, listData: c } = that;
                            var p = {};
                            if (s && o === u.HAS) {
                                p.showCaptLevelEntry = a.showCaptLevelEntry;
                            }
                            that.setData(
                                t(
                                    {
                                        loading: false,
                                        listData: (s ? [] : c).concat(i),
                                        hasMore: r.length > 0
                                    },
                                    p
                                )
                            );
                        }
                    })
                    .catch(() => {
                        that.setData({
                            loading: false,
                            hasMore: false
                        });
                    });
            }),
            changeSelect(t) {
                var { userNo: l } = (0, a.g)(t);
                var { selectMap: i, selectNum: s } = this;
                var n = i[l];
                this.setData(e(e({}, 'selectMap.' + l, !n), 'selectNum', n ? s - 1 : s + 1));
            },
            handleAllSelect() {
                var { listData: e, oneNum: t, selectMap: a, allSelect: l } = this;
                if (e.length) {
                    e.slice(0, t).forEach((e) => {
                        a[e.ownerUserNo] = !l;
                    });
                    var i = Object.values(a).filter((e) => e).length;
                    this.setData({
                        selectMap: a,
                        selectNum: i,
                        allSelect: !l
                    });
                } else {
                    this.$showToast({
                        title: '当前暂无可选择的供货团长'
                    });
                }
            },
            handleSendMessage: (0, a._)(function (e) {
                var that = this;
                var { selectMap: l } = that;
                var i = Object.keys(l).filter((e) => l[e]);
                if (that.checkSelectCount()) {
                    that.$showLoading();
                    that.$baseRequest({
                        url: '/api/ktt_gateway/rec_help_sell/update_apply',
                        $c: true,
                        data: {
                            owner_user_no_list: i
                        }
                    })
                        .then(() => {
                            var { action: l } = (0, a.g)(e);
                            that.$showToast({
                                title: l + '成功'
                            });
                        })
                        .catch(() => {
                            that.$hideLoading();
                        });
                    return (0, a.f)();
                }
            }),
            checkSelectCount() {
                var { selectNum: e, activeTab: t } = this;
                return e
                    ? !(
                          e > 20 &&
                          t !== u.HAS &&
                          (this.$showToast({
                              title: '撤销申请的团长一次不能超过20个'
                          }),
                          1)
                      )
                    : (this.$showToast({
                          title: '请选择供货团长'
                      }),
                      false);
            },
            handleDelete: (0, a._)(function () {
                var that = this;
                var { selectMap: t, selectNum: l, activeTab: i } = that;
                var s = i === u.APPLY;
                that.$click({
                    page_el_sn: s ? 7615309 : 7615310
                });
                if (that.checkSelectCount()) {
                    return (0, a.f)(
                        that.$showModal({
                            content: s ? '确定将这' + l + '个供货团长撤销申请吗？' : '确定将这' + l + '个供货团长删除？',
                            confirmText: s ? '撤销' : '删除',
                            cancelText: '我再想想'
                        }),
                        function (l) {
                            if (null == l ? void 0 : l.confirm) {
                                that.$showLoading();
                                var i = Object.keys(t).filter((e) => t[e]);
                                var n = s ? '/api/ktt_gateway/rec_help_sell/batch_delete_audit_owner' : '/api/ktt_gateway/help_sell/batch_delete_supply_owner';
                                return (0, a.f)(
                                    that
                                        .$baseRequest({
                                            url: n,
                                            convertToCamel: true,
                                            data: {
                                                owner_user_no_list: i
                                            }
                                        })
                                        .catch(a.e),
                                    function (t) {
                                        if (null == t ? void 0 : t.success) {
                                            return (0, a.f)((0, a.cP)(3000), function () {
                                                that.$hideLoading();
                                                that.$showToast({
                                                    title: s ? '撤销申请成功' : '删除成功'
                                                });
                                                that.initData();
                                                that.setData({
                                                    selectMap: {},
                                                    selectNum: 0,
                                                    allSelect: false
                                                });
                                            });
                                        }
                                        that.$hideLoading();
                                    }
                                );
                            }
                        }
                    );
                }
            }),
            goToCargoGrade() {
                (0, a.O)({
                    url: a.L.cargoGrade
                });
            },
            changeTab(e) {
                var { type: t } = (0, a.g)(e);
                if (this.activeTab !== t) {
                    this._handleChangeTab(t);
                }
            },
            _handleChangeTab(e) {
                this.setData({
                    activeTab: e,
                    listData: [],
                    selectMap: {},
                    selectNum: 0,
                    allSelect: false
                });
                this.initData();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/supplyerManage/supplyerManage.js'
    }
);
require('./packageHelpSell/pages/supplyerManage/supplyerManage.js');
