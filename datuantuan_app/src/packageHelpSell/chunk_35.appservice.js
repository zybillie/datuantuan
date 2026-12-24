$gwx19_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_29 || [];
        function gz$gwx19_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自动审核']);
                Z([3, 'be5']);
                Z([3, 'brd']);
                Z([3, 'handleRuleTypeChange']);
                Z([3, 'bre']);
                Z([[6], [[7], [3, 'AUTO_CHECK_TYPE']], [3, 'CHECK_ONE']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'passRule']],
                    [[6], [[7], [3, 'AUTO_CHECK_TYPE']], [3, 'CHECK_ONE']]
                ]);
                Z(z[4]);
                Z(z[5]);
                Z([[6], [[7], [3, 'AUTO_CHECK_TYPE']], [3, 'CHECK_ALL']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'passRule']],
                    [[6], [[7], [3, 'AUTO_CHECK_TYPE']], [3, 'CHECK_ALL']]
                ]);
                Z([3, 'aiy hmm']);
                Z([3, 'togglePreviewPanelShow']);
                Z([3, 'awm']);
                Z([[7], [3, 'previewTotal']]);
                Z([[6], [[7], [3, 'conditionTexts']], [3, 'length']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'conditionTexts']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, '162']);
                Z([3, 'dt1']);
                Z([3, 'btnsImpr']);
                Z(z[13]);
                Z([[7], [3, 'showPreviewPanel']]);
                Z([3, 'eqa']);
                Z([3, 'body']);
                Z([3, 'loadCheckPreview']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'previewList']]);
                Z([3, 'userNo']);
                Z([3, 'eqb']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'g3']);
                Z([1, false]);
                Z([[6], [[7], [3, 'item']], [3, 'inviteNickname']]);
                Z([3, '138']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_29_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_29 = true;
        var x = ['./packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_29_1();
            var lI5 = _n('r');
            _rz(z, lI5, 'style', 0, e, s, gg);
            var aJ5 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lI5, aJ5);
            var tK5 = _n('v');
            _rz(z, tK5, 'class', 2, e, s, gg);
            var eL5 = _n('v');
            _rz(z, eL5, 'class', 3, e, s, gg);
            var bM5 = _mz(z, 'v', ['bind:tap', 4, 'class', 1, 'data-value', 2], [], e, s, gg);
            var oN5 = _n('m');
            _rz(z, oN5, 'select', 7, e, s, gg);
            _(bM5, oN5);
            _(eL5, bM5);
            var xO5 = _mz(z, 'v', ['bind:tap', 8, 'class', 1, 'data-value', 2], [], e, s, gg);
            var oP5 = _n('m');
            _rz(z, oP5, 'select', 11, e, s, gg);
            _(xO5, oP5);
            _(eL5, xO5);
            _(tK5, eL5);
            var fQ5 = _n('v');
            _rz(z, fQ5, 'class', 12, e, s, gg);
            var hS5 = _mz(z, 'v', ['bind:tap', 13, 'class', 1], [], e, s, gg);
            var oT5 = _v();
            _(hS5, oT5);
            if (_oz(z, 15, e, s, gg)) {
                oT5.wxVkey = 1;
            }
            oT5.wxXCkey = 1;
            _(fQ5, hS5);
            var cR5 = _v();
            _(fQ5, cR5);
            if (_oz(z, 16, e, s, gg)) {
                cR5.wxVkey = 1;
                var cU5 = _v();
                _(cR5, cU5);
                if (_oz(z, 17, e, s, gg)) {
                    cU5.wxVkey = 1;
                }
                cU5.wxXCkey = 1;
            }
            cR5.wxXCkey = 1;
            _(tK5, fQ5);
            _(lI5, tK5);
            var oV5 = _n('t');
            _rz(z, oV5, 'deltaHeight', 18, e, s, gg);
            _(lI5, oV5);
            var lW5 = _n('v');
            _rz(z, lW5, 'class', 19, e, s, gg);
            var aX5 = _n('e');
            _rz(z, aX5, 'bind:onImpr', 20, e, s, gg);
            _(lW5, aX5);
            var tY5 = _n('t');
            _(lW5, tY5);
            _(lI5, lW5);
            var eZ5 = _mz(z, 'p', ['bind:close', 21, 'show', 1], [], e, s, gg);
            var b15 = _mz(z, 'v', ['class', 23, 'slot', 1], [], e, s, gg);
            var o25 = _mz(z, 's', ['bind:loadMore', 25, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var x35 = _v();
            _(o25, x35);
            var o45 = function (c65, f55, h75, gg) {
                var c95 = _n('v');
                _rz(z, c95, 'class', 33, c65, f55, gg);
                var lA6 = _mz(z, 'a', ['src', 34, 'vClass', 1, 'webp', 2], [], c65, f55, gg);
                _(c95, lA6);
                var o05 = _v();
                _(c95, o05);
                if (_oz(z, 37, c65, f55, gg)) {
                    o05.wxVkey = 1;
                }
                o05.wxXCkey = 1;
                _(h75, c95);
                return h75;
            };
            x35.wxXCkey = 4;
            _2z(z, 31, o45, e, s, gg, x35, 'item', 'index', 'userNo');
            _(b15, o25);
            var aB6 = _n('t');
            _rz(z, aB6, 'deltaHeight', 38, e, s, gg);
            _(b15, aB6);
            var tC6 = _n('t');
            _(b15, tC6);
            _(eZ5, b15);
            _(lI5, eZ5);
            var eD6 = _n('an');
            _rz(z, eD6, 'id', 39, e, s, gg);
            _(lI5, eD6);
            _(r, lI5);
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
                g = '$gwx19_XC_29';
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
    $gwx19_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'] = [
        $gwx19_XC_29,
        './packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'] = $gwx19_XC_29(
        './packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.js';
define(
    'packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var a = require('../../$/a5');
        var n = require('../../c');
        var i = require('../../$/kq');
        var s = require('../../$/v');
        var r = 1000000;
        var o = 5000000;
        var l = 4961650;
        (0, a.p)({
            mixins: [s.m],
            pageProperties: n.W,
            pageNumber: 1,
            lockings: {
                cancelBtn: false,
                confirmBtn: false
            },
            data: {
                AUTO_CHECK_TYPE: n.U,
                autoEnable: false,
                fansCntMin: 0,
                orderCntMin: 0,
                passRule: n.U.CHECK_ONE,
                rulesNumText: '',
                conditionTexts: [],
                showPreviewPanel: false,
                previewTotal: 0,
                previewList: [],
                hasMore: false,
                loading: false
            },
            onLoad() {
                this.getAutoCheckSettings();
            },
            getAutoCheckSettings: (0, e._)(function () {
                var that = this;
                return (0, e.f)(
                    (0, i.g)({
                        data: {
                            setting_code: [3]
                        }
                    }).catch(e.e),
                    function (a) {
                        var i = (0, e.k)(a || {}, 'result.helpSellAuditSetting') || {};
                        that.setData({
                            autoEnable: !!i.autoEnable,
                            fansCntMin: +i.fansCntMin,
                            orderCntMin: +i.orderCntMin,
                            passRule: +i.passRule || n.U.CHECK_ONE,
                            hasMore: !!i.autoEnable
                        });
                        that.setRulesText();
                    }
                );
            }),
            loadCheckPreview: (0, e._)(function () {
                var that = this;
                that.setData({
                    loading: true
                });
                var { fansCntMin: i, orderCntMin: s, passRule: r, previewList: o } = that;
                that.$baseRequest(
                    t(
                        t({}, n.X),
                        {},
                        {
                            noErrorToast: true,
                            convertRequestToSnake: true,
                            data: {
                                pageNumber: that.pageNumber,
                                pageSize: 10,
                                auditStatus: 0,
                                previewAuditSetting: {
                                    autoEnable: true,
                                    fansCntMin: i,
                                    orderCntMin: s,
                                    passRule: r
                                }
                            }
                        }
                    )
                )
                    .then((t) => {
                        var { total: e, recommendHelpSellInfoVolist: n } = (t || {}).result || {};
                        that.setData({
                            hasMore: !!n.length,
                            loading: false,
                            previewTotal: e,
                            previewList: (1 === that.pageNumber ? [] : o).concat(n)
                        });
                        if (n.length) {
                            that.pageNumber++;
                        }
                    })
                    .catch(() => {
                        that.setData({
                            loading: false
                        });
                    });
                return (0, e.f)();
            }),
            handleRuleTypeChange(t) {
                var { value: a } = (0, e.g)(t);
                a = parseInt(a, 10);
                var { passRule: i, fansCntMin: s, orderCntMin: r } = this;
                if (a !== i) {
                    a !== n.U.CHECK_ALL || (s && r)
                        ? (this.setData({
                              passRule: a
                          }),
                          this.handlePreview())
                        : this.$showToast({
                              title: '此项需先将团成员人数和跟团次数条件补充完整'
                          });
                }
            },
            handleGroupMemberNumInput(t) {
                var { value: a } = (0, e.g)(t);
                if ((a = Math.max(parseInt(a, 10), 0)) > r) {
                    this.$showToast({
                        title: '团成员人数限制不能超过1000000人'
                    });
                    a = Math.min(a, r);
                }
                this.setData({
                    fansCntMin: a
                });
                this.handlePreview();
            },
            handleMemberOrderNumInput(t) {
                var { value: a } = (0, e.g)(t);
                if ((a = Math.max(parseInt(a, 10), 0)) > o) {
                    this.$showToast({
                        title: '跟团次数限制不能超过5000000次'
                    });
                    a = Math.min(a, o);
                }
                this.setData({
                    orderCntMin: a
                });
                this.handlePreview();
            },
            togglePreviewPanelShow() {
                if (this.previewTotal) {
                    this.setData({
                        showPreviewPanel: !this.showPreviewPanel
                    });
                }
            },
            handlePreview: (0, e.bX)(
                function () {
                    this.setRulesText();
                    if (this.validateConditionAndRule()) {
                        this.pageNumber = 1;
                        this.loadCheckPreview();
                    }
                },
                300,
                {
                    trailing: true
                }
            ),
            handleAuditSave() {
                var that = this;
                this.$click({
                    page_el_sn: l
                });
                if (
                    !this.lockings.confirmBtn &&
                    this.validateConditionAndRule({
                        showToast: true
                    })
                ) {
                    this.$click({
                        page_el_sn: 5217690
                    });
                    this.lockings.confirmBtn = true;
                    (0, e.i)({
                        title: '请稍候',
                        mask: true
                    });
                    var { fansCntMin: i, orderCntMin: s, passRule: r } = this;
                    this.$baseRequest(
                        t(
                            t({}, e.f7),
                            {},
                            {
                                convertRequestToSnake: true,
                                data: {
                                    autoAuditSetting: {
                                        autoEnable: true,
                                        fansCntMin: i,
                                        orderCntMin: s,
                                        passRule: r || n.U.CHECK_ONE
                                    }
                                }
                            }
                        )
                    )
                        .then(
                            (0, e._)(function (t) {
                                (0, e.j)();
                                that.lockings.confirmBtn = false;
                                return (0, e.D)(function () {
                                    if (t && t.success) {
                                        that.enabled = true;
                                        return (0, e.f)(
                                            (0, e.aj)({
                                                title: '自动审核' + (that.enabled ? '设置' : '开启') + '成功'
                                            }),
                                            function () {
                                                (0, e.dy)();
                                            }
                                        );
                                    }
                                });
                            })
                        )
                        .catch((t) => {
                            (0, e.j)();
                            this.lockings.confirmBtn = false;
                        });
                }
            },
            handleAuditCancel() {
                var that = this;
                this.lockings.cancelBtn ||
                    (this.$click({
                        page_el_sn: 5217691
                    }),
                    (this.lockings.cancelBtn = true),
                    this.$click({
                        page_el_sn: 5217691
                    }),
                    (0, e.i)({
                        title: '请稍候',
                        mask: true
                    }),
                    this.$baseRequest(
                        t(
                            t({}, e.f7),
                            {},
                            {
                                noErrorToast: true,
                                convertRequestToSnake: true,
                                data: {
                                    autoAuditSetting: {
                                        autoEnable: false
                                    }
                                }
                            }
                        )
                    )
                        .then(
                            (0, e._)(function (t) {
                                (0, e.j)();
                                that.lockings.cancelBtn = false;
                                return (0, e.D)(function () {
                                    if (t && t.success) {
                                        that.enabled = false;
                                        return (0, e.f)(
                                            (0, e.aj)({
                                                title: '已关闭自动审核'
                                            }),
                                            function () {
                                                (0, e.dy)();
                                            }
                                        );
                                    }
                                });
                            })
                        )
                        .catch((t) => {
                            (0, e.j)();
                            this.lockings.cancelBtn = false;
                            this.$showToast({
                                title: '关闭失败，请重试'
                            });
                        }));
            },
            btnsImpr() {
                this.$impr({
                    page_el_sn: l
                });
            },
            validateConditionAndRule(t) {
                var { showToast: e = false } = void 0 === t ? {} : t;
                var { fansCntMin: a, orderCntMin: i, passRule: s } = this;
                return [n.U.CHECK_ONE, n.U.CHECK_ALL].includes(s) && (a || i)
                    ? !!(s !== n.U.CHECK_ALL || (a && i)) ||
                          (e &&
                              this.$showToast({
                                  title: '审核条件与审核规则不匹配，请修改'
                              }),
                          false)
                    : (e &&
                          this.$showToast({
                              title: '请设置完整的审核条件和审核规则'
                          }),
                      false);
            },
            setRulesText() {
                var { passRule: t, fansCntMin: e, orderCntMin: a } = this;
                this.setData({
                    rulesNumText: t === n.U.CHECK_ALL ? '全部' : t === n.U.CHECK_ONE ? '任一' : '',
                    conditionTexts:
                        e && a
                            ? ['1. 团成员人数需大于' + e + '人；', '2. 跟团次数需大于' + a + '次']
                            : e
                            ? ['1. 团成员人数需大于' + e + '人']
                            : a
                            ? ['1. 跟团次数需大于' + a + '次']
                            : []
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.js'
    }
);
require('./packageHelpSell/pages/helpSellAutoCheckPreview/helpSellAutoCheckPreview.js');
