$gwx15_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_10 || [];
        function gz$gwx15_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自动回复设置']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_10 = true;
        var x = ['./packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_10_1();
            var c8O = _n('r');
            _rz(z, c8O, 'style', 0, e, s, gg);
            var h9O = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c8O, h9O);
            _(r, c8O);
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
                g = '$gwx15_XC_10';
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
    $gwx15_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'] = [
        $gwx15_XC_10,
        './packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'] = $gwx15_XC_10(
        './packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'
    );
}
__wxRoute = 'packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.js';
define(
    'packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.js',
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
        var o = require('../../c');
        var r = require('../../$/aq');
        var { setAutoReplyInfo: i, setNeedFetch: s } = o.y;
        var n = (0, t.bI)({
            mapState: (e) => ({
                autoReplyInfo: e.chatAutoReply.autoReplyInfo,
                SETTING_LIST: (0, o.O)(e)
            }),
            mapDispatch: {
                setAutoReplyInfo: i,
                setNeedFetch: s
            }
        });
        (0, t.f_)({
            pageProperties: o.L,
            behaviors: [
                (0, r.i)(
                    {},
                    {
                        chatAutoReplySet: o.v
                    }
                ),
                n
            ],
            initProperties: {
                hostUserNo: ''
            },
            data: {
                REPLY_STATUS: o.N
            },
            methods: {
                onSignIn() {
                    this.initQuery();
                    this.init();
                },
                initQuery() {
                    var { owner_user_no: e } = this.$query;
                    this.hostUserNo = decodeURIComponent(e);
                },
                init: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, o.J),
                                    {},
                                    {
                                        data: {
                                            hostUserNo: that.hostUserNo
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            var { result: o = {}, success: i = false, errorMsg: s = '获取自动回复信息失败，请稍后重试' } = e || {};
                            return (0, t.D)(function () {
                                if (!i) {
                                    return (0, t.f)(
                                        (0, t.aj)({
                                            title: s,
                                            icon: 'none'
                                        }),
                                        function () {
                                            (0, t.dy)();
                                        }
                                    );
                                }
                                that.setAutoReplyInfo(o);
                                that.setNeedFetch(false);
                            });
                        }
                    );
                }),
                goToDetail(e) {
                    var { id: o } = (0, t.g)(e);
                    this.$addNextShowCallback(() => {
                        this.init();
                    });
                    (0, t.O)({
                        url: t.L.chatAutoReplySetting,
                        params: {
                            owner_user_no: this.hostUserNo,
                            auto_reply_cur_key: o
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.js'
    }
);
require('./packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.js');
