$gwx19_XC_28 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_28 || [];
        function gz$gwx19_XC_28_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖团长审核']);
                Z([3, 'be5']);
                Z([[7], [3, 'auditSwitch']]);
                Z([[7], [3, 'allowApplyHelpSellEnable']]);
                Z([[7], [3, 'helpSellSill']]);
                Z([3, 'dyl']);
                Z([[7], [3, 'autoAuditEnable']]);
                Z([3, 'c6v']);
                Z([[7], [3, 'fansCntMin']]);
                Z([[7], [3, 'orderCntMin']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_28 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_28 = true;
        var x = ['./packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml', '../../g/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_28_1();
            var l54 = _n('r');
            _rz(z, l54, 'style', 0, e, s, gg);
            var a64 = e_[x[0]].j;
            var t74 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(l54, t74);
            var e84 = _n('v');
            _rz(z, e84, 'class', 2, e, s, gg);
            var b94 = _v();
            _(e84, b94);
            if (_oz(z, 3, e, s, gg)) {
                b94.wxVkey = 1;
            }
            var o04 = _v();
            _(e84, o04);
            if (_oz(z, 4, e, s, gg)) {
                o04.wxVkey = 1;
                var xA5 = _v();
                _(o04, xA5);
                if (_oz(z, 5, e, s, gg)) {
                    xA5.wxVkey = 1;
                    var oB5 = _n('v');
                    _rz(z, oB5, 'class', 6, e, s, gg);
                    var fC5 = _v();
                    _(oB5, fC5);
                    if (_oz(z, 7, e, s, gg)) {
                        fC5.wxVkey = 1;
                        var cD5 = _n('v');
                        _rz(z, cD5, 'class', 8, e, s, gg);
                        var hE5 = _v();
                        _(cD5, hE5);
                        if (_oz(z, 9, e, s, gg)) {
                            hE5.wxVkey = 1;
                        }
                        var oF5 = _v();
                        _(cD5, oF5);
                        if (_oz(z, 10, e, s, gg)) {
                            oF5.wxVkey = 1;
                        }
                        hE5.wxXCkey = 1;
                        oF5.wxXCkey = 1;
                        _(fC5, cD5);
                    } else {
                        fC5.wxVkey = 2;
                    }
                    fC5.wxXCkey = 1;
                    _(xA5, oB5);
                }
                xA5.wxXCkey = 1;
            }
            b94.wxXCkey = 1;
            o04.wxXCkey = 1;
            _(l54, e84);
            _ic(x[1], e_, x[0], e, s, l54, gg);
            var cG5 = _n('an');
            _rz(z, cG5, 'id', 11, e, s, gg);
            _(l54, cG5);
            a64.pop();
            _(r, l54);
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
                g = '$gwx19_XC_28';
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
    $gwx19_XC_28();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml'] = [$gwx19_XC_28, './packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml'] = $gwx19_XC_28('./packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.js';
define(
    'packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.js',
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
        var t = require('../../../c');
        var l = require('../../$/a5');
        var i = require('../../c');
        var a = require('../../$/kq');
        (0, l.p)({
            pageProperties: i.O,
            mixins: [
                {
                    data: {
                        showHelpSellExplation: false
                    },
                    handleHelpSellExplationModal() {
                        this.setData({
                            showHelpSellExplation: !this.showHelpSellExplation
                        });
                    }
                }
            ],
            data: {
                auditSwitchLocking: false,
                auditSwitch: false,
                autoAuditEnable: false,
                allowApplyHelpSellEnable: false,
                description: '',
                fansCntMin: '',
                orderCntMin: '',
                passRuleText: '',
                helpSellSill: false,
                helpSellSillDesc: ''
            },
            onLoadNoLogin() {
                this.modifyHelpSellSet = (0, t.bM)(this.modifyHelpSellSet);
                this.handleConfirm = (0, t.bM)(this.handleConfirm);
                this.changeHelpSellSill = (0, t.bM)(this.changeHelpSellSill);
            },
            onShow() {
                this.queryApplyAuditSetting();
                this.queryAutoAuditSetting();
            },
            queryApplyAuditSetting: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.$baseRequest(i.Q).catch(t.e), function (l) {
                    that.setData({
                        auditSwitch: !!(0, t.k)(l || {}, 'result.auditSwitch')
                    });
                });
            }),
            queryAutoAuditSetting: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    (0, a.g)({
                        data: {
                            settingGroup: 1
                        }
                    }).catch(t.e),
                    function (t) {
                        var { result: l } = t || {};
                        if (l) {
                            var { helpSellAuditSetting: a = {}, applyHelpSellSetting: n = {}, helpSellSillVo: s = {} } = l;
                            var { autoEnable: o, fansCntMin: u = '', orderCntMin: r = '', passRule: c } = a;
                            var { sill: h, desc: p = '' } = s;
                            that.setData({
                                autoAuditEnable: !!o,
                                allowApplyHelpSellEnable: n.allowApplyHelpSellEnable,
                                fansCntMin: u,
                                orderCntMin: r,
                                passRuleText: c === i.U.CHECK_ONE ? '满足任一设置条件' : '满足全部设置条件',
                                helpSellSill: !!h,
                                description: that.description || p
                            });
                        }
                    }
                );
            }),
            handleAuditSwitchChange: (0, t._)(function (l) {
                var a = false;
                var that = this;
                var { auditSwitchLocking: s, auditSwitch: o } = that;
                if (!s) {
                    that.$click({
                        page_el_sn: 5216791
                    });
                    return (0, t.d)(
                        function () {
                            if (!o) {
                                return (0, t.f)(
                                    that.$showModal({
                                        title: '是否确认开启团长审核？',
                                        content: '开启后会增大团长成为您帮卖团长的难度哦，请谨慎确认',
                                        cancelText: '关闭',
                                        confirmText: '开启'
                                    }),
                                    function (e) {
                                        if (e.cancel) {
                                            that.setData({
                                                auditSwitch: false
                                            });
                                            a = true;
                                        }
                                    }
                                );
                            }
                        },
                        function (s) {
                            if (a) {
                                return s;
                            }
                            that.setData({
                                auditSwitchLocking: true
                            });
                            var { value: o } = (0, t.g)(l);
                            return (0, t.f)(
                                that
                                    .$baseRequest(
                                        e(
                                            e({}, i.V),
                                            {},
                                            {
                                                data: {
                                                    op: o ? 1 : 0
                                                }
                                            }
                                        )
                                    )
                                    .catch(t.e),
                                function (e) {
                                    if (e && e.success) {
                                        that.setData({
                                            auditSwitch: o
                                        });
                                    }
                                    that.setData({
                                        auditSwitchLocking: false
                                    });
                                }
                            );
                        }
                    );
                }
            }),
            goToSetAutoCheckPreview() {
                this.$click({
                    page_el_sn: 5216792
                });
                (0, t.O)({
                    url: t.L.helpSellAutoCheckPreview
                });
            },
            modifyHelpSellSet: (0, t._)(function () {
                var that = this;
                var { allowApplyHelpSellEnable: i } = that;
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, t.f7),
                                {},
                                {
                                    data: {
                                        allow_apply_help_sell_enable: !i
                                    }
                                }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        if (e && e.result) {
                            that.setData({
                                allowApplyHelpSellEnable: !i
                            });
                        }
                    }
                );
            }),
            onInput(e) {
                var { value: l } = (0, t.g)(e);
                this.setData({
                    description: l
                });
            },
            validateDesc(e) {
                var t = '';
                e ? e.length > 40 && (t = '帮卖门槛条件不能超过40个字') : (t = '请输入帮卖门槛条件');
                return (
                    !t ||
                    (this.$showToast({
                        title: t
                    }),
                    false)
                );
            },
            handleConfirm: (0, t._)(function (l) {
                var that = this;
                var { description: a, helpSellSill: n } = that;
                if (that.validateDesc(a)) {
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, t.f7),
                                    {},
                                    {
                                        data: {
                                            help_sell_sill_vo: {
                                                sill: n,
                                                desc: a
                                            }
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            if (e && e.result) {
                                that.$showToast({
                                    title: '设置成功'
                                });
                            }
                        }
                    );
                }
            }),
            changeHelpSellSill: (0, t._)(function (l) {
                var that = this;
                var { helpSellSill: a, autoAuditEnable: n, description: s } = that;
                if (a || n || s) {
                    var o = n || a ? '' : s;
                    return !o || that.validateDesc(o)
                        ? (0, t.f)(
                              that
                                  .$baseRequest(
                                      e(
                                          e({}, t.f7),
                                          {},
                                          {
                                              data: {
                                                  help_sell_sill_vo: {
                                                      sill: !a,
                                                      desc: o
                                                  }
                                              }
                                          }
                                      )
                                  )
                                  .catch(t.e),
                              function (e) {
                                  if (e && e.result) {
                                      that.setData({
                                          helpSellSill: !a
                                      });
                                      that.$showToast({
                                          title: '设置成功'
                                      });
                                  }
                              }
                          )
                        : void 0;
                }
                that.setData({
                    helpSellSill: true
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.js'
    }
);
require('./packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.js');
