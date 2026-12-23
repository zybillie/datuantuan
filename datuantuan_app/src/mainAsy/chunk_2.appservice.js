$gwx3_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_14 || [];
        function gz$gwx3_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'a4c']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'canShare']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'userList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([[6], [[6], [[7], [3, 'userList']], [1, 0]], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, 'a5j']);
                Z([[7], [3, 'maxScrollCnt']]);
                Z([3, 'scroll']);
                Z([
                    a,
                    [3, 'a5l '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isRepeat']],
                            [[7], [3, 'needCicle']]
                        ],
                        [1, 'a5m'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, 'transform: translateY(-'], [[7], [3, 'scrollHeight']], [3, 'px);']]);
                Z([[7], [3, 'userList']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z(z[5]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_14 = true;
        var x = ['./mainAsy/a/2.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_14_1();
            var fGF = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'showClose', 1], [], e, s, gg);
            var cHF = _n('v');
            _rz(z, cHF, 'class', 2, e, s, gg);
            var hIF = _v();
            _(cHF, hIF);
            if (_oz(z, 3, e, s, gg)) {
                hIF.wxVkey = 1;
                var oJF = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
                _(hIF, oJF);
            } else {
                hIF.wxVkey = 2;
                var cKF = _n('v');
                _rz(z, cKF, 'class', 6, e, s, gg);
                var oLF = _v();
                _(cKF, oLF);
                if (_oz(z, 7, e, s, gg)) {
                    oLF.wxVkey = 1;
                }
                var lMF = _mz(z, 'v', ['bind:transitionend', 8, 'class', 1, 'style', 2], [], e, s, gg);
                var aNF = _v();
                _(lMF, aNF);
                var tOF = function (bQF, ePF, oRF, gg) {
                    var oTF = _mz(z, 'a', ['src', 12, 'vClass', 1], [], bQF, ePF, gg);
                    _(oRF, oTF);
                    return oRF;
                };
                aNF.wxXCkey = 4;
                _2z(z, 11, tOF, e, s, gg, aNF, 'item', 'index', '');
                _(cKF, lMF);
                oLF.wxXCkey = 1;
                _(hIF, cKF);
            }
            hIF.wxXCkey = 1;
            hIF.wxXCkey = 3;
            hIF.wxXCkey = 3;
            _(fGF, cHF);
            _(r, fGF);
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
                g = '$gwx3_XC_14';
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
    $gwx3_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/2.wxml'] = [$gwx3_XC_14, './mainAsy/a/2.wxml'];
} else {
    __wxAppCode__['mainAsy/a/2.wxml'] = $gwx3_XC_14('./mainAsy/a/2.wxml');
}
__wxRoute = 'mainAsy/a/2';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/2.js';
define(
    'mainAsy/a/2.js',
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

        var i = require('../../c');
        var t = Math.ceil((0, i.I)(70));
        (0, i.p)({
            p: {
                pageSn: [
                    1,
                    0,
                    function (i) {
                        this.s({
                            canShare: 32988 === i
                        });
                    }
                ],
                bizToastData: [
                    3,
                    {},
                    function (i) {
                        this.tS(i);
                    }
                ]
            },
            d: {
                scrollHeight: 0,
                userList: [],
                maxScrollCnt: 0,
                canShare: false,
                visitUserCnt: 0,
                isRepeat: false,
                needCicle: true
            },
            scrollTimes: 0,
            timoutTimer: null,
            m: {
                handleClose() {
                    this.t('close');
                },
                tS(t) {
                    var { visitUserCnt: s, freshFansVisitVOList: e, visitCnt: l } = t;
                    var a = [];
                    if ((null == e ? void 0 : e.length) > 5 && this.needCicle) {
                        a = e.slice(0, 5);
                    }
                    var r = e.concat(a).map((t) => {
                        var { avatar: s, nickname: e, visitTime: l, visitCnt: a } = t;
                        var r = (0, i.ao)(l);
                        var o = (0, i.eK)(e, 2);
                        return {
                            avatar: s,
                            visitLog: o + '...' + r + '查看了团购',
                            visitCnt: a,
                            userName: o + '...',
                            timeSpan: r
                        };
                    });
                    var o = (null == r ? void 0 : r.length) - 5;
                    this.s(
                        {
                            visitUserCnt: s || l,
                            userList: r,
                            maxScrollCnt: o
                        },
                        () => {
                            if (o > 0) {
                                this.scroll();
                            }
                        }
                    );
                },
                scroll() {
                    var { maxScrollCnt: i, needCicle: s } = this;
                    if (this.timoutTimer) {
                        clearTimeout(this.timoutTimer);
                    }
                    var e = 0;
                    var l = false;
                    var a = 0;
                    if (this.scrollTimes < i || s) {
                        this.scrollTimes < i ? ((this.scrollTimes += 1), (e = this.scrollTimes * t), (a = 1000)) : ((this.scrollTimes = 0), (l = true));
                        this.timoutTimer = setTimeout(() => {
                            this.s({
                                scrollHeight: e,
                                isRepeat: l
                            });
                        }, a);
                    }
                },
                handleClick() {
                    var { canShare: t } = this;
                    this.handleClose();
                    this.$click({
                        page_el_sn: 7934382
                    });
                    t ||
                        (0, i.O)({
                            url: i.L.myGroupMember,
                            params: {
                                new_visitor_dialog: 1
                            }
                        });
                }
            },
            lifetimes: {
                created() {
                    this.scrollTimes = 0;
                    this.timoutTimer = null;
                },
                attached() {
                    this.$impr({
                        page_el_sn: 7934381
                    });
                    this.t('onConfirmCommonToast');
                },
                detached() {
                    if (this.timoutTimer) {
                        clearTimeout(this.timoutTimer);
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/2.js'
    }
);
require('./mainAsy/a/2.js');
