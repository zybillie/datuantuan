$gwx19_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_13 || [];
        function gz$gwx19_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_13_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'isGroupLhb']]);
                Z([3, 'DF']);
                Z([3, 'el9']);
                Z([3, 'emc']);
                Z([[6], [[7], [3, 'item']], [3, 'curRewardDesc']]);
                Z([[6], [[7], [3, 'item']], [3, 'ownerWxAccount']]);
                Z([[6], [[7], [3, 'item']], [3, 'waitPay']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'starting']],
                    [[6], [[7], [3, 'item']], [3, 'unStart']]
                ]);
                Z(z[1]);
                Z([
                    a,
                    [3, 'ell '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isEndStatus']],
                        [1, 'elm'],
                        [1, '']
                    ]
                ]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z([3, 'bg4']);
                Z([3, 'els']);
                Z([[6], [[7], [3, 'item']], [3, 'hasReward']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'nextAwardName']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'nextAwardName']],
                        [1, '0元']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'currentAwardName']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'REWARD_STATUS']], [3, 'start']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'status']],
                            [[6], [[7], [3, 'REWARD_STATUS']], [3, 'end']]
                        ],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'status']],
                            [[6], [[7], [3, 'REWARD_STATUS']], [3, 'close']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'awardIndex']],
                        [1, 0]
                    ]
                ]);
                Z(z[5]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'REWARD_STATUS']], [3, 'unStart']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_13_1;
        }
        function gz$gwx19_XC_13_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_13_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_13_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_13_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '历史龙虎榜']);
                Z([[6], [[7], [3, 'lhbList']], [3, 'length']]);
                Z([3, 'c28']);
                Z([3, 'loadSupplyReward']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了~']);
                Z([[7], [3, 'lhbList']]);
                Z([3, 'index']);
                Z([[7], [3, 'isFromDetail']]);
                Z([[7], [3, 'isGroupLhbTab']]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'lhbList']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '当前暂无帮卖龙虎榜记录']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_13_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_13_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_13 = true;
        var x = ['./packageHelpSell/c/i/a.wxml', './packageHelpSell/pages/lhbRecordToC/lhbRecordToC.wxml', '../../g/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_13_1();
            var oJO = _v();
            _(r, oJO);
            if (_oz(z, 0, e, s, gg)) {
                oJO.wxVkey = 1;
                var lKO = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
                var tMO = _n('v');
                _rz(z, tMO, 'class', 3, e, s, gg);
                var eNO = _v();
                _(tMO, eNO);
                if (_oz(z, 4, e, s, gg)) {
                    eNO.wxVkey = 1;
                }
                var bOO = _v();
                _(tMO, bOO);
                if (_oz(z, 5, e, s, gg)) {
                    bOO.wxVkey = 1;
                }
                var oPO = _v();
                _(tMO, oPO);
                if (_oz(z, 6, e, s, gg)) {
                    oPO.wxVkey = 1;
                }
                eNO.wxXCkey = 1;
                bOO.wxXCkey = 1;
                oPO.wxXCkey = 1;
                _(lKO, tMO);
                var aLO = _v();
                _(lKO, aLO);
                if (_oz(z, 7, e, s, gg)) {
                    aLO.wxVkey = 1;
                }
                aLO.wxXCkey = 1;
                _(oJO, lKO);
            } else {
                oJO.wxVkey = 2;
                var xQO = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
                var oRO = _mz(z, 'j', ['externalClass', 10, 'src', 1], [], e, s, gg);
                _(xQO, oRO);
                var fSO = _n('v');
                _rz(z, fSO, 'class', 12, e, s, gg);
                var hUO = _n('v');
                _rz(z, hUO, 'class', 13, e, s, gg);
                var oVO = _v();
                _(hUO, oVO);
                if (_oz(z, 14, e, s, gg)) {
                    oVO.wxVkey = 1;
                } else if (_oz(z, 15, e, s, gg)) {
                    oVO.wxVkey = 2;
                    var cWO = _v();
                    _(oVO, cWO);
                    if (_oz(z, 16, e, s, gg)) {
                        cWO.wxVkey = 1;
                    }
                    cWO.wxXCkey = 1;
                } else {
                    oVO.wxVkey = 3;
                }
                oVO.wxXCkey = 1;
                _(fSO, hUO);
                var cTO = _v();
                _(fSO, cTO);
                if (_oz(z, 17, e, s, gg)) {
                    cTO.wxVkey = 1;
                } else if (_oz(z, 18, e, s, gg)) {
                    cTO.wxVkey = 2;
                    var oXO = _v();
                    _(cTO, oXO);
                    if (_oz(z, 19, e, s, gg)) {
                        oXO.wxVkey = 1;
                    }
                    oXO.wxXCkey = 1;
                } else if (_oz(z, 20, e, s, gg)) {
                    cTO.wxVkey = 3;
                }
                cTO.wxXCkey = 1;
                _(xQO, fSO);
                _(oJO, xQO);
            }
            oJO.wxXCkey = 1;
            oJO.wxXCkey = 3;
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
            var z = gz$gwx19_XC_13_2();
            var aZO = _n('r');
            _rz(z, aZO, 'style', 0, e, s, gg);
            var t1O = e_[x[1]].j;
            var o4O = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aZO, o4O);
            _ic(x[2], e_, x[1], e, s, aZO, gg);
            var e2O = _v();
            _(aZO, e2O);
            if (_oz(z, 2, e, s, gg)) {
                e2O.wxVkey = 1;
                var x5O = _n('v');
                _rz(z, x5O, 'class', 3, e, s, gg);
                var o6O = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var f7O = _v();
                _(o6O, f7O);
                var c8O = function (o0O, h9O, cAP, gg) {
                    var lCP = _mz(z, 'op', ['isFromDetail', 10, 'isGroupLhb', 1, 'item', 2], [], o0O, h9O, gg);
                    _(cAP, lCP);
                    return cAP;
                };
                f7O.wxXCkey = 4;
                _2z(z, 8, c8O, e, s, gg, f7O, 'item', 'index', 'index');
                _(x5O, o6O);
                var aDP = _n('t');
                _(x5O, aDP);
                _(e2O, x5O);
            }
            var b3O = _v();
            _(aZO, b3O);
            if (_oz(z, 13, e, s, gg)) {
                b3O.wxVkey = 1;
                var tEP = _n('bw');
                _rz(z, tEP, 'hintText', 14, e, s, gg);
                _(b3O, tEP);
            }
            e2O.wxXCkey = 1;
            e2O.wxXCkey = 3;
            b3O.wxXCkey = 1;
            b3O.wxXCkey = 3;
            t1O.pop();
            _(r, aZO);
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
                g = '$gwx19_XC_13';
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
    $gwx19_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/i/a.wxml'] = [$gwx19_XC_13, './packageHelpSell/c/i/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/i/a.wxml'] = $gwx19_XC_13('./packageHelpSell/c/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/lhbRecordToC/lhbRecordToC.wxml'] = [$gwx19_XC_13, './packageHelpSell/pages/lhbRecordToC/lhbRecordToC.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/lhbRecordToC/lhbRecordToC.wxml'] = $gwx19_XC_13('./packageHelpSell/pages/lhbRecordToC/lhbRecordToC.wxml');
}
__wxRoute = 'packageHelpSell/c/i/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/c/i/a.js';
define(
    'packageHelpSell/c/i/a.js',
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

        var a = require('../../../c');
        var r = require('../../c');
        require('../../../n/bh/a');
        (0, a.p)({
            p: {
                item: [3, {}],
                isFromDetail: [2, false],
                isGroupLhb: [2, false]
            },
            d: {
                REWARD_STATUS: r.R
            },
            m: {
                handleCopy(r) {
                    var { wechat: e } = (0, a.g)(r);
                    (0, a.P)({
                        data: e
                    });
                },
                DF() {
                    var { isFromDetail: r, item: e, isGroupLhb: i } = this;
                    var { ownerUserNo: t, awardActId: o } = e || {};
                    if (r) {
                        a.J.trigger(225, {
                            userNo: t,
                            awardActId: o,
                            isGroupLhb: i
                        });
                        (0, a.dy)();
                    } else {
                        (0, a.O)({
                            url: a.L.helpSellRewardToC,
                            params: {
                                award_act_id: o,
                                user_no: t,
                                is_group_lhb: i ? 1 : ''
                            }
                        });
                    }
                },
                handleToHelpSell() {
                    var { activityNo: r } = this.item;
                    (0, a.O)({
                        url: a.L.activity,
                        params: {
                            collection_activity_no: r
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/c/i/a.js'
    }
);
require('./packageHelpSell/c/i/a.js');
__wxRoute = 'packageHelpSell/pages/lhbRecordToC/lhbRecordToC';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/lhbRecordToC/lhbRecordToC.js';
define(
    'packageHelpSell/pages/lhbRecordToC/lhbRecordToC.js',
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

        var e = require('../../$/a5');
        var r = require('../../c');
        (0, e.p)({
            mixins: [r.ai],
            pageProperties: r.bm,
            userNo: '',
            rewardModel: null,
            groupRewardModel: null,
            data: {},
            onLoad() {
                var { user_no: e, award_act_id: r } = this.$query;
                this.userNo = e;
                this.setData({
                    isFromDetail: !!r
                });
                this.loadSupplyReward();
            },
            getRewardModel() {
                this.rewardModel ||
                    (this.rewardModel = new r.ak({
                        data: {
                            history: true,
                            owner_user_no: this.userNo || ''
                        }
                    }));
                return this.rewardModel;
            },
            getGroupRewardModel() {
                this.groupRewardModel ||
                    (this.groupRewardModel = new r.al({
                        data: {
                            query_type: 2
                        }
                    }));
                return this.groupRewardModel;
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/lhbRecordToC/lhbRecordToC.js'
    }
);
require('./packageHelpSell/pages/lhbRecordToC/lhbRecordToC.js');
