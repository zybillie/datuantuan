$gwx19_XC_51 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_51 || [];
        function gz$gwx19_XC_51_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_51_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_51_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_51_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_51_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_51_1;
        }
        function gz$gwx19_XC_51_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_51_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_51_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_51_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团长专属佣金']);
                Z([3, 'gk']);
                Z([3, 'changeHelpData']);
                Z([[7], [3, 'trackingData']]);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [1, 0]
                    ],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'eun']);
                Z([3, 'fo']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'IU']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'maxExtraRate']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '暂未找到该帮卖团长']);
                Z([3, 'search']);
                Z([[7], [3, 'extraBonusDescDialogVisible']]);
                Z([3, 'IR']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_51_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_51_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_51 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_51 = true;
        var x = ['./packageHelpSell/pages/helpSellerExtraBonus/a/a.wxml', './packageHelpSell/pages/helpSellerExtraBonus/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_51_1();
            var h1OB = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'showClose', 1], [], e, s, gg);
            _(r, h1OB);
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
            var z = gz$gwx19_XC_51_2();
            var c3OB = _n('r');
            _rz(z, c3OB, 'style', 0, e, s, gg);
            var a6OB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c3OB, a6OB);
            var t7OB = _n('v');
            _rz(z, t7OB, 'class', 2, e, s, gg);
            var b9OB = _mz(z, 'oj', ['bind:query', 3, 'trackingData', 1], [], e, s, gg);
            _(t7OB, b9OB);
            var e8OB = _v();
            _(t7OB, e8OB);
            if (_oz(z, 5, e, s, gg)) {
                e8OB.wxVkey = 1;
                var o0OB = _n('v');
                _rz(z, o0OB, 'class', 6, e, s, gg);
                var xAPB = _mz(z, 's', ['bind:loadMore', 7, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oBPB = _v();
                _(xAPB, oBPB);
                var fCPB = function (hEPB, cDPB, oFPB, gg) {
                    var oHPB = _mz(z, 'oh', ['showExtraRateBtn', -1, 'bind:setExtraBonus', 14, 'index', 1, 'item', 2, 'maxExtraRate', 3], [], hEPB, cDPB, gg);
                    _(oFPB, oHPB);
                    return oFPB;
                };
                oBPB.wxXCkey = 4;
                _2z(z, 12, fCPB, e, s, gg, oBPB, 'item', 'index', 'index');
                _(o0OB, xAPB);
                var lIPB = _n('t');
                _(o0OB, lIPB);
                var aJPB = _n('t');
                _(o0OB, aJPB);
                _(e8OB, o0OB);
            }
            e8OB.wxXCkey = 1;
            e8OB.wxXCkey = 3;
            _(c3OB, t7OB);
            var o4OB = _v();
            _(c3OB, o4OB);
            if (_oz(z, 18, e, s, gg)) {
                o4OB.wxVkey = 1;
                var tKPB = _mz(z, 'bw', ['hintText', 19, 'type', 1], [], e, s, gg);
                _(o4OB, tKPB);
            }
            var l5OB = _v();
            _(c3OB, l5OB);
            if (_oz(z, 21, e, s, gg)) {
                l5OB.wxVkey = 1;
                var eLPB = _n('oi');
                _rz(z, eLPB, 'bindclose', 22, e, s, gg);
                _(l5OB, eLPB);
            }
            var bMPB = _n('an');
            _rz(z, bMPB, 'id', 23, e, s, gg);
            _(c3OB, bMPB);
            o4OB.wxXCkey = 1;
            o4OB.wxXCkey = 3;
            l5OB.wxXCkey = 1;
            l5OB.wxXCkey = 3;
            _(r, c3OB);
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
                g = '$gwx19_XC_51';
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
    $gwx19_XC_51();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerExtraBonus/a/a.wxml'] = [$gwx19_XC_51, './packageHelpSell/pages/helpSellerExtraBonus/a/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerExtraBonus/a/a.wxml'] = $gwx19_XC_51('./packageHelpSell/pages/helpSellerExtraBonus/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerExtraBonus/index.wxml'] = [$gwx19_XC_51, './packageHelpSell/pages/helpSellerExtraBonus/index.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerExtraBonus/index.wxml'] = $gwx19_XC_51('./packageHelpSell/pages/helpSellerExtraBonus/index.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellerExtraBonus/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerExtraBonus/a/a.js';
define(
    'packageHelpSell/pages/helpSellerExtraBonus/a/a.js',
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

        (0, require('../../../../c').p)({
            d: {},
            p: {},
            m: {
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerExtraBonus/a/a.js'
    }
);
require('./packageHelpSell/pages/helpSellerExtraBonus/a/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellerExtraBonus/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerExtraBonus/index.js';
define(
    'packageHelpSell/pages/helpSellerExtraBonus/index.js',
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
        var l = require('../../c');
        var i = require('../../$/j7');
        var s = require('../../$/j4');
        var r = {
            hasSetEle: 5214992,
            amountEle: 5214993,
            orderEle: 5214994,
            searchEle: 5214995,
            batchSetEle: 5214996,
            clearEle: 5214997,
            confirmEle: 5214998,
            cancelEle: 5214999
        };
        var n = 'unset';
        var o = [
            {
                name: '全部',
                key: 'all'
            },
            {
                name: '已设置佣金',
                key: 'set'
            },
            {
                name: '未设置佣金',
                key: n
            }
        ];
        (0, a.f_)({
            pageProperties: l.aJ,
            behaviors: [l.aK],
            initProperties: {
                queryHelpSellData: {
                    helpActiveTab: l.aL.amountDown,
                    searchValue: ''
                }
            },
            data: {
                showDeleteModal: false,
                showSetAllModal: false,
                bonusInfo: {},
                extraBonusDescDialogVisible: false,
                rateToGroupId: {},
                totalSetExtRateCnt: 0,
                totalExtCommAmtYuan: '0',
                totalHelpSellAmtYuan: '0',
                searchValue: '',
                trackingData: r,
                maxExtraRate: s.M,
                TAB_LIST: o,
                activeTab: 'all'
            },
            methods: {
                onLoad() {
                    (0, i.g)().then((e) => {
                        var { maxExtraRate: t } = e;
                        this.s({
                            maxExtraRate: t
                        });
                    });
                    this.loadFollowerGroup();
                },
                onShow() {
                    this.s({
                        bonusInfo: {}
                    });
                    this.initData();
                    this.queryHelpSellOverviewStat();
                },
                initData: (0, a._)(function () {
                    var that = this;
                    that.$showLoading({
                        title: '数据加载中'
                    });
                    var { activeTab: l } = that;
                    var i = {
                        onlyKeepNoRate: l === n,
                        filterNoRate: 'set' === l
                    };
                    var s = that.getModel();
                    s.reset();
                    s.updateRequestParams({
                        data: t(
                            {
                                helpSellOrderType: that.queryHelpSellData.helpActiveTab,
                                nicknameKeyword: that.queryHelpSellData.searchValue
                            },
                            i
                        )
                    });
                    return (0, a.f)(that.fo().catch(a.e), function () {
                        that.$hideLoading();
                    });
                }),
                inputChange(t) {
                    var { index: l, value: i } = (0, a.g)(t);
                    if (isNaN(i)) {
                        this.$showToast({
                            title: '请输入正确的数字',
                            icon: 'none'
                        });
                    } else {
                        this.s(e({}, 'groupList[' + l + '].inputRate', i));
                    }
                },
                Gw(t) {
                    var { index: l, value: i } = (0, a.g)(t);
                    var s = this.IP(i);
                    if (s) {
                        this.$showToast({
                            title: s,
                            icon: 'none'
                        });
                    } else {
                        this.s(e({}, 'groupList[' + l + '].inputRate', i));
                    }
                },
                IP(e) {
                    var t;
                    var { maxExtraRate: a } = this;
                    if (isNaN(e)) t = '请输入正确的数字';
                    else if (+e > a) {
                        t = '专属佣金比例最多为' + a + '%';
                    } else {
                        var l = String(e || '');
                        var i = l.indexOf('.');
                        var s = '';
                        if (i >= 0) {
                            s = l.slice(i + 1);
                        }
                        if (s.length > 2) {
                            t = '小数点后最多输入两位';
                        }
                    }
                    return t;
                },
                queryHelpSellOverviewStat: (0, a._)(function () {
                    var that = this;
                    return (0, a.f)(that.$baseRequest(t({}, l.aM)).catch(a.e), function (t) {
                        var { result: l = {} } = t;
                        var { totalSetExtRateCnt: i = 0, totalExtCommAmt: s = 0, totalHelpSellAmt: r = 0 } = l;
                        that.s({
                            totalSetExtRateCnt: i,
                            totalExtCommAmtYuan: a.N.price(s, 100),
                            totalHelpSellAmtYuan: a.N.price(r, 100)
                        });
                    });
                }),
                changeHelpData(e) {
                    var { setParams: a } = e.detail;
                    this.queryHelpSellData = t(t({}, this.queryHelpSellData), a);
                    this.s({
                        searchValue: this.queryHelpSellData.searchValue || ''
                    });
                    this.initData();
                },
                IQ() {
                    this.s({
                        extraBonusDescDialogVisible: true
                    });
                },
                IR() {
                    this.s({
                        extraBonusDescDialogVisible: false
                    });
                },
                IS() {
                    this.$click({
                        page_el_sn: r.hasSetEle
                    });
                    (0, a.O)({
                        url: a.L.setBonusList,
                        params: {}
                    });
                },
                handleChangeTab(e) {
                    var { type: t } = (0, a.g)(e);
                    if (t !== this.activeTab) {
                        this.s({
                            activeTab: t
                        });
                        this.initData();
                    }
                },
                IT() {
                    (0, a.O)({
                        url: a.L.setBonusList
                    });
                },
                IU(t) {
                    var { index: l, rate: i, item: s } = (0, a.g)(t);
                    var { bonusInfo: r } = this;
                    r[s.userNo] = {
                        extraSupplyRate: Math.round(1000 * parseFloat(i))
                    };
                    this.s(e(e({}, 'listData[' + l + '].extraRate', i), 'bonusInfo', r));
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerExtraBonus/index.js'
    }
);
require('./packageHelpSell/pages/helpSellerExtraBonus/index.js');
