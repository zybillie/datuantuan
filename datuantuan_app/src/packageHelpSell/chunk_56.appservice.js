$gwx19_XC_52 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_52 || [];
        function gz$gwx19_XC_52_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_52_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_52_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_52_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '批量取消帮卖团长']);
                Z([[7], [3, 'viewUnbindHelpSellers']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasMore']],
                    [[6], [[6], [[7], [3, 'unbindList']], [1, 0]], [3, 'length']]
                ]);
                Z([3, 'I2']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([3, 'list']);
                Z([[7], [3, 'unbindList']]);
                Z([3, '*this']);
                Z([[7], [3, 'list']]);
                Z([3, 'userNo']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'g3']);
                Z([1, false]);
                Z([3, '暂无数据']);
                Z([3, 'I4']);
                Z([3, 'eus']);
                Z([3, '32']);
                Z([[7], [3, 'disableHelpSellRec']]);
                Z(z[20]);
                Z([3, '162']);
                Z([
                    [2, '!'],
                    [[7], [3, 'viewUnbindHelpSellers']]
                ]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'handleOperateChange']);
                Z([3, 'showOperatePanel']);
                Z(z[16]);
                Z([[7], [3, 'operatePanelOptions']]);
                Z([[7], [3, 'showOperatePanel']]);
                Z(z[25]);
                Z([3, 'showTimePanel']);
                Z([[7], [3, 'showTimePanel']]);
                Z([3, 'eup']);
                Z([3, 'body']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_52_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_52_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_52 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_52 = true;
        var x = ['./packageHelpSell/pages/helpSellerFilter/helpSellerFilter.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_52_1();
            var xOPB = _n('r');
            _rz(z, xOPB, 'style', 0, e, s, gg);
            var cRPB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xOPB, cRPB);
            var oPPB = _v();
            _(xOPB, oPPB);
            if (_oz(z, 2, e, s, gg)) {
                oPPB.wxVkey = 1;
                var hSPB = _v();
                _(oPPB, hSPB);
                if (_oz(z, 3, e, s, gg)) {
                    hSPB.wxVkey = 1;
                    var oTPB = _mz(z, 's', ['bindloadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var cUPB = _v();
                    _(oTPB, cUPB);
                    var oVPB = function (aXPB, lWPB, tYPB, gg) {
                        var b1PB = _v();
                        _(tYPB, b1PB);
                        var o2PB = function (o4PB, x3PB, f5PB, gg) {
                            var h7PB = _mz(z, 'a', ['src', 14, 'vClass', 1, 'webp', 2], [], o4PB, x3PB, gg);
                            _(f5PB, h7PB);
                            return f5PB;
                        };
                        b1PB.wxXCkey = 4;
                        _2z(z, 12, o2PB, aXPB, lWPB, gg, b1PB, 'item', 'index', 'userNo');
                        return tYPB;
                    };
                    cUPB.wxXCkey = 4;
                    _2z(z, 10, oVPB, e, s, gg, cUPB, 'list', 'index', '*this');
                    _(hSPB, oTPB);
                } else {
                    hSPB.wxVkey = 2;
                    var o8PB = _n('bw');
                    _rz(z, o8PB, 'hintText', 17, e, s, gg);
                    _(hSPB, o8PB);
                }
                hSPB.wxXCkey = 1;
                hSPB.wxXCkey = 3;
                hSPB.wxXCkey = 3;
            } else {
                oPPB.wxVkey = 2;
                var c9PB = _mz(z, 'v', ['bindtap', 18, 'class', 1], [], e, s, gg);
                var o0PB = _mz(z, 'm', ['height', 20, 'select', 1, 'width', 2], [], e, s, gg);
                _(c9PB, o0PB);
                _(oPPB, c9PB);
            }
            var lAQB = _n('t');
            _rz(z, lAQB, 'deltaHeight', 23, e, s, gg);
            _(xOPB, lAQB);
            var fQPB = _v();
            _(xOPB, fQPB);
            if (_oz(z, 24, e, s, gg)) {
                fQPB.wxVkey = 1;
                var aBQB = _n('t');
                _(fQPB, aBQB);
            }
            var tCQB = _mz(z, 'd2', ['haveBefore', -1, 'bind:close', 25, 'bind:onValueChange', 1, 'data-path', 2, 'haveBeforeBorder', 3, 'options', 4, 'show', 5], [], e, s, gg);
            _(xOPB, tCQB);
            var eDQB = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 31, 'data-path', 1, 'show', 2], [], e, s, gg);
            var bEQB = _mz(z, 'v', ['class', 34, 'slot', 1], [], e, s, gg);
            var oFQB = _n('t');
            _(bEQB, oFQB);
            _(eDQB, bEQB);
            _(xOPB, eDQB);
            var xGQB = _n('an');
            _rz(z, xGQB, 'id', 36, e, s, gg);
            _(xOPB, xGQB);
            oPPB.wxXCkey = 1;
            oPPB.wxXCkey = 3;
            oPPB.wxXCkey = 3;
            fQPB.wxXCkey = 1;
            fQPB.wxXCkey = 3;
            _(r, xOPB);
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
                g = '$gwx19_XC_52';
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
    $gwx19_XC_52();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerFilter/helpSellerFilter.wxml'] = [$gwx19_XC_52, './packageHelpSell/pages/helpSellerFilter/helpSellerFilter.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerFilter/helpSellerFilter.wxml'] = $gwx19_XC_52('./packageHelpSell/pages/helpSellerFilter/helpSellerFilter.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellerFilter/helpSellerFilter';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerFilter/helpSellerFilter.js';
define(
    'packageHelpSell/pages/helpSellerFilter/helpSellerFilter.js',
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

        Object.defineProperty(exports, '__esModule', {
            value: true
        });
        exports.HELPSELL_CHECK_TYPE = void 0;
        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var a = require('../../c');
        function s(e) {
            return t(
                t({}, e),
                {},
                {
                    fmtHelpOrderAmt: i.N.price(e.helpOrderAmt, 100),
                    fmtOperateTime: i.N.formatTime(Math.floor(e.operateTime / 1000), 'YYYY/MM/dd')
                }
            );
        }
        class r extends i.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(t({}, a.aN), e),
                    pageSizeKey: 'page_size',
                    listIdKey: 'last_row_key',
                    useListId: true,
                    pageSize: 20,
                    key: 'userNo',
                    name: 'UnbindModel'
                });
            }
            setListId(e) {
                this.listId = e.lastRowKey || '';
            }
            formatList(e) {
                return (e.deletedHelpSellLogVolist || []).map(s);
            }
        }
        var l = (exports.HELPSELL_CHECK_TYPE = {
            CHECK_ONE: 1,
            CHECK_ALL: 2
        });
        var n = e(e({}, l.CHECK_ONE, '满足任一项所设置条件'), l.CHECK_ALL, '满足每个所设置条件');
        (0, i.f_)({
            behaviors: [i.a],
            pageProperties: a.aO,
            initProperties: {
                model: null
            },
            data: {
                CHECK_RULE_MAP: n,
                operatePanelOptions: Object.keys(n).map((e) => ({
                    key: e,
                    title: n[e]
                })),
                timeSelectorList: [
                    {
                        name: '全部',
                        key: 1
                    },
                    {
                        name: '近1周',
                        key: 2
                    },
                    {
                        name: '近1个月',
                        key: 3
                    },
                    {
                        name: '近3个月',
                        key: 4
                    }
                ],
                viewUnbindHelpSellers: false,
                activeTimeText: '',
                activeTimeIndex: 0,
                helpOrderAmt: '',
                recUserCnt: '',
                helpSellDay: '',
                checkRuleType: -1,
                showOperatePanel: false,
                showTimePanel: false,
                disableHelpSellRec: true,
                hasMore: true,
                loading: false,
                unbindList: [[]],
                unbindMap: {}
            },
            methods: {
                onShow() {
                    this.I2();
                },
                q1(t) {
                    var { path: a, value: s } = (0, i.g)(t);
                    this.s(e({}, a, s));
                },
                IV() {
                    var { activeTimeText: e, timeSelectorList: t } = this;
                    this.$click({
                        page_el_sn: 5214915
                    });
                    var i = t.findIndex((t) => t.name === e);
                    this.s({
                        showTimePanel: true,
                        activeTimeIndex: i >= 0 ? i : 0
                    });
                },
                IW() {
                    var { activeTimeIndex: e, timeSelectorList: t } = this;
                    this.s({
                        activeTimeText: t[e].name,
                        showTimePanel: false
                    });
                },
                IX(e) {
                    var { value: t } = (0, i.g)(e);
                    this.$click({
                        page_el_sn: 5214916
                    });
                    String(t).trim()
                        ? this.s({
                              helpOrderAmt: i.N.price(Math.max(100 * t, 0), 100)
                          })
                        : this.s({
                              helpOrderAmt: ''
                          });
                },
                IY(e) {
                    var { value: t } = (0, i.g)(e);
                    this.$click({
                        page_el_sn: 5214917
                    });
                    String(t).trim()
                        ? ((t = Math.max(parseInt(t) || 0, 0)),
                          this.s({
                              recUserCnt: '' + t
                          }))
                        : this.s({
                              recUserCnt: ''
                          });
                },
                IZ(e) {
                    var { value: t } = (0, i.g)(e);
                    var a = t.trim();
                    var s = {
                        helpSellDay: a
                    };
                    if (a) {
                        s.checkRuleType = l.CHECK_ALL;
                    }
                    this.s(s);
                },
                I0() {
                    var { helpOrderAmt: e, recUserCnt: t, helpSellDay: i } = this;
                    return [i, e, t].filter((e) => '' !== e).length;
                },
                I1() {
                    var { checkRuleType: e, helpSellDay: t } = this;
                    this.$click({
                        page_el_sn: 5214918
                    });
                    if (t) {
                        this.$showToast({
                            title: '设置成为帮卖团长天数后不支持修改'
                        });
                    } else {
                        var i = this.I0();
                        e === l.CHECK_ONE && i < 2
                            ? this.$showToast({
                                  title: '请设置至少2项筛选条件后才可修改规则',
                                  icon: 'none'
                              })
                            : this.s({
                                  showOperatePanel: true
                              });
                    }
                },
                handleOperateChange(e) {
                    var { value: t } = (0, i.g)(e);
                    t = parseInt(t);
                    var a = this.I0();
                    t === l.CHECK_ALL && a < 2
                        ? this.$showToast({
                              title: '此项需设置至少2项筛选条件',
                              icon: 'none'
                          })
                        : this.s({
                              checkRuleType: t
                          });
                },
                handleConfirm() {
                    if (this.validateConditionAndRule()) {
                        this.$click({
                            page_el_sn: 5214919
                        });
                        i.J.trigger(217, this.getSubmitData());
                        (0, i.O)({
                            url: i.L.helpSellerSelection
                        });
                    }
                },
                getModel() {
                    this.model ||
                        (this.model = new r({
                            data: {
                                sortType: 1
                            }
                        }));
                    return this.model;
                },
                I2() {
                    var e = this.getModel();
                    this.s({
                        loading: true
                    });
                    e.getNextPage()
                        .then((e) => {
                            var { abort: t, hasMore: i, list: a = [], pageNumber: s } = e;
                            t ||
                                this.s({
                                    hasMore: i,
                                    loading: false,
                                    unbindList: 1 === s ? [a] : this.unbindList.concat([a])
                                });
                        })
                        .catch(() => {
                            this.s({
                                loading: false,
                                hasMore: false
                            });
                        });
                },
                I3: (0, i._)(function (s) {
                    var that = this;
                    var { userNo: l, index: n, unique: o } = (0, i.g)(s);
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, a.aP),
                                    {},
                                    {
                                        data: {
                                            userNo: l
                                        }
                                    }
                                )
                            )
                            .catch(i.e),
                        function (t) {
                            if (t && t.success) {
                                that.$showToast({
                                    title: '恢复关系成功',
                                    icon: 'none'
                                });
                                var { unbindMap: i } = that;
                                var a = i[o] || [];
                                a.splice(n, 1);
                                that.s(e({}, 'unbindMap.' + o, a));
                            } else {
                                that.$showToast({
                                    title: '恢复关系失败请重试',
                                    icon: 'none'
                                });
                            }
                        }
                    );
                }),
                validateConditionAndRule() {
                    var { checkRuleType: e, helpSellDay: t } = this;
                    var i = this.I0();
                    if (!n[e] || i < 1) {
                        this.$showToast({
                            title: '请设置完整的筛选条件和条件规则',
                            icon: 'none'
                        });
                        return false;
                    }
                    if (e === l.CHECK_ALL && i < 2) {
                        var a = t ? '请完善其他设置条件' : '筛选条件与条件规则不匹配，请修改';
                        this.$showToast({
                            title: a,
                            icon: 'none'
                        });
                        return false;
                    }
                    return true;
                },
                getSubmitData() {
                    var { helpOrderAmt: e, recUserCnt: t, checkRuleType: i, disableHelpSellRec: a, helpSellDay: s, timeSelectorList: r, activeTimeIndex: l } = this;
                    var n = {
                        queryDateInfo: r[l] || {},
                        conditionRule: i,
                        exceptPtk: a
                    };
                    if (parseFloat(e) >= 0) {
                        Object.assign(n, {
                            helpOrderAmt: Math.round(100 * parseFloat(e)),
                            helpOrderAmtCondition: 1
                        });
                    }
                    if (parseInt(t) >= 0) {
                        Object.assign(n, {
                            recUserCnt: parseInt(t),
                            recUserCntCondition: 1
                        });
                    }
                    if (parseInt(s) >= 0) {
                        Object.assign(n, {
                            helpSellDay: parseInt(s),
                            helpSellDayCondition: 2
                        });
                    }
                    return n;
                },
                I4: (0, i._)(function () {
                    var that = this;
                    var { disableHelpSellRec: t } = that;
                    that.s({
                        disableHelpSellRec: !t
                    });
                    return (0, i.D)(function () {
                        if (t) {
                            return (0, i.f)(
                                that.$showModal({
                                    title: '确定要选中为我推荐团长的人吗？',
                                    content: '选中他们会让你的帮卖团长大大减少，可能影响你的销售额进一步增长',
                                    confirmText: '取消选中',
                                    cancelText: '仍要选中'
                                }),
                                function (t) {
                                    if (t && t.confirm) {
                                        that.s({
                                            disableHelpSellRec: true
                                        });
                                    }
                                }
                            );
                        }
                    });
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerFilter/helpSellerFilter.js'
    }
);
require('./packageHelpSell/pages/helpSellerFilter/helpSellerFilter.js');
