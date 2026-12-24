$gwx19_XC_79 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_79 || [];
        function gz$gwx19_XC_79_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_79_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_79_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_79_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '批量设置专属佣金']);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [1, 0]
                    ],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'changeSelect']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'selectedMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]);
                Z([[7], [3, 'item']]);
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
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, '该分组暂无数据']);
                Z([3, 'aya']);
                Z([3, 'handleSelectAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'isSelectAll']]);
                Z([3, '138']);
                Z([3, 'handleClose']);
                Z([[7], [3, 'showFilterPanel']]);
                Z([3, '请选择分组']);
                Z([3, 'eem']);
                Z([3, 'body']);
                Z([3, 'arc']);
                Z([3, 'Ku']);
                Z([3, 'arl']);
                Z([1, null]);
                Z([
                    [2, '!'],
                    [[7], [3, 'selectGroupId']]
                ]);
                Z([[7], [3, 'groupList']]);
                Z(z[8]);
                Z(z[26]);
                Z(z[27]);
                Z([[6], [[7], [3, 'item']], [3, 'groupId']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectGroupId']],
                    [[6], [[7], [3, 'item']], [3, 'groupId']]
                ]);
                Z([[7], [3, 'showBatchSetModal']]);
                Z(z[20]);
                Z([3, 'handleConfirm']);
                Z([3, 'showBatchSetModal']);
                Z([[7], [3, 'inputRate']]);
                Z([[7], [3, 'maxExtraRate']]);
                Z([3, '批量设置专属佣金比例']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_79_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_79_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_79 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_79 = true;
        var x = ['./packageHelpSell/pages/setBonusList/setBonusList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_79_1();
            var x9BC = _n('r');
            _rz(z, x9BC, 'style', 0, e, s, gg);
            var hCCC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x9BC, hCCC);
            var o0BC = _v();
            _(x9BC, o0BC);
            if (_oz(z, 2, e, s, gg)) {
                o0BC.wxVkey = 1;
                var oDCC = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var cECC = _v();
                _(oDCC, cECC);
                var oFCC = function (aHCC, lGCC, tICC, gg) {
                    var bKCC = _mz(z, 'oh', ['showCheckbox', -1, 'bind:changeSelect', 9, 'index', 1, 'isSelected', 2, 'item', 3], [], aHCC, lGCC, gg);
                    _(tICC, bKCC);
                    return tICC;
                };
                cECC.wxXCkey = 4;
                _2z(z, 7, oFCC, e, s, gg, cECC, 'item', 'index', 'index');
                _(o0BC, oDCC);
            }
            var fACC = _v();
            _(x9BC, fACC);
            if (_oz(z, 13, e, s, gg)) {
                fACC.wxVkey = 1;
                var oLCC = _n('bw');
                _rz(z, oLCC, 'hintText', 14, e, s, gg);
                _(fACC, oLCC);
            }
            var xMCC = _n('v');
            _rz(z, xMCC, 'class', 15, e, s, gg);
            var oNCC = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], e, s, gg);
            var fOCC = _n('m');
            _rz(z, fOCC, 'select', 18, e, s, gg);
            _(oNCC, fOCC);
            _(xMCC, oNCC);
            var cPCC = _n('t');
            _(xMCC, cPCC);
            _(x9BC, xMCC);
            var hQCC = _n('t');
            _rz(z, hQCC, 'deltaHeight', 19, e, s, gg);
            _(x9BC, hQCC);
            var oRCC = _mz(z, 'p', ['slow', -1, 'bind:close', 20, 'show', 1, 'title', 2], [], e, s, gg);
            var cSCC = _mz(z, 'v', ['class', 23, 'slot', 1], [], e, s, gg);
            var oTCC = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 25], [], e, s, gg);
            var lUCC = _mz(z, 'v', ['bindtap', 26, 'class', 1, 'data-id', 2], [], e, s, gg);
            var aVCC = _v();
            _(lUCC, aVCC);
            if (_oz(z, 29, e, s, gg)) {
                aVCC.wxVkey = 1;
            }
            aVCC.wxXCkey = 1;
            _(oTCC, lUCC);
            var tWCC = _v();
            _(oTCC, tWCC);
            var eXCC = function (oZCC, bYCC, x1CC, gg) {
                var f3CC = _mz(z, 'v', ['bindtap', 32, 'class', 1, 'data-id', 2], [], oZCC, bYCC, gg);
                var c4CC = _v();
                _(f3CC, c4CC);
                if (_oz(z, 35, oZCC, bYCC, gg)) {
                    c4CC.wxVkey = 1;
                }
                c4CC.wxXCkey = 1;
                _(x1CC, f3CC);
                return x1CC;
            };
            tWCC.wxXCkey = 2;
            _2z(z, 30, eXCC, e, s, gg, tWCC, 'item', 'index', 'index');
            var h5CC = _n('t');
            _(oTCC, h5CC);
            _(cSCC, oTCC);
            _(oRCC, cSCC);
            _(x9BC, oRCC);
            var cBCC = _v();
            _(x9BC, cBCC);
            if (_oz(z, 36, e, s, gg)) {
                cBCC.wxVkey = 1;
                var o6CC = _mz(z, 'nt', ['bind:close', 37, 'bind:confirm', 1, 'data-path', 2, 'inputRate', 3, 'maxExtraRate', 4, 'title', 5], [], e, s, gg);
                _(cBCC, o6CC);
            }
            o0BC.wxXCkey = 1;
            o0BC.wxXCkey = 3;
            fACC.wxXCkey = 1;
            fACC.wxXCkey = 3;
            cBCC.wxXCkey = 1;
            cBCC.wxXCkey = 3;
            _(r, x9BC);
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
                g = '$gwx19_XC_79';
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
    $gwx19_XC_79();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/setBonusList/setBonusList.wxml'] = [$gwx19_XC_79, './packageHelpSell/pages/setBonusList/setBonusList.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/setBonusList/setBonusList.wxml'] = $gwx19_XC_79('./packageHelpSell/pages/setBonusList/setBonusList.wxml');
}
__wxRoute = 'packageHelpSell/pages/setBonusList/setBonusList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/setBonusList/setBonusList.js';
define(
    'packageHelpSell/pages/setBonusList/setBonusList.js',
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
        var s = require('../../c');
        var i = require('../../$/j7');
        var r = require('../../$/j4');
        var l = require('../../$/kd');
        function o(e) {
            return t(
                t({}, e),
                {},
                {
                    helpSellOrderAmt: a.N.price(e.helpSellOrderAmt, 100),
                    extCommAmtYuan: a.N.price(e.extCommAmt, 100),
                    extraRate: e.extraSupplyRate / 1000 || ''
                }
            );
        }
        class h extends a.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(t({}, s.aV), e),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 50,
                    key: 'userNo',
                    name: 'GroupListModel'
                });
            }
            formatData(e) {
                var { helpSellInfoVolist: t = [] } = e.result;
                return t.map(o);
            }
        }
        (0, a.f_)({
            pageProperties: s.bH,
            behaviors: [s.aK],
            initProperties: {
                groupModel: null
            },
            data: {
                maxExtraRate: r.M,
                inputRate: '',
                showFilterPanel: false,
                showBatchSetModal: false,
                selectGroupId: null,
                selectGroupName: '',
                isSelectAll: false,
                selectedNum: 0,
                selectedMap: {}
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
                    this.initData();
                },
                initData: (0, a._)(function () {
                    var that = this;
                    that.$showLoading({
                        title: '数据加载中'
                    });
                    var t = that.getModel();
                    t.reset();
                    t.updateRequestParams({
                        data: {
                            helpSellOrderType: s.aL.amountDown
                        }
                    });
                    return (0, a.f)(that.fo().catch(a.e), function () {
                        that.$hideLoading();
                    });
                }),
                getGroupModel() {
                    this.groupModel || (this.groupModel = new h());
                    return this.groupModel;
                },
                Kr() {
                    var e = this.getGroupModel();
                    var { selectGroupId: t } = this;
                    e.reset();
                    e.updateRequestParams({
                        data: {
                            groupId: t || void 0
                        }
                    });
                    if (t) {
                        this.Ks();
                    } else {
                        this.initData();
                    }
                },
                Ks() {
                    this.s({
                        isLoading: true
                    });
                    this.getGroupModel()
                        .getNextPage()
                        .then((e) => {
                            var { abort: t, list: a = [], originList: s = [], pageNumber: i } = e;
                            t ||
                                this.s({
                                    hasMore: s.length > 0,
                                    listData: 1 === i ? a : this.listData.concat(a),
                                    isLoading: false
                                });
                        })
                        .catch(() => {
                            this.s({
                                hasMore: false,
                                isLoading: false
                            });
                        });
                },
                loadMoreData() {
                    var { selectGroupId: e } = this;
                    e || 0 === e ? this.Ks() : this.fo();
                },
                changeSelect(t) {
                    var { item: s, isSelected: i } = (0, a.g)(t);
                    var { selectedNum: r } = this;
                    i && r >= 50
                        ? this.$showToast({
                              title: '单次最多可选50位团长'
                          })
                        : this.s(e(e({}, 'selectedMap.' + s.userNo, i), 'selectedNum', i ? r + 1 : r - 1));
                },
                handleClose() {
                    this.s({
                        showFilterPanel: false,
                        showBatchSetModal: false
                    });
                },
                Kt() {
                    this.s({
                        showFilterPanel: true
                    });
                },
                handleBatchSet() {
                    var { selectedMap: e } = this;
                    Object.keys(e).filter((t) => e[t]).length
                        ? this.s({
                              showBatchSetModal: true
                          })
                        : this.$showToast({
                              title: '请选择团长'
                          });
                },
                Ku(e) {
                    var { id: t } = (0, a.g)(e);
                    this.s({
                        selectGroupId: t
                    });
                    this.handleReset();
                },
                changeValue(e) {
                    var { value: t } = (0, a.g)(e);
                    this.s({
                        inputRate: t
                    });
                },
                handleReset() {
                    var { selectGroupId: e, groupList: t } = this;
                    var a =
                        t.find((t) => {
                            var { groupId: a } = t;
                            return e === a;
                        }) || {};
                    this.s({
                        showFilterPanel: false,
                        selectGroupName: a.groupName || '全部分组',
                        selectedMap: {},
                        selectedNum: 0,
                        isSelectAll: false
                    });
                    this.Kr();
                },
                handleSelectAll() {
                    var { isSelectAll: e, listData: t, selectedMap: a } = this;
                    if (e) {
                        this.s({
                            selectedMap: {},
                            isSelectAll: false,
                            selectedNum: 0
                        });
                    } else {
                        if (t.length > 50) {
                            this.$showToast({
                                title: '单次最多可选50位团长'
                            });
                        }
                        var { selectedNum: s } = this;
                        s >= 50 ||
                            (t.forEach((e) => {
                                var { userNo: t } = e;
                                s >= 50 || a[t] || ((a[t] = true), s++);
                            }),
                            this.s({
                                selectedNum: s,
                                selectedMap: a,
                                isSelectAll: true
                            }));
                    }
                },
                handleConfirm(e) {
                    var { rate: s } = (0, a.g)(e);
                    var { selectedMap: i, listData: r } = this;
                    var o = Math.round(1000 * parseFloat(s));
                    this.$baseRequest(
                        t(
                            t({}, l.s),
                            {},
                            {
                                data: {
                                    extra_supply_list: Object.keys(i)
                                        .filter((e) => i[e])
                                        .map((e) => ({
                                            extra_supply_rate: o,
                                            user_no: e
                                        }))
                                }
                            }
                        )
                    )
                        .then(() => {
                            this.$showToast({
                                title: '设置成功'
                            });
                            this.s({
                                listData: r.map((e) => (i[e.userNo] && (e.extraRate = s), e)),
                                selectedMap: {},
                                inputRate: '',
                                selectedNum: 0,
                                isSelectAll: false,
                                showBatchSetModal: false
                            });
                        })
                        .catch(a.e);
                },
                Kv() {
                    (0, a.P)({
                        data: a.aC.pcDomain + '/owners/list/commission_administration'
                    }).catch(a.e);
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/setBonusList/setBonusList.js'
    }
);
require('./packageHelpSell/pages/setBonusList/setBonusList.js');
