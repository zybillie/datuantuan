$gwx8_XC_87 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_87 || [];
        function gz$gwx8_XC_87_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_87_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_87_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_87_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确认']);
                Z([3, 'lt']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_87_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_87_1;
        }
        function gz$gwx8_XC_87_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_87_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_87_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_87_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '导出设置']);
                Z([3, 'c-f']);
                Z([[7], [3, 'inited']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'inited']],
                    [
                        [2, '!'],
                        [[7], [3, 'currentProxyUserNo']]
                    ]
                ]);
                Z([3, 'Ep']);
                Z([[6], [[7], [3, 'tracking']], [3, 'EDIT_BTN']]);
                Z([3, 'zj']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'historyList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([[7], [3, 'showEditDialog']]);
                Z([3, 'Eq']);
                Z([3, 'Eo']);
                Z([[7], [3, 'curPassword']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_87_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_87_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_87 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_87 = true;
        var x = ['./packageCenter/pages/orderExportSetting/b/a.wxml', './packageCenter/pages/orderExportSetting/orderExportSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_87_1();
            var c1PC = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3], [], e, s, gg);
            _(r, c1PC);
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
            var z = gz$gwx8_XC_87_2();
            var l3PC = _n('r');
            _rz(z, l3PC, 'style', 0, e, s, gg);
            var e6PC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(l3PC, e6PC);
            var b7PC = _n('v');
            _rz(z, b7PC, 'class', 2, e, s, gg);
            var o8PC = _v();
            _(b7PC, o8PC);
            if (_oz(z, 3, e, s, gg)) {
                o8PC.wxVkey = 1;
            }
            var x9PC = _v();
            _(b7PC, x9PC);
            if (_oz(z, 4, e, s, gg)) {
                x9PC.wxVkey = 1;
                var o0PC = _mz(z, 'e', ['useNew', -1, 'bindtap', 5, 'log', 1, 'observerClass', 2], [], e, s, gg);
                _(x9PC, o0PC);
            }
            o8PC.wxXCkey = 1;
            x9PC.wxXCkey = 1;
            x9PC.wxXCkey = 3;
            _(l3PC, b7PC);
            var a4PC = _v();
            _(l3PC, a4PC);
            if (_oz(z, 8, e, s, gg)) {
                a4PC.wxVkey = 1;
            }
            var t5PC = _v();
            _(l3PC, t5PC);
            if (_oz(z, 9, e, s, gg)) {
                t5PC.wxVkey = 1;
                var fAQC = _mz(z, 'j_', ['bind:close', 10, 'bind:submitSuccess', 1, 'curPassword', 2], [], e, s, gg);
                _(t5PC, fAQC);
            }
            var cBQC = _n('an');
            _rz(z, cBQC, 'id', 13, e, s, gg);
            _(l3PC, cBQC);
            a4PC.wxXCkey = 1;
            t5PC.wxXCkey = 1;
            t5PC.wxXCkey = 3;
            _(r, l3PC);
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
                g = '$gwx8_XC_87';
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
    $gwx8_XC_87();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/orderExportSetting/b/a.wxml'] = [$gwx8_XC_87, './packageCenter/pages/orderExportSetting/b/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/orderExportSetting/b/a.wxml'] = $gwx8_XC_87('./packageCenter/pages/orderExportSetting/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/orderExportSetting/orderExportSetting.wxml'] = [$gwx8_XC_87, './packageCenter/pages/orderExportSetting/orderExportSetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/orderExportSetting/orderExportSetting.wxml'] = $gwx8_XC_87('./packageCenter/pages/orderExportSetting/orderExportSetting.wxml');
}
__wxRoute = 'packageCenter/pages/orderExportSetting/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/orderExportSetting/b/a.js';
define(
    'packageCenter/pages/orderExportSetting/b/a.js',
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

        var s = require('../../../../@babel/runtime/w');
        var t = require('../../../../c');
        var i = require('../../../c');
        require('../../../../n/bh/a');
        (0, t.p)({
            p: {
                curPassword: [0, '']
            },
            d: {
                password: ''
            },
            submiting: false,
            lifetimes: {
                attached() {
                    var { curPassword: s } = this;
                    if (s) {
                        this.s({
                            password: s
                        });
                    }
                    this.$impr({
                        page_el_sn: i.cf.EDIT_DIALOG_CANCEL_BTN
                    });
                    this.$impr({
                        page_el_sn: i.cf.EDIT_DIALOG_CONFIRM_BTN
                    });
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                cancel() {
                    this.$click({
                        page_el_sn: i.cf.EDIT_DIALOG_CANCEL_BTN
                    });
                    this.close();
                },
                confirm() {
                    var { password: t } = this;
                    this.$click({
                        page_el_sn: i.cf.EDIT_DIALOG_CONFIRM_BTN
                    });
                    if (!t || !i.cg.test(t)) {
                        return this.$showToast({
                            title: '请输入4位数字密码'
                        });
                    }
                    this.submiting ||
                        ((this.submiting = true),
                        this.$baseRequest(
                            s(
                                s({}, i.ch),
                                {},
                                {
                                    data: {
                                        sceneType: i.ci.ORDER_EXPORT,
                                        password: t
                                    }
                                }
                            )
                        )
                            .then((s) => {
                                var t;
                                this.submiting = false;
                                if (null === (t = null == s ? void 0 : s.result) || void 0 === t ? void 0 : t.isSetSuccess) {
                                    this.$showToast({
                                        title: '设置成功'
                                    });
                                    this.t('submitSuccess');
                                    this.close();
                                } else {
                                    this.$showToast({
                                        title: '设置失败，请重试'
                                    });
                                }
                            })
                            .catch(() => {
                                this.submiting = false;
                            }));
                },
                onChange(s) {
                    var { value: i } = (0, t.g)(s);
                    this.s({
                        password: i
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/orderExportSetting/b/a.js'
    }
);
require('./packageCenter/pages/orderExportSetting/b/a.js');
__wxRoute = 'packageCenter/pages/orderExportSetting/orderExportSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/orderExportSetting/orderExportSetting.js';
define(
    'packageCenter/pages/orderExportSetting/orderExportSetting.js',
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

        var r = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var t = require('../../$/az');
        var e = require('../../c');
        (0, i.f_)({
            pageProperties: e.cj,
            withTicket: true,
            data: {
                tracking: e.cf,
                inited: false,
                curPassword: '',
                historyList: [],
                showEditDialog: false,
                currentProxyUserNo: 'currentProxyUserNo'
            },
            initProperties: {
                fromSettingCode: false
            },
            methods: {
                onSignIn: (0, i._)(function () {
                    var that = this;
                    that.Em();
                    return (0, i.f)(that.Eo(), function () {
                        if (that.inited) {
                            that.En();
                            var i = that.$getCurrentProxyUserNo();
                            that.s({
                                currentProxyUserNo: i
                            });
                        }
                    });
                }),
                Em() {
                    var { owner_user_no: r } = this.$query;
                    if (r) {
                        this.$switchUserNo(r);
                        this.fromSettingCode = true;
                    }
                },
                En: (0, i._)(function () {
                    var that = this;
                    return (function () {
                        if (that.fromSettingCode && that.$getCurrentProxyUserNo()) {
                            return (0, i.f)(that.h(), function (i) {
                                if (null == i ? void 0 : i.nickName) {
                                    var e = (0, t.g)(i.nickName, 4).join('');
                                    that.$showModal({
                                        title: '密码需由团长「' + e + (e === i.nickName ? '' : '...') + '」设置',
                                        content: '你是团长的管理员，请联系团长本人设置导出密码',
                                        showCancel: false,
                                        confirmText: '知道了'
                                    });
                                }
                            });
                        }
                    })();
                }),
                Eo() {
                    var that = this;
                    return this.$baseRequest(
                        r(
                            r({}, e.ck),
                            {},
                            {
                                data: {
                                    sceneType: e.ci.ORDER_EXPORT
                                }
                            }
                        )
                    )
                        .then((r) => {
                            var t;
                            var { userPwdDtolist: e = [] } = (null == r ? void 0 : r.result) || {};
                            this.s({
                                inited: true,
                                historyList: e.map((r) => ({
                                    password: r.password || '',
                                    opTimeStr: i.N.formatTime(r.opTime, 'YYYY/MM/dd hh:mm:ss')
                                })),
                                curPassword: (null === (t = null == e ? void 0 : e[0]) || void 0 === t ? void 0 : t.password) || ''
                            });
                        })
                        .catch(
                            (0, i._)(function (r) {
                                var e = false;
                                return (0, i.d)(
                                    function () {
                                        if (35013 === (null == r ? void 0 : r.errorCode)) {
                                            return (0, i.f)((0, i.cP)(1500), function () {
                                                (0, i.bk)({
                                                    url: i.L.index
                                                });
                                                e = true;
                                            });
                                        }
                                    },
                                    function (i) {
                                        if (e) {
                                            return i;
                                        }
                                        if (35014 !== (null == r ? void 0 : r.errorCode)) {
                                            that.s({
                                                inited: true
                                            });
                                        }
                                    }
                                );
                            })
                        );
                },
                Ep() {
                    this.$click({
                        page_el_sn: e.cf.EDIT_BTN
                    });
                    this.s({
                        showEditDialog: true
                    });
                },
                Eq() {
                    this.s({
                        showEditDialog: false
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/orderExportSetting/orderExportSetting.js'
    }
);
require('./packageCenter/pages/orderExportSetting/orderExportSetting.js');
