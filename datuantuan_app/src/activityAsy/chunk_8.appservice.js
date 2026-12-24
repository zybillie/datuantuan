$gwx4_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_38 || [];
        function gz$gwx4_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_38_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showLuckyOrderDialog']]);
                Z([3, 'close']);
                Z([3, 'act']);
                Z([3, 'blp']);
                Z([[6], [[7], [3, 'awardRecordList']], [3, 'length']]);
                Z([[7], [3, 'awardRecordList']]);
                Z([3, 'index']);
                Z([3, 'bls']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'handleShowRule']);
                Z([3, 'blv']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/563a.png.slim.png']);
                Z([3, 'closeRuleDialog']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_38 = true;
        var x = ['./activityAsy/a/6/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_38_1();
            var c6Q = _v();
            _(r, c6Q);
            if (_oz(z, 0, e, s, gg)) {
                c6Q.wxVkey = 1;
                var h7Q = _mz(z, 'c', ['bind:close', 1, 'closeType', 1], [], e, s, gg);
                var o8Q = _n('v');
                _rz(z, o8Q, 'class', 3, e, s, gg);
                var c9Q = _v();
                _(o8Q, c9Q);
                if (_oz(z, 4, e, s, gg)) {
                    c9Q.wxVkey = 1;
                    var o0Q = _v();
                    _(c9Q, o0Q);
                    var lAR = function (tCR, aBR, eDR, gg) {
                        var oFR = _mz(z, 'j', ['externalClass', 7, 'src', 1], [], tCR, aBR, gg);
                        _(eDR, oFR);
                        return eDR;
                    };
                    o0Q.wxXCkey = 4;
                    _2z(z, 5, lAR, e, s, gg, o0Q, 'item', 'index', 'index');
                }
                var xGR = _mz(z, 'v', ['bindtap', 9, 'class', 1], [], e, s, gg);
                var oHR = _n('g');
                _rz(z, oHR, 'src', 11, e, s, gg);
                _(xGR, oHR);
                _(o8Q, xGR);
                c9Q.wxXCkey = 1;
                c9Q.wxXCkey = 3;
                _(h7Q, o8Q);
                _(c6Q, h7Q);
            } else {
                c6Q.wxVkey = 2;
                var fIR = _mz(z, 'c', ['bind:close', 12, 'closeType', 1], [], e, s, gg);
                _(c6Q, fIR);
            }
            c6Q.wxXCkey = 1;
            c6Q.wxXCkey = 3;
            c6Q.wxXCkey = 3;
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
                g = '$gwx4_XC_38';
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
    $gwx4_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/6/a.wxml'] = [$gwx4_XC_38, './activityAsy/a/6/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/6/a.wxml'] = $gwx4_XC_38('./activityAsy/a/6/a.wxml');
}
__wxRoute = 'activityAsy/a/6/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/6/a.js';
define(
    'activityAsy/a/6/a.js',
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
        var a = require('../../../c');
        var t = [
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/7e45.png.slim.png',
                nickName: '晨***醒',
                awardTime: '5分钟前'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/3b7c.png.slim.png',
                nickName: '哪***子',
                awardTime: '3小时前'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/8293.png.slim.png',
                nickName: '有**好',
                awardTime: '9小时前'
            }
        ];
        (0, a.p)({
            p: {
                assistOrderFreeSn: [
                    0,
                    '',
                    function (e) {
                        if (e) {
                            this.lD();
                            this.lE();
                        }
                    }
                ],
                showLuckyOrderDialog: [2, false]
            },
            d: {
                couponPackAmount: ''
            },
            lifetimes: {
                attached() {
                    this.$impr({
                        page_el_sn: 9667013
                    });
                }
            },
            m: {
                lD: (0, a._)(function () {
                    var that = this;
                    var { assistOrderFreeSn: r } = that;
                    return (0, a.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/assist_order_free/bis/award_bubble/query',
                                $c: true,
                                data: {
                                    assist_order_free_sn: r
                                }
                            })
                            .catch(a.e),
                        function (r) {
                            if (null == r ? void 0 : r.result) {
                                var { awardRecordList: i } = r.result;
                                var o = (i || []).map((t) =>
                                    e(
                                        e({}, t),
                                        {},
                                        {
                                            awardTime: (0, a.ao)(t.awardTime)
                                        }
                                    )
                                );
                                that.s({
                                    awardRecordList: o.length ? o : t
                                });
                            }
                        }
                    );
                }),
                lE() {
                    var { assistOrderFreeSn: e } = this;
                    this.$baseRequest({
                        url: '/api/ktt_gameplay/assist_order_free/bis/base_info/detail_query',
                        $c: true,
                        data: {
                            assist_order_free_sn: e
                        }
                    })
                        .then((e) => {
                            var { assistOrderFreeBaseInfoVo: t } = (null == e ? void 0 : e.result) || {};
                            var { inviteConfig: s } = t || {};
                            var { couponPackAmount: r } = (null == s ? void 0 : s.couponPack) || {};
                            this.s({
                                couponPackAmount: a.N.price(r, 100)
                            });
                        })
                        .catch(a.e);
                },
                close(e) {
                    var { log: t } = (0, a.g)(e);
                    if (t) {
                        this.$click({
                            page_el_sn: t
                        });
                    }
                    this.t('close');
                },
                handleShowRule() {
                    this.t('handleShowRule');
                },
                closeRuleDialog() {
                    this.t('close', {
                        isRule: true
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/6/a.js'
    }
);
require('./activityAsy/a/6/a.js');
