$gwx4_XC_23 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_23 || [];
        function gz$gwx4_XC_23_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'blj']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'isAcceptedRecoHelpSell']],
                        [[6], [[7], [3, 'RECOMMEND_HELP_SELL']], [3, 'CAN_SELL']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'isAcceptedRecoHelpSell']],
                        [[6], [[7], [3, 'RECOMMEND_HELP_SELL']], [3, 'FIRST_ACCEPT']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hasFollow']],
                    [[7], [3, 'subscribeStatus']]
                ]);
                Z([[6], [[7], [3, 'organizer']], [3, 'avatar']]);
                Z([3, 'tj']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_23 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_23 = true;
        var x = ['./activityAsy/a/1/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_23_1();
            var bSK = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0], [], e, s, gg);
            var oTK = _n('v');
            _rz(z, oTK, 'class', 1, e, s, gg);
            var xUK = _v();
            _(oTK, xUK);
            if (_oz(z, 2, e, s, gg)) {
                xUK.wxVkey = 1;
            } else if (_oz(z, 3, e, s, gg)) {
                xUK.wxVkey = 2;
                var oVK = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
                _(xUK, oVK);
            } else {
                xUK.wxVkey = 3;
            }
            xUK.wxXCkey = 1;
            xUK.wxXCkey = 3;
            _(bSK, oTK);
            _(r, bSK);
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
                g = '$gwx4_XC_23';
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
    $gwx4_XC_23();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/1/a.wxml'] = [$gwx4_XC_23, './activityAsy/a/1/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/1/a.wxml'] = $gwx4_XC_23('./activityAsy/a/1/a.wxml');
}
__wxRoute = 'activityAsy/a/1/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/1/a.js';
define(
    'activityAsy/a/1/a.js',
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
        var r = require('../../$/go');
        (0, t.p)({
            p: {
                organizer: [3, {}],
                hasFollow: [2, false],
                isAcceptedRecoHelpSell: [1, -1]
            },
            d: {
                subscribeStatus: true,
                mpArticleUrl: '',
                RECOMMEND_HELP_SELL: r.R
            },
            lifetimes: {
                attached() {
                    this.getSubscribeInfo();
                    this.handleImpr();
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                handleImpr() {
                    var e = (this.$currentPage || {}).route || '';
                    if ('/' + e === t.L.activity) {
                        this.track_page_el_sn = 4376660;
                    } else {
                        if ('/' + e === t.L.captain) {
                            this.track_page_el_sn = 4376658;
                        }
                    }
                    if (this.track_page_el_sn) {
                        this.$impr({
                            page_el_sn: this.track_page_el_sn
                        });
                    }
                },
                getSubscribeInfo: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)((0, t.b)(e({}, t.ai)).catch(t.e), function (e) {
                        if (e && e.success) {
                            var t = e.result || {};
                            var s = !!t.subscribeStatus;
                            var a = t.mpArticleUrl;
                            that.s({
                                subscribeStatus: s,
                                mpArticleUrl: a
                            });
                        }
                    });
                }),
                handleSubscribe: (0, t._)(function () {
                    var { userNo: r } = this.organizer;
                    if (r) {
                        return (0, t.b)(
                            e(
                                e({}, t.z),
                                {},
                                {
                                    data: {
                                        user_no: r,
                                        type: 1
                                    }
                                }
                            )
                        );
                    }
                }),
                jumpArticle() {
                    var { mpArticleUrl: e } = this;
                    if (e) {
                        (0, t.O)({
                            url: t.L.web,
                            params: {
                                src: e
                            }
                        });
                    }
                },
                subscribe: (0, t._)(function () {
                    var that = this;
                    return (0, t.G)(
                        (0, t.o)(function () {
                            if (that.track_page_el_sn) {
                                that.$click({
                                    page_el_sn: that.track_page_el_sn
                                });
                            }
                            var { hasFollow: r, subscribeStatus: s } = that;
                            return (0, t.d)(
                                function () {
                                    if (!r) {
                                        return (0, t.f)(that.handleSubscribe(), function () {
                                            return (0, t.a8)(
                                                (0, t.aj)({
                                                    title: '订阅成功',
                                                    icon: 'none'
                                                })
                                            );
                                        });
                                    }
                                },
                                function () {
                                    s || that.jumpArticle();
                                    that.t('close', {
                                        hasFollow: true
                                    });
                                    that.t('changeFollowStatus');
                                }
                            );
                        }, t.q)
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/1/a.js'
    }
);
require('./activityAsy/a/1/a.js');
