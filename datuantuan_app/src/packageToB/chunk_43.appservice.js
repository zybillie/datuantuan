$gwx7_XC_52 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_52 || [];
        function gz$gwx7_XC_52_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'cancelMark']],
                    [1, '批量取消标记'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isMarkGroup']],
                        [1, '我标记的团购'],
                        [1, '允许团长继续设置帮卖团']
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'list']], [3, 'length']],
                        [[7], [3, 'listHasMore']]
                    ],
                    [[7], [3, 'listLoadMoreError']]
                ]);
                Z([3, 'loadMoreList']);
                Z([[7], [3, 'listHasMore']]);
                Z([[7], [3, 'listLoadMoreError']]);
                Z([[7], [3, 'listLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'list']]);
                Z([3, 'collectionActivityNo']);
                Z([3, 'handleClick']);
                Z([3, 'ack']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'goodsId']]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'isCoronaGroup']]);
                Z([[6], [[7], [3, 'item']], [3, 'collectionActivityNo']]);
                Z([[6], [[7], [3, 'item']], [3, 'participateCount']]);
                Z(z[16]);
                Z([3, 'd5']);
                Z([[7], [3, 'item']]);
                Z(z[14]);
                Z([[6], [[7], [3, 'item']], [3, 'isActive']]);
                Z([[7], [3, 'cancelMark']]);
                Z(z[20]);
                Z([1, false]);
                Z([[7], [3, 'viewGroupbalance']]);
                Z([[7], [3, 'viewSupplyInfo']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'listLoading']]
                ]);
                Z([3, '暂无团购']);
                Z([[7], [3, 'isMarkGroup']]);
                Z([3, 'aya']);
                Z([3, 'jr']);
                Z(z[23]);
                Z([3, 'handleSelectAll']);
                Z([3, 'b0c']);
                Z([[7], [3, 'selectAll']]);
                Z([3, 'handleBatchCancel']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectNum']],
                            [1, 0]
                        ],
                        [1, 'bk0'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'selectNum']]);
                Z([3, '138']);
                Z([3, 'closeChooseMask']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'groupOptDisabledMap']]);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'chooseMaskVisible']]);
                Z(z[25]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_52 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_52 = true;
        var x = ['./packageToB/pages/continueHelpSell/continueHelpSell.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_52_1();
            var aF1B = _n('r');
            _rz(z, aF1B, 'style', 0, e, s, gg);
            var bI1B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aF1B, bI1B);
            var tG1B = _v();
            _(aF1B, tG1B);
            if (_oz(z, 2, e, s, gg)) {
                tG1B.wxVkey = 1;
                var oJ1B = _mz(z, 's', ['reload', -1, 'bind:loadMore', 3, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var xK1B = _v();
                _(oJ1B, xK1B);
                var oL1B = function (cN1B, fM1B, hO1B, gg) {
                    var cQ1B = _mz(
                        z,
                        'v',
                        ['bindtap', 11, 'class', 1, 'data-id', 2, 'data-index', 3, 'data-is-corona-group', 4, 'data-no', 5, 'data-participate-count', 6],
                        [],
                        cN1B,
                        fM1B,
                        gg
                    );
                    var oR1B = _mz(
                        z,
                        'hz',
                        [
                            'activityNo',
                            18,
                            'bindmoreOperate',
                            1,
                            'data-item',
                            2,
                            'index',
                            3,
                            'isActive',
                            4,
                            'isFeedsEditing',
                            5,
                            'item',
                            6,
                            'showShare',
                            7,
                            'viewGroupbalance',
                            8,
                            'viewSupplyInfo',
                            9
                        ],
                        [],
                        cN1B,
                        fM1B,
                        gg
                    );
                    _(cQ1B, oR1B);
                    _(hO1B, cQ1B);
                    return hO1B;
                };
                xK1B.wxXCkey = 4;
                _2z(z, 9, oL1B, e, s, gg, xK1B, 'item', 'index', 'collectionActivityNo');
                _(tG1B, oJ1B);
            } else if (_oz(z, 28, e, s, gg)) {
                tG1B.wxVkey = 2;
                var lS1B = _n('bw');
                _rz(z, lS1B, 'hintText', 29, e, s, gg);
                _(tG1B, lS1B);
            }
            var eH1B = _v();
            _(aF1B, eH1B);
            if (_oz(z, 30, e, s, gg)) {
                eH1B.wxVkey = 1;
                var aT1B = _n('v');
                _rz(z, aT1B, 'class', 31, e, s, gg);
                var tU1B = _n('v');
                _rz(z, tU1B, 'class', 32, e, s, gg);
                var eV1B = _v();
                _(tU1B, eV1B);
                if (_oz(z, 33, e, s, gg)) {
                    eV1B.wxVkey = 1;
                    var bW1B = _mz(z, 'v', ['bindtap', 34, 'class', 1], [], e, s, gg);
                    var oX1B = _n('m');
                    _rz(z, oX1B, 'select', 36, e, s, gg);
                    _(bW1B, oX1B);
                    _(eV1B, bW1B);
                    var xY1B = _mz(z, 'v', ['bindtap', 37, 'class', 1], [], e, s, gg);
                    var oZ1B = _v();
                    _(xY1B, oZ1B);
                    if (_oz(z, 39, e, s, gg)) {
                        oZ1B.wxVkey = 1;
                    }
                    oZ1B.wxXCkey = 1;
                    _(eV1B, xY1B);
                } else {
                    eV1B.wxVkey = 2;
                }
                eV1B.wxXCkey = 1;
                eV1B.wxXCkey = 3;
                _(aT1B, tU1B);
                var f11B = _n('t');
                _(aT1B, f11B);
                _(eH1B, aT1B);
                var c21B = _n('t');
                _rz(z, c21B, 'deltaHeight', 40, e, s, gg);
                _(eH1B, c21B);
            }
            var h31B = _mz(z, 'fe', ['bind:cancel', 41, 'bind:chooseChange', 1, 'disabledMap', 2, 'options', 3, 'show', 4, 'showBottomArea', 5], [], e, s, gg);
            _(aF1B, h31B);
            var o41B = _n('an');
            _rz(z, o41B, 'id', 47, e, s, gg);
            _(aF1B, o41B);
            tG1B.wxXCkey = 1;
            tG1B.wxXCkey = 3;
            tG1B.wxXCkey = 3;
            eH1B.wxXCkey = 1;
            eH1B.wxXCkey = 3;
            _(r, aF1B);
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
                g = '$gwx7_XC_52';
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
    $gwx7_XC_52();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/continueHelpSell/continueHelpSell.wxml'] = [$gwx7_XC_52, './packageToB/pages/continueHelpSell/continueHelpSell.wxml'];
} else {
    __wxAppCode__['packageToB/pages/continueHelpSell/continueHelpSell.wxml'] = $gwx7_XC_52('./packageToB/pages/continueHelpSell/continueHelpSell.wxml');
}
__wxRoute = 'packageToB/pages/continueHelpSell/continueHelpSell';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/continueHelpSell/continueHelpSell.js';
define(
    'packageToB/pages/continueHelpSell/continueHelpSell.js',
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
        var i = require('../../../c');
        var a = require('../../$/a5');
        var s = require('../../c');
        var r = e(
            {
                data: {
                    listHasMore: false,
                    listLoading: false,
                    listLoadMoreError: false,
                    list: []
                }
            },
            {
                loadMoreList() {
                    this.setData({
                        listLoading: true,
                        loadMoreError: false,
                        listLoadMoreError: false
                    });
                    return this._overWriteGetModel()
                        .getNextPage()
                        .then((t) => {
                            var { list: e = [], isFirstPage: i, abort: a } = t;
                            a ||
                                this.setData({
                                    list: i ? e : this.list.concat(e),
                                    listHasMore: !!e.length,
                                    listLoading: false
                                });
                        })
                        .catch(() => {
                            this.setData({
                                listLoading: false,
                                listHasMore: false,
                                listLoadMoreError: true
                            });
                        });
                }
            }
        );
        class l extends i.B {
            constructor() {
                super({
                    requestConfig: {
                        url: '/api/ktt_group/activity_feeds/query_near_close_multi_supply_activity',
                        $e: true,
                        $c: true,
                        $s: true
                    },
                    pageSize: 10,
                    key: 'activityNo',
                    name: 'HelpSellModel'
                });
            }
            formatList(t) {
                return t.activityFeeds.map((t) => (0, i.fV)(e({}, t)));
            }
        }
        class o extends i.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_group/activity_feeds/query_for_personal_center_old',
                            $c: true
                        },
                        t
                    ),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    key: 'activityNo',
                    name: 'GroupGoodsModel'
                });
            }
            formatData(t) {
                var { activityFeeds: e } = t.result;
                return e.map(i.fV);
            }
        }
        (0, a.p)({
            pageProperties: s.a2,
            mixins: [i.h9, i.gy, i.hi, r, i.gl],
            model: null,
            data: {
                list: [],
                isMarkGroup: false,
                cancelMark: false,
                selectAll: false,
                selectNum: 0,
                ActivityStatus: i.M
            },
            onLoad() {
                var { is_mark_group: t } = this.$query;
                if (t) {
                    this.setData({
                        isMarkGroup: true
                    });
                }
                this.queryMyAdminPerm(false, this.updateAdminPermView);
                this.loadMoreList();
            },
            _overWriteGetModel() {
                this.model ||
                    (this.isMarkGroup
                        ? (this.model = new o({
                              data: {
                                  only_marked_group: true,
                                  sort_type: 5,
                                  show_label_scene: 10004,
                                  query_type: -1
                              }
                          }))
                        : (this.model = new l()));
                return this.model;
            },
            handleClick(a) {
                var { id: s, no: r, isCoronaGroup: l, index: o } = (0, i.g)(a);
                var { list: c = [], cancelMark: n, selectNum: u } = this;
                if (n) {
                    var d = c[o] || {};
                    this.setData(
                        t(
                            t(
                                {},
                                'list[' + o + ']',
                                e(
                                    e({}, d),
                                    {},
                                    {
                                        isActive: !d.isActive
                                    }
                                )
                            ),
                            'selectNum',
                            d.isActive ? u - 1 : u + 1
                        )
                    );
                } else {
                    (0, i.O)({
                        url: l ? i.L.signUpCheckout : i.L.chainDetail,
                        params: {
                            collection_activity_no: r,
                            goods_id: s
                        },
                        events: {
                            acceptDataFromChainDetail: (e) => {
                                var { collectionActivityNo: i, status: a } = e;
                                var s = c.findIndex((t) => t.collectionActivityNo === i);
                                if (s >= 0) {
                                    this.setData(t({}, 'list[' + s + '].status', a));
                                }
                            }
                        }
                    });
                }
            },
            updateAdminPermView() {
                this.setData({
                    viewGroupbalance: this.checkPerm('view_groupbalance', false),
                    viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false)
                });
                this.an();
            },
            handleSelectAll() {
                var { selectAll: t, list: e } = this;
                this.setData({
                    list: e.map((e) => ((e.isActive = !t), e)),
                    selectAll: !t,
                    selectNum: t ? 0 : e.length
                });
            },
            handleBatchCancel: (0, i._)(function () {
                var that = this;
                var { list: e } = that;
                var a = e.filter((t) => t.isActive);
                var s = a.length;
                if (!(s < 1)) {
                    var r = '确定将你选择的' + s + '个团购取消标记吗？';
                    if (1 === s) {
                        r = '确定将团购“' + (a[0] || {}).title + '”取消标记吗？';
                    }
                    return (0, i.f)(
                        that.$showModal({
                            content: r,
                            cancelText: '暂不取消',
                            confirmText: '确定取消'
                        }),
                        function (s) {
                            if (s.confirm) {
                                return (0, i.f)(
                                    that
                                        .$baseRequest({
                                            url: '/api/ktt_group/activity_operate/batch_unmark',
                                            $c: true,
                                            $s: true,
                                            data: {
                                                activityNoList: a.map((t) => t.collectionActivityNo)
                                            }
                                        })
                                        .catch(i.e),
                                    function (i) {
                                        if (null == i ? void 0 : i.success) {
                                            that.$showToast({
                                                title: '取消成功'
                                            });
                                            that.setData({
                                                list: e.filter((t) => !t.isActive),
                                                selectAll: false,
                                                selectNum: 0
                                            });
                                        }
                                    }
                                );
                            }
                        }
                    );
                }
                that.$showToast({
                    title: '请选择团购'
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/continueHelpSell/continueHelpSell.js'
    }
);
require('./packageToB/pages/continueHelpSell/continueHelpSell.js');
