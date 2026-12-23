$gwx19_XC_48 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_48 || [];
        function gz$gwx19_XC_48_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_48_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_48_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_48_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '管理帮卖团长']);
                Z([[7], [3, 'ready']]);
                Z([3, 'handleListChange']);
                Z([3, 'ek3']);
                Z([[7], [3, 'showFilterSelector']]);
                Z([3, 'list-content']);
                Z([[7], [3, 'selectMap']]);
                Z([[7], [3, 'helpActiveTab']]);
                Z([[7], [3, 'tracking']]);
                Z([3, 'ha']);
                Z([3, 'eo8']);
                Z([3, 'handleSelectAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'allSelected']]);
                Z([[7], [3, 'showEntry']]);
                Z([3, 'delete-dialog']);
                Z([3, 'b5l']);
                Z([[7], [3, 'isOneLine']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'selectList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'ett']);
                Z([3, 'ets']);
                Z([[6], [[6], [[7], [3, 'selectList']], [1, 0]], [3, 'avatar']]);
                Z([[7], [3, 'selectList']]);
                Z([3, 'userNo']);
                Z([3, 'etw']);
                Z([3, 'etv']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_48_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_48_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_48 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_48 = true;
        var x = ['./packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_48_1();
            var lEMB = _n('r');
            _rz(z, lEMB, 'style', 0, e, s, gg);
            var tGMB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lEMB, tGMB);
            var aFMB = _v();
            _(lEMB, aFMB);
            if (_oz(z, 2, e, s, gg)) {
                aFMB.wxVkey = 1;
                var eHMB = _mz(
                    z,
                    'og',
                    ['useCheckBox', -1, 'bind:onListChange', 3, 'class', 1, 'filterSelector', 2, 'id', 3, 'selectMap', 4, 'sortType', 5, 'tracking', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(aFMB, eHMB);
            }
            var bIMB = _n('v');
            _rz(z, bIMB, 'class', 10, e, s, gg);
            var oJMB = _n('v');
            _rz(z, oJMB, 'class', 11, e, s, gg);
            var oLMB = _mz(z, 'v', ['bindtap', 12, 'class', 1], [], e, s, gg);
            var fMMB = _n('m');
            _rz(z, fMMB, 'select', 14, e, s, gg);
            _(oLMB, fMMB);
            _(oJMB, oLMB);
            var xKMB = _v();
            _(oJMB, xKMB);
            if (_oz(z, 15, e, s, gg)) {
                xKMB.wxVkey = 1;
            }
            xKMB.wxXCkey = 1;
            _(bIMB, oJMB);
            var cNMB = _n('t');
            _(bIMB, cNMB);
            _(lEMB, bIMB);
            var hOMB = _n('t');
            _(lEMB, hOMB);
            var oPMB = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'id', 16], [], e, s, gg);
            var cQMB = _n('v');
            _rz(z, cQMB, 'class', 17, e, s, gg);
            var oRMB = _v();
            _(cQMB, oRMB);
            if (_oz(z, 18, e, s, gg)) {
                oRMB.wxVkey = 1;
            }
            var lSMB = _v();
            _(cQMB, lSMB);
            if (_oz(z, 19, e, s, gg)) {
                lSMB.wxVkey = 1;
                var aTMB = _n('j');
                _rz(z, aTMB, 'externalClass', 20, e, s, gg);
                var tUMB = _mz(z, 'g', ['externalClass', 21, 'src', 1], [], e, s, gg);
                _(aTMB, tUMB);
                _(lSMB, aTMB);
            } else {
                lSMB.wxVkey = 2;
                var eVMB = _v();
                _(lSMB, eVMB);
                var bWMB = function (xYMB, oXMB, oZMB, gg) {
                    var c2MB = _n('j');
                    _rz(z, c2MB, 'externalClass', 25, xYMB, oXMB, gg);
                    var h3MB = _mz(z, 'g', ['externalClass', 26, 'src', 1], [], xYMB, oXMB, gg);
                    _(c2MB, h3MB);
                    _(oZMB, c2MB);
                    return oZMB;
                };
                eVMB.wxXCkey = 4;
                _2z(z, 23, bWMB, e, s, gg, eVMB, 'item', 'index', 'userNo');
            }
            oRMB.wxXCkey = 1;
            lSMB.wxXCkey = 1;
            lSMB.wxXCkey = 3;
            lSMB.wxXCkey = 3;
            _(oPMB, cQMB);
            _(lEMB, oPMB);
            var o4MB = _n('an');
            _rz(z, o4MB, 'id', 28, e, s, gg);
            _(lEMB, o4MB);
            aFMB.wxXCkey = 1;
            aFMB.wxXCkey = 3;
            _(r, lEMB);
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
                g = '$gwx19_XC_48';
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
    $gwx19_XC_48();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.wxml'] = [
        $gwx19_XC_48,
        './packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.wxml'] = $gwx19_XC_48(
        './packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.js';
define(
    'packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.js',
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

        var e = require('../../../c');
        var t = require('../../$/a5');
        var s = require('../../c');
        (0, t.p)({
            pageProperties: s.az,
            data: {
                allSelected: false,
                selectMap: {},
                selectList: [],
                tracking: {
                    search: 5280722,
                    amountFilter: 5280724,
                    memberFilter: 5280725,
                    openTimeFilter: 5280726,
                    viewTimeFilter: 5280727,
                    rangeFilter: 5280723
                },
                restChance: 0,
                ready: false,
                isOneLine: true,
                allRecUserCnt: '',
                allHelpSellAmountYuan: ''
            },
            userNoList: [],
            onLoad() {
                this.$eventChannel.once(47, (e) => {
                    var { helpActiveTab: t, showFilterSelector: s } = e;
                    this.setData({
                        ready: true,
                        helpActiveTab: t,
                        showFilterSelector: s
                    });
                });
                this.$baseRequest({
                    url: '/api/ktt_chat/message/batch_chance/get',
                    $e: true,
                    $c: true,
                    data: {
                        scene: 1003
                    }
                }).then((e) => {
                    var {
                        result: { showEntry: t, restChance: s }
                    } = e;
                    this.setData({
                        showEntry: t,
                        restChance: s
                    });
                });
            },
            getListContent() {
                this.listContent || (this.listContent = this.zpSelectComponent('#list-content'));
                return this.listContent;
            },
            handleListChange(t) {
                var { userNoList: s, isReset: i } = (0, e.g)(t);
                this.userNoList = s;
                if (i) {
                    this.setData({
                        selectMap: {}
                    });
                }
            },
            handleSelectAll() {
                var { userNoList: e } = this;
                var { allSelected: t } = this;
                this.$click({
                    page_el_sn: 5280729
                });
                if (e.length) {
                    var s = !t;
                    this.setData({
                        allSelected: s,
                        selectMap: e.slice(0, 50).reduce((e, t) => ((e[t] = s), e), {})
                    });
                }
            },
            handleDelete: (0, e._)(function () {
                var that = this;
                var s = that.getListContent();
                that.$click({
                    page_el_sn: 5280730
                });
                return (function () {
                    if (s) {
                        var i = s.getSelectList();
                        if (!i.length) {
                            return that.$showToast({
                                title: '请至少选择一个团长'
                            });
                        }
                        var a = 0;
                        var l = 0;
                        i.forEach((e) => {
                            var { helpSellAmount: t = 0, recUserCnt: s = 0 } = e;
                            l += t;
                            a += s;
                        });
                        var n = e.N.price(l, 100);
                        that.setData({
                            selectList: i,
                            allRecUserCnt: a,
                            allHelpSellAmountYuan: n,
                            isOneLine: (0, e.ei)(n, 24) <= 72 && (0, e.ei)(String(a), 24) <= 72
                        });
                        return (0, e.f)(
                            that.$showModal({
                                title: '确认与' + i.length + '位团长解除帮卖关系？',
                                cancelText: '再想想',
                                confirmText: '确认解除',
                                id: 'delete-dialog'
                            }),
                            function (a) {
                                return (0, e.D)(function () {
                                    if (a.confirm) {
                                        that.$showLoading({
                                            title: '解除帮卖关系中...'
                                        });
                                        return (0, e.f)(
                                            that
                                                .$baseRequest({
                                                    url: '/api/ktt_gateway/help_sell/batch_delete_help_sell',
                                                    $c: true,
                                                    data: {
                                                        user_no_list: i.map((e) => e.userNo)
                                                    }
                                                })
                                                .then(
                                                    (0, e._)(function () {
                                                        return (0, e.f)((0, e.cP)(3000), function () {
                                                            return (0, e.f)(s.query(), function () {
                                                                that.setData({
                                                                    selectMap: {},
                                                                    allSelected: false
                                                                });
                                                            });
                                                        });
                                                    })
                                                )
                                                .catch(e.e),
                                            function () {
                                                that.$hideLoading();
                                            }
                                        );
                                    }
                                });
                            }
                        );
                    }
                })();
            }),
            handleMessage() {
                var { restChance: t } = this;
                this.$click({
                    page_el_sn: 5280731
                });
                if (!t) {
                    return this.$showToast({
                        title: '今日推送消息已用完'
                    });
                }
                var s = this.getListContent();
                if (s) {
                    var i = s.getSelectList();
                    if (!i.length) {
                        return this.$showToast({
                            title: '请至少选择一个团长'
                        });
                    }
                    this.$eventChannel.emitPromise(24, {
                        list: i
                    });
                    (0, e.O)({
                        url: e.L.helpSellerMessage
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.js'
    }
);
require('./packageHelpSell/pages/helpSellerBatchManager/helpSellerBatchManager.js');
