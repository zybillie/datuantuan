$gwx4_XC_0 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_0 || [];
        function gz$gwx4_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '==='],
                    [[7], [3, 'bubbleType']],
                    [[6], [[7], [3, 'BUBBLE_TYPE']], [3, 'SCROLL_UP']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1;
        }
        function gz$gwx4_XC_0_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleBubbleChange']);
                Z([3, 'f']);
                Z([[7], [3, 'bubbleList']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '<='],
                        [[6], [[7], [3, 'bubbleList']], [3, 'length']],
                        [1, 5]
                    ],
                    [1, 1000],
                    [1, 0]
                ]);
                Z([
                    a,
                    [3, 'g '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSkuEternity']],
                        [1, 'n'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'curBubble']], [3, 'avatar']]
                    ]
                ]);
                Z([[6], [[7], [3, 'curBubble']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, 'i']);
                Z([[6], [[6], [[7], [3, 'curBubble']], [3, 'userInfo']], [3, 'isSameGroup']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curBubble']], [3, 'actionType']],
                    [[6], [[7], [3, 'BUBBLE_ACTION_TYPE']], [3, 'POSTER_ORDER']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curBubble']], [3, 'actionType']],
                    [[6], [[7], [3, 'BUBBLE_ACTION_TYPE']], [3, 'SUBSCRIBE']]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[6], [[7], [3, 'curBubble']], [3, 'userInfo']], [3, 'isSameGroup']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'curBubble']], [3, 'cutNickName']],
                    [[6], [[7], [3, 'curBubble']], [3, 'nickname']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_0 = true;
        var x = ['./activityAsy/$/ce.wxml', './activityAsy/a/c.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_0_1();
            var oB = _v();
            _(r, oB);
            if (_oz(z, 0, e, s, gg)) {
                oB.wxVkey = 1;
                var xC = _n('slot');
                _(oB, xC);
            } else {
                oB.wxVkey = 2;
                var oD = _n('slot');
                _(oB, oD);
            }
            oB.wxXCkey = 1;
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
            var z = gz$gwx4_XC_0_2();
            var cF = _mz(z, 'b', ['bindbubbleChange', 0, 'bubbleClass', 1, 'bubbleList', 1, 'turnIntervalTime', 2], [], e, s, gg);
            var hG = _n('v');
            _rz(z, hG, 'class', 4, e, s, gg);
            var oH = _v();
            _(hG, oH);
            if (_oz(z, 5, e, s, gg)) {
                oH.wxVkey = 1;
                var cI = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
                _(oH, cI);
            }
            var oJ = _n('v');
            _rz(z, oJ, 'class', 8, e, s, gg);
            var lK = _v();
            _(oJ, lK);
            if (_oz(z, 9, e, s, gg)) {
                lK.wxVkey = 1;
            } else if (_oz(z, 10, e, s, gg)) {
                lK.wxVkey = 2;
            } else if (_oz(z, 11, e, s, gg)) {
                lK.wxVkey = 3;
            } else if (_oz(z, 12, e, s, gg)) {
                lK.wxVkey = 4;
                var aL = _v();
                _(lK, aL);
                if (_oz(z, 13, e, s, gg)) {
                    aL.wxVkey = 1;
                }
                aL.wxXCkey = 1;
            }
            lK.wxXCkey = 1;
            _(hG, oJ);
            oH.wxXCkey = 1;
            oH.wxXCkey = 3;
            _(cF, hG);
            _(r, cF);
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
                g = '$gwx4_XC_0';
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
    $gwx4_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/$/ce.wxml'] = [$gwx4_XC_0, './activityAsy/$/ce.wxml'];
} else {
    __wxAppCode__['activityAsy/$/ce.wxml'] = $gwx4_XC_0('./activityAsy/$/ce.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/c.wxml'] = [$gwx4_XC_0, './activityAsy/a/c.wxml'];
} else {
    __wxAppCode__['activityAsy/a/c.wxml'] = $gwx4_XC_0('./activityAsy/a/c.wxml');
}
__wxRoute = 'activityAsy/$/ce';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/$/ce.js';
define(
    'activityAsy/$/ce.js',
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

        var e = require('../../c');
        var t = {
            SCROLL_UP: 'scrollUp',
            DEFAULT: 'default',
            TOP_BG: 'topBg'
        };
        var i = function (e) {
            if (void 0 === e) {
                e = t.DEFAULT;
            }
            return e === t.SCROLL_UP
                ? {
                      showTime: 3000,
                      hideTime: 100
                  }
                : e === t.TOP_BG
                ? {
                      showTime: 5000,
                      hideTime: 7000
                  }
                : {
                      showTime: 5000,
                      hideTime: 1000
                  };
        };
        (0, e.p)({
            externalClasses: ['bubble-class'],
            p: {
                bubbleList: [4, []],
                turnIntervalTime: [1, 0],
                bubbleType: [0, t.DEFAULT]
            },
            d: {
                show: false,
                bubbleIdx: -1,
                BUBBLE_TYPE: t
            },
            timer: null,
            lifetimes: {
                attached() {
                    this.show();
                },
                detached() {
                    if (this.timer) {
                        clearTimeout(this.timer);
                    }
                }
            },
            m: {
                show() {
                    var { bubbleList: e, bubbleType: t } = this;
                    var { bubbleIdx: b } = this;
                    if (e && 0 !== e.length) {
                        var s = (b + 1) % e.length;
                        var h = e[s];
                        this.s(
                            {
                                show: true,
                                bubbleIdx: s
                            },
                            () => {
                                this.timer = setTimeout(() => {
                                    this.hide();
                                }, i(t).showTime);
                            }
                        );
                        this.t('bubbleChange', {
                            bubbleInfo: h
                        });
                    }
                },
                hide() {
                    var { bubbleIdx: e, bubbleList: t, turnIntervalTime: b, bubbleType: s } = this;
                    var h = i(s).hideTime;
                    var l = (e === t.length - 1 ? b : h) || h;
                    this.s(
                        {
                            show: false
                        },
                        () => {
                            this.timer = setTimeout(() => {
                                this.show();
                            }, l);
                        }
                    );
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/$/ce.js'
    }
);
require('./activityAsy/$/ce.js');
__wxRoute = 'activityAsy/a/c';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/c.js';
define(
    'activityAsy/a/c.js',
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

        var e = require('../../c');
        var t = require('../$/b3');
        (0, e.p)({
            p: {
                bubbleList: [4, []],
                isSkuEternity: [2, false]
            },
            d: {
                curBubble: {
                    avatar: '',
                    nickname: '',
                    timeStr: '',
                    actionStr: '',
                    actionType: t.B.VISIT
                },
                typeText: {
                    1: '正在浏览',
                    2: '已加购',
                    3: '已经跟团',
                    4: '已经订阅'
                },
                BUBBLE_ACTION_TYPE: t.B
            },
            m: {
                handleBubbleChange(t) {
                    var { bubbleInfo: b } = (0, e.g)(t);
                    this.s({
                        curBubble: b
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/c.js'
    }
);
require('./activityAsy/a/c.js');
