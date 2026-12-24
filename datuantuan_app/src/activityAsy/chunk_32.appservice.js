$gwx4_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_26 || [];
        function gz$gwx4_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'gk']);
                Z([3, 'wx/5bc4']);
                Z([3, 'gl']);
                Z([[7], [3, 'showProtocol']]);
                Z([3, 'handleAgree']);
                Z([3, 'gs']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showToast']],
                    [
                        [2, '!'],
                        [[7], [3, 'kttIsAgree']]
                    ]
                ]);
                Z([3, 'h']);
                Z([[6], [[6], [[7], [3, 'bubbleList']], [[7], [3, 'bubbleIndex']]], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_26 = true;
        var x = ['./activityAsy/a/t.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_26_1();
            var o2L = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var f3L = _n('v');
            _rz(z, f3L, 'class', 2, e, s, gg);
            var h5L = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(f3L, h5L);
            var c4L = _v();
            _(f3L, c4L);
            if (_oz(z, 5, e, s, gg)) {
                c4L.wxVkey = 1;
                var o6L = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
                var c7L = _v();
                _(o6L, c7L);
                if (_oz(z, 8, e, s, gg)) {
                    c7L.wxVkey = 1;
                }
                c7L.wxXCkey = 1;
                _(c4L, o6L);
            }
            c4L.wxXCkey = 1;
            _(o2L, f3L);
            var o8L = _mz(z, 'j', ['externalClass', 9, 'src', 1], [], e, s, gg);
            _(o2L, o8L);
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
                g = '$gwx4_XC_26';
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
    $gwx4_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/t.wxml'] = [$gwx4_XC_26, './activityAsy/a/t.wxml'];
} else {
    __wxAppCode__['activityAsy/a/t.wxml'] = $gwx4_XC_26('./activityAsy/a/t.wxml');
}
__wxRoute = 'activityAsy/a/t';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/t.js';
define(
    'activityAsy/a/t.js',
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
        var o = [
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/ecf7.jpg',
                text: '上海的阑xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/8699.jpg',
                text: '北京的scxx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/744c.jpg',
                text: '广东的Caxx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/edea.jpg',
                text: '四川的四姑xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/cf79.jpg',
                text: '江苏的黄xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/d641.jpg',
                text: '安徽的柳xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/9c01.jpg',
                text: '云南的雪xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/8d47.jpg',
                text: '陕西的甜xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/5e77.jpg',
                text: '湖北的刘xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/a74c.jpg',
                text: '湖南的Saxx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/469b.jpg',
                text: '福建的维xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/0d43.jpg',
                text: '香港的Benxx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/f0e3.jpg',
                text: '台湾的林xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/8f7f.jpg',
                text: '黑龙江的老xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/be4a.jpg',
                text: '新疆的狼xx团长'
            },
            {
                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/d7a8.jpg',
                text: '西藏的仓xx团'
            }
        ];
        (0, t.p)({
            b: [t.a4],
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.lg();
                        }
                    }
                ],
                owner: [3, {}],
                recommendCommissionRate: [1, 0]
            },
            bubbleInterval: null,
            d: {
                shareParams: {},
                bubbleList: [
                    {
                        result: '赚了1092.4元'
                    },
                    {
                        result: '赚了2101元'
                    },
                    {
                        result: '赚了864元'
                    },
                    {
                        result: '赚了385元'
                    },
                    {
                        result: '赚了1423.33元'
                    },
                    {
                        result: '赚了265.7元'
                    },
                    {
                        result: '赚了354.65元'
                    },
                    {
                        result: '赚了807元'
                    },
                    {
                        result: '赚了3256.41元'
                    },
                    {
                        result: '赚了421元'
                    },
                    {
                        result: '赚了1003.1元'
                    },
                    {
                        result: '赚了632元'
                    },
                    {
                        result: '赚了546元'
                    },
                    {
                        result: '赚了289.8元'
                    },
                    {
                        result: '赚了631.23元'
                    },
                    {
                        result: '赚了523.65元'
                    }
                ].map((t, e) => Object.assign(t, o[e] || o[0])),
                bubbleIndex: 0,
                BUBBLE_GAP: 3000,
                showProtocol: false,
                kttIsAgree: false,
                showToast: false
            },
            lifetimes: {
                attached: (0, t._)(function () {
                    var that = this;
                    that.$impr({
                        page_el_sn: 4579309
                    });
                    return (0, t.f)(that.getBUserDataInfo(), function (e) {
                        var r = (0, t.a7)([t.a6.ktt_helpsell], e).length > 0;
                        that.s({
                            showProtocol: r
                        });
                    });
                }),
                detached() {
                    if (this.bubbleInterval) {
                        clearInterval(this.bubbleInterval);
                    }
                }
            },
            m: {
                closeDialog() {
                    this.$click({
                        page_el_sn: 4579322
                    });
                    this.t('close');
                },
                lf: (0, t._)(function (o) {
                    var e = false;
                    var that = this;
                    that.$click({
                        page_el_sn: 4579310
                    });
                    var { kttIsAgree: p, showProtocol: a } = that;
                    return (0, t.d)(
                        function () {
                            if (!a || p) {
                                return (0, t.D)(function () {
                                    if (p && a) {
                                        return (0, t.D)(function () {
                                            return that.$getCurrentProxyUserNo()
                                                ? (0, t.a8)(
                                                      (0, t.aa)({
                                                          protocols: [t.a6.ktt_helpsell]
                                                      })
                                                  )
                                                : (0, t.a8)(
                                                      (0, t.a9)({
                                                          protocols: [t.a6.ktt_helpsell]
                                                      })
                                                  );
                                        });
                                    }
                                });
                            }
                            that.s({
                                showToast: true
                            });
                            e = true;
                        },
                        function (p) {
                            if (e) {
                                return p;
                            }
                            var { inviteType: a } = (0, t.g)(o);
                            that.t('openRecommendHelpSellSharePanel', {
                                inviteType: a
                            });
                        }
                    );
                }),
                lg() {
                    var { BUBBLE_GAP: t } = this;
                    this.bubbleInterval = setInterval(() => {
                        this.lh();
                    }, t);
                },
                lh() {
                    var { bubbleList: t } = this;
                    var o = this.bubbleIndex;
                    o = ++o === t.length ? 0 : o;
                    this.s({
                        bubbleIndex: o
                    });
                },
                handleAgree() {
                    this.s({
                        kttIsAgree: !this.kttIsAgree
                    });
                },
                li() {
                    (0, t.a5)(t.a6.ktt_helpsell);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/t.js'
    }
);
require('./activityAsy/a/t.js');
