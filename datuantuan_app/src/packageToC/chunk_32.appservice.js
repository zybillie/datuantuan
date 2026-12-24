$gwx14_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_26 || [];
        function gz$gwx14_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'Y6']);
                Z([3, 'a8x']);
                Z([3, 'wx/2a45']);
                Z([3, 'ia']);
                Z([[7], [3, 'showTitleTip']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'receiveCouponList']], [3, 'length']],
                    [[7], [3, 'receiveHasMore']]
                ]);
                Z([3, 'cxc']);
                Z([3, 'Y5']);
                Z([3, 'b9t']);
                Z([3, 'wx/9c24']);
                Z([3, 'duq']);
                Z([3, 'queryReceiveCouponList']);
                Z([[7], [3, 'receiveHasMore']]);
                Z([[7], [3, 'isReceiveLoading']]);
                Z([3, '没有更多了']);
                Z([1, 250]);
                Z([[7], [3, 'receiveCouponList']]);
                Z([3, 'index']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isReceiveLoading']]
                ]);
                Z([3, '暂无可领的优惠券']);
                Z([3, 'goods']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'receiveCouponList']], [3, 'length']]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'receiveHasMore']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isReceiveLoading']]
                        ]
                    ],
                    [[6], [[7], [3, 'hotFeedsListData']], [3, 'length']]
                ]);
                Z([3, '9483694']);
                Z([3, 'bs']);
                Z([[7], [3, 'hotFeedsHasMore']]);
                Z([[7], [3, 'hotFeedsLoading']]);
                Z(z[15]);
                Z([1, 200]);
                Z([[7], [3, 'hotFeedsListData']]);
                Z([3, 'activityNo']);
                Z([3, 'navToGroupByEvent']);
                Z([3, 'bt']);
                Z([3, 'ci']);
                Z([3, 'hotFeedsListData']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ],
                    [1, 'e48'],
                    [1, '']
                ]);
                Z([[7], [3, 'index']]);
                Z(z[19]);
                Z([[7], [3, 'hotTrackingInfo']]);
                Z([3, 'bu']);
                Z([[7], [3, 'hotShareParams']]);
                Z([3, 'sharepanelc']);
                Z([[7], [3, 'hotShowShare']]);
                Z([[6], [[7], [3, 'hotShareParams']], [3, 'shareScene']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_26 = true;
        var x = ['./packageToC/pages/couponReceive/couponReceive.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_26_1();
            var oVNB = _n('r');
            _rz(z, oVNB, 'style', 0, e, s, gg);
            var lYNB = _n('el');
            lYNB.attr['usePlace'] = true;
            var aZNB = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
            var e2NB = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(aZNB, e2NB);
            var t1NB = _v();
            _(aZNB, t1NB);
            if (_oz(z, 5, e, s, gg)) {
                t1NB.wxVkey = 1;
            }
            t1NB.wxXCkey = 1;
            _(lYNB, aZNB);
            _(oVNB, lYNB);
            var cWNB = _v();
            _(oVNB, cWNB);
            if (_oz(z, 6, e, s, gg)) {
                cWNB.wxVkey = 1;
                var b3NB = _n('v');
                _rz(z, b3NB, 'class', 7, e, s, gg);
                var o4NB = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
                var x5NB = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                _(o4NB, x5NB);
                _(b3NB, o4NB);
                var o6NB = _mz(z, 's', ['bind:loadMore', 12, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var f7NB = _v();
                _(o6NB, f7NB);
                var c8NB = function (o0NB, h9NB, cAOB, gg) {
                    var lCOB = _n('vh');
                    _rz(z, lCOB, 'item', 19, o0NB, h9NB, gg);
                    _(cAOB, lCOB);
                    return cAOB;
                };
                f7NB.wxXCkey = 4;
                _2z(z, 17, c8NB, e, s, gg, f7NB, 'item', 'index', 'index');
                _(b3NB, o6NB);
                _(cWNB, b3NB);
            } else if (_oz(z, 20, e, s, gg)) {
                cWNB.wxVkey = 2;
                var aDOB = _mz(z, 'bw', ['hintText', 21, 'type', 1], [], e, s, gg);
                _(cWNB, aDOB);
            }
            var oXNB = _v();
            _(oVNB, oXNB);
            if (_oz(z, 23, e, s, gg)) {
                oXNB.wxVkey = 1;
                var tEOB = _mz(z, 'e', ['useNew', -1, 'log', 24], [], e, s, gg);
                _(oXNB, tEOB);
                var eFOB = _mz(z, 's', ['bind:loadMore', 25, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var bGOB = _v();
                _(eFOB, bGOB);
                var oHOB = function (oJOB, xIOB, fKOB, gg) {
                    var hMOB = _mz(
                        z,
                        'h0',
                        [
                            'enableFeedsHpV1G2',
                            -1,
                            'showHelpSellSelfGroup',
                            -1,
                            'bind:onClick',
                            32,
                            'bind:onShare',
                            1,
                            'bind:updateFeedsItemEvent',
                            2,
                            'data-list-name',
                            3,
                            'externalClass',
                            4,
                            'index',
                            5,
                            'item',
                            6,
                            'trackingInfo',
                            7
                        ],
                        [],
                        oJOB,
                        xIOB,
                        gg
                    );
                    _(fKOB, hMOB);
                    return fKOB;
                };
                bGOB.wxXCkey = 4;
                _2z(z, 30, oHOB, e, s, gg, bGOB, 'item', 'index', 'activityNo');
                _(oXNB, eFOB);
            }
            var oNOB = _n('t');
            _(oVNB, oNOB);
            var cOOB = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'externalLink', -1, 'newVersion', -1, 'bind:close', 40, 'shareParams', 1, 'sharePosition', 2, 'show', 3, 'type', 4],
                [],
                e,
                s,
                gg
            );
            _(oVNB, cOOB);
            cWNB.wxXCkey = 1;
            cWNB.wxXCkey = 3;
            cWNB.wxXCkey = 3;
            oXNB.wxXCkey = 1;
            oXNB.wxXCkey = 3;
            _(r, oVNB);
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
                g = '$gwx14_XC_26';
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
    $gwx14_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/couponReceive/couponReceive.wxml'] = [$gwx14_XC_26, './packageToC/pages/couponReceive/couponReceive.wxml'];
} else {
    __wxAppCode__['packageToC/pages/couponReceive/couponReceive.wxml'] = $gwx14_XC_26('./packageToC/pages/couponReceive/couponReceive.wxml');
}
__wxRoute = 'packageToC/pages/couponReceive/couponReceive';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/couponReceive/couponReceive.js';
define(
    'packageToC/pages/couponReceive/couponReceive.js',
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

        var e = require('../../../c');
        var i = require('../../c');
        require('../../../n/bh/a');
        (0, e.f_)({
            pageProperties: i.p,
            behaviors: [e.j0, e.ge, i.r],
            initProperties: {},
            data: {
                showTitleTip: false
            },
            methods: {
                onSign() {
                    this.queryReceiveCouponList();
                    this.bs();
                },
                navToGroupByEvent(i) {
                    var { activityNo: t, displayType: r } = (0, e.g)(i);
                    (0, e.bK)(t, {
                        displayType: r
                    });
                },
                Y5() {
                    (0, e.O)({
                        url: e.L.couponCenter
                    });
                },
                Y6() {
                    this.s({
                        showTitleTip: !this.showTitleTip
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/couponReceive/couponReceive.js'
    }
);
require('./packageToC/pages/couponReceive/couponReceive.js');
