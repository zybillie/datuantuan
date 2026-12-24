$gwx19_XC_62 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_62 || [];
        function gz$gwx19_XC_62_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_62_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_62_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_62_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖团长筛选']);
                Z([3, 'be5']);
                Z([3, 'ctr']);
                Z([[7], [3, 'timeRangeText']]);
                Z([[6], [[7], [3, 'ruleTextList']], [3, 'length']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasMore']],
                    [[6], [[7], [3, 'filterHelpSellerList']], [3, 'length']]
                ]);
                Z([3, 'loadFilterHelpSellerList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'filterHelpSellerList']]);
                Z([3, 'userNo']);
                Z([3, 'handleSelect']);
                Z([3, 'mk']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'selected']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'g3']);
                Z([1, false]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'filterHelpSellerList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无数据']);
                Z([3, '162']);
                Z([3, 'dt1']);
                Z([3, 'ha']);
                Z([3, 'handleSelectAll']);
                Z([3, 'ax2']);
                Z([[7], [3, 'selectAll']]);
                Z([3, 'handleUnbindHelpSell']);
                Z([3, 'lm']);
                Z([[6], [[7], [3, 'selectedList']], [3, 'length']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_62_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_62_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_62 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_62 = true;
        var x = ['./packageHelpSell/pages/helpSellerSelection/helpSellerSelection.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_62_1();
            var cGWB = _n('r');
            _rz(z, cGWB, 'style', 0, e, s, gg);
            var lIWB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cGWB, lIWB);
            var aJWB = _n('v');
            _rz(z, aJWB, 'class', 2, e, s, gg);
            var eLWB = _n('v');
            _rz(z, eLWB, 'class', 3, e, s, gg);
            var bMWB = _v();
            _(eLWB, bMWB);
            if (_oz(z, 4, e, s, gg)) {
                bMWB.wxVkey = 1;
            }
            var oNWB = _v();
            _(eLWB, oNWB);
            if (_oz(z, 5, e, s, gg)) {
                oNWB.wxVkey = 1;
            }
            bMWB.wxXCkey = 1;
            oNWB.wxXCkey = 1;
            _(aJWB, eLWB);
            var tKWB = _v();
            _(aJWB, tKWB);
            if (_oz(z, 6, e, s, gg)) {
                tKWB.wxVkey = 1;
                var xOWB = _mz(z, 's', ['bindloadMore', 7, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oPWB = _v();
                _(xOWB, oPWB);
                var fQWB = function (hSWB, cRWB, oTWB, gg) {
                    var oVWB = _mz(z, 'v', ['bind:tap', 14, 'class', 1, 'data-index', 2], [], hSWB, cRWB, gg);
                    var lWWB = _n('m');
                    _rz(z, lWWB, 'select', 17, hSWB, cRWB, gg);
                    _(oVWB, lWWB);
                    var aXWB = _mz(z, 'a', ['src', 18, 'vClass', 1, 'webp', 2], [], hSWB, cRWB, gg);
                    _(oVWB, aXWB);
                    _(oTWB, oVWB);
                    return oTWB;
                };
                oPWB.wxXCkey = 4;
                _2z(z, 12, fQWB, e, s, gg, oPWB, 'item', 'index', 'userNo');
                _(tKWB, xOWB);
            }
            tKWB.wxXCkey = 1;
            tKWB.wxXCkey = 3;
            _(cGWB, aJWB);
            var oHWB = _v();
            _(cGWB, oHWB);
            if (_oz(z, 21, e, s, gg)) {
                oHWB.wxVkey = 1;
                var tYWB = _n('bw');
                _rz(z, tYWB, 'hintText', 22, e, s, gg);
                _(oHWB, tYWB);
            }
            var eZWB = _n('t');
            _rz(z, eZWB, 'deltaHeight', 23, e, s, gg);
            _(cGWB, eZWB);
            var b1WB = _n('v');
            _rz(z, b1WB, 'class', 24, e, s, gg);
            var o2WB = _n('v');
            _rz(z, o2WB, 'class', 25, e, s, gg);
            var x3WB = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
            var o4WB = _n('m');
            _rz(z, o4WB, 'select', 28, e, s, gg);
            _(x3WB, o4WB);
            _(o2WB, x3WB);
            var f5WB = _mz(z, 'v', ['bindtap', 29, 'class', 1], [], e, s, gg);
            var c6WB = _v();
            _(f5WB, c6WB);
            if (_oz(z, 31, e, s, gg)) {
                c6WB.wxVkey = 1;
            }
            c6WB.wxXCkey = 1;
            _(o2WB, f5WB);
            _(b1WB, o2WB);
            var h7WB = _n('t');
            _(b1WB, h7WB);
            _(cGWB, b1WB);
            var o8WB = _n('an');
            _rz(z, o8WB, 'id', 32, e, s, gg);
            _(cGWB, o8WB);
            oHWB.wxXCkey = 1;
            oHWB.wxXCkey = 3;
            _(r, cGWB);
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
                g = '$gwx19_XC_62';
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
    $gwx19_XC_62();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerSelection/helpSellerSelection.wxml'] = [$gwx19_XC_62, './packageHelpSell/pages/helpSellerSelection/helpSellerSelection.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerSelection/helpSellerSelection.wxml'] = $gwx19_XC_62('./packageHelpSell/pages/helpSellerSelection/helpSellerSelection.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellerSelection/helpSellerSelection';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerSelection/helpSellerSelection.js';
define(
    'packageHelpSell/pages/helpSellerSelection/helpSellerSelection.js',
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
        var l = require('../../../c');
        var i = require('../../$/a5');
        var s = require('../../c');
        class r extends l.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(t({}, s.be), e),
                    useListId: true,
                    pageSize: 50,
                    key: 'userNo',
                    name: 'FilterHelpSellerList'
                });
            }
            formatList(e) {
                return ((null == e ? void 0 : e.helpSellConditionVolist) || []).map((e) =>
                    t(
                        t({}, e),
                        {},
                        {
                            fmtHelpOrderAmt: l.N.price(e.helpOrderAmt, 100),
                            selected: false
                        }
                    )
                );
            }
        }
        (0, i.p)({
            pageProperties: s.bd,
            helpSellerListModel: null,
            data: {
                timeRangeText: '',
                ruleTextList: [],
                conditionText: '',
                filterHelpSellerList: [],
                hasMore: true,
                loading: false,
                selectedList: [],
                selectAll: false,
                showLeftShadow: false
            },
            onLoad() {
                var that = this;
                l.J.listen(217, function (t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var {
                        queryDateInfo: i = {},
                        helpOrderAmt: s,
                        helpOrderAmtCondition: r,
                        recUserCnt: a,
                        recUserCntCondition: o,
                        conditionRule: n,
                        helpSellDay: d,
                        helpSellDayCondition: h
                    } = t;
                    var c = [];
                    if (parseFloat(s) >= 0) {
                        c.push('帮卖金额' + (1 === r ? '小于' : '大于') + '等于' + l.N.price(s, 100) + '元');
                    }
                    if (parseInt(a) >= 0) {
                        c.push('推荐团长数' + (1 === o ? '小于' : '大于') + '等于' + a + '位');
                    }
                    if (parseInt(d) >= 0) {
                        c.push('成为帮卖团长天数' + (1 === h ? '小于' : '大于') + '等于' + d + '天');
                    }
                    that.setData({
                        timeRangeText: i.name,
                        ruleTextList: c,
                        conditionText: '满足' + (1 === n ? '任一项' : '每个') + '所设置条件'
                    });
                    that.getModel().reset();
                    that.getModel().updateRequestParams({
                        data: {
                            helpOrderAmt: s,
                            helpOrderAmtCondition: r,
                            recUserCnt: a,
                            recUserCntCondition: o,
                            conditionRule: n,
                            helpSellDay: d,
                            helpSellDayCondition: h,
                            queryDateType: i.key,
                            useScrollQuery: true
                        }
                    });
                    that.loadFilterHelpSellerList();
                });
            },
            onUnload() {
                l.J.cancel(217);
            },
            handleSelect(t) {
                var { index: i } = (0, l.g)(t);
                var { selectedList: s, filterHelpSellerList: r } = this;
                var { selected: a, userNo: o } = r[i];
                if (a) {
                    var n = s.findIndex((e) => e === o);
                    if (n >= 0) {
                        s.splice(n, 1);
                    }
                } else {
                    s.push(o);
                }
                this.setData(e(e({}, 'filterHelpSellerList[' + i + '].selected', !a), 'selectedList', s));
            },
            handleSelectAll() {
                var { selectAll: e, filterHelpSellerList: t, selectedList: l } = this;
                if (!e && t.length > 50) {
                    this.$showToast({
                        title: '最多一次可解除50位团长的帮卖关系',
                        icon: 'none'
                    });
                    var i = 50 - l.length;
                    if (i <= 0) {
                        return;
                    }
                    for (var s = 0, r = t.length; i && s < r; s++) {
                        t[s].selected || ((t[s].selected = true), i--);
                    }
                } else {
                    t.forEach((t) => (t.selected = !e));
                }
                this.setData({
                    selectAll: !e,
                    selectedList: e ? [] : t.filter((e) => e.selected).map((e) => e.userNo),
                    filterHelpSellerList: t
                });
            },
            handleUnbindHelpSell: (0, l._)(function () {
                var that = this;
                var { selectedList: i } = that;
                if (i.length) {
                    if (!(i.length > 50)) {
                        return (0, l.f)(
                            that.$showModal({
                                content: '确定解除帮卖关系？'
                            }),
                            function (r) {
                                return (0, l.D)(function () {
                                    if (r.confirm) {
                                        that.$showLoading({
                                            title: '解除帮卖关系中...'
                                        });
                                        return (0, l.f)(
                                            that
                                                .$baseRequest(
                                                    t(
                                                        t({}, s.bf),
                                                        {},
                                                        {
                                                            data: {
                                                                userNoList: i
                                                            }
                                                        }
                                                    )
                                                )
                                                .catch(l.e),
                                            function (t) {
                                                (t && t.success) || that.$hideLoading();
                                                return (0, l.f)((0, l.cP)(3000), function () {
                                                    that.getModel().reset();
                                                    that.loadFilterHelpSellerList();
                                                    that.$hideLoading();
                                                    that.$showToast({
                                                        title: '帮卖关系解除成功'
                                                    });
                                                    that.setData({
                                                        selectedList: [],
                                                        selectAll: false
                                                    });
                                                });
                                            }
                                        );
                                    }
                                });
                            }
                        );
                    }
                    that.$showToast({
                        title: '最多一次可解除50位团长的帮卖关系',
                        icon: 'none'
                    });
                } else {
                    that.$showToast({
                        title: '请先选择团长',
                        icon: 'none'
                    });
                }
            }),
            getModel() {
                this.helpSellerListModel || (this.helpSellerListModel = new r());
                return this.helpSellerListModel;
            },
            loadFilterHelpSellerList() {
                var e = this.getModel();
                this.setData({
                    loading: true
                });
                return e
                    .getNextPage()
                    .then((e) => {
                        var { list: t = [], pageNumber: l, abort: i, hasMore: s } = e;
                        if (!i) {
                            var r = t.filter((e) => e.isHelpSellNow);
                            this.setData({
                                hasMore: s,
                                loading: false,
                                filterHelpSellerList: 1 === l ? r : this.filterHelpSellerList.concat(r)
                            });
                        }
                    })
                    .catch(() => {
                        this.setData({
                            loading: false,
                            hasMore: false
                        });
                    });
            },
            handleScroll(e) {
                var { scrollLeft: t } = e.detail;
                var { showLeftShadow: l } = this;
                t > 5 && !l
                    ? this.setData({
                          showLeftShadow: true
                      })
                    : t < 5 &&
                      l &&
                      this.setData({
                          showLeftShadow: false
                      });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerSelection/helpSellerSelection.js'
    }
);
require('./packageHelpSell/pages/helpSellerSelection/helpSellerSelection.js');
