$gwx14_XC_45 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_45 || [];
        function gz$gwx14_XC_45_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'show']],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'activityFeedList']], [3, 'length']],
                        [[7], [3, 'showEmptyList']]
                    ]
                ]);
                Z([3, 'hot-feeds external-class']);
                Z([[7], [3, 'customHotFeedsHeader']]);
                Z([3, 'header']);
                Z([[7], [3, 'inAllFollowerGray']]);
                Z([[6], [[7], [3, 'activityFeedList']], [3, 'length']]);
                Z([3, 'loadHotFeeds']);
                Z([[7], [3, 'hasMoreHotFeeds']]);
                Z([[7], [3, 'isLoadingHotFeeds']]);
                Z([3, 'transparent']);
                Z([3, '没有更多团购了']);
                Z([1, 250]);
                Z([3, 'hotFeedsActivity']);
                Z([[7], [3, 'activityFeedList']]);
                Z([3, 'index']);
                Z([3, 'navToGroupDetail']);
                Z([3, 'aby']);
                Z([[7], [3, 'index']]);
                Z([3, 'fb']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'activityNo']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'SIGN_UP']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'discountInfoList']], [3, 'length']],
                    [[6], [[7], [3, 'hotFeedsActivity']], [3, 'redPacketGroup']]
                ]);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'redPacketGroup']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']],
                    [[6], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']], [3, 'length']]
                ]);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']]);
                Z(z[14]);
                Z([3, 'ab_']);
                Z([3, 'ab-']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'img']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'img']], [3, 'picUrl']]
                ]);
                Z([[7], [3, 'showEmptyList']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_45 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_45 = true;
        var x = ['./packageToC/$/c4.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_45_1();
            var oJ9B = _v();
            _(r, oJ9B);
            if (_oz(z, 0, e, s, gg)) {
                oJ9B.wxVkey = 1;
                var lK9B = _n('v');
                _rz(z, lK9B, 'class', 1, e, s, gg);
                var aL9B = _v();
                _(lK9B, aL9B);
                if (_oz(z, 2, e, s, gg)) {
                    aL9B.wxVkey = 1;
                    var eN9B = _n('slot');
                    _rz(z, eN9B, 'name', 3, e, s, gg);
                    _(aL9B, eN9B);
                } else if (_oz(z, 4, e, s, gg)) {
                    aL9B.wxVkey = 2;
                } else {
                    aL9B.wxVkey = 3;
                }
                var tM9B = _v();
                _(lK9B, tM9B);
                if (_oz(z, 5, e, s, gg)) {
                    tM9B.wxVkey = 1;
                    var bO9B = _mz(z, 's', ['bind:loadMore', 6, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var oP9B = _v();
                    _(bO9B, oP9B);
                    var xQ9B = function (fS9B, oR9B, cT9B, gg) {
                        var oV9B = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-index', 2], [], fS9B, oR9B, gg);
                        var cW9B = _mz(z, 'e', ['bind:onImpr', 18, 'data-activity-no', 1], [], fS9B, oR9B, gg);
                        var oX9B = _v();
                        _(cW9B, oX9B);
                        if (_oz(z, 20, fS9B, oR9B, gg)) {
                            oX9B.wxVkey = 1;
                        }
                        var lY9B = _v();
                        _(cW9B, lY9B);
                        if (_oz(z, 21, fS9B, oR9B, gg)) {
                            lY9B.wxVkey = 1;
                            var t19B = _v();
                            _(lY9B, t19B);
                            if (_oz(z, 22, fS9B, oR9B, gg)) {
                                t19B.wxVkey = 1;
                            }
                            t19B.wxXCkey = 1;
                        }
                        var aZ9B = _v();
                        _(cW9B, aZ9B);
                        if (_oz(z, 23, fS9B, oR9B, gg)) {
                            aZ9B.wxVkey = 1;
                            var e29B = _v();
                            _(aZ9B, e29B);
                            var b39B = function (x59B, o49B, o69B, gg) {
                                var c89B = _n('v');
                                _rz(z, c89B, 'class', 26, x59B, o49B, gg);
                                var o09B = _mz(z, 'j', ['externalClass', 27, 'mode', 1, 'src', 2], [], x59B, o49B, gg);
                                _(c89B, o09B);
                                var h99B = _v();
                                _(c89B, h99B);
                                if (_oz(z, 30, x59B, o49B, gg)) {
                                    h99B.wxVkey = 1;
                                }
                                h99B.wxXCkey = 1;
                                _(o69B, c89B);
                                return o69B;
                            };
                            e29B.wxXCkey = 4;
                            _2z(z, 24, b39B, fS9B, oR9B, gg, e29B, 'item', 'index', 'index');
                        }
                        oX9B.wxXCkey = 1;
                        lY9B.wxXCkey = 1;
                        aZ9B.wxXCkey = 1;
                        aZ9B.wxXCkey = 3;
                        _(oV9B, cW9B);
                        _(cT9B, oV9B);
                        return cT9B;
                    };
                    oP9B.wxXCkey = 4;
                    _2z(z, 13, xQ9B, e, s, gg, oP9B, 'hotFeedsActivity', 'index', 'index');
                    _(tM9B, bO9B);
                } else if (_oz(z, 31, e, s, gg)) {
                    tM9B.wxVkey = 2;
                }
                aL9B.wxXCkey = 1;
                tM9B.wxXCkey = 1;
                tM9B.wxXCkey = 3;
                _(oJ9B, lK9B);
            }
            oJ9B.wxXCkey = 1;
            oJ9B.wxXCkey = 3;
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
                g = '$gwx14_XC_45';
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
    $gwx14_XC_45();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/c4.wxml'] = [$gwx14_XC_45, './packageToC/$/c4.wxml'];
} else {
    __wxAppCode__['packageToC/$/c4.wxml'] = $gwx14_XC_45('./packageToC/$/c4.wxml');
}
__wxRoute = 'packageToC/$/c4';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/c4.js';
define(
    'packageToC/$/c4.js',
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
        var t = require('c5');
        (0, e.p)({
            externalClasses: ['external-class'],
            options: {
                multipleSlots: true
            },
            b: [t.b],
            p: {
                show: [2, true],
                customLoad: [2, false],
                customHotFeedsHeader: [2, false],
                TRACKING_INFO: [3, {}],
                collectionActivityNo: [0, ''],
                ownerUserNo: [0, ''],
                showEmptyList: [2, false],
                recSceneKey: [0, '']
            },
            d: {},
            lifetimes: {
                attached: (0, e._)(function () {
                    var that = this;
                    return (0, e.D)(function () {
                        if (!that.customLoad) {
                            return (0, e.f)(that.reloadHotFeeds(), function (e) {
                                that.t('loaded', e);
                            });
                        }
                    });
                })
            },
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/c4.js'
    }
);
require('./packageToC/$/c4.js');
