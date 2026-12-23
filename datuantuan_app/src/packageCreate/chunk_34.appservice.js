$gwx10_XC_28 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_28 || [];
        function gz$gwx10_XC_28_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择团长帮卖']);
                Z([3, 'b6p']);
                Z([3, 'chooseType']);
                Z([3, 'wz']);
                Z([[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'ALL']]);
                Z([
                    a,
                    [3, 'ld '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'type']],
                            [[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'ALL']]
                        ],
                        [1, 'h7'],
                        [1, 'duk']
                    ]
                ]);
                Z(z[3]);
                Z([3, 'wz option-part']);
                Z([[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'PART']]);
                Z([
                    a,
                    z[6][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'type']],
                            [[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'PART']]
                        ],
                        [1, 'h7'],
                        [1, 'duk']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'PART']]
                    ],
                    [[6], [[7], [3, 'groupList']], [3, 'length']]
                ]);
                Z([3, 'groupId']);
                Z([[7], [3, 'groupList']]);
                Z([3, 'index']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectGroupId']],
                        [[7], [3, 'groupId']]
                    ],
                    [[6], [[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'list']], [3, 'length']]
                ]);
                Z([[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'list']]);
                Z(z[14]);
                Z([3, 'chooseItem']);
                Z([
                    a,
                    [3, 'ack '],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'userNo']],
                            [[7], [3, 'currentUserNo']]
                        ],
                        [1, 'duj']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    z[6][1],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'selectedMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]],
                        [1, 'h7'],
                        [1, 'duk']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'hasMore']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_28 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_28 = true;
        var x = ['./packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_28_1();
            var o8PB = _n('r');
            _rz(z, o8PB, 'style', 0, e, s, gg);
            var c9PB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o8PB, c9PB);
            var o0PB = _n('v');
            _rz(z, o0PB, 'class', 2, e, s, gg);
            var lAQB = _mz(z, 'v', ['bindtap', 3, 'class', 1, 'data-type', 2], [], e, s, gg);
            var aBQB = _n('a');
            _rz(z, aBQB, 'vClass', 6, e, s, gg);
            _(lAQB, aBQB);
            _(o0PB, lAQB);
            var tCQB = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-type', 2], [], e, s, gg);
            var bEQB = _n('a');
            _rz(z, bEQB, 'vClass', 10, e, s, gg);
            _(tCQB, bEQB);
            var eDQB = _v();
            _(tCQB, eDQB);
            if (_oz(z, 11, e, s, gg)) {
                eDQB.wxVkey = 1;
                var oFQB = _v();
                _(eDQB, oFQB);
                var xGQB = function (fIQB, oHQB, cJQB, gg) {
                    var oLQB = _v();
                    _(cJQB, oLQB);
                    if (_oz(z, 15, fIQB, oHQB, gg)) {
                        oLQB.wxVkey = 1;
                        var oNQB = _v();
                        _(oLQB, oNQB);
                        var lOQB = function (tQQB, aPQB, eRQB, gg) {
                            var oTQB = _mz(z, 'v', ['catch:tap', 18, 'class', 1, 'data-index', 2], [], tQQB, aPQB, gg);
                            var xUQB = _n('a');
                            _rz(z, xUQB, 'vClass', 21, tQQB, aPQB, gg);
                            _(oTQB, xUQB);
                            var oVQB = _mz(z, 'a', ['src', 22, 'vClass', 1], [], tQQB, aPQB, gg);
                            _(oTQB, oVQB);
                            _(eRQB, oTQB);
                            return eRQB;
                        };
                        oNQB.wxXCkey = 4;
                        _2z(z, 16, lOQB, fIQB, oHQB, gg, oNQB, 'item', 'index', 'index');
                        var cMQB = _v();
                        _(oLQB, cMQB);
                        if (_oz(z, 24, fIQB, oHQB, gg)) {
                            cMQB.wxVkey = 1;
                        }
                        cMQB.wxXCkey = 1;
                    }
                    oLQB.wxXCkey = 1;
                    oLQB.wxXCkey = 3;
                    return cJQB;
                };
                oFQB.wxXCkey = 4;
                _2z(z, 13, xGQB, e, s, gg, oFQB, 'groupId', 'index', 'index');
            }
            eDQB.wxXCkey = 1;
            eDQB.wxXCkey = 3;
            _(o0PB, tCQB);
            _(o8PB, o0PB);
            _(r, o8PB);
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
                g = '$gwx10_XC_28';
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
    $gwx10_XC_28();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml'] = [$gwx10_XC_28, './packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml'] = $gwx10_XC_28('./packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml');
}
__wxRoute = 'packageCreate/pages/chooseHelpSell/chooseHelpSell';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/chooseHelpSell/chooseHelpSell.js';
define(
    'packageCreate/pages/chooseHelpSell/chooseHelpSell.js',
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
        var r = require('../../$/a5');
        var l = require('../../c');
        require('../../../n/bh/a');
        (0, r.p)({
            pageProperties: l.ay,
            pageNumber: 1,
            data: {
                hasMore: true,
                type: l.az.ALL,
                PART_HELP_SELL_TYPE: l.az,
                collectionActivityNo: '',
                selectAll: false,
                selectedMap: {},
                createdMap: {},
                currentUserNo: '',
                groupList: [],
                groupMap: {},
                selectGroupId: ''
            },
            onLoad: (0, a._)(function (e) {
                var that = this;
                var { type: r = l.az.ALL, collection_activity_no: s = '' } = e;
                var { userNo: i } = (0, a.hq)();
                that.setData({
                    type: r,
                    collectionActivityNo: s,
                    currentUserNo: i
                });
                that.unsubscribeToPartHelpSell = a.J.listen(155, function () {
                    that.initSelectedList(...arguments);
                });
                that.loadFollowerGroup({
                    collectionActivityNo: s
                });
                return (0, a.f)();
            }),
            onUnload() {
                if (this.unsubscribeToPartHelpSell) {
                    this.unsubscribeToPartHelpSell();
                }
            },
            initSelectedList(e) {
                var { map: t } = e;
                var { selectedMap: a } = this;
                Object.keys(t).forEach((e) => (t[e] === l.aA.selected ? (a[e] = true) : (a[e] = false), e));
                this.selectedMap = a;
                this.setData({
                    selectedMap: a
                });
            },
            loadFollowerGroup: (0, a._)(function (e) {
                var { collectionActivityNo: r } = e;
                var that = this;
                return (0, a.f)(
                    (0, a.b)(
                        t(
                            t({}, l.aB),
                            {},
                            {
                                data: {
                                    collection_activity_no: r || ''
                                }
                            }
                        )
                    ).catch(() => {}),
                    function (e) {
                        var a = that.selectedMap;
                        if (e && e.result) {
                            var r = {};
                            var { ownerGroupVolist: l = [], designateHelpSellUserNoList: i = [] } = e.result;
                            var o = (i || []).reduce((e, t) => ((e[t] = true), e), {});
                            var c = (l || []).map((e) => {
                                var l = e.groupId || -1;
                                var s = e.userNoList || [];
                                var i = s.length && s.every((e) => a[e] || (o[e] && false !== a[e]));
                                r[l] = t(
                                    t({}, e),
                                    {},
                                    {
                                        list: [],
                                        allSelectd: i,
                                        hasMore: true,
                                        pageNumber: 1,
                                        userNoList: s
                                    }
                                );
                                return l;
                            });
                            that.setData({
                                groupList: c,
                                groupMap: r,
                                createdMap: o
                            });
                        }
                    }
                );
            }),
            lookGroupDetail(e) {
                var { groupId: t } = (0, a.g)(e);
                var { selectGroupId: r } = this;
                if (t === r) {
                    this.setData({
                        selectGroupId: ''
                    });
                } else {
                    var { groupMap: l } = this;
                    var { list: s = [] } = l[t] || {};
                    this.setData({
                        selectGroupId: t
                    });
                    s.length || this.loadGroupMembers();
                }
            },
            loadGroupMembers: (0, a._)(function () {
                var that = this;
                var { selectGroupId: s, groupMap: i, selectedMap: o, collectionActivityNo: c } = that;
                if (s) {
                    that.setData({
                        isLoading: true
                    });
                    var { pageNumber: p, list: u, allSelectd: n } = i[s] || {};
                    return (0, a.f)(
                        (0, a.b)(
                            t(
                                t({}, l.aC),
                                {},
                                {
                                    data: {
                                        group_id: s,
                                        page_number: p,
                                        page_size: 10,
                                        collection_activity_no: c || ''
                                    }
                                }
                            )
                        ).catch(() => {}),
                        function (l) {
                            if (l && l.result) {
                                i[s].pageNumber++;
                                var c = ((0, a.k)(l || {}, 'result.helpSellInfoVolist') || []).map(
                                    (e) => (
                                        (e.helpSellOrderAmtYuan = a.N.price(e.helpSellOrderAmt, 100)),
                                        ((e.isDesignateHelpUser && false !== o[e.userNo]) || n) && (o[e.userNo] = true),
                                        e
                                    )
                                );
                                var d = 1 === p ? c : u.concat(c);
                                that.setData(
                                    e(
                                        e(
                                            e(
                                                {},
                                                'groupMap.' + s,
                                                t(
                                                    t({}, i[s]),
                                                    {},
                                                    {
                                                        hasMore: c.length >= 5,
                                                        list: d
                                                    }
                                                )
                                            ),
                                            'isLoading',
                                            false
                                        ),
                                        'selectedMap',
                                        o
                                    )
                                );
                            } else {
                                that.setData({
                                    isLoading: false
                                });
                            }
                        }
                    );
                }
            }),
            changeSelectGroupId(t) {
                var { groupId: r } = (0, a.g)(t);
                var { selectedMap: l, groupMap: s } = this;
                var { allSelectd: i, userNoList: o } = s[r] || {};
                (o || []).forEach((e) => {
                    l[e] = !i;
                });
                this.setData(e(e({}, 'groupMap.' + r + '.allSelectd', !i), 'selectedMap', l));
            },
            chooseType(e) {
                var { PART_HELP_SELL_TYPE: t, groupList: r } = this;
                var l = !!r.length;
                var s = (0, a.g)(e, 'type');
                s !== t.PART || l
                    ? this.setData({
                          type: s
                      })
                    : (0, a.h)({
                          title: '帮卖团长列表为空',
                          icon: 'none'
                      });
            },
            chooseItem(e) {
                var { type: t, PART_HELP_SELL_TYPE: r, selectGroupId: l, groupMap: s, selectedMap: i } = this;
                if (t !== r.ALL) {
                    var { list: o, userNoList: c } = s[l] || {};
                    var p = (0, a.g)(e, 'index');
                    var { userNo: u } = o[p] || {};
                    i[u] = !i[u];
                    i[u] ? i[u] && (s[l].allSelectd = c.every((e) => i[e])) : (s[l].allSelectd = false);
                    this.setData({
                        selectedMap: i,
                        groupMap: s
                    });
                }
            },
            checkNoneSelected() {
                var { type: e, collectionActivityNo: t } = this;
                if (e === l.az.ALL) {
                    return false;
                }
                var { selectedMap: a = {} } = this;
                return Object.keys(a).length <= 0 && !t;
            },
            handleConfirm() {
                if (this.checkNoneSelected()) {
                    (0, a.h)({
                        title: '请选择帮卖团长',
                        icon: 'none'
                    });
                } else {
                    var { type: e, selectedMap: t, createdMap: r } = this;
                    var s = Object.keys(t).reduce((e, a) => (t[a] && !r[a] ? (e[a] = l.aA.selected) : !t[a] && r[a] && (e[a] = l.aA.notSelected), e), {});
                    a.J.trigger(154, {
                        type: e,
                        helpSellUserDesignatedMap: s
                    });
                    (0, a.dy)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/chooseHelpSell/chooseHelpSell.js'
    }
);
require('./packageCreate/pages/chooseHelpSell/chooseHelpSell.js');
