$gwx7_XC_46 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_46 || [];
        function gz$gwx7_XC_46_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '企业微信绑定']);
                Z([3, 'giw']);
                Z([3, 'gix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/377f']]]);
                Z([3, 'm4']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b74b']]]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_46 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_46 = true;
        var x = ['./packageToB/pages/bindWorkWechat/bindWorkWechat.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_46_1();
            var o2VB = _n('r');
            _rz(z, o2VB, 'style', 0, e, s, gg);
            var c3VB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o2VB, c3VB);
            var o4VB = _n('v');
            _rz(z, o4VB, 'class', 2, e, s, gg);
            var l5VB = _mz(z, 'g', ['externalClass', 3, 'src', 1], [], e, s, gg);
            _(o4VB, l5VB);
            var a6VB = _mz(z, 'g', ['externalClass', 5, 'src', 1], [], e, s, gg);
            _(o4VB, a6VB);
            _(o2VB, o4VB);
            var t7VB = _n('an');
            _rz(z, t7VB, 'id', 7, e, s, gg);
            _(o2VB, t7VB);
            _(r, o2VB);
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
                g = '$gwx7_XC_46';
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
    $gwx7_XC_46();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/bindWorkWechat/bindWorkWechat.wxml'] = [$gwx7_XC_46, './packageToB/pages/bindWorkWechat/bindWorkWechat.wxml'];
} else {
    __wxAppCode__['packageToB/pages/bindWorkWechat/bindWorkWechat.wxml'] = $gwx7_XC_46('./packageToB/pages/bindWorkWechat/bindWorkWechat.wxml');
}
__wxRoute = 'packageToB/pages/bindWorkWechat/bindWorkWechat';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/bindWorkWechat/bindWorkWechat.js';
define(
    'packageToB/pages/bindWorkWechat/bindWorkWechat.js',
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

        var t = require('../../../c');
        (0, require('../../$/a5').p)({
            data: {
                corpName: '',
                kttNickName: '',
                success: false
            },
            onSignIn() {
                this.queryUserInfo();
            },
            queryUserInfo() {
                this.$baseRequest({
                    url: '/api/ktt_corp_wx/bind/qr_code_info',
                    $c: true,
                    data: {
                        ticket: this.$query.ticket
                    }
                }).then((t) => {
                    var { result: e = {} } = t;
                    this.setData({
                        corpName: e.corpName,
                        kttNickName: e.kttNickName
                    });
                });
            },
            exit() {
                if (uni.canIUse('exitMiniProgram')) {
                    uni.exitMiniProgram();
                }
            },
            bindWorkWechat: (0, t._)(function () {
                var that = this;
                that.$baseRequest({
                    url: '/api/ktt_corp_wx/bind/confirm',
                    $c: true,
                    data: {
                        ticket: that.$query.ticket
                    }
                }).then(() => {
                    that.setData({
                        success: true
                    });
                    that.$showModal({
                        content: '绑定成功',
                        confirmText: '确定',
                        showCancel: false
                    }).then(() => {
                        that.exit();
                    });
                });
                return (0, t.f)();
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/bindWorkWechat/bindWorkWechat.js'
    }
);
require('./packageToB/pages/bindWorkWechat/bindWorkWechat.js');
