$gwx4_XC_28 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_28 || [];
        function gz$gwx4_XC_28_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'top: 31%;  transform: translate(-50%, 0);']);
                Z([
                    a,
                    [3, 'z-index: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'pressUrlStatus']],
                        [1, 1],
                        [1, 0]
                    ]
                ]);
                Z([3, 'wx/4ef4']);
                Z([3, 'he']);
                Z([3, 'wx/deb8']);
                Z(z[5]);
                Z([3, 'hf']);
                Z([3, 'boxItem']);
                Z([[7], [3, 'boxStatus']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'prizeGoodsImgs']], [[7], [3, 'index']]]);
                Z([[7], [3, 'item']]);
                Z([3, 'fj']);
                Z([3, 'bottom']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_28 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_28 = true;
        var x = ['./activityAsy/a/v.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_28_1();
            var lMM = _mz(z, 'c', ['bind:close', 0, 'showClose', 1, 'styles', 1], [], e, s, gg);
            var aNM = _mz(z, 'a', ['externalStyle', 3, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(lMM, aNM);
            var tOM = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
            _(lMM, tOM);
            var ePM = _n('v');
            _rz(z, ePM, 'class', 8, e, s, gg);
            var bQM = _v();
            _(ePM, bQM);
            var oRM = function (oTM, xSM, fUM, gg) {
                var hWM = _v();
                _(fUM, hWM);
                var oXM = function (oZM, cYM, l1M, gg) {
                    var t3M = _mz(z, 'a', ['src', 13, 'vClass', 1], [], oZM, cYM, gg);
                    _(l1M, t3M);
                    return l1M;
                };
                hWM.wxXCkey = 4;
                _2z(z, 12, oXM, oTM, xSM, gg, hWM, 'item', 'index', '');
                return fUM;
            };
            bQM.wxXCkey = 4;
            _2z(z, 10, oRM, e, s, gg, bQM, 'boxItem', 'index', 'index');
            var e4M = _n('slot');
            _rz(z, e4M, 'name', 15, e, s, gg);
            _(ePM, e4M);
            _(lMM, ePM);
            _(r, lMM);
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
                g = '$gwx4_XC_28';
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
    $gwx4_XC_28();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/v.wxml'] = [$gwx4_XC_28, './activityAsy/a/v.wxml'];
} else {
    __wxAppCode__['activityAsy/a/v.wxml'] = $gwx4_XC_28('./activityAsy/a/v.wxml');
}
__wxRoute = 'activityAsy/a/v';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/v.js';
define(
    'activityAsy/a/v.js',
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
        var e = require('../$/ij');
        var i = require('../$/g6');
        var r = {
            empty2: 'https://promotion.pddpic.com/promo/ktt/wx/80da.png.slim.png',
            empty1: 'https://promotion.pddpic.com/promo/ktt/wx/d646.png.slim.png',
            1: 'https://promotion.pddpic.com/promo/ktt/wx/ac54.png.slim.png',
            2: 'https://promotion.pddpic.com/promo/ktt/wx/12bb.png.slim.png',
            3: 'https://promotion.pddpic.com/promo/ktt/wx/07a0.png.slim.png',
            4: 'https://promotion.pddpic.com/promo/ktt/wx/2dc4.png.slim.png'
        };
        (0, t.p)({
            options: {
                multipleSlots: true
            },
            p: {
                times: [
                    1,
                    0,
                    function (t) {
                        if (t) {
                            this.s({
                                localTimes: t
                            });
                        }
                    }
                ],
                wheelId: [0, ''],
                lwStatus: [1, 1],
                prizeCount: [1, 1],
                lwPrizelist: [
                    4,
                    [],
                    function (t) {
                        if (t && t.length) {
                            this.lm(t);
                        }
                    }
                ],
                status: [1, t.M.DOING],
                selfMock: [2, false]
            },
            d: {
                isStart: false,
                localTimes: 0,
                coverImg: false,
                goodsInterval: 90,
                pressUrlStatus: false,
                dialogId: 1,
                lwShowStatus: i.l,
                cycleCount: 13,
                prizeTargetMap: {},
                prizeGoodsImgs: {},
                boxStatus: [0, 1, 2],
                prizeInfo: {}
            },
            lifetimes: {
                attached() {
                    this.ll();
                }
            },
            m: {
                ll() {
                    var e = uni.createSelectorQuery().in(this);
                    e.select('#wheel-boxs-container').boundingClientRect();
                    e.exec((e) => {
                        var { prizeCount: i } = this;
                        var r = (0, t.k)(e, '0.height');
                        r = (0, t.ab)(r);
                        if ((r /= 13 * (i < 3 ? 3 : i))) {
                            this.s({
                                goodsInterval: r
                            });
                        }
                    });
                },
                lm(t) {
                    if (void 0 === t) {
                        t = [];
                    }
                    var e = {};
                    if (t.length) {
                        if (1 === t.length) {
                            var i = t[0];
                            e = {
                                0: [r[i.prizeType], r.empty2, r.empty1],
                                1: [r[i.prizeType], r.empty2, r.empty1],
                                2: [r[i.prizeType], r.empty2, r.empty1]
                            };
                        } else {
                            var o = [];
                            if (2 === t.length) {
                                var s = t[0];
                                var a = t[1];
                                o = [r[s.prizeType], r[a.prizeType], r.empty1];
                            } else {
                                t.forEach((t) => {
                                    o.push(r[t.prizeType]);
                                });
                            }
                            e = {
                                0: o,
                                1: o,
                                2: o
                            };
                        }
                        for (
                            var p = {
                                    0: [],
                                    1: [],
                                    2: []
                                },
                                l = 0;
                            l < 13;
                            l++
                        ) {
                            Object.keys(e).forEach((t) => {
                                p[t] = p[t].concat(e[t]);
                            });
                        }
                        this.s({
                            prizeGoodsImgs: p
                        });
                    }
                },
                ln: (0, t._)(function () {
                    var that = this;
                    var { isStart: i, localTimes: r, lwStatus: o, selfMock: s } = that;
                    if (i || 1 !== o || r < 1) {
                        return r < 1 && 1 === o
                            ? void that.t('rollingEnd', {
                                  prizeLevel: 0,
                                  noChance: true
                              })
                            : void 0;
                    }
                    try {
                        uni.vibrateShort({
                            type: 'medium'
                        });
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                    }
                    return (0, t.d)(
                        function () {
                            if (!s) {
                                return (0, t.f)(that.kT(), function (i) {
                                    if (i) {
                                        var r = ((0, t.k)(that, 'prizeInfo.prizeLevel') || 0) - 1;
                                        that.rollUp({
                                            luckyNum: r
                                        });
                                        (0, t.K)({
                                            type: 'rotate_lucky_wheel',
                                            tags: {
                                                rotateLuckyWheel: 'slotMachine'
                                            }
                                        });
                                    } else {
                                        that.s({
                                            isStart: false,
                                            lwStatus: 999
                                        });
                                        (0, t.h)({
                                            title: '暂不可抽奖',
                                            icon: 'none',
                                            image: '',
                                            duration: 1500
                                        });
                                    }
                                });
                            }
                            var { prizeCount: i } = that;
                            var r = that.lo(i + 2);
                            if (r > i) {
                                r = 0;
                            }
                            that.s({
                                prizeInfo: {
                                    prizeLevel: r
                                }
                            });
                            that.rollUp({
                                luckyNum: r - 1
                            });
                        },
                        function () {
                            that.s({
                                pressUrlStatus: true,
                                localTimes: --that.localTimes,
                                isStart: true
                            });
                        }
                    );
                }),
                closeDialog() {
                    if (this.isStart) {
                        return false;
                    }
                    this.t('close');
                },
                lo: (t) => Math.ceil(Math.random() * t),
                lp(t) {
                    var e = [];
                    var i = {};
                    for (t = t > 3 ? t : 3; e.length < 3; ) {
                        var r = this.lo(t);
                        if (-1 === e.indexOf(r)) {
                            e.push(r);
                        }
                        e.forEach((t, e) => {
                            i[e] = t;
                        });
                    }
                    return i;
                },
                rollUp(t) {
                    var { luckyNum: e = -1 } = void 0 === t ? {} : t;
                    var { prizeCount: i } = this;
                    var r = this.lp(i);
                    var o = {
                        0: e,
                        1: e,
                        2: e
                    };
                    e < 0
                        ? this.s({
                              prizeTargetMap: r
                          })
                        : this.s({
                              prizeTargetMap: o
                          });
                    var s = null;
                    setTimeout(() => {
                        s = setInterval(() => {
                            this.s({
                                coverImg: !this.coverImg
                            });
                        }, 150);
                    }, 2950);
                    setTimeout(() => {
                        this.s({
                            isStart: false
                        });
                        if (s) {
                            clearInterval(s);
                        }
                        this.t('rollingEnd', this.prizeInfo);
                        this.s({
                            pressUrlStatus: false,
                            coverImg: false
                        });
                    }, 3700);
                },
                kT: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        (0, e.l)({
                            data: {
                                wheel_id: that.wheelId
                            }
                        }).catch(t.e),
                        function (e) {
                            var r = (0, t.k)((e = e || {}), 'result.rotateStatus');
                            var o = (0, t.k)(e, 'result.prizeInfo');
                            that.s({
                                prizeInfo: o || {}
                            });
                            return !![1, 2].includes(r) && e;
                        }
                    );
                }),
                kY() {
                    if (this.isStart) {
                        return false;
                    }
                    this.t('myPrize');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/v.js'
    }
);
require('./activityAsy/a/v.js');
