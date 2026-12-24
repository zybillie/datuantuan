$gwx7_XC_108 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_108 || [];
        function gz$gwx7_XC_108_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_108_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_108_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_108_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, 'gf_']);
                Z([3, 'body']);
                Z([3, 'handleSearch']);
                Z([3, 'aea']);
                Z([3, '搜索自提点名称']);
                Z([3, 'color: #9C9C9C']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'searchKey']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'addressList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([[6], [[7], [3, 'addressList']], [3, 'length']]);
                Z([3, 'getAddress']);
                Z([[7], [3, 'hasMoreAddress']]);
                Z([3, '']);
                Z([1, 200]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_108_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_108_1;
        }
        function gz$gwx7_XC_108_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_108_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_108_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_108_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择通知对象']);
                Z([3, 'gl_']);
                Z([3, 'aw2']);
                Z([[7], [3, 'isMention']]);
                Z([[7], [3, 'isJoinOrderRecordExist']]);
                Z([3, 'checkboxChange']);
                Z([3, 'getPickUpInformList']);
                Z([[7], [3, 'buyersListMap']]);
                Z([[7], [3, 'currentVerificationStatus']]);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'currentVerificationStatus']]], [3, 'hasLoad']],
                    [
                        [2, '==='],
                        [[6], [[6], [[6], [[7], [3, 'buyersListMap']], [[7], [3, 'currentVerificationStatus']]], [3, 'membersList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, '暂无数据']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isMention']],
                        [[7], [3, 'ready']]
                    ],
                    [[7], [3, 'collectionNo']]
                ]);
                Z([3, 'closePickUpAddress']);
                Z([3, 'submitAddress']);
                Z([[7], [3, 'collectionNo']]);
                Z([[7], [3, 'selectAllSite']]);
                Z([[7], [3, 'showPickUpAddress']]);
                Z([[7], [3, 'siteNoList']]);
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
                Z(z[9]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_108_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_108_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_108 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_108 = true;
        var x = ['./packageToB/pages/pickUpNotifyList/a/a.wxml', './packageToB/pages/pickUpNotifyList/pickUpNotifyList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_108_1();
            var cP5C = _mz(z, 'p', ['bind:close', 0, 'show', 1], [], e, s, gg);
            var hQ5C = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var oT5C = _mz(z, 'eg', ['bind:onSearch', 4, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(hQ5C, oT5C);
            var oR5C = _v();
            _(hQ5C, oR5C);
            if (_oz(z, 8, e, s, gg)) {
                oR5C.wxVkey = 1;
            }
            var cS5C = _v();
            _(hQ5C, cS5C);
            if (_oz(z, 9, e, s, gg)) {
                cS5C.wxVkey = 1;
                var lU5C = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
                _(cS5C, lU5C);
            }
            oR5C.wxXCkey = 1;
            cS5C.wxXCkey = 1;
            cS5C.wxXCkey = 3;
            _(cP5C, hQ5C);
            _(r, cP5C);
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
            var z = gz$gwx7_XC_108_2();
            var tW5C = _n('r');
            _rz(z, tW5C, 'style', 0, e, s, gg);
            var x15C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tW5C, x15C);
            var o25C = _n('v');
            _rz(z, o25C, 'class', 2, e, s, gg);
            var f35C = _n('v');
            _rz(z, f35C, 'class', 3, e, s, gg);
            var c45C = _v();
            _(f35C, c45C);
            if (_oz(z, 4, e, s, gg)) {
                c45C.wxVkey = 1;
            }
            var h55C = _v();
            _(f35C, h55C);
            if (_oz(z, 5, e, s, gg)) {
                h55C.wxVkey = 1;
            }
            c45C.wxXCkey = 1;
            h55C.wxXCkey = 1;
            _(o25C, f35C);
            var o65C = _mz(z, 'ty', ['bind:onCheckboxChange', 6, 'bind:onLoadMore', 1, 'buyersListMap', 2, 'key', 3], [], e, s, gg);
            _(o25C, o65C);
            _(tW5C, o25C);
            var eX5C = _v();
            _(tW5C, eX5C);
            if (_oz(z, 10, e, s, gg)) {
                eX5C.wxVkey = 1;
                var c75C = _n('bw');
                _rz(z, c75C, 'hintText', 11, e, s, gg);
                _(eX5C, c75C);
            }
            var o85C = _n('t');
            _(tW5C, o85C);
            var l95C = _n('t');
            _(tW5C, l95C);
            var bY5C = _v();
            _(tW5C, bY5C);
            if (_oz(z, 12, e, s, gg)) {
                bY5C.wxVkey = 1;
                var a05C = _mz(z, 'u7', ['bind:close', 13, 'bind:submitAddress', 1, 'collectionNo', 2, 'selectAllSite', 3, 'show', 4, 'siteNoList', 5], [], e, s, gg);
                _(bY5C, a05C);
            }
            var tA6C = _mz(z, 'tx', ['allOrderSelectedTimeData', 19, 'bind:hide', 1, 'bind:submit', 2, 'show', 3], [], e, s, gg);
            _(tW5C, tA6C);
            var eB6C = _mz(
                z,
                't0',
                [
                    'bind:close',
                    23,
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
            _(tW5C, eB6C);
            var oZ5C = _v();
            _(tW5C, oZ5C);
            if (_oz(z, 35, e, s, gg)) {
                oZ5C.wxVkey = 1;
                var bC6C = _mz(z, 'tz', ['bind:onClose', 36, 'bind:onSelect', 1, 'list', 2, 'selectedId', 3], [], e, s, gg);
                _(oZ5C, bC6C);
            }
            eX5C.wxXCkey = 1;
            eX5C.wxXCkey = 3;
            bY5C.wxXCkey = 1;
            bY5C.wxXCkey = 3;
            oZ5C.wxXCkey = 1;
            oZ5C.wxXCkey = 3;
            _(r, tW5C);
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
                g = '$gwx7_XC_108';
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
    $gwx7_XC_108();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/pickUpNotifyList/a/a.wxml'] = [$gwx7_XC_108, './packageToB/pages/pickUpNotifyList/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/pickUpNotifyList/a/a.wxml'] = $gwx7_XC_108('./packageToB/pages/pickUpNotifyList/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/pickUpNotifyList/pickUpNotifyList.wxml'] = [$gwx7_XC_108, './packageToB/pages/pickUpNotifyList/pickUpNotifyList.wxml'];
} else {
    __wxAppCode__['packageToB/pages/pickUpNotifyList/pickUpNotifyList.wxml'] = $gwx7_XC_108('./packageToB/pages/pickUpNotifyList/pickUpNotifyList.wxml');
}
__wxRoute = 'packageToB/pages/pickUpNotifyList/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/pickUpNotifyList/a/a.js';
define(
    'packageToB/pages/pickUpNotifyList/a/a.js',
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
        var t = require('../../../c');
        (0, e.p)({
            p: {
                show: [2, false],
                collectionNo: [0, ''],
                selectAllSite: [2, true, function () {}],
                siteNoList: [
                    4,
                    [],
                    function (e) {
                        var { selectSiteMap: t = {} } = this;
                        e.forEach((e) => {
                            t[e] = true;
                        });
                        this.s({
                            selectSiteMap: t
                        });
                    }
                ]
            },
            d: {
                addressPage: 1,
                pageSize: 100,
                hasMoreAddress: false,
                addressList: [],
                selectSiteMap: {},
                selectLen: 0,
                searchKey: '',
                isCurrentSelectAll: false
            },
            lifetimes: {
                attached() {
                    this.getAddress();
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                ahN() {
                    var { selectSiteMap: e } = this;
                    var t = Object.keys(e).filter((t) => e[t]);
                    this.s({
                        selectLen: t.length || 0
                    });
                },
                ahO() {
                    var { selectSiteMap: e, addressList: t = [], searchKey: s } = this;
                    if (s) {
                        var i = t.every((t) => e[t.selfSiteNo]);
                        this.s({
                            isCurrentSelectAll: i
                        });
                    }
                },
                ahP() {
                    var { addressList: e, isCurrentSelectAll: t, selectSiteMap: s } = this;
                    var i = !t;
                    if (t) {
                        this.s({
                            selectAllSite: false
                        });
                    }
                    e.forEach((e) => {
                        s[e.selfSiteNo] = i;
                    });
                    this.s(
                        {
                            isCurrentSelectAll: i,
                            selectSiteMap: s
                        },
                        () => {
                            this.ahN();
                        }
                    );
                },
                ahQ(t) {
                    var { selfSiteNo: s } = (0, e.g)(t);
                    var { selectAllSite: i, selectSiteMap: a } = this;
                    if (a[s] || i) {
                        this.s({
                            selectAllSite: false
                        });
                    }
                    a[s] = !a[s];
                    this.s(
                        {
                            selectSiteMap: a
                        },
                        () => {
                            this.ahN();
                            this.ahO();
                        }
                    );
                },
                getAddress: (0, e._)(function () {
                    var that = this;
                    var { addressPage: i, pageSize: a, searchKey: l, collectionNo: r } = that;
                    var h = {
                        activity_no: r,
                        page: i,
                        size: a,
                        site_name: l
                    };
                    return (0, e.G)(
                        (0, e.o)(function () {
                            return (0, e.f)(
                                (0, t.g)({
                                    data: h
                                }),
                                function (e) {
                                    var t = e.siteStatsList || [];
                                    that.ahR(t);
                                    if (1 === i) {
                                        that.s({
                                            addressList: t
                                        });
                                    } else {
                                        that.s({
                                            addressList: that.addressList.concat(t)
                                        });
                                    }
                                    if (t.length < a) {
                                        that.s({
                                            hasMoreAddress: false
                                        });
                                    } else {
                                        that.s({
                                            hasMoreAddress: true,
                                            addressPage: i + 1
                                        });
                                    }
                                    that.ahO();
                                }
                            );
                        }, e.q)
                    );
                }),
                ahR(e) {
                    var { selectAllSite: t, selectSiteMap: s = {} } = this;
                    if (t) {
                        e.forEach((e) => {
                            s[e.selfSiteNo] = true;
                        });
                        this.s(
                            {
                                selectSiteMap: s
                            },
                            () => {
                                this.ahN();
                            }
                        );
                    }
                },
                ahS() {
                    var { selectAllSite: e, selectSiteMap: t, addressList: s = [] } = this;
                    var i = t;
                    e
                        ? (i = {})
                        : s.forEach((e) => {
                              i[e.selfSiteNo] = true;
                          });
                    this.s(
                        {
                            selectSiteMap: i,
                            selectAllSite: !e
                        },
                        () => {
                            this.ahN();
                            this.ahO();
                        }
                    );
                },
                handleSearch: (0, e.t)(function (t) {
                    var { value: s } = (0, e.g)(t);
                    if (s !== this.searchKey) {
                        this.s(
                            {
                                searchKey: s,
                                addressPage: 1
                            },
                            () => {
                                this.getAddress();
                            }
                        );
                    }
                }, 1000),
                submitAddress() {
                    var { selectSiteMap: t, selectAllSite: s, addressList: i } = this;
                    var a = Object.keys(t).filter((e) => t[e]);
                    if (s) {
                        this.t('submitAddress', {
                            selectSiteList: [],
                            selectAllSite: s,
                            firstSiteName: ''
                        });
                    } else {
                        if (a.length <= 0) {
                            return void (0, e.h)({
                                title: '请选择自提点',
                                icon: 'none'
                            });
                        }
                        var l = i.find((e) => e.selfSiteNo === a[0]) || {};
                        this.t('submitAddress', {
                            selectSiteList: a,
                            selectAllSite: s,
                            firstSiteName: l.selfSiteName || ''
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/pickUpNotifyList/a/a.js'
    }
);
require('./packageToB/pages/pickUpNotifyList/a/a.js');
__wxRoute = 'packageToB/pages/pickUpNotifyList/pickUpNotifyList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/pickUpNotifyList/pickUpNotifyList.js';
define(
    'packageToB/pages/pickUpNotifyList/pickUpNotifyList.js',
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
        var s = require('../../../c');
        var i = require('../../$/a5');
        var a = require('../../c');
        var r = a.aE.reduce(
            (e, s) =>
                Object.assign(
                    e,
                    t({}, s.id, {
                        membersList: [],
                        banMembersList: [],
                        curNoticeCount: 0,
                        maxNoticeCount: 0,
                        pageNo: 1,
                        loading: false,
                        hasMore: true,
                        hasLoad: false,
                        selectAll: false,
                        labelText: s.text,
                        fetchParams: s.fetchParams
                    })
                ),
            {}
        );
        (0, i.p)({
            mixins: [a.aF],
            pageProperties: a.dA,
            data: {
                ORDER_STATUS_KEY_LIST: a.aE,
                expressType: null,
                EXPRESS_TYPE: s.bE,
                trackingInfo: {
                    SELECT_SITE: 3714297,
                    SELECT_GOODS: 3714298,
                    SELECT_DATE: 3714299,
                    SELECT_ALL_MEMBERS: 3714300,
                    CONFIRM: 3714301
                },
                currentVerificationStatus: a.aE[0].id,
                noticeChannel: 1,
                collectionNo: '',
                isMention: false,
                showPickUpAddress: false,
                showDateTimeContainer: false,
                showGoodsListPanle: false,
                informMembersPageSize: 40,
                goodsList: [],
                showGoodsIdMap: null,
                goodsSearchInput: '',
                goodsDisplayLabel: '全部',
                selectAllShowGoods: true,
                selectAllGoods: true,
                siteNoList: [],
                selectAllSite: true,
                addressHintText: '全部',
                dateDisplayLabel: '全部日期',
                startOrderTime: null,
                endOrderTime: null,
                buyersListMap: (0, s.dB)(r),
                allOrderSelectedTimeData: {},
                GROUP_STATUS: a.G,
                filterGroupingOrder: false,
                isJoinOrderRecordExist: false
            },
            onLoad(e) {
                var { collectionNo: t, expressType: i, noticeChannel: a, is_site_commission: r } = e || {};
                this.setData(
                    {
                        noticeChannel: a,
                        collectionNo: t,
                        expressType: parseInt(i, 10),
                        isSiteCommission: !!parseInt(r)
                    },
                    () => {
                        if (this.expressType === s.bE.mention) {
                            this.setData({
                                isMention: true
                            });
                        }
                        this.initData();
                    }
                );
            },
            onLoadNoLogin() {
                this.getPickUpInformList = (0, s.t)(this.getPickUpInformList);
            },
            onUnload() {
                s.J.cancel(170);
            },
            initData() {
                var that = this;
                s.J.listen(170, function (s) {
                    if (void 0 === s) {
                        s = {};
                    }
                    var { allHadSelectedData: a } = s;
                    if (a.hasSelected) {
                        var { goodsList: r } = s.allHadSelectedData;
                        var o = r.reduce((e, s) => Object.assign(e, t({}, s.skuId, true)), {});
                        that.setData(
                            e(
                                e({}, s.allHadSelectedData),
                                {},
                                {
                                    ready: true,
                                    showGoodsIdMap: o
                                }
                            )
                        );
                    } else {
                        that.setData({
                            ready: true
                        });
                        that.getPickUpInformList();
                        that.getGoodsList();
                    }
                });
                this.initGroupBuyStatus();
            },
            confirmDateTimeContainer(e) {
                var { dateDisplayLabel: t, realStartDateStamp: i, realEndDateStamp: a } = e.detail;
                this.setData(
                    {
                        allOrderSelectedTimeData: e.detail,
                        showDateTimeContainer: false,
                        dateDisplayLabel: t,
                        startOrderTime: i,
                        endOrderTime: a,
                        buyersListMap: (0, s.dB)(r)
                    },
                    () => {
                        this.getPickUpInformList();
                    }
                );
            },
            handleSubmit: (0, s.t)(
                (0, s._)(function (e) {
                    var {
                        buyersListMap: t,
                        currentVerificationStatus: i,
                        goodsDisplayLabel: a,
                        goodsList: r,
                        dateDisplayLabel: o,
                        addressHintText: n,
                        selectAllGoods: l,
                        startOrderTime: d,
                        endOrderTime: c,
                        selectAllSite: u,
                        allOrderSelectedTimeData: m,
                        trackingInfo: h,
                        siteNoList: L,
                        filterGroupingOrder: p = false
                    } = this;
                    var S = r.filter((e) => !!e.isGoodsSelected);
                    var b = t[i].fetchParams;
                    if (!(t[i].curNoticeCount <= 0)) {
                        (0, s.y)({
                            page_el_sn: h.CONFIRM
                        });
                        var g = {
                            buyersListMap: t,
                            currentVerificationStatus: i,
                            goodsDisplayLabel: a,
                            goodsList: r,
                            dateDisplayLabel: o,
                            addressHintText: n,
                            siteNoList: L,
                            selectAllGoods: l,
                            startOrderTime: d,
                            endOrderTime: c,
                            hadSelectedGoodsList: S,
                            selectAllSite: u,
                            allOrderSelectedTimeData: m,
                            filterGroupingOrder: p,
                            orderStatusParams: b
                        };
                        s.J.trigger(150, {
                            allHadSelectedData: g
                        });
                        (0, s.dy)();
                        return (0, s.f)();
                    }
                    this.showToast({
                        title: '请选择发送对象'
                    });
                }),
                2000
            ),
            openPickUpAddress() {
                (0, s.y)({
                    page_el_sn: this.trackingInfo.SELECT_SITE
                });
                this.setData({
                    showPickUpAddress: true
                });
            },
            closePickUpAddress() {
                this.setData({
                    showPickUpAddress: false
                });
            },
            getHadSelectedAddressText(e, t, s) {
                if (void 0 === s) {
                    s = '';
                }
                var i = '';
                if (t) i = '全部';
                else if (s) {
                    var a = s.slice(0, 8);
                    i = e.length > 1 ? a + '等' + e.length + '个自提点' : '' + a;
                } else {
                    i = e.length + '个自提点';
                }
                this.setData({
                    addressHintText: i
                });
            },
            getPickUpInformList: (0, s._)(function () {
                var that = this;
                return (0, s.o)(
                    function () {
                        var {
                            noticeChannel: i,
                            expressType: r,
                            startOrderTime: o,
                            endOrderTime: n,
                            collectionNo: l,
                            siteNoList: d,
                            goodsList: c,
                            currentVerificationStatus: u,
                            buyersListMap: m,
                            informMembersPageSize: h,
                            selectAllSite: L,
                            filterGroupingOrder: p = false
                        } = that;
                        if (!m[u].loading && m[u].hasMore) {
                            m[u].loading = true;
                            that.setData({
                                buyersListMap: m
                            });
                            (0, s.i)({
                                mask: true
                            });
                            var S = c.filter((e) => !!e.isGoodsSelected).map((e) => e.goodsId);
                            var b = m[u].fetchParams;
                            return (0, s.f)(
                                that.$baseRequest(
                                    e(
                                        e({}, a.aI),
                                        {},
                                        {
                                            data: e(
                                                {
                                                    page: m[u].pageNo,
                                                    size: h,
                                                    startOrderTime: o,
                                                    endOrderTime: n,
                                                    activityNo: l,
                                                    siteNoList: L ? [] : d,
                                                    noticeChannel: +i,
                                                    expressType: r,
                                                    filterGroupingOrder: p,
                                                    goodsIds: S.length === c.length ? [] : S
                                                },
                                                b
                                            )
                                        }
                                    )
                                ),
                                function (e) {
                                    var { result: i = {} } = e;
                                    var { orderInformList: a } = i;
                                    var r = m[u].hasLoad;
                                    var o = i.canNoticeCount;
                                    var n = r ? m[u].selectAll : a.length > 0;
                                    var l = r ? m[u].curNoticeCount : o;
                                    var d = a.map((e) => that.formatOrderInform(e, n));
                                    var c = m[u].membersList.concat(d);
                                    Object.assign(m[u], {
                                        membersList: c,
                                        banMembersList: m[u].banMembersList || [],
                                        curNoticeCount: l,
                                        maxNoticeCount: o,
                                        pageNo: m[u].pageNo + 1,
                                        loading: false,
                                        hasMore: a.length === h,
                                        hasLoad: true,
                                        selectAll: n
                                    });
                                    that.setData({
                                        buyersListMap: m
                                    });
                                    (0, s.j)();
                                }
                            );
                        }
                    },
                    function () {
                        (0, s.j)(true);
                        var { buyersListMap: e, currentVerificationStatus: i } = that;
                        e[i].loading = false;
                        that.setData({
                            buyersListMap: e
                        });
                    }
                );
            }),
            submitAddress(e) {
                var { selectSiteList: t, selectAllSite: i, firstSiteName: a } = (0, s.g)(e);
                this.setData(
                    {
                        selectAllSite: i,
                        siteNoList: t,
                        buyersListMap: (0, s.dB)(r)
                    },
                    () => {
                        this.getPickUpInformList();
                        this.closePickUpAddress();
                        this.getHadSelectedAddressText(t, i, a);
                    }
                );
            },
            selectedGoodsSubmit() {
                this.checkSelectedList() ||
                    this.setData(
                        {
                            buyersListMap: (0, s.dB)(r)
                        },
                        () => {
                            this.hideSelectGoodsPanel();
                            this.getSelectedGoodsCellText();
                            this.getPickUpInformList();
                        }
                    );
            },
            formatData: (e) => e.map((e) => ((e.checked = e.parentOrderSn && e.noticeCount < e.maxNoticeCount), e)),
            handleSelectOrderStatus(e) {
                this.hideSelectOrderTypePanel();
                var t = e.detail;
                var { buyersListMap: s } = this;
                this.setData(
                    {
                        currentVerificationStatus: t
                    },
                    () => {
                        s[t].hasLoad || this.getPickUpInformList();
                    }
                );
            },
            checkboxChange(e) {
                var { detail: t = {} } = void 0 === e ? {} : e;
                var { index: s, checked: i } = t;
                var { currentVerificationStatus: a, buyersListMap: r } = this;
                r[a].membersList[s].checked = !i;
                if (i) {
                    r[a].curNoticeCount = r[a].curNoticeCount - 1;
                    r[a].banMembersList.push(r[a].membersList[s]);
                } else {
                    r[a].curNoticeCount = r[a].curNoticeCount + 1;
                    var o = r[a].banMembersList.filter((e) => e !== r[a].membersList[s]);
                    r[a].banMembersList = o;
                }
                var n = r[a].curNoticeCount === r[a].maxNoticeCount;
                r[a].selectAll = n;
                this.setData({
                    buyersListMap: this.buyersListMap
                });
            },
            handleSelectAll() {
                var { currentVerificationStatus: e, buyersListMap: t, trackingInfo: i } = this;
                if (t[e].membersList.length <= 0) {
                    (0, s.h)({
                        title: '暂无团员可选择',
                        icon: 'none'
                    });
                } else {
                    (0, s.y)({
                        page_el_sn: i.SELECT_ALL_MEMBERS
                    });
                    var a = !t[e].selectAll;
                    t[e].membersList.forEach((e) => {
                        if (e.noticeCount < e.maxNoticeCount) {
                            e.checked = a;
                        }
                    });
                    t[e].banMembersList = [];
                    t[e].selectAll = a;
                    t[e].curNoticeCount = a ? t[e].maxNoticeCount : 0;
                    this.setData({
                        buyersListMap: t
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/pickUpNotifyList/pickUpNotifyList.js'
    }
);
require('./packageToB/pages/pickUpNotifyList/pickUpNotifyList.js');
