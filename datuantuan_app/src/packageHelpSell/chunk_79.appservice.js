$gwx19_XC_77 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_77 || [];
        function gz$gwx19_XC_77_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleHome']);
                Z([3, '回到明星团']);
                Z([
                    [2, '!'],
                    [[7], [3, 'bg']]
                ]);
                Z([3, '推荐明星团']);
                Z(z[3]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'activityList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'e0t']);
                Z([[7], [3, 'contentStyle']]);
                Z([
                    a,
                    [3, 'dd '],
                    [
                        [2, '?:'],
                        [[7], [3, 'recDesc']],
                        [1, ''],
                        [1, 'c83']
                    ]
                ]);
                Z([[7], [3, 'recDesc']]);
                Z([3, 'loadStarActivities']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isloading']]);
                Z([3, '']);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z([[7], [3, 'bUserNo']]);
                Z([3, 'fO']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'activityList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'activityList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'Io']);
                Z([3, 's-']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'isloading']]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'activityList']], [3, 'length']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '暂无相关团购~']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_77 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_77 = true;
        var x = ['./packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_77_1();
            var eH8B = _n('r');
            _rz(z, eH8B, 'style', 0, e, s, gg);
            var xK8B = _mz(z, 'el', ['customHomeHandle', -1, 'bindhome', 1, 'customHomeText', 1, 'showHeader', 2, 'title', 3, 'usePlace', 4], [], e, s, gg);
            _(eH8B, xK8B);
            var bI8B = _v();
            _(eH8B, bI8B);
            if (_oz(z, 6, e, s, gg)) {
                bI8B.wxVkey = 1;
                var oL8B = _mz(z, 'v', ['class', 7, 'style', 1], [], e, s, gg);
                var hO8B = _n('v');
                _rz(z, hO8B, 'class', 9, e, s, gg);
                var oP8B = _v();
                _(hO8B, oP8B);
                if (_oz(z, 10, e, s, gg)) {
                    oP8B.wxVkey = 1;
                }
                var cQ8B = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var oR8B = _v();
                _(cQ8B, oR8B);
                var lS8B = function (tU8B, aT8B, eV8B, gg) {
                    var oX8B = _mz(z, 'or', ['bUserNo', 17, 'bind:updateFeedsItemEvent', 1, 'canCreateModifyGroup', 2, 'index', 3, 'item', 4], [], tU8B, aT8B, gg);
                    _(eV8B, oX8B);
                    return eV8B;
                };
                oR8B.wxXCkey = 4;
                _2z(z, 15, lS8B, e, s, gg, oR8B, 'item', 'index', 'index');
                _(hO8B, cQ8B);
                oP8B.wxXCkey = 1;
                _(oL8B, hO8B);
                var fM8B = _v();
                _(oL8B, fM8B);
                if (_oz(z, 22, e, s, gg)) {
                    fM8B.wxVkey = 1;
                }
                var xY8B = _n('t');
                _(oL8B, xY8B);
                var cN8B = _v();
                _(oL8B, cN8B);
                if (_oz(z, 23, e, s, gg)) {
                    cN8B.wxVkey = 1;
                    var oZ8B = _mz(z, 'v', ['bindtap', 24, 'class', 1], [], e, s, gg);
                    var f18B = _n('t');
                    _(oZ8B, f18B);
                    _(cN8B, oZ8B);
                }
                fM8B.wxXCkey = 1;
                cN8B.wxXCkey = 1;
                cN8B.wxXCkey = 3;
                _(bI8B, oL8B);
            }
            var oJ8B = _v();
            _(eH8B, oJ8B);
            if (_oz(z, 26, e, s, gg)) {
                oJ8B.wxVkey = 1;
                var c28B = _n('bw');
                _rz(z, c28B, 'hintText', 27, e, s, gg);
                _(oJ8B, c28B);
            }
            bI8B.wxXCkey = 1;
            bI8B.wxXCkey = 3;
            oJ8B.wxXCkey = 1;
            oJ8B.wxXCkey = 3;
            _(r, eH8B);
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
                g = '$gwx19_XC_77';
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
    $gwx19_XC_77();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'] = [
        $gwx19_XC_77,
        './packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'] = $gwx19_XC_77(
        './packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/recommendStarActivity/recommendStarActivity';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/recommendStarActivity/recommendStarActivity.js';
define(
    'packageHelpSell/pages/recommendStarActivity/recommendStarActivity.js',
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
        var r = require('../../c');
        class s extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gameplay/star/collection/query/feeds',
                            $c: true,
                            $s: true
                        },
                        t
                    ),
                    pageNumberKey: 'page_no',
                    pageSizeKey: 'page_size',
                    pageSize: 20,
                    key: 'activityNo',
                    name: 'RecoStarModel'
                });
                this.recDesc = '';
            }
            formatList(e) {
                var { starLeaderActivityFeedList: r = [], recDesc: s } = e;
                this.recDesc = s;
                return r.map(t.gv);
            }
        }
        (0, t.f_)({
            pageProperties: r.bF,
            behaviors: [t.g8, r.bG],
            withTicket: true,
            initProperties: {
                collectionSn: '',
                straModel: null
            },
            data: {
                activityList: [],
                bUserNo: '',
                recDesc: '',
                isloading: true,
                hasMore: false,
                contentStyle: '',
                bg: ''
            },
            methods: {
                onLoad() {
                    (0, t.g2)();
                    var { collection_sn: r, bg: s, color: a } = this.$query;
                    this.s(
                        e(
                            {
                                bUserNo: this.$getCurrentProxyUserNo() || (0, t.ae)()
                            },
                            s
                                ? {
                                      bg: s,
                                      contentStyle: 'background: ' + a
                                  }
                                : {}
                        )
                    );
                    this.collectionSn = r;
                    this.loadStarActivities();
                    this.$prepareShare({
                        cardMsgFromServer: {
                            shareScene: 72,
                            path: t.L.recommendStarActivity,
                            params: {
                                collection_sn: r,
                                bg: s,
                                color: a
                            }
                        }
                    }).then(() => {
                        if (this.q()) {
                            (0, t.g4)();
                        }
                    });
                },
                getModel() {
                    this.straModel ||
                        (this.straModel = new s({
                            data: {
                                collectionSn: this.collectionSn
                            }
                        }));
                    return this.straModel;
                },
                onShareAppMessage() {
                    return this.$share();
                },
                loadStarActivities() {
                    var e = this.getModel();
                    this.s({
                        isloading: true
                    });
                    return e
                        .getNextPage()
                        .then((t) => {
                            var { list: r = [], pageNumber: s, hasMore: a, abort: i } = t;
                            if (!i) {
                                var o = 1 === s;
                                var c = {
                                    hasMore: a,
                                    activityList: o ? r : this.activityList.concat(r),
                                    isloading: false
                                };
                                if (o) {
                                    Object.assign(c, {
                                        recDesc: e.recDesc || ''
                                    });
                                }
                                this.s(c);
                            }
                        })
                        .catch(() => {
                            this.s({
                                isloading: false,
                                hasMore: false
                            });
                        });
                },
                handleHome() {
                    (0, t.dz)({
                        url: t.L.todayStarCaptains
                    });
                },
                Io() {
                    (0, t.O)({
                        url: t.L.todayStarCaptains
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/recommendStarActivity/recommendStarActivity.js'
    }
);
require('./packageHelpSell/pages/recommendStarActivity/recommendStarActivity.js');
