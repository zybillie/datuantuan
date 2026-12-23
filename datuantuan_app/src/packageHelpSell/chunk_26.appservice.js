$gwx19_XC_19 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_19 || [];
        function gz$gwx19_XC_19_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_19_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_19_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_19_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '创建批量自动帮卖计划']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [1, 1]
                ]);
                Z([3, 'em6']);
                Z([3, 'wx/b44b']);
                Z([3, 'biw']);
                Z([1, false]);
                Z([[7], [3, 'showClose']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [1, 0]
                ]);
                Z(z[3]);
                Z([3, 'wx/f3d7']);
                Z([3, 'ej']);
                Z(z[6]);
                Z(z[7]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[7], [3, 'status']],
                        [
                            [2, '-'],
                            [1, 1]
                        ]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[7], [3, 'todayMaxNum']],
                            [[7], [3, 'yesterdayNum']]
                        ],
                        [[7], [3, 'todayNum']]
                    ]
                ]);
                Z([3, 'em2']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'status']],
                    [
                        [2, '-'],
                        [1, 1]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [
                            [2, '-'],
                            [1, 1]
                        ]
                    ],
                    [[7], [3, 'showClose']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [
                        [2, '-'],
                        [1, 1]
                    ]
                ]);
                Z([3, 'setDataBooleanChange']);
                Z([
                    [2, '!'],
                    [[7], [3, 'timeRange']]
                ]);
                Z([3, '8439309']);
                Z([3, '请先选择持续日期']);
                Z([3, 'showConfirmDialog']);
                Z(z[20]);
                Z([3, '开启批量自动帮卖']);
                Z(z[8]);
                Z([3, 'HH']);
                Z([3, '重新设置批量自动帮卖']);
                Z(z[7]);
                Z([3, 'HF']);
                Z([3, 'HD']);
                Z([3, '取消批量自动帮卖']);
                Z([3, '修改自动帮卖时间']);
                Z([3, 'cancel-confirm']);
                Z(z[19]);
                Z([3, 'showTimePicker']);
                Z([[7], [3, 'showTimePicker']]);
                Z([3, '选择持续日期']);
                Z([3, 'em3']);
                Z([3, 'body']);
                Z(z[19]);
                Z([3, 's_']);
                Z([3, 'timePickerInfo.renewal']);
                Z([[6], [[7], [3, 'timePickerInfo']], [3, 'renewal']]);
                Z([3, 'HE']);
                Z([3, '确定']);
                Z([[7], [3, 'showConfirmDialog']]);
                Z(z[19]);
                Z(z[6]);
                Z([3, 'inner']);
                Z(z[23]);
                Z(z[19]);
                Z([3, 'by-']);
                Z([3, 'isAccept']);
                Z([[7], [3, 'isAccept']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_19_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_19_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_19 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_19 = true;
        var x = ['./packageHelpSell/pages/autoBatchPlan/autoBatchPlan.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_19_1();
            var o4V = _n('r');
            _rz(z, o4V, 'style', 0, e, s, gg);
            var h9V = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o4V, h9V);
            var x5V = _v();
            _(o4V, x5V);
            if (_oz(z, 2, e, s, gg)) {
                x5V.wxVkey = 1;
                var o0V = _n('v');
                _rz(z, o0V, 'class', 3, e, s, gg);
                var oBW = _mz(z, 'a', ['src', 4, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(o0V, oBW);
                var cAW = _v();
                _(o0V, cAW);
                if (_oz(z, 7, e, s, gg)) {
                    cAW.wxVkey = 1;
                }
                cAW.wxXCkey = 1;
                _(x5V, o0V);
            } else if (_oz(z, 8, e, s, gg)) {
                x5V.wxVkey = 2;
                var lCW = _n('v');
                _rz(z, lCW, 'class', 9, e, s, gg);
                var tEW = _mz(z, 'a', ['src', 10, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(lCW, tEW);
                var aDW = _v();
                _(lCW, aDW);
                if (_oz(z, 13, e, s, gg)) {
                    aDW.wxVkey = 1;
                }
                aDW.wxXCkey = 1;
                _(x5V, lCW);
            }
            var o6V = _v();
            _(o4V, o6V);
            if (_oz(z, 14, e, s, gg)) {
                o6V.wxVkey = 1;
            }
            var eFW = _n('v');
            _rz(z, eFW, 'class', 15, e, s, gg);
            var bGW = _v();
            _(eFW, bGW);
            if (_oz(z, 16, e, s, gg)) {
                bGW.wxVkey = 1;
            }
            var oHW = _v();
            _(eFW, oHW);
            if (_oz(z, 17, e, s, gg)) {
                oHW.wxVkey = 1;
            }
            bGW.wxXCkey = 1;
            oHW.wxXCkey = 1;
            _(o4V, eFW);
            var f7V = _v();
            _(o4V, f7V);
            if (_oz(z, 18, e, s, gg)) {
                f7V.wxVkey = 1;
                var xIW = _mz(z, 'hw', ['bind:confirm', 19, 'data-disable', 1, 'data-log', 2, 'data-msg', 3, 'data-path', 4, 'okDisable', 5, 'okText', 6], [], e, s, gg);
                _(f7V, xIW);
            } else if (_oz(z, 26, e, s, gg)) {
                f7V.wxVkey = 2;
                var oJW = _mz(z, 'hw', ['bind:confirm', 27, 'okText', 1], [], e, s, gg);
                _(f7V, oJW);
            } else if (_oz(z, 29, e, s, gg)) {
                f7V.wxVkey = 3;
                var fKW = _mz(z, 'hw', ['bind:cancel', 30, 'bind:confirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
                _(f7V, fKW);
            }
            var cLW = _mz(z, 'p', ['bind:close', 35, 'data-path', 1, 'show', 2, 'title', 3], [], e, s, gg);
            var hMW = _mz(z, 'v', ['class', 39, 'slot', 1], [], e, s, gg);
            var oNW = _mz(z, 'v', ['bindtap', 41, 'class', 1, 'data-path', 2], [], e, s, gg);
            var cOW = _n('m');
            _rz(z, cOW, 'select', 44, e, s, gg);
            _(oNW, cOW);
            _(hMW, oNW);
            var oPW = _mz(z, 'hw', ['bind:confirm', 45, 'okText', 1], [], e, s, gg);
            _(hMW, oPW);
            _(cLW, hMW);
            _(o4V, cLW);
            var c8V = _v();
            _(o4V, c8V);
            if (_oz(z, 47, e, s, gg)) {
                c8V.wxVkey = 1;
                var lQW = _mz(z, 'c', ['bind:close', 48, 'canBgClose', 1, 'closeType', 2, 'data-path', 3], [], e, s, gg);
                var aRW = _mz(z, 'v', ['bindtap', 52, 'class', 1, 'data-path', 2], [], e, s, gg);
                var tSW = _n('m');
                _rz(z, tSW, 'select', 55, e, s, gg);
                _(aRW, tSW);
                _(lQW, aRW);
                _(c8V, lQW);
            }
            var eTW = _n('an');
            _rz(z, eTW, 'id', 56, e, s, gg);
            _(o4V, eTW);
            x5V.wxXCkey = 1;
            x5V.wxXCkey = 3;
            x5V.wxXCkey = 3;
            o6V.wxXCkey = 1;
            f7V.wxXCkey = 1;
            f7V.wxXCkey = 3;
            f7V.wxXCkey = 3;
            f7V.wxXCkey = 3;
            c8V.wxXCkey = 1;
            c8V.wxXCkey = 3;
            _(r, o4V);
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
                g = '$gwx19_XC_19';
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
    $gwx19_XC_19();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/autoBatchPlan/autoBatchPlan.wxml'] = [$gwx19_XC_19, './packageHelpSell/pages/autoBatchPlan/autoBatchPlan.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/autoBatchPlan/autoBatchPlan.wxml'] = $gwx19_XC_19('./packageHelpSell/pages/autoBatchPlan/autoBatchPlan.wxml');
}
__wxRoute = 'packageHelpSell/pages/autoBatchPlan/autoBatchPlan';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/autoBatchPlan/autoBatchPlan.js';
define(
    'packageHelpSell/pages/autoBatchPlan/autoBatchPlan.js',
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
        var t = require('../../c');
        require('../../../n/bh/a');
        var a = {
            3: '3个月',
            6: '半年',
            12: '一年'
        };
        (0, e.f_)({
            pageProperties: t.A,
            behaviors: [e.a],
            initProperties: {},
            data: {
                id: 0,
                todayMaxNum: '',
                todayNum: '',
                yesterdayNum: '',
                status: -1,
                renewal: true,
                duration: 6,
                timeRange: '',
                showTimePicker: false,
                auto: true,
                showClose: false,
                timePickerInfo: {
                    duration: 6,
                    renewal: true
                }
            },
            methods: {
                onSign() {
                    var { close: e } = this.$query;
                    if (e) {
                        this.s({
                            showClose: true
                        });
                    }
                    this.queryInfo();
                },
                queryInfo() {
                    this.$baseRequest({
                        url: '/api/ktt_gameplay/star_leader/help_sell/auto/info/query',
                        $c: true
                    }).then((e) => {
                        var {
                            result: { id: t = 0, todayMaxNum: i = 0, todayNum: s = 0, yesterdayNum: r = 0, status: n = -1, renewal: o = true, duration: d = 6, timeRange: u = '' }
                        } = e;
                        this.s({
                            id: t,
                            todayMaxNum: i,
                            todayNum: s,
                            yesterdayNum: r,
                            status: n,
                            renewal: o,
                            duration: d,
                            timeRange: u ? (a[d] || d + '个月') + '(' + u + ')' : ''
                        });
                    });
                },
                HD(t) {
                    var { type: a } = (0, e.g)(t);
                    var { duration: i, renewal: s } = this;
                    this.standardLogClick(t);
                    this.s({
                        showTimePicker: true,
                        timePickerInfo: {
                            duration: i,
                            renewal: 'open' !== a || s
                        }
                    });
                },
                handleChangeTime(t) {
                    var { index: a } = (0, e.g)(t);
                    if (void 0 !== a) {
                        this.s({
                            'timePickerInfo.duration': parseInt(a, 10)
                        });
                    }
                },
                HE() {
                    var {
                        timePickerInfo: { renewal: t, duration: a },
                        id: i,
                        status: s
                    } = this;
                    var r = new Date();
                    var n = +r;
                    var o = 86400000;
                    var d = new Date(r.setMonth(r.getMonth() + a) - o);
                    if (d.getDate() - r.getDate() < -1) {
                        d = new Date(+d - d.getDate() * o);
                    }
                    this.s({
                        showTimePicker: false,
                        duration: a,
                        renewal: t,
                        timeRange:
                            {
                                3: '3个月',
                                6: '半年',
                                12: '一年'
                            }[a] +
                            '(' +
                            e.N.formatTime(n, 'YYYY/MM/dd') +
                            '-' +
                            e.N.formatTime(+d, 'YYYY/MM/dd') +
                            ')'
                    });
                    if (i && -1 !== s) {
                        this._HG(i).then(() => {
                            this.$showToast({
                                title: '修改成功'
                            });
                        });
                    }
                },
                disableMessage(t) {
                    var { message: a } = (0, e.g)(t);
                    this.$showToast({
                        title: a
                    });
                },
                HF: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that.$showModal({
                            title: '确定取消批量自动帮卖吗？',
                            content: '取消后将不会为你自动帮卖明星团-昨日上新团，考虑清楚哦',
                            cancelText: '暂不取消'
                        }),
                        function (e) {
                            if (e.confirm) {
                                that._HG(that.id, 0).then(() => {
                                    that.$showToast({
                                        title: '取消成功'
                                    });
                                });
                            }
                        }
                    );
                }),
                handleOpen(e) {
                    this.standardLogClick(e);
                    this._HG().then(() => {
                        this.$showToast({
                            title: '你已成功开启批量自动帮卖～'
                        });
                        this.queryInfo();
                    });
                },
                _HG(t, a) {
                    if (void 0 === a) {
                        a = 1;
                    }
                    var { duration: i, renewal: s } = this;
                    return this.$baseRequest({
                        url: '/api/ktt_gameplay/star_leader/help_sell/auto/info/set',
                        $s: true,
                        data: (0, e.r)({
                            duration: i,
                            renewal: s,
                            id: t,
                            status: a
                        })
                    }).then((e) => {
                        var {
                            result: { duration: t, timeRange: a, renewal: i, status: s, id: r }
                        } = e;
                        this.s({
                            duration: t,
                            timeRange: a,
                            renewal: i,
                            status: s,
                            showConfirmDialog: false,
                            id: r
                        });
                    });
                },
                HH() {
                    this.s({
                        status: -1,
                        timeRange: ''
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/autoBatchPlan/autoBatchPlan.js'
    }
);
require('./packageHelpSell/pages/autoBatchPlan/autoBatchPlan.js');
