$gwx14_XC_50 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_50 || [];
        function gz$gwx14_XC_50_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'avatars']]);
                Z([3, 'url']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 1]
                    ],
                    [1, 'nV'],
                    [1, '']
                ]);
                Z([
                    a,
                    [3, 'ur '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'firstHidden']],
                        [1, 'uv'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'fadeIn']],
                        [1, 'us'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'moveRight']],
                        [1, 'ut'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'fadeOut']],
                        [1, 'uu'],
                        [1, '']
                    ],
                    [3, ' avatar-wrap-class']
                ]);
                Z([[7], [3, 'index']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'style']], [3, '; width: '], [[7], [3, 'width']], [3, 'px; height: '], [[7], [3, 'width']], [3, 'px']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_50 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_50 = true;
        var x = ['./packageToC/$/cb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_50_1();
            var x7DC = _v();
            _(r, x7DC);
            var o8DC = function (c0DC, f9DC, hAEC, gg) {
                var cCEC = _mz(z, 'v', ['bind:transitionend', 2, 'class', 1, 'data-idx', 2, 'style', 3], [], c0DC, f9DC, gg);
                var oDEC = _mz(z, 'g', ['externalClass', 6, 'src', 1], [], c0DC, f9DC, gg);
                _(cCEC, oDEC);
                _(hAEC, cCEC);
                return hAEC;
            };
            x7DC.wxXCkey = 4;
            _2z(z, 0, o8DC, e, s, gg, x7DC, 'item', 'index', 'url');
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
                g = '$gwx14_XC_50';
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
    $gwx14_XC_50();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/cb.wxml'] = [$gwx14_XC_50, './packageToC/$/cb.wxml'];
} else {
    __wxAppCode__['packageToC/$/cb.wxml'] = $gwx14_XC_50('./packageToC/$/cb.wxml');
}
__wxRoute = 'packageToC/$/cb';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/cb.js';
define(
    'packageToC/$/cb.js',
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

        var t = require('../../@babel/runtime/w');
        var o = require('../../c');
        var i = [
            'https://promotion.pddpic.com/promo/ktt/wx/2541.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/2f41.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/c935.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/04ae.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/4e77.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/e15a.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/064a.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/b848.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/8748.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/261c.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/1039.png.slim.png',
            'https://promotion.pddpic.com/promo/ktt/wx/4626.png.slim.png'
        ];
        var a = {};
        function p(t) {
            var { avatarPool: o = i, maxLoopNum: p, cacheKey: r = '' } = t;
            if (r && a[r]) {
                return a[r];
            }
            var n = (function (t) {
                for (var o, i, a = t.length; 0 !== a; ) {
                    i = Math.floor(Math.random() * a);
                    o = t[(a -= 1)];
                    t[a] = t[i];
                    t[i] = o;
                }
                return t;
            })(o).slice(0, p);
            if (r) {
                a[r] = n;
            }
            return n;
        }
        (0, o.p)({
            externalClasses: ['avatar-wrap-class'],
            p: {
                showAnimation: [2, true],
                collectionActivityNo: [0, ''],
                width: [1, 30],
                avatarPool: [4, i],
                maxLoopNums: [1, 0]
            },
            d: {
                avatars: []
            },
            timer: null,
            randomAvatarList: [],
            lifetimes: {
                created() {
                    this.randomAvatarList = [];
                },
                attached() {
                    this.nT();
                },
                detached() {
                    if (this.timer) {
                        clearTimeout(this.timer);
                    }
                }
            },
            m: {
                nT() {
                    var { collectionActivityNo: t, avatarPool: o, maxLoopNums: a } = this;
                    var r = o ? o.filter((t) => !!t) : [];
                    var n = Math.min(Math.floor(r.length / 2), 4) || 4;
                    this.randomAvatarList = p({
                        avatarPool: r.length > 0 ? r : i,
                        maxLoopNum: a,
                        cacheKey: t
                    });
                    var s = this.randomAvatarList.slice(0, n).map((t, o) => ({
                        url: t,
                        style: this.nU(o),
                        firstHidden: !o
                    }));
                    this.s(
                        {
                            avatars: s
                        },
                        () => {
                            if (this.showAnimation) {
                                setTimeout(() => {
                                    this.showAnimation();
                                }, 600);
                            }
                        }
                    );
                },
                nU(t) {
                    return 'margin-left: -' + this.width / 2 + 'px;z-index:' + (t > 0 ? -t : t);
                },
                showAnimation() {
                    var { avatars: t } = this;
                    var o = t.length;
                    t.forEach((t, i) => {
                        if (0 === i) {
                            t.firstHidden = false;
                            t.fadeIn = true;
                        }
                        t.moveRight = true;
                        if (i === o - 1) {
                            t.fadeOut = true;
                        }
                    });
                    this.s({
                        avatars: t
                    });
                },
                nV() {
                    var { avatars: o } = this;
                    var i = o.map((t) => t.url);
                    var a = this.randomAvatarList.filter((t) => !i.includes(t));
                    var p = o.pop();
                    var r = {
                        url: a.length > 0 ? a[0] : p.url,
                        style: ''
                    };
                    o.unshift(r);
                    var n = o.map((o, i) =>
                        t(
                            t({}, o),
                            {},
                            {
                                style: this.nU(i),
                                firstHidden: !i,
                                moveRight: false,
                                fadeOut: false
                            }
                        )
                    );
                    this.s(
                        {
                            avatars: n
                        },
                        () => {
                            this.timer = setTimeout(() => {
                                this.showAnimation();
                                this.timer = null;
                            }, 1200);
                        }
                    );
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/cb.js'
    }
);
require('./packageToC/$/cb.js');
