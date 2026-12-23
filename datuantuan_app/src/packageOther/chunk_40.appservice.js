$gwx15_XC_35 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_35 || [];
        function gz$gwx15_XC_35_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '消息接收人']);
                Z([[7], [3, 'isLoaded']]);
                Z([[6], [[7], [3, 'onlineDivideList']], [3, 'length']]);
                Z([3, 'fm_ fnb']);
                Z([3, 'forwardChatMemberSetting']);
                Z([3, 'fm-']);
                Z([[6], [[7], [3, 'ROLE_TYPE']], [3, 'ONLINE_DIVIDE']]);
                Z([3, 'wx/e78a.png']);
                Z([3, 'e_']);
                Z([[7], [3, 'onlineDivideList']]);
                Z([3, 'userNo']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'offlineList']], [3, 'length']]);
                Z([3, 'fm_']);
                Z(z[5]);
                Z(z[6]);
                Z([[6], [[7], [3, 'ROLE_TYPE']], [3, 'OFFLINE']]);
                Z(z[8]);
                Z(z[9]);
                Z([[7], [3, 'offlineList']]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_35 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_35 = true;
        var x = ['./packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_35_1();
            var e84 = _n('r');
            _rz(z, e84, 'style', 0, e, s, gg);
            var o04 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(e84, o04);
            var b94 = _v();
            _(e84, b94);
            if (_oz(z, 2, e, s, gg)) {
                b94.wxVkey = 1;
                var xA5 = _v();
                _(b94, xA5);
                if (_oz(z, 3, e, s, gg)) {
                    xA5.wxVkey = 1;
                    var fC5 = _n('v');
                    _rz(z, fC5, 'class', 4, e, s, gg);
                    var cD5 = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-type', 2], [], e, s, gg);
                    var hE5 = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
                    _(cD5, hE5);
                    _(fC5, cD5);
                    var oF5 = _v();
                    _(fC5, oF5);
                    var cG5 = function (lI5, oH5, aJ5, gg) {
                        var eL5 = _mz(z, 'a', ['src', 12, 'vClass', 1], [], lI5, oH5, gg);
                        _(aJ5, eL5);
                        return aJ5;
                    };
                    oF5.wxXCkey = 4;
                    _2z(z, 10, cG5, e, s, gg, oF5, 'item', 'index', 'userNo');
                    _(xA5, fC5);
                }
                var oB5 = _v();
                _(b94, oB5);
                if (_oz(z, 14, e, s, gg)) {
                    oB5.wxVkey = 1;
                    var bM5 = _n('v');
                    _rz(z, bM5, 'class', 15, e, s, gg);
                    var oN5 = _mz(z, 'v', ['bind:tap', 16, 'class', 1, 'data-type', 2], [], e, s, gg);
                    var xO5 = _mz(z, 'a', ['src', 19, 'vClass', 1], [], e, s, gg);
                    _(oN5, xO5);
                    _(bM5, oN5);
                    var oP5 = _v();
                    _(bM5, oP5);
                    var fQ5 = function (hS5, cR5, oT5, gg) {
                        var oV5 = _mz(z, 'a', ['src', 23, 'vClass', 1], [], hS5, cR5, gg);
                        _(oT5, oV5);
                        return oT5;
                    };
                    oP5.wxXCkey = 4;
                    _2z(z, 21, fQ5, e, s, gg, oP5, 'item', 'index', 'userNo');
                    _(oB5, bM5);
                }
                xA5.wxXCkey = 1;
                xA5.wxXCkey = 3;
                oB5.wxXCkey = 1;
                oB5.wxXCkey = 3;
            }
            b94.wxXCkey = 1;
            b94.wxXCkey = 3;
            _(r, e84);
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
                g = '$gwx15_XC_35';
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
    $gwx15_XC_35();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'] = [
        $gwx15_XC_35,
        './packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'] = $gwx15_XC_35(
        './packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'
    );
}
__wxRoute = 'packageOther/pages/messageReceiveOverview/messageReceiveOverview';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/messageReceiveOverview/messageReceiveOverview.js';
define(
    'packageOther/pages/messageReceiveOverview/messageReceiveOverview.js',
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
        var a = require('../../c');
        require('../../../n/bh/a');
        var r = {
            OFFLINE: 1,
            ONLINE_DIVIDE: 2
        };
        (0, t.p)({
            pageProperties: a.aY,
            data: {
                ROLE_TYPE: r,
                offlineList: [],
                onlineDivideList: [],
                isLoaded: false
            },
            onSignIn() {
                this.queryMembersList();
            },
            onShow() {
                if (this.$hasShow) {
                    this.queryMembersList();
                }
            },
            queryMembersList: (0, e._)(function () {
                var that = this;
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            return (0, e.f)(
                                that.$baseRequest({
                                    url: '/api/ktt_chat/cs_manager/granted/role/list',
                                    $c: true,
                                    $e: true,
                                    data: {
                                        role_types: [r.OFFLINE, r.ONLINE_DIVIDE]
                                    }
                                }),
                                function (a) {
                                    var i = (0, e.k)(a || {}, 'result.csManagerRoleMap.' + r.OFFLINE);
                                    var s = (0, e.k)(a || {}, 'result.csManagerRoleMap.' + r.ONLINE_DIVIDE);
                                    that.setData({
                                        offlineList: i || [].slice(0, 12),
                                        onlineDivideList: s || [].slice(0, 12),
                                        isLoaded: true
                                    });
                                }
                            );
                        },
                        function () {
                            that.$showToast({
                                title: '系统异常，请稍后重试',
                                icon: 'none'
                            });
                        }
                    )
                );
            }),
            forwardChatMemberSetting(t) {
                var { type: a } = (0, e.g)(t);
                (0, e.T)({
                    pageName: 'ktt_chat_manager_new',
                    params: {
                        chat_manager_type: a
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/messageReceiveOverview/messageReceiveOverview.js'
    }
);
require('./packageOther/pages/messageReceiveOverview/messageReceiveOverview.js');
