$gwx15_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_6 || [];
        function gz$gwx15_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择团购']);
                Z([3, 'fi9']);
                Z([[6], [[7], [3, 'releaseList']], [3, 'length']]);
                Z([3, 'loadRelease']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'releaseList']]);
                Z([3, 'collectionActivityNo']);
                Z([3, 'ef']);
                Z([[6], [[7], [3, 'item']], [3, 'activityTitle']]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsMaxPrice']]);
                Z([3, 'imageItem']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'imageList']],
                    [[4], [[5]]]
                ]);
                Z([3, '*this']);
                Z([3, 'e9']);
                Z([[6], [[7], [3, 'imageItem']], [3, 'picUrl']]);
                Z([3, 'e_']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'FEEDS_IMG_DISPLAY_TYPE']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'picUrl']]
                ]);
                Z([[7], [3, 'playIcon']]);
                Z([3, 'ea']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_6 = true;
        var x = ['./packageOther/pages/chatAutoReplyActivityList/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_6_1();
            var xSM = _n('r');
            _rz(z, xSM, 'style', 0, e, s, gg);
            var oTM = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xSM, oTM);
            var fUM = _n('v');
            _rz(z, fUM, 'class', 2, e, s, gg);
            var cVM = _v();
            _(fUM, cVM);
            if (_oz(z, 3, e, s, gg)) {
                cVM.wxVkey = 1;
                var hWM = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'isLoading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oXM = _v();
                _(hWM, oXM);
                var cYM = function (l1M, oZM, a2M, gg) {
                    var e4M = _n('v');
                    _rz(z, e4M, 'class', 11, l1M, oZM, gg);
                    var b5M = _v();
                    _(e4M, b5M);
                    if (_oz(z, 12, l1M, oZM, gg)) {
                        b5M.wxVkey = 1;
                    }
                    var o6M = _v();
                    _(e4M, o6M);
                    if (_oz(z, 13, l1M, oZM, gg)) {
                        o6M.wxVkey = 1;
                    }
                    var x7M = _v();
                    _(e4M, x7M);
                    var o8M = function (c0M, f9M, hAN, gg) {
                        var cCN = _n('v');
                        _rz(z, cCN, 'class', 17, c0M, f9M, gg);
                        var lEN = _mz(z, 'a', ['lazyLoad', -1, 'src', 18, 'vClass', 1], [], c0M, f9M, gg);
                        _(cCN, lEN);
                        var oDN = _v();
                        _(cCN, oDN);
                        if (_oz(z, 20, c0M, f9M, gg)) {
                            oDN.wxVkey = 1;
                            var aFN = _mz(z, 'a', ['src', 21, 'vClass', 1], [], c0M, f9M, gg);
                            _(oDN, aFN);
                        }
                        oDN.wxXCkey = 1;
                        oDN.wxXCkey = 3;
                        _(hAN, cCN);
                        return hAN;
                    };
                    x7M.wxXCkey = 4;
                    _2z(z, 15, o8M, l1M, oZM, gg, x7M, 'imageItem', 'index', '*this');
                    b5M.wxXCkey = 1;
                    o6M.wxXCkey = 1;
                    _(a2M, e4M);
                    return a2M;
                };
                oXM.wxXCkey = 4;
                _2z(z, 9, cYM, e, s, gg, oXM, 'item', 'index', 'collectionActivityNo');
                _(cVM, hWM);
            } else {
                cVM.wxVkey = 2;
            }
            cVM.wxXCkey = 1;
            cVM.wxXCkey = 3;
            _(xSM, fUM);
            _(r, xSM);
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
                g = '$gwx15_XC_6';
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
    $gwx15_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatAutoReplyActivityList/index.wxml'] = [$gwx15_XC_6, './packageOther/pages/chatAutoReplyActivityList/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatAutoReplyActivityList/index.wxml'] = $gwx15_XC_6('./packageOther/pages/chatAutoReplyActivityList/index.wxml');
}
__wxRoute = 'packageOther/pages/chatAutoReplyActivityList/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatAutoReplyActivityList/index.js';
define(
    'packageOther/pages/chatAutoReplyActivityList/index.js',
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
        var i = require('../../$/a5');
        var t = require('../../c');
        require('../../../n/bh/a');
        (0, i.p)({
            pageProperties: t.K,
            data: {
                FEEDS_IMG_DISPLAY_TYPE: a.a0,
                playIcon: (0, a.u)('wx/3138'),
                releaseList: [],
                isLoading: false,
                isFinishLoad: false
            },
            pageNumber: 1,
            onLoad() {
                this.loadRelease();
            },
            loadRelease: (0, a._)(function () {
                var that = this;
                var { releaseList: r = [], isLoading: s } = that;
                if (!s) {
                    that.setData({
                        isLoading: true
                    });
                    return (0, a.G)(
                        (0, a.o)(
                            function () {
                                return (0, a.f)(
                                    (0, a.b)(
                                        e(
                                            e({}, t.n),
                                            {},
                                            {
                                                data: {
                                                    page_size: 5,
                                                    page_number: that.pageNumber
                                                }
                                            }
                                        )
                                    ),
                                    function (e) {
                                        var { activityFeeds: a = [] } = e.result || {};
                                        var s = a.map((e) => (0, t.o)(e));
                                        that.pageNumber++;
                                        that.setData({
                                            isFinishLoad: true,
                                            isLoading: false,
                                            hasMore: s.length > 0,
                                            releaseList: r.concat(s)
                                        });
                                    }
                                );
                            },
                            function () {
                                if (1 === that.pageNumber) {
                                    (0, a.h)({
                                        title: '服务异常，请稍后重试',
                                        icon: 'none'
                                    });
                                    setTimeout(() => {
                                        (0, a.dy)();
                                    }, 2500);
                                } else {
                                    that.setData({
                                        isLoading: false,
                                        isFinishLoad: true,
                                        hasMore: false
                                    });
                                }
                            }
                        )
                    );
                }
            }),
            handleSelect(i) {
                var { activityInfo: t } = (0, a.g)(i);
                var r = e(
                    e({}, t),
                    {},
                    {
                        isShow: true
                    }
                );
                a.J.trigger(182, r);
                (0, a.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatAutoReplyActivityList/index.js'
    }
);
require('./packageOther/pages/chatAutoReplyActivityList/index.js');
