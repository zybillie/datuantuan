$gwx3_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_40 || [];
        function gz$gwx3_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 't5']);
                Z([3, 'handleTouchEnd']);
                Z([3, 'handleTouchStart']);
                Z([3, 'handleTouchMove']);
                Z([
                    a,
                    [3, 'a84 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([3, 'a85']);
                Z([3, 't6']);
                Z([[6], [[7], [3, 'message']], [3, 'pushImage']]);
                Z([3, 'a86']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'message']], [3, 'pushType']],
                    [1, 2]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_40 = true;
        var x = ['./mainAsy/a/bx.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_40_1();
            var o2L = _mz(z, 'v', ['bind:tap', 0, 'bind:touchend', 1, 'bind:touchstart', 1, 'catch:touchmove', 2, 'class', 3], [], e, s, gg);
            var f3L = _n('v');
            _rz(z, f3L, 'class', 5, e, s, gg);
            var h5L = _mz(z, 'a', ['bind:onError', 6, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(f3L, h5L);
            var c4L = _v();
            _(f3L, c4L);
            if (_oz(z, 9, e, s, gg)) {
                c4L.wxVkey = 1;
            }
            c4L.wxXCkey = 1;
            _(o2L, f3L);
            _(r, o2L);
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
                g = '$gwx3_XC_40';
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
    $gwx3_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bx.wxml'] = [$gwx3_XC_40, './mainAsy/a/bx.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bx.wxml'] = $gwx3_XC_40('./mainAsy/a/bx.wxml');
}
__wxRoute = 'mainAsy/a/bx';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bx.js';
define(
    'mainAsy/a/bx.js',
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

        var t = require('../../c');
        (0, t.p)({
            startY: -1,
            p: {
                show: [2, false],
                message: [
                    3,
                    {
                        pushTitle: '',
                        pushContent: '',
                        pushImage: '',
                        pushPath: '',
                        pushType: 2,
                        pushTimeMs: 0,
                        noticeAccount: {
                            accountId: null
                        },
                        unreadCount: 0
                    },
                    function (e) {
                        if (e) {
                            var s;
                            var { pushTimeMs: a } = e;
                            if (a > 0) {
                                s = Date.now() - a <= 5000 ? '现在' : t.N.timeSpan(a / 1000, Date.now() / 1000) + '前';
                                this.s({
                                    formatTime: s
                                });
                            }
                        }
                    }
                ]
            },
            lifetimes: {
                created() {
                    this.startY = -1;
                }
            },
            observers: {
                show: function (t) {
                    if (true === t) {
                        this.countDown();
                    }
                }
            },
            m: {
                countDown() {
                    setTimeout(() => {
                        t.J.triggerOnce(280);
                    }, 5000);
                },
                t5() {
                    var { message: e } = this;
                    var { pushPath: s, pushType: a, noticeAccount: h } = e || {};
                    var i = /^https?:\/\//.test(s);
                    if (1 === a) {
                        this.$baseRequest({
                            url: '/api/ktt_gateway/message/notice/mark/all/read',
                            $e: true,
                            data: {
                                assign_account_id_list: [h.accountId]
                            }
                        }).catch(t.e);
                    }
                    t.J.triggerOnce(280);
                    i
                        ? (0, t.eC)({
                              path: s
                          })
                        : (0, t.O)({
                              url: s
                          });
                },
                t6() {
                    this.s({
                        'message.pushImage': 'https://promotion.pddpic.com/promo/ktt/wx/a630.png.slim.png'
                    });
                },
                handleTouchStart(t) {
                    this.startY = t.changedTouches[0].pageY;
                },
                handleTouchMove(e) {
                    var s = e.changedTouches[0].pageY;
                    if (this.startY >= 0 && this.startY - s > 50) {
                        this.startY = -1;
                        t.J.triggerOnce(280);
                    }
                },
                handleTouchEnd() {
                    this.startY = -1;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bx.js'
    }
);
require('./mainAsy/a/bx.js');
