$gwx8_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_30 || [];
        function gz$gwx8_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'item-wrap']);
                Z([[7], [3, 'isPicTextLink']]);
                Z([3, 'agD']);
                Z([3, 'ah-']);
                Z([
                    [6],
                    [[7], [3, 'PROMO_SCENE_TAG']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [[6], [[7], [3, 'schemeData']], [3, 'scene']],
                            [1, '']
                        ],
                        [[6], [[7], [3, 'schemeData']], [3, 'type']]
                    ]
                ]);
                Z([3, 'heightFix']);
                Z(z[4]);
                Z([3, 'cug']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_30 = true;
        var x = ['./packageCenter/b/h/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_30_1();
            var oLRB = _n('v');
            _rz(z, oLRB, 'class', 0, e, s, gg);
            var xMRB = _v();
            _(oLRB, xMRB);
            if (_oz(z, 1, e, s, gg)) {
                xMRB.wxVkey = 1;
            }
            var oNRB = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var fORB = _v();
            _(oNRB, fORB);
            if (_oz(z, 4, e, s, gg)) {
                fORB.wxVkey = 1;
                var cPRB = _mz(z, 'a', ['mode', 5, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(fORB, cPRB);
            }
            fORB.wxXCkey = 1;
            fORB.wxXCkey = 3;
            _(oLRB, oNRB);
            xMRB.wxXCkey = 1;
            _(r, oLRB);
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
                g = '$gwx8_XC_30';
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
    $gwx8_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/b/h/a.wxml'] = [$gwx8_XC_30, './packageCenter/b/h/a.wxml'];
} else {
    __wxAppCode__['packageCenter/b/h/a.wxml'] = $gwx8_XC_30('./packageCenter/b/h/a.wxml');
}
__wxRoute = 'packageCenter/b/h/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/b/h/a.js';
define(
    'packageCenter/b/h/a.js',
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
        require('../../../n/bh/a');
        var i = require('../../c');
        var p = 86400000;
        (0, t.p)({
            p: {
                schemeData: [
                    3,
                    {},
                    function () {
                        this.init();
                    }
                ]
            },
            d: {
                dateText: '',
                isExpired: false,
                isPicTextLink: false,
                title: '',
                PROMO_SCENE_TAG: {
                    51: 'https://promotion.pddpic.com/promo/ktt/wx/1b29.png.slim.png',
                    61: 'https://promotion.pddpic.com/promo/ktt/wx/0f48.png.slim.png',
                    111: 'https://promotion.pddpic.com/promo/ktt/wx/35c3.png.slim.png',
                    121: 'https://promotion.pddpic.com/promo/ktt/wx/fa1b.png.slim.png',
                    53: 'https://promotion.pddpic.com/promo/ktt/wx/61df.png.slim.png',
                    63: 'https://promotion.pddpic.com/promo/ktt/wx/61df.png.slim.png',
                    64: 'https://promotion.pddpic.com/promo/ktt/wx/c31d.png.slim.png',
                    54: 'https://promotion.pddpic.com/promo/ktt/wx/c31d.png.slim.png',
                    151: 'https://promotion.pddpic.com/promo/ktt/wx/a379.png.slim.png'
                },
                LINK_TYPE: i.a
            },
            m: {
                init() {
                    if (!this.inited) {
                        this.inited = true;
                        var { startedAt: o, serverTime: a, expiredAt: e, type: m = i.a.COMMON, scene: s, activityTitle: r } = this.schemeData || {};
                        var c = a >= e;
                        var d = '';
                        if (c) {
                            d = t.N.formatTime(o, 'YYYY/MM/dd') + ' - ' + t.N.formatTime(e, 'YYYY/MM/dd') + ' (已失效)';
                        } else {
                            var n = e - a > p ? Math.floor((e - a) / p) + '天后失效' : '即将失效';
                            d = t.N.formatTime(e, 'YYYY/MM/dd hh:mm:ss') + ' (' + n + ')';
                        }
                        var h = r || '';
                        if (s === i.P.CAPTAIN) {
                            [i.a.OUT_H5_LINK, i.a.GROUP_PASSWORD].includes(m) && h ? (h += '的个人主页') : (h = '');
                        }
                        this.s({
                            isPicTextLink: m === i.a.PIC_TEXT,
                            isExpired: c,
                            dateText: d,
                            title: h
                        });
                    }
                },
                copyScheme() {
                    if (!this.isExpired) {
                        var { scheme: i } = this.schemeData || {};
                        if (i) {
                            (0, t.P)({
                                data: i
                            });
                        }
                    }
                },
                agD() {
                    var { scheme: i } = this.schemeData || {};
                    if (i) {
                        var { path: p } = (0, t.bB)(i) || {};
                        if (p) {
                            var { collection_activity_no: o } = (0, t.bB)(p) || {};
                            if (o) {
                                (0, t.O)({
                                    url: t.L.activity,
                                    params: {
                                        collection_activity_no: o
                                    }
                                });
                            }
                        }
                    }
                },
                agE() {
                    var { wxSchemeSn: i } = this.schemeData;
                    if (i) {
                        (0, t.T)({
                            pageName: 'ktt_promo_link_data',
                            params: {
                                scheme_sn: i
                            }
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/b/h/a.js'
    }
);
require('./packageCenter/b/h/a.js');
