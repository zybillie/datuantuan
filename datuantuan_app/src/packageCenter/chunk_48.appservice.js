$gwx8_XC_53 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_53 || [];
        function gz$gwx8_XC_53_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([[7], [3, 'fetchSuccess']]);
                Z([[7], [3, 'closeText']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_53 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_53 = true;
        var x = ['./packageCenter/pages/captain/q/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_53_1();
            var bG3B = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'showClose', 1], [], e, s, gg);
            var oH3B = _v();
            _(bG3B, oH3B);
            if (_oz(z, 2, e, s, gg)) {
                oH3B.wxVkey = 1;
                var xI3B = _v();
                _(oH3B, xI3B);
                if (_oz(z, 3, e, s, gg)) {
                    xI3B.wxVkey = 1;
                }
                xI3B.wxXCkey = 1;
            }
            oH3B.wxXCkey = 1;
            _(r, bG3B);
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
                g = '$gwx8_XC_53';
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
    $gwx8_XC_53();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/q/a.wxml'] = [$gwx8_XC_53, './packageCenter/pages/captain/q/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/q/a.wxml'] = $gwx8_XC_53('./packageCenter/pages/captain/q/a.wxml');
}
__wxRoute = 'packageCenter/pages/captain/q/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/captain/q/a.js';
define(
    'packageCenter/pages/captain/q/a.js',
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

        var t = require('../../../../@babel/runtime/w');
        var s = require('../../../../c');
        var i = require('../../../$/r');
        var a = require('../../../$/c');
        var e = 'none';
        var o = 'followCaptain';
        var c = 'followOfficialAccount';
        var l = 'both';
        var r = {
            UNFOLLOW: 0,
            FOLLOW: 1
        };
        (0, s.p)({
            b: [i.m, a.b],
            p: {
                hasFollowCaptain: [
                    2,
                    false,
                    function () {
                        this.Dd();
                    }
                ],
                captainUserNo: [0, '']
            },
            d: {
                fetchSuccess: false,
                confirmText: '我知道了',
                showTips: '',
                closeText: '取消',
                hasFollowOfficialAccount: false
            },
            lifetimes: {
                attached: (0, s._)(function () {
                    var that = this;
                    that.checkSubscribe();
                    return (0, s.G)(
                        (0, s.o)(function () {
                            return (0, s.f)(that.$baseRequest(t({}, s.ai)), function (t) {
                                t = t || {};
                                var { subscribeStatus: s = r.UNFOLLOW, mpArticleUrl: a } = t.result || {};
                                that.s({
                                    fetchSuccess: true,
                                    mpArticleSrc: a,
                                    hasFollowOfficialAccount: s === r.FOLLOW
                                });
                                that.Dd();
                            });
                        }, s.q)
                    );
                })
            },
            followStatus: void 0,
            m: {
                Dd() {
                    var { hasFollowOfficialAccount: t = false, hasFollowCaptain: s = false } = this;
                    this.followStatus = t ? (s ? l : c) : s ? o : e;
                    this.Df();
                },
                confirm() {
                    var { hasFollowOfficialAccount: t = false, hasFollowCaptain: s = false } = this;
                    this.subscribeMessage();
                    t || this.De();
                    s || this.followCaptain();
                    this.close();
                },
                De() {
                    if (this._bK) {
                        this._bK();
                    }
                },
                followCaptain() {
                    var { captainUserNo: i } = this;
                    (0, s.b)(
                        t(
                            t({}, s.z),
                            {},
                            {
                                data: {
                                    user_no: i,
                                    type: 1
                                }
                            }
                        )
                    )
                        .then(() => {
                            this.$showToast({
                                title: '订阅成功'
                            });
                            this.t('onSubscribeChange', {
                                isFollow: true
                            });
                        })
                        .catch(s.e);
                },
                close() {
                    this.t('close');
                },
                Df() {
                    var t = '去订阅';
                    var s = '';
                    var i = '取消';
                    switch (this.followStatus) {
                        case e:
                        case c:
                            s = '订阅团长可及时收到团长同意申请通知';
                            break;
                        case o:
                            s = '订阅公众号可及时收到团长同意申请通知';
                            break;
                        case l:
                            s = '耐心等待团长通知哦';
                            t = '好的';
                            i = '';
                    }
                    this.s({
                        confirmText: t,
                        showTips: s,
                        closeText: i
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/captain/q/a.js'
    }
);
require('./packageCenter/pages/captain/q/a.js');
