$gwx8_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_32 || [];
        function gz$gwx8_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'ownerAvatar']]);
                Z([3, 'c_n']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1;
        }
        function gz$gwx8_XC_32_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_32_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '会员卡']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'vipInfoList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'Bl']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, 'transform']);
                Z([3, '']);
                Z([1, 400]);
                Z([[7], [3, 'vipInfoList']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'ownerNickname']]);
                Z([[6], [[7], [3, 'item']], [3, 'ownerUserNo']]);
                Z([[6], [[7], [3, 'item']], [3, 'vipBaseInfo']]);
                Z([3, '暂无会员卡']);
                Z([3, 'goods']);
                Z([3, '24']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_32_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_32 = true;
        var x = ['./packageCenter/pages/allVipCards/a/a.wxml', './packageCenter/pages/allVipCards/allVipCards.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_32_1();
            var o8RB = _mz(z, 'a', ['src', 0, 'vClass', 1], [], e, s, gg);
            _(r, o8RB);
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
            var z = gz$gwx8_XC_32_2();
            var a0RB = _n('r');
            _rz(z, a0RB, 'style', 0, e, s, gg);
            var eBSB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a0RB, eBSB);
            var tASB = _v();
            _(a0RB, tASB);
            if (_oz(z, 2, e, s, gg)) {
                tASB.wxVkey = 1;
                var bCSB = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var oDSB = _v();
                _(bCSB, oDSB);
                var xESB = function (fGSB, oFSB, cHSB, gg) {
                    var oJSB = _mz(z, 'ja', ['ownerAvatar', 11, 'ownerNickname', 1, 'ownerUserNo', 2, 'vipBaseInfo', 3], [], fGSB, oFSB, gg);
                    _(cHSB, oJSB);
                    return cHSB;
                };
                oDSB.wxXCkey = 4;
                _2z(z, 9, xESB, e, s, gg, oDSB, 'item', 'index', 'index');
                _(tASB, bCSB);
            } else {
                tASB.wxVkey = 2;
                var cKSB = _mz(z, 'bw', ['hintText', 15, 'type', 1], [], e, s, gg);
                _(tASB, cKSB);
            }
            var oLSB = _n('t');
            _rz(z, oLSB, 'deltaHeight', 17, e, s, gg);
            _(a0RB, oLSB);
            tASB.wxXCkey = 1;
            tASB.wxXCkey = 3;
            tASB.wxXCkey = 3;
            _(r, a0RB);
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
                g = '$gwx8_XC_32';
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
    $gwx8_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/allVipCards/a/a.wxml'] = [$gwx8_XC_32, './packageCenter/pages/allVipCards/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/allVipCards/a/a.wxml'] = $gwx8_XC_32('./packageCenter/pages/allVipCards/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/allVipCards/allVipCards.wxml'] = [$gwx8_XC_32, './packageCenter/pages/allVipCards/allVipCards.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/allVipCards/allVipCards.wxml'] = $gwx8_XC_32('./packageCenter/pages/allVipCards/allVipCards.wxml');
}
__wxRoute = 'packageCenter/pages/allVipCards/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/allVipCards/a/a.js';
define(
    'packageCenter/pages/allVipCards/a/a.js',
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

        var r = require('../../../../c');
        var e = require('../../../c');
        (0, r.p)({
            p: {
                ownerUserNo: [0, ''],
                ownerAvatar: [0, ''],
                ownerNickname: [0, ''],
                vipBaseInfo: [3, {}]
            },
            d: {
                VIP_CARDS_BG: e.V
            },
            m: {
                na() {
                    (0, r.O)({
                        url: r.L.captain,
                        params: {
                            user_no: this.ownerUserNo
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/allVipCards/a/a.js'
    }
);
require('./packageCenter/pages/allVipCards/a/a.js');
__wxRoute = 'packageCenter/pages/allVipCards/allVipCards';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/allVipCards/allVipCards.js';
define(
    'packageCenter/pages/allVipCards/allVipCards.js',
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

        var a = require('../../../c');
        var i = require('../../c');
        var s = function (a) {
            if (void 0 === a) {
                a = [];
            }
            return a.map((a) => {
                a.vipBaseInfo = a.vipBaseInfo || {};
                var { score: i = 0 } = a.vipBaseInfo;
                Object.assign(a.vipBaseInfo, {
                    score: parseInt(i, 10)
                });
                return a;
            });
        };
        (0, a.f_)({
            pageProperties: i.m,
            initProperties: {
                pageNum: 1
            },
            behaviors: [a.dF],
            data: {
                isLoading: false,
                hasMore: true,
                vipInfoList: []
            },
            methods: {
                onShow() {
                    if (this.hasShow && this.settingBackCaptainSubscribeTrack) {
                        this.settingBackCaptainSubscribeTrack();
                    }
                },
                onLoad() {
                    this.initData();
                },
                initData() {
                    this.Bl();
                },
                Bl: (0, a._)(function () {
                    var that = this;
                    if (that.hasMore && !that.isLoading) {
                        that.s({
                            isLoading: true
                        });
                        return (0, a.f)(
                            (0, i.q)({
                                data: {
                                    pageNum: that.pageNum,
                                    pageSize: 50
                                }
                            }),
                            function (a) {
                                if (a && a.success) {
                                    var { hasMore: i, vipInfoList: e = [] } = a.result || {};
                                    var n = 1 === that.pageNum;
                                    that.pageNum++;
                                    that.s({
                                        hasMore: i,
                                        vipInfoList: (n ? [] : that.vipInfoList).concat(s(e)),
                                        isLoading: false
                                    });
                                }
                            }
                        );
                    }
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/allVipCards/allVipCards.js'
    }
);
require('./packageCenter/pages/allVipCards/allVipCards.js');
