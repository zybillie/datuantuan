$gwx19_XC_41 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_41 || [];
        function gz$gwx19_XC_41_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_41_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_41_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_41_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '历史记录']);
                Z([
                    a,
                    [3, 'c28 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isGroupLhbTab']],
                        [1, 'group-lhb'],
                        [1, '']
                    ]
                ]);
                Z([3, 'loadMyReward']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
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
                Z([3, '当前暂无帮卖龙虎榜']);
                Z([3, 'handleCreateNew']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'lhbList']], [3, 'length']]
                    ],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, '创建']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_41_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_41_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_41 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_41 = true;
        var x = ['./packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.wxml', '../../g/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_41_1();
            var o0GB = _n('r');
            _rz(z, o0GB, 'style', 0, e, s, gg);
            var oBHB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o0GB, oBHB);
            var lCHB = _n('v');
            _rz(z, lCHB, 'class', 2, e, s, gg);
            var aDHB = e_[x[0]].j;
            _ic(x[1], e_, x[0], e, s, lCHB, gg);
            var tEHB = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
            _(lCHB, tEHB);
            aDHB.pop();
            _(o0GB, lCHB);
            var cAHB = _v();
            _(o0GB, cAHB);
            if (_oz(z, 7, e, s, gg)) {
                cAHB.wxVkey = 1;
                var eFHB = _n('bw');
                _rz(z, eFHB, 'hintText', 8, e, s, gg);
                _(cAHB, eFHB);
            }
            var bGHB = _mz(z, 'hw', ['bind:confirm', 9, 'okDisable', 1, 'okText', 2], [], e, s, gg);
            _(o0GB, bGHB);
            cAHB.wxXCkey = 1;
            cAHB.wxXCkey = 3;
            _(r, o0GB);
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
                g = '$gwx19_XC_41';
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
    $gwx19_XC_41();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.wxml'] = [
        $gwx19_XC_41,
        './packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.wxml'] = $gwx19_XC_41('./packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.js';
define(
    'packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.js',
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
        var a = require('../../../c');
        var r = require('../../$/a5');
        require('../../../n/bh/a');
        var t = require('../../c');
        class i extends a.B {
            constructor(a) {
                if (void 0 === a) {
                    a = {};
                }
                super({
                    requestConfig: e(e({}, t.ac), a),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 20,
                    key: 'awardActId',
                    name: 'SupplyModel'
                });
            }
            formatData(r) {
                var { awardActivityVolist: t } = r.result;
                return t.map((r) =>
                    e(
                        e({}, r),
                        {},
                        {
                            startTime: a.N.formatTime(r.startTime, 'MM/dd'),
                            endTime: a.N.formatTime(r.endTime, 'MM/dd')
                        }
                    )
                );
            }
        }
        class s extends a.B {
            constructor(a) {
                if (void 0 === a) {
                    a = {};
                }
                super({
                    requestConfig: e(e({}, t.am), a),
                    pageNumberKey: 'page',
                    pageSizeKey: 'size',
                    pageSize: 20,
                    key: 'dragonTigerSn',
                    name: 'GroupLhbModel'
                });
            }
            formatData(a) {
                var { billboardList: r = [] } = a.result;
                return r.map((a) =>
                    e(
                        e({}, a),
                        {},
                        {
                            awardActId: a.dragonTigerSn
                        }
                    )
                );
            }
        }
        (0, r.p)({
            pageProperties: t.ah,
            rewardModel: null,
            groupRewardModel: null,
            data: {
                hasMore: true,
                lhbList: [],
                isLoading: false,
                isGroupLhbTab: false
            },
            onLoad() {
                this.loadMyReward();
            },
            getGlobalModel() {
                this.rewardModel ||
                    (this.rewardModel = new i({
                        data: {
                            type: 1
                        }
                    }));
                return this.rewardModel;
            },
            getGroupModel() {
                this.groupRewardModel || (this.groupRewardModel = new s());
                return this.groupRewardModel;
            },
            getModel() {
                return this.isGroupLhbTab ? this.getGroupModel() : this.getGlobalModel();
            },
            loadMyReward() {
                var e = this.getModel();
                this.setData({
                    isLoading: true
                });
                return e
                    .getNextPage()
                    .then((e) => {
                        var { originList: a = [], list: r = [], pageNumber: t } = e;
                        this.setData({
                            hasMore: a.length > 0,
                            lhbList: 1 === t ? r : this.lhbList.concat(r),
                            isLoading: false
                        });
                    })
                    .catch(() => {
                        this.setData({
                            isLoading: false,
                            hasMore: false
                        });
                    });
            },
            handleToDetail(e) {
                var { actId: r } = (0, a.g)(e);
                var { isGroupLhbTab: i } = this;
                (0, a.k)(this.$query, 'refer_page_name') === t.ab.page_name
                    ? (this.$eventChannel.emitPromise(226, {
                          awardActId: r,
                          isGroupLhb: i
                      }),
                      (0, a.dy)())
                    : (0, a.O)({
                          url: a.L.helpSellRewardDetail,
                          params: {
                              award_act_id: r,
                              is_group_lhb: i ? '1' : ''
                          }
                      });
            },
            changeTab: (0, a._)(function (e) {
                var that = this;
                var { value: t } = (0, a.g)(e);
                if (t !== that.isGroupLhbTab) {
                    that.setData({
                        isGroupLhbTab: t,
                        hasMore: true,
                        lhbList: []
                    });
                    that.$showLoading({
                        title: '加载中...'
                    });
                    that.getModel().reset();
                    return (0, a.f)(that.loadMyReward(), function () {
                        that.$hideLoading();
                    });
                }
            }),
            handleCreateNew() {
                var { isGroupLhbTab: e, lhbList: r, isLoading: i } = this;
                if (e) {
                    (0, a.O)({
                        url: a.L.setHelpSellReward,
                        params: {
                            is_group_lhb: 1
                        }
                    });
                } else {
                    if (!r.length && i) {
                        return;
                    }
                    r.some((e) => -1 !== [t.R.unStart, t.R.start].indexOf(e.status))
                        ? this.$showToast({
                              title: '您已有周期龙虎榜在进行中，结束后可创建新周期龙虎榜'
                          })
                        : (0, a.O)({
                              url: a.L.setHelpSellReward
                          });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.js'
    }
);
require('./packageHelpSell/pages/helpSellRewardRecord/helpSellRewardRecord.js');
