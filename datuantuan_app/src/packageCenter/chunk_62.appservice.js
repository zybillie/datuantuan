$gwx8_XC_69 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_69 || [];
        function gz$gwx8_XC_69_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_69_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_69_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_69_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'enableCheckbox']],
                    [1, '批量取消置顶'],
                    [1, '管理置顶团购']
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'enableCheckbox']]
                    ],
                    [[6], [[7], [3, 'topActivityList']], [3, 'length']]
                ]);
                Z([[7], [3, 'enableDrag']]);
                Z(z[4]);
                Z([3, 'handleTouchEnd']);
                Z([3, 'c5m']);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '*'],
                        [[6], [[7], [3, 'topActivityList']], [3, 'length']],
                        [[7], [3, 'itemHeight']]
                    ],
                    [3, 'px;']
                ]);
                Z([[7], [3, 'topActivityList']]);
                Z([3, 'activityNo']);
                Z([3, 'handleChange']);
                Z([
                    a,
                    [3, 'c5n '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'targetId']],
                                [[6], [[7], [3, 'item']], [3, 'activityNo']]
                            ],
                            [[7], [3, 'dragging']]
                        ],
                        [1, 'p0'],
                        [1, '']
                    ]
                ]);
                Z([1, 40]);
                Z([3, 'vertical']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'dragging']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'enableDrag']]
                    ]
                ]);
                Z([a, z[8][1], [[7], [3, 'itemHeight']], z[8][3]]);
                Z([[6], [[7], [3, 'item']], [3, 'y']]);
                Z([3, 'handleSelectItem']);
                Z([3, 'c5o']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                ]);
                Z([[6], [[7], [3, 'topActivityList']], [3, 'length']]);
                Z(z[9]);
                Z(z[10]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'showEndActivity']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'status']],
                        [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                    ]
                ]);
                Z(z[11]);
                Z([3, 'c5n']);
                Z(z[18]);
                Z(z[19]);
                Z(z[20]);
                Z([3, 'c5p']);
                Z([[6], [[7], [3, 'item']], [3, 'selected']]);
                Z(z[21]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'inited']],
                    [
                        [2, '||'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'topActivityList']], [3, 'length']]
                        ],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [[7], [3, 'enableCheckbox']],
                                [[7], [3, 'showEndActivity']]
                            ],
                            [
                                [2, '==='],
                                [[12], [[6], [[7], [3, 'tools']], [3, 'getStoppedNum']], [[5], [[5], [[7], [3, 'topActivityList']]], [[7], [3, 'ActivityStatus']]]],
                                [1, 0]
                            ]
                        ]
                    ]
                ]);
                Z([3, '暂无置顶团购']);
                Z([3, 'default']);
                Z(z[22]);
                Z([1, 160]);
                Z(z[22]);
                Z([3, 'cy5']);
                Z([[7], [3, 'enableCheckbox']]);
                Z([3, 'handleSelectAll']);
                Z([3, 'b0c']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'topActivityList']], [3, 'length']]
                    ],
                    [
                        [2, '&&'],
                        [[7], [3, 'showEndActivity']],
                        [
                            [2, '==='],
                            [[12], [[6], [[7], [3, 'tools']], [3, 'getStoppedNum']], [[5], [[5], [[7], [3, 'topActivityList']]], [[7], [3, 'ActivityStatus']]]],
                            [1, 0]
                        ]
                    ]
                ]);
                Z([[7], [3, 'selectAll']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'enableDrag']]
                ]);
                Z([3, 'handleToSetting']);
                Z([3, 'cy0']);
                Z([3, 'wx/8e45']);
                Z([3, 'c5w']);
                Z([3, 'untopConfirmModal']);
                Z([3, 'handleOperatePanelClose']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'operatePanelOptions']]);
                Z([[7], [3, 'showOperatePanel']]);
                Z([3, '全选范围']);
                Z([[7], [3, 'operatePanelValue']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_69_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_69_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_69 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_69 = true;
        var x = ['./packageCenter/pages/groupOrderAdjust/groupOrderAdjust.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_69_1();
            var aT8B = _n('r');
            _rz(z, aT8B, 'style', 0, e, s, gg);
            var xY8B = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(aT8B, xY8B);
            var tU8B = _v();
            _(aT8B, tU8B);
            if (_oz(z, 3, e, s, gg)) {
                tU8B.wxVkey = 1;
                var oZ8B = _v();
                _(tU8B, oZ8B);
                if (_oz(z, 4, e, s, gg)) {
                    oZ8B.wxVkey = 1;
                }
                var f18B = _v();
                _(tU8B, f18B);
                if (_oz(z, 5, e, s, gg)) {
                    f18B.wxVkey = 1;
                }
                var c28B = _mz(z, 'movable-area', ['bindtouchend', 6, 'class', 1, 'style', 2], [], e, s, gg);
                var h38B = _v();
                _(c28B, h38B);
                var o48B = function (o68B, c58B, l78B, gg) {
                    var t98B = _mz(z, 'movable-view', ['bindchange', 11, 'class', 1, 'damping', 2, 'direction', 3, 'disabled', 4, 'style', 5, 'y', 6], [], o68B, c58B, gg);
                    var e08B = _mz(z, 'v', ['bindtap', 18, 'class', 1, 'data-index', 2], [], o68B, c58B, gg);
                    var bA9B = _v();
                    _(e08B, bA9B);
                    if (_oz(z, 21, o68B, c58B, gg)) {
                        bA9B.wxVkey = 1;
                    }
                    bA9B.wxXCkey = 1;
                    _(t98B, e08B);
                    _(l78B, t98B);
                    return l78B;
                };
                h38B.wxXCkey = 2;
                _2z(z, 9, o48B, e, s, gg, h38B, 'item', 'index', 'activityNo');
                _(tU8B, c28B);
                oZ8B.wxXCkey = 1;
                f18B.wxXCkey = 1;
            } else if (_oz(z, 22, e, s, gg)) {
                tU8B.wxVkey = 2;
                var oB9B = _v();
                _(tU8B, oB9B);
                var xC9B = function (fE9B, oD9B, cF9B, gg) {
                    var oH9B = _v();
                    _(cF9B, oH9B);
                    if (_oz(z, 25, fE9B, oD9B, gg)) {
                        oH9B.wxVkey = 1;
                        var cI9B = _mz(z, 'v', ['bindchange', 26, 'class', 1], [], fE9B, oD9B, gg);
                        var oJ9B = _mz(z, 'v', ['bindtap', 28, 'class', 1, 'data-index', 2], [], fE9B, oD9B, gg);
                        var lK9B = _n('v');
                        _rz(z, lK9B, 'class', 31, fE9B, oD9B, gg);
                        var tM9B = _n('m');
                        _rz(z, tM9B, 'select', 32, fE9B, oD9B, gg);
                        _(lK9B, tM9B);
                        var aL9B = _v();
                        _(lK9B, aL9B);
                        if (_oz(z, 33, fE9B, oD9B, gg)) {
                            aL9B.wxVkey = 1;
                        }
                        aL9B.wxXCkey = 1;
                        _(oJ9B, lK9B);
                        _(cI9B, oJ9B);
                        _(oH9B, cI9B);
                    }
                    oH9B.wxXCkey = 1;
                    oH9B.wxXCkey = 3;
                    return cF9B;
                };
                oB9B.wxXCkey = 4;
                _2z(z, 23, xC9B, e, s, gg, oB9B, 'item', 'index', 'activityNo');
            }
            var eV8B = _v();
            _(aT8B, eV8B);
            if (_oz(z, 34, e, s, gg)) {
                eV8B.wxVkey = 1;
                var eN9B = _mz(z, 'bw', ['hintText', 35, 'type', 1], [], e, s, gg);
                _(eV8B, eN9B);
            }
            var bW8B = _v();
            _(aT8B, bW8B);
            if (_oz(z, 37, e, s, gg)) {
                bW8B.wxVkey = 1;
                var bO9B = _n('t');
                _rz(z, bO9B, 'deltaHeight', 38, e, s, gg);
                _(bW8B, bO9B);
            }
            var oX8B = _v();
            _(aT8B, oX8B);
            if (_oz(z, 39, e, s, gg)) {
                oX8B.wxVkey = 1;
                var oP9B = _n('v');
                _rz(z, oP9B, 'class', 40, e, s, gg);
                var xQ9B = _v();
                _(oP9B, xQ9B);
                if (_oz(z, 41, e, s, gg)) {
                    xQ9B.wxVkey = 1;
                    var oR9B = _mz(z, 'v', ['bindtap', 42, 'class', 1], [], e, s, gg);
                    var fS9B = _mz(z, 'm', ['disabled', 44, 'select', 1], [], e, s, gg);
                    _(oR9B, fS9B);
                    _(xQ9B, oR9B);
                } else if (_oz(z, 46, e, s, gg)) {
                    xQ9B.wxVkey = 2;
                    var cT9B = _mz(z, 'v', ['bindtap', 47, 'class', 1], [], e, s, gg);
                    var hU9B = _mz(z, 'a', ['src', 49, 'vClass', 1], [], e, s, gg);
                    _(cT9B, hU9B);
                    _(xQ9B, cT9B);
                }
                var oV9B = _n('t');
                _(oP9B, oV9B);
                xQ9B.wxXCkey = 1;
                xQ9B.wxXCkey = 3;
                xQ9B.wxXCkey = 3;
                _(oX8B, oP9B);
            }
            var cW9B = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'wxModal', -1, 'id', 51], [], e, s, gg);
            _(aT8B, cW9B);
            var oX9B = _mz(z, 'd2', ['showSelectIcon', -1, 'bind:cancel', 52, 'bind:chooseChange', 1, 'options', 2, 'show', 3, 'title', 4, 'value', 5], [], e, s, gg);
            _(aT8B, oX9B);
            tU8B.wxXCkey = 1;
            tU8B.wxXCkey = 3;
            eV8B.wxXCkey = 1;
            eV8B.wxXCkey = 3;
            bW8B.wxXCkey = 1;
            bW8B.wxXCkey = 3;
            oX8B.wxXCkey = 1;
            oX8B.wxXCkey = 3;
            _(r, aT8B);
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
                g = '$gwx8_XC_69';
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
    $gwx8_XC_69();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/groupOrderAdjust/groupOrderAdjust.wxml'] = [$gwx8_XC_69, './packageCenter/pages/groupOrderAdjust/groupOrderAdjust.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/groupOrderAdjust/groupOrderAdjust.wxml'] = $gwx8_XC_69('./packageCenter/pages/groupOrderAdjust/groupOrderAdjust.wxml');
}
__wxRoute = 'packageCenter/pages/groupOrderAdjust/groupOrderAdjust';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/groupOrderAdjust/groupOrderAdjust.js';
define(
    'packageCenter/pages/groupOrderAdjust/groupOrderAdjust.js',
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
        (0, a.p)({
            mixins: [i.gl],
            data: {
                inited: false,
                topActivityList: [],
                unTopActivityList: [],
                untopNumber: 0,
                untopConfirmTitle: '',
                ActivityStatus: i.M,
                hasConfirmedTopGroupLimit: false,
                itemHeight: Math.round((0, i.I)(96)),
                dragging: false,
                enableDrag: false,
                enableCheckbox: false,
                selectAll: false,
                selectActivityLength: 0,
                tab: '0',
                targetId: '',
                targetIndex: 0,
                lastIndex: 0,
                remainTime: 0,
                maxTopCount: 20,
                operatePanelOptions: [
                    {
                        key: 'all',
                        title: '全部置顶团',
                        justifyContent: 'space-between',
                        paddingLeft: 32
                    },
                    {
                        key: 'end',
                        title: '全部已结束团',
                        justifyContent: 'space-between',
                        paddingLeft: 32
                    }
                ],
                showEndActivity: false,
                showOperatePanel: false,
                operatePanelValue: 'all',
                needBackUpdate: false
            },
            prevList: [],
            onSignIn() {
                this.loadTopGroupList();
            },
            onUnload() {
                if (this.needBackUpdate) {
                    this.$eventChannel.emit(321);
                }
            },
            handleToSetting() {
                (0, i.O)({
                    url: i.L.orderAdjustSetting
                });
            },
            handleBatchUnTopGroup: (0, i._)(function () {
                var that = this;
                var { topActivityList: e, selectActivityLength: a } = that;
                if (a) {
                    var s = e.filter((t) => t.selected).map((t) => t.activityNo);
                    return (0, i.f)(
                        that.$showModal({
                            content: '确定将你选择的' + s.length + '个团购取消置顶吗？',
                            cancelText: '暂不取消',
                            confirmText: '确定取消'
                        }),
                        function (i) {
                            if (i && i.confirm) {
                                that.$baseRequest({
                                    url: '/api/ktt_group/activity_operate/batch_untop',
                                    $c: true,
                                    data: {
                                        activity_no_list: s
                                    }
                                }).then(() => {
                                    that.setData({
                                        needBackUpdate: true,
                                        topActivityList: that.getSortList(e.filter((t) => !t.selected)),
                                        selectAll: false,
                                        selectActivityLength: 0
                                    });
                                    that.$showToast({
                                        title: '取消成功'
                                    });
                                });
                            }
                        }
                    );
                }
            }),
            handleEnableCheckbox() {
                this.setData({
                    enableCheckbox: true,
                    topActivityList: this.getSortList(
                        this.topActivityList.map((t) =>
                            e(
                                e({}, t),
                                {},
                                {
                                    selected: false
                                }
                            )
                        )
                    ),
                    selectActivityLength: 0,
                    selectAll: false
                });
            },
            handleSelectItem(e) {
                var { index: a } = (0, i.g)(e);
                var { selectActivityLength: s, topActivityList: n, showEndActivity: o } = this;
                var { selected: l } = n[a];
                var c = s + (l ? -1 : 1);
                var r = o ? n.filter((t) => t.status === i.M.STOPPED) : n;
                this.setData(t(t(t({}, 'topActivityList[' + a + '].selected', !l), 'selectActivityLength', c), 'selectAll', c === r.length));
            },
            handleSelectAll() {
                var { selectAll: t } = this;
                this.doSelectAll(!t);
            },
            doSelectAll(t) {
                if (void 0 === t) {
                    t = false;
                }
                var { topActivityList: a, showEndActivity: s } = this;
                var n = a.map((a) =>
                    e(
                        e({}, a),
                        {},
                        {
                            selected: t && (!s || a.status === i.M.STOPPED)
                        }
                    )
                );
                this.setData({
                    selectAll: t && n.filter((t) => t.selected).length > 0,
                    topActivityList: n,
                    selectActivityLength: n.filter((t) => t.selected).length
                });
            },
            loadTopGroupList: (0, i._)(function () {
                var that = this;
                return (0, i.f)(
                    that.$baseRequest(
                        e(
                            e({}, s.b2),
                            {},
                            {
                                data: {
                                    sortType: that.tab
                                }
                            }
                        )
                    ),
                    function (e) {
                        var { topActivityList: i = [], hasConfirmedTopGroupLimit: a = false } = e.result || {};
                        that.setData({
                            inited: true,
                            topActivityList: that.getSortList(i),
                            hasConfirmedTopGroupLimit: a
                        });
                    }
                );
            }),
            getSortList(t) {
                return t.map((t, i) =>
                    e(
                        e({}, t),
                        {},
                        {
                            index: i,
                            y: i * this.itemHeight
                        }
                    )
                );
            },
            handleTouchEnd() {
                if (this.dragging) {
                    this.setData({
                        dragging: false,
                        topActivityList: this.getSortList(this.topActivityList)
                    });
                }
            },
            handleChange(t) {
                var { y: a, source: s } = (0, i.g)(t);
                var { dragging: n, targetIndex: o, lastIndex: l, itemHeight: c } = this;
                if ('touch' === s && n) {
                    var r = Math.floor((a + c / 2) / c);
                    if (r !== l) {
                        var d = (0, i.dB)(this.prevList);
                        if (r !== o) {
                            var h = d.splice(o, 1)[0];
                            d.splice(r, 0, h);
                        }
                        this.setData(
                            e(
                                {
                                    lastIndex: r
                                },
                                this.getSortList(d).reduce(
                                    (t, e, i) =>
                                        i !== r
                                            ? ((t['topActivityList[' + i + ']'] = e), t)
                                            : (Object.keys(e).forEach((a) => {
                                                  ['y'].includes(a) || (t['topActivityList[' + i + '].' + a] = e[a]);
                                              }),
                                              t),
                                    {}
                                )
                            )
                        );
                    }
                }
            },
            handleDragStart(t) {
                var { index: e, id: a } = (0, i.g)(t);
                this.prevList = (0, i.dB)(this.topActivityList);
                this.dragging ||
                    this.setData({
                        targetId: a,
                        targetIndex: e,
                        lastIndex: e,
                        dragging: true
                    });
            },
            handleClickConfirm() {
                this.rerankTopGroup();
            },
            clearRemainTime() {
                if (this.remainTime > 0) {
                    setTimeout(() => {
                        this.setData({
                            remainTime: this.remainTime - 1
                        });
                        this.clearRemainTime();
                    }, 1000);
                }
            },
            rerankTopGroup: (0, i._)(function () {
                var that = this;
                that.$showLoading({
                    title: '加载中...'
                });
                return (0, i.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, s.b3),
                                {},
                                {
                                    data: {
                                        sorted_activity_no_list: that.topActivityList.map((t) => t.activityNo) || []
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (e) {
                        return (0, i.d)(
                            function () {
                                if (e && e.success) {
                                    return (0, i.f)((0, i.cP)(1000), function () {
                                        that.$hideLoading();
                                        that.setData({
                                            needBackUpdate: true,
                                            enableDrag: false
                                        });
                                        that._handleSwitchTab('0');
                                    });
                                }
                            },
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                );
            }),
            handleBack() {
                var { enableCheckbox: t } = this;
                t
                    ? this.setData({
                          enableCheckbox: false
                      })
                    : (0, i.dy)();
            },
            handleUnTop: (0, i._)(function (t) {
                var that = this;
                var { index: a } = (0, i.g)(t);
                var { topActivityList: s } = that;
                var { activityNo: n, title: o } = s[a];
                that.setData({
                    untopConfirmTitle: o
                });
                return (0, i.f)(
                    that.$showModal({
                        id: 'untopConfirmModal',
                        cancelText: '暂不取消',
                        confirmText: '确定取消'
                    }),
                    function (t) {
                        if (t && t.confirm) {
                            that.$baseRequest({
                                url: '/api/ktt_group/activity_operate/top',
                                $s: true,
                                $c: true,
                                data: {
                                    activityNo: n,
                                    isTop: 0
                                }
                            }).then((t) => {
                                var { success: i } = t;
                                if (i) {
                                    that.setData({
                                        needBackUpdate: true,
                                        topActivityList: that.getSortList(that.topActivityList.filter((t) => t.activityNo !== n))
                                    });
                                }
                            });
                        }
                    }
                );
            }),
            handleOperatePanelClose() {
                this.setData({
                    showOperatePanel: !this.showOperatePanel
                });
            },
            onChooseChange(t) {
                var { key: a } = (0, i.g)(t);
                var { topActivityList: s, operatePanelValue: n, selectAll: o, selectActivityLength: l } = this;
                this.handleOperatePanelClose();
                if (n !== a) {
                    o || 0 === l
                        ? (this.setData({
                              showEndActivity: 'end' === a,
                              operatePanelValue: a
                          }),
                          this.doSelectAll(o))
                        : this.setData({
                              showEndActivity: 'end' === a,
                              operatePanelValue: a,
                              selectAll: false,
                              topActivityList: s.map((t) =>
                                  e(
                                      e({}, t),
                                      {},
                                      {
                                          selected: false
                                      }
                                  )
                              ),
                              selectActivityLength: 0
                          });
                }
            },
            handleSwitchTab(t) {
                var { tab: e } = (0, i.g)(t);
                this._handleSwitchTab(e);
            },
            _handleSwitchTab(t) {
                if (this.tab !== t) {
                    this.setData({
                        tab: t
                    });
                    this.loadTopGroupList();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/groupOrderAdjust/groupOrderAdjust.js'
    }
);
require('./packageCenter/pages/groupOrderAdjust/groupOrderAdjust.js');
