$gwx4_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_9 || [];
        function gz$gwx4_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showSupplyLimitModal']]);
                Z([3, 'close']);
                Z([[7], [3, 'cntLimit']]);
                Z([[7], [3, 'supplyCnt']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hasLoadData']],
                    [[7], [3, 'hasLoadLimitData']]
                ]);
                Z(z[1]);
                Z([1, false]);
                Z([3, 'o']);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '-'],
                        [[7], [3, 'cursorSpacing']]
                    ],
                    [3, 'rpx;']
                ]);
                Z([[6], [[7], [3, 'bubbleList']], [3, 'length']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'helpSellSill']],
                    [
                        [2, '||'],
                        [[7], [3, 'autoAuditEnable']],
                        [[7], [3, 'helpSellSillDesc']]
                    ]
                ]);
                Z([3, 'u']);
                Z([[7], [3, 'autoAuditEnable']]);
                Z([[7], [3, 'fansCntMin']]);
                Z([[7], [3, 'orderCntMin']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_9 = true;
        var x = ['./activityAsy/a/d.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_9_1();
            var oZD = _v();
            _(r, oZD);
            if (_oz(z, 0, e, s, gg)) {
                oZD.wxVkey = 1;
                var c1D = _mz(z, 'd', ['bind:close', 1, 'cntLimitNum', 1, 'supplyCntNum', 2], [], e, s, gg);
                _(oZD, c1D);
            } else if (_oz(z, 4, e, s, gg)) {
                oZD.wxVkey = 2;
                var o2D = _mz(z, 'c', ['bind:close', 5, 'showClose', 1], [], e, s, gg);
                var l3D = _mz(z, 'v', ['class', 7, 'style', 1], [], e, s, gg);
                var a4D = _v();
                _(l3D, a4D);
                if (_oz(z, 9, e, s, gg)) {
                    a4D.wxVkey = 1;
                }
                var t5D = _v();
                _(l3D, t5D);
                if (_oz(z, 10, e, s, gg)) {
                    t5D.wxVkey = 1;
                    var e6D = _n('v');
                    _rz(z, e6D, 'class', 11, e, s, gg);
                    var b7D = _v();
                    _(e6D, b7D);
                    if (_oz(z, 12, e, s, gg)) {
                        b7D.wxVkey = 1;
                        var o8D = _v();
                        _(b7D, o8D);
                        if (_oz(z, 13, e, s, gg)) {
                            o8D.wxVkey = 1;
                        }
                        var x9D = _v();
                        _(b7D, x9D);
                        if (_oz(z, 14, e, s, gg)) {
                            x9D.wxVkey = 1;
                        }
                        o8D.wxXCkey = 1;
                        x9D.wxXCkey = 1;
                    } else {
                        b7D.wxVkey = 2;
                    }
                    b7D.wxXCkey = 1;
                    _(t5D, e6D);
                }
                a4D.wxXCkey = 1;
                t5D.wxXCkey = 1;
                _(o2D, l3D);
                _(oZD, o2D);
            }
            oZD.wxXCkey = 1;
            oZD.wxXCkey = 3;
            oZD.wxXCkey = 3;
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
                g = '$gwx4_XC_9';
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
    $gwx4_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/d.wxml'] = [$gwx4_XC_9, './activityAsy/a/d.wxml'];
} else {
    __wxAppCode__['activityAsy/a/d.wxml'] = $gwx4_XC_9('./activityAsy/a/d.wxml');
}
__wxRoute = 'activityAsy/a/d';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/d.js';
define(
    'activityAsy/a/d.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../../c');
        var a = require('../$/d');
        var l = require('../$/ac');
        (0, t.p)({
            cacheApplyText: '',
            b: [a.b, l.s],
            p: {
                helpSellTicket: [0, ''],
                organizer: [
                    3,
                    {},
                    function (e) {
                        this.updateName();
                        this.queryScoreLabelInfo();
                        this.queryAutoAuditSetting(null == e ? void 0 : e.userNo);
                    }
                ],
                isFromApplyHelpSell: [2, false]
            },
            d: {
                placeHolderText: '输入你的基本信息（如自提点、卖货优势等）团长更容易通过哦',
                applyText: '',
                captainName: '团长',
                cursorSpacing: 0,
                bubbleList: [],
                autoAuditEnable: false,
                fansCntMin: 0,
                orderCntMin: 0,
                passRuleText: '',
                helpSellSill: false,
                helpSellSillDesc: '',
                hasLoadData: false,
                hasLoadLimitData: false
            },
            lifetimes: {
                attached: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(that.loadRelaCntWithLimit().catch(t.e), function () {
                        that.s({
                            hasLoadLimitData: true
                        });
                        that.kz();
                    });
                })
            },
            m: {
                queryScoreLabelInfo: (0, t._)(function () {
                    var that = this;
                    var { organizer: a } = that;
                    if (a.userNo) {
                        return (0, t.f)(
                            that
                                .$baseRequest({
                                    url: '/api/score/query_score_label',
                                    $c: true,
                                    $s: true,
                                    $e: true,
                                    data: {
                                        supplier_user_no: a.userNo
                                    }
                                })
                                .catch(t.e),
                            function (a) {
                                var l = (0, t.k)((a = a || {}), 'result.labelList') || [];
                                var s = (0, t.k)(a, 'result.minDisplayLabelCount') || 0;
                                if (l.length) {
                                    that.s({
                                        bubbleList: l.map((e) => ((e.showCount = e.count >= s), e))
                                    });
                                    that.initBubbleInterval();
                                }
                            }
                        );
                    }
                }),
                kx(e) {
                    var { value: t } = e.detail;
                    this.s({
                        applyText: t
                    });
                },
                ky(e) {
                    var { value: t } = e.detail;
                    this.s({
                        applyText: t,
                        cursorSpacing: 0
                    });
                },
                updateName() {
                    var { organizer: e } = this;
                    var t = (e || {}).userName || '';
                    var a = t.length > 6 ? t.substring(0, 6) + '...' : t;
                    if (a) {
                        this.s({
                            captainName: a
                        });
                    }
                },
                confirm() {
                    this.lock || this.sendApplyText();
                },
                sendApplyText: (0, t._)(function () {
                    var that = this;
                    var { applyText: a, helpSellTicket: l, isFromApplyHelpSell: s, organizer: i } = that;
                    if (a) {
                        that.lock = true;
                        that.setCacheApplyText();
                        return (0, t.n)(
                            (0, t.o)(function () {
                                var n;
                                return (0, t.d)(
                                    function () {
                                        return s
                                            ? (0, t.f)(
                                                  that.$baseRequest({
                                                      url: '/api/ktt_gateway/rec_help_sell/apply_for_helpsell',
                                                      $c: true,
                                                      data: {
                                                          target_user_no: i.userNo,
                                                          remark: a
                                                      }
                                                  }),
                                                  function (e) {
                                                      n = e;
                                                  }
                                              )
                                            : (0, t.f)(
                                                  that.$baseRequest({
                                                      url: '/api/ktt_gateway/help_sell/create_help_sell_application',
                                                      $c: true,
                                                      data: {
                                                          ticket: l,
                                                          remark: a
                                                      }
                                                  }),
                                                  function (e) {
                                                      n = e;
                                                  }
                                              );
                                    },
                                    function () {
                                        if (null == n ? void 0 : n.success) {
                                            (0, t.h)({
                                                title: '申请成功！您可以在供货团长--管理页面查看帮卖申请进度',
                                                icon: 'none'
                                            });
                                            if (s) {
                                                that.t('submit');
                                            }
                                            that.close();
                                        }
                                    }
                                );
                            }, t.q),
                            function () {
                                that.lock = false;
                            }
                        );
                    }
                    (0, t.h)({
                        title: '请填写备注',
                        icon: 'none'
                    });
                }),
                close() {
                    this.t('close');
                },
                kz() {
                    this.$baseRequest(
                        e(
                            e({}, t.l),
                            {},
                            {
                                data: {
                                    scene: 6
                                }
                            }
                        )
                    ).then((e) => {
                        if (e && e.success) {
                            this.cacheApplyText = e.result || '';
                            this.s({
                                applyText: this.cacheApplyText
                            });
                        }
                    });
                },
                setCacheApplyText() {
                    var { applyText: a } = this;
                    if (a !== this.cacheApplyText) {
                        this.$baseRequest(
                            e(
                                e({}, t.m),
                                {},
                                {
                                    data: {
                                        scene: 6,
                                        value: a
                                    }
                                }
                            )
                        );
                    }
                },
                adjustPosition() {
                    this.s({
                        cursorSpacing: 220
                    });
                },
                queryAutoAuditSetting: (0, t._)(function (e) {
                    if (void 0 === e) {
                        e = '';
                    }
                    var that = this;
                    if (e) {
                        return (0, t.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/user/setting/help_sell_sill/query',
                                    $c: true,
                                    data: {
                                        owner_user_no: e
                                    }
                                })
                                .catch(t.e),
                            function (e) {
                                if (null == e ? void 0 : e.result) {
                                    var { helpSellAuditSetting: t = {}, helpSellSillVo: l = {} } = e.result;
                                    var { autoEnable: s, fansCntMin: i, orderCntMin: n, passRule: r } = t;
                                    that.s({
                                        autoAuditEnable: !!s,
                                        fansCntMin: i,
                                        orderCntMin: n,
                                        passRuleText: 0 === r ? '满足任一设置条件' : '满足全部设置条件',
                                        helpSellSill: !!l.sill,
                                        helpSellSillDesc: l.desc || '',
                                        hasLoadData: true
                                    });
                                } else {
                                    that.s({
                                        hasLoadData: true
                                    });
                                }
                            }
                        );
                    }
                    that.s({
                        hasLoadData: true
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/d.js'
    }
);
require('./activityAsy/a/d.js');
