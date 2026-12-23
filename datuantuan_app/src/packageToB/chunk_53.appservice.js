$gwx7_XC_63 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_63 || [];
        function gz$gwx7_XC_63_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择通知对象']);
                Z([3, 'glp']);
                Z([[7], [3, 'isJoinOrderRecordExist']]);
                Z([3, 'checkboxChange']);
                Z([3, 'getDeliveryInformList']);
                Z([[7], [3, 'buyersListMap']]);
                Z([[7], [3, 'shipStatus']]);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'hasLoad']],
                    [
                        [2, '==='],
                        [[6], [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'shipStatus']]], [3, 'membersList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, '暂无数据']);
                Z([[7], [3, 'allOrderSelectedTimeData']]);
                Z([3, 'hideDateTimeContainer']);
                Z([3, 'confirmDateTimeContainer']);
                Z([[7], [3, 'showDateTimeContainer']]);
                Z([3, 'hideSelectGoodsPanel']);
                Z([3, 'handleSearchGoods']);
                Z([3, 'handleGoodsSelect']);
                Z([3, 'handleSelectAllGoods']);
                Z([3, 'selectedGoodsSubmit']);
                Z([3, 'handleTapSelectAllShowGoods']);
                Z([[7], [3, 'goodsSearchInput']]);
                Z([[7], [3, 'selectAllGoods']]);
                Z([[7], [3, 'selectAllShowGoods']]);
                Z([[7], [3, 'goodsList']]);
                Z([[7], [3, 'showGoodsListPanle']]);
                Z([[7], [3, 'showGoodsIdMap']]);
                Z([[7], [3, 'selectOrderStatusPanelVisible']]);
                Z([3, 'hideSelectOrderTypePanel']);
                Z([3, 'handleSelectOrderStatus']);
                Z([[7], [3, 'ORDER_STATUS_KEY_LIST']]);
                Z(z[7]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_63_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_63 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_63 = true;
        var x = ['./packageToB/pages/expressNotifyList/expressNotifyList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_63_1();
            var hUFC = _n('r');
            _rz(z, hUFC, 'style', 0, e, s, gg);
            var oXFC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hUFC, oXFC);
            var lYFC = _n('v');
            _rz(z, lYFC, 'class', 2, e, s, gg);
            var aZFC = _v();
            _(lYFC, aZFC);
            if (_oz(z, 3, e, s, gg)) {
                aZFC.wxVkey = 1;
            }
            var t1FC = _mz(z, 'ty', ['bind:onCheckboxChange', 4, 'bind:onLoadMore', 1, 'buyersListMap', 2, 'key', 3], [], e, s, gg);
            _(lYFC, t1FC);
            aZFC.wxXCkey = 1;
            _(hUFC, lYFC);
            var oVFC = _v();
            _(hUFC, oVFC);
            if (_oz(z, 8, e, s, gg)) {
                oVFC.wxVkey = 1;
                var e2FC = _n('bw');
                _rz(z, e2FC, 'hintText', 9, e, s, gg);
                _(oVFC, e2FC);
            }
            var b3FC = _n('t');
            _(hUFC, b3FC);
            var o4FC = _n('t');
            _(hUFC, o4FC);
            var x5FC = _mz(z, 'tx', ['allOrderSelectedTimeData', 10, 'bind:hide', 1, 'bind:submit', 2, 'show', 3], [], e, s, gg);
            _(hUFC, x5FC);
            var o6FC = _mz(
                z,
                't0',
                [
                    'bind:close',
                    14,
                    'bind:handleSearchGoods',
                    1,
                    'bind:handleSelect',
                    2,
                    'bind:handleSelectAllGoods',
                    3,
                    'bind:handleSubmit',
                    4,
                    'bind:handleTapSelectAllShowGoods',
                    5,
                    'goodsSearchInput',
                    6,
                    'selectAllGoods',
                    7,
                    'selectAllShowGoods',
                    8,
                    'selectedGoodsList',
                    9,
                    'show',
                    10,
                    'showGoodsIdMap',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(hUFC, o6FC);
            var cWFC = _v();
            _(hUFC, cWFC);
            if (_oz(z, 26, e, s, gg)) {
                cWFC.wxVkey = 1;
                var f7FC = _mz(z, 'tz', ['bind:onClose', 27, 'bind:onSelect', 1, 'list', 2, 'selectedId', 3], [], e, s, gg);
                _(cWFC, f7FC);
            }
            oVFC.wxXCkey = 1;
            oVFC.wxXCkey = 3;
            cWFC.wxXCkey = 1;
            cWFC.wxXCkey = 3;
            _(r, hUFC);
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
                g = '$gwx7_XC_63';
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
    $gwx7_XC_63();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/expressNotifyList/expressNotifyList.wxml'] = [$gwx7_XC_63, './packageToB/pages/expressNotifyList/expressNotifyList.wxml'];
} else {
    __wxAppCode__['packageToB/pages/expressNotifyList/expressNotifyList.wxml'] = $gwx7_XC_63('./packageToB/pages/expressNotifyList/expressNotifyList.wxml');
}
__wxRoute = 'packageToB/pages/expressNotifyList/expressNotifyList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/expressNotifyList/expressNotifyList.js';
define(
    'packageToB/pages/expressNotifyList/expressNotifyList.js',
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
        var t = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var s = require('../../$/a5');
        var i = require('../../c');
        var r = i.aE.reduce(
            (e, a) =>
                Object.assign(
                    e,
                    t({}, a.id, {
                        membersList: [],
                        banMembersList: [],
                        curNoticeCount: 0,
                        maxNoticeCount: 0,
                        pageNumber: 1,
                        loading: false,
                        hasMore: true,
                        hasLoad: false,
                        selectAll: false,
                        labelText: a.text,
                        fetchParams: a.fetchParams
                    })
                ),
            {}
        );
        (0, s.p)({
            mixins: [i.aF],
            pageProperties: i.aG,
            data: {
                ORDER_STATUS_KEY_LIST: i.aE,
                trackingInfo: {
                    SELECT_GOODS: 3714191,
                    SELECT_DATE: 3714192,
                    SELECT_ALL_MEMBERS: 3714193,
                    CONFIRM: 3714194
                },
                collectionNo: 0,
                shipStatus: i.aE[0].id,
                noticeChannel: i.aH.SERVICE,
                startOrderTime: null,
                endOrderTime: null,
                expressType: null,
                showDateTimeContainer: false,
                dateDisplayLabel: '全部日期',
                showGoodsListPanle: false,
                goodsList: [],
                showGoodsIdMap: null,
                goodsSearchInput: '',
                goodsDisplayLabel: '全部',
                selectAllShowGoods: true,
                selectAllGoods: true,
                buyersListMap: (0, a.dB)(r),
                allOrderSelectedTimeData: {},
                GROUP_STATUS: i.G,
                filterGroupingOrder: false,
                isJoinOrderRecordExist: false
            },
            onLoad(e) {
                var { collectionNo: t, expressType: a, noticeChannel: s } = e || {};
                this.setData(
                    {
                        collectionNo: t,
                        expressType: parseInt(a, 10),
                        noticeChannel: parseInt(s, 10)
                    },
                    () => {
                        this.initData();
                    }
                );
            },
            onLoadNoLogin() {
                this.getDeliveryInformList = (0, a.t)(this.getDeliveryInformList);
            },
            onUnload() {
                a.J.cancel(170);
            },
            checkboxChange(e) {
                var { detail: t = {} } = void 0 === e ? {} : e;
                var { index: a, checked: s } = t;
                var { buyersListMap: i, shipStatus: r } = this;
                i[r].membersList[a].checked = !s;
                if (s) {
                    i[r].curNoticeCount = i[r].curNoticeCount - 1;
                    i[r].banMembersList.push(i[r].membersList[a]);
                } else {
                    i[r].curNoticeCount = i[r].curNoticeCount + 1;
                    var o = i[r].banMembersList.filter((e) => e !== i[r].membersList[a]);
                    i[r].banMembersList = o;
                }
                i[r].selectAll = i[r].curNoticeCount === i[r].maxNoticeCount;
                this.setData({
                    buyersListMap: this.buyersListMap
                });
            },
            handleSelectAll: (0, a._)(function () {
                var { buyersListMap: e, shipStatus: t, trackingInfo: s } = this;
                var i = e[t].membersList;
                if (!(i.length <= 0)) {
                    (0, a.y)({
                        page_el_sn: s.SELECT_ALL_MEMBERS
                    });
                    var r = !e[t].selectAll;
                    i.forEach((e) => {
                        if (e.noticeCount < e.maxNoticeCount) {
                            e.checked = r;
                        }
                    });
                    e[t].banMembersList = [];
                    e[t].selectAll = r;
                    e[t].curNoticeCount = r ? e[t].maxNoticeCount : 0;
                    this.setData({
                        buyersListMap: e
                    });
                    return (0, a.f)();
                }
                (0, a.h)({
                    title: '暂无团员可选择',
                    icon: 'none'
                });
            }),
            initData() {
                a.J.listen(170, (a) => {
                    var { allHadSelectedData: s } = a;
                    if (s.hasSelected) {
                        var { goodsList: i } = a.allHadSelectedData;
                        var r = i.reduce((e, a) => Object.assign(e, t({}, a.skuId, true)), {});
                        this.setData(
                            e(
                                e({}, a.allHadSelectedData),
                                {},
                                {
                                    showGoodsIdMap: r
                                }
                            )
                        );
                    } else {
                        this.getDeliveryInformList();
                        this.getGoodsList();
                    }
                });
                this.initGroupBuyStatus();
            },
            getDeliveryInformList: (0, a._)(function () {
                var that = this;
                return (0, a.o)(
                    function () {
                        var {
                            collectionNo: s,
                            noticeChannel: r,
                            startOrderTime: o,
                            endOrderTime: l,
                            expressType: n,
                            shipStatus: d,
                            goodsList: c,
                            buyersListMap: u,
                            filterGroupingOrder: h = false
                        } = that;
                        if (!u[d].loading && u[d].hasMore) {
                            u[d].loading = true;
                            that.setData({
                                buyersListMap: u
                            });
                            (0, a.i)({
                                mask: true
                            });
                            var m = c.filter((e) => !!e.isGoodsSelected);
                            var L = u[d].fetchParams;
                            return (0, a.f)(
                                that.$baseRequest(
                                    e(
                                        e({}, i.aI),
                                        {},
                                        {
                                            data: e(
                                                {
                                                    page: u[d].pageNumber,
                                                    size: 40,
                                                    startOrderTime: o,
                                                    endOrderTime: l,
                                                    activityNo: s,
                                                    noticeChannel: r,
                                                    expressType: n,
                                                    filterGroupingOrder: h,
                                                    goodsIds: m.length === c.length ? [] : m.map((e) => e.goodsId)
                                                },
                                                L
                                            )
                                        }
                                    )
                                ),
                                function (e) {
                                    var { result: s = {} } = e;
                                    var { orderInformList: i } = s;
                                    var r = u[d].hasLoad;
                                    var o = s.canNoticeCount;
                                    var l = r ? u[d].selectAll : i.length > 0;
                                    var n = r ? u[d].curNoticeCount : o;
                                    var c = i.map((e) => that.formatOrderInform(e, l));
                                    var h = u[d].membersList.concat(c);
                                    Object.assign(u[d], {
                                        membersList: h,
                                        banMembersList: u[d].banMembersList || [],
                                        curNoticeCount: n,
                                        maxNoticeCount: o,
                                        pageNumber: u[d].pageNumber + 1,
                                        loading: false,
                                        hasMore: 40 === i.length,
                                        hasLoad: true,
                                        selectAll: l
                                    });
                                    that.setData({
                                        buyersListMap: u
                                    });
                                    (0, a.j)();
                                }
                            );
                        }
                    },
                    function () {
                        (0, a.j)(true);
                        var { buyersListMap: e, shipStatus: s } = that;
                        e[s].loading = false;
                        that.setData({
                            buyersListMap: e
                        });
                    }
                );
            }),
            confirmDateTimeContainer(e) {
                var { dateDisplayLabel: t, realStartDateStamp: s, realEndDateStamp: i } = e.detail;
                this.setData(
                    {
                        allOrderSelectedTimeData: e.detail,
                        showDateTimeContainer: false,
                        dateDisplayLabel: t,
                        startOrderTime: s,
                        endOrderTime: i,
                        buyersListMap: (0, a.dB)(r)
                    },
                    () => {
                        this.getDeliveryInformList();
                    }
                );
            },
            handleSelectOrderStatus(e) {
                this.hideSelectOrderTypePanel();
                var t = e.detail;
                var { buyersListMap: a } = this;
                this.setData(
                    {
                        shipStatus: t
                    },
                    () => {
                        a[t].hasLoad || this.getDeliveryInformList();
                    }
                );
            },
            selectedGoodsSubmit() {
                this.checkSelectedList() ||
                    this.setData(
                        {
                            buyersListMap: (0, a.dB)(r)
                        },
                        () => {
                            this.getDeliveryInformList();
                            this.hideSelectGoodsPanel();
                            this.getSelectedGoodsCellText();
                        }
                    );
            },
            handleSubmit() {
                var {
                    buyersListMap: e,
                    shipStatus: t,
                    goodsDisplayLabel: s,
                    goodsList: i,
                    dateDisplayLabel: r,
                    selectAllGoods: o,
                    startOrderTime: l,
                    endOrderTime: n,
                    allOrderSelectedTimeData: d,
                    trackingInfo: c,
                    filterGroupingOrder: u = false
                } = this;
                if (!(e[t].curNoticeCount > 0)) {
                    return (0, a.h)({
                        title: '请选择通知对象',
                        icon: 'none'
                    });
                }
                (0, a.y)({
                    page_el_sn: c.CONFIRM
                });
                var h = i.filter((e) => !!e.isGoodsSelected);
                var m = {
                    buyersListMap: e,
                    shipStatus: t,
                    goodsDisplayLabel: s,
                    goodsList: i,
                    dateDisplayLabel: r,
                    selectAllGoods: o,
                    startOrderTime: l,
                    endOrderTime: n,
                    hadSelectedGoodsList: h,
                    allOrderSelectedTimeData: d,
                    filterGroupingOrder: u,
                    orderStatusParams: e[t].fetchParams
                };
                a.J.trigger(150, {
                    allHadSelectedData: m
                });
                (0, a.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/expressNotifyList/expressNotifyList.js'
    }
);
require('./packageToB/pages/expressNotifyList/expressNotifyList.js');
