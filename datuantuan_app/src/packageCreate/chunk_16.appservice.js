$gwx10_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_8 || [];
        function gz$gwx10_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'r5']);
                Z([3, 'un']);
                Z([3, '160']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'galleryUrl']], [1, 0]], [3, 'url']],
                    [[7], [3, 'defaultImg']]
                ]);
                Z([3, 'age']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                        [1, 1]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]
                    ]
                ]);
                Z([3, 'dnx']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]
                ]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']],
                    [1, '后开始'],
                    [1, '后结束']
                ]);
                Z([3, 'agM']);
                Z(z[9]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeEndTime']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsSpikeGoing']]
                    ]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeStartTime']]);
                Z([3, 'z_']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]);
                Z([3, 'dn2']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]
                    ],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'labels']],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'labels']], [3, 'length']]
                    ]
                ]);
                Z([3, 'dn3']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'labels']]);
                Z([3, 'index']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'labels']],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'labels']], [3, 'length']]
                ]);
                Z([3, 'aha']);
                Z([[7], [3, 'marketPriceYuan']]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']], [3, 'length']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([[7], [3, 'selectSkuName']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'totalSoldQuantity']]);
                Z(z[17]);
                Z(z[23]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']]);
                Z(z[21]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_8 = true;
        var x = ['./packageCreate/a/h/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_8_1();
            var bCT = _n('v');
            _rz(z, bCT, 'class', 0, e, s, gg);
            var oDT = _n('j');
            var xET = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 1, 'resizeWidth', 1, 'src', 2], [], e, s, gg);
            _(oDT, xET);
            _(bCT, oDT);
            var oFT = _n('v');
            _rz(z, oFT, 'class', 4, e, s, gg);
            var fGT = _v();
            _(oFT, fGT);
            if (_oz(z, 5, e, s, gg)) {
                fGT.wxVkey = 1;
                var cHT = _n('v');
                _rz(z, cHT, 'class', 6, e, s, gg);
                var hIT = _v();
                _(cHT, hIT);
                if (_oz(z, 7, e, s, gg)) {
                    hIT.wxVkey = 1;
                    var oJT = _mz(z, 'q', ['afterText', 8, 'bind:activityStart', 1, 'bind:activityStop', 2, 'endTime', 3, 'notStart', 4, 'startTime', 5], [], e, s, gg);
                    _(hIT, oJT);
                } else {
                    hIT.wxVkey = 2;
                }
                hIT.wxXCkey = 1;
                hIT.wxXCkey = 3;
                _(fGT, cHT);
            }
            var cKT = _n('v');
            _rz(z, cKT, 'class', 14, e, s, gg);
            var oLT = _v();
            _(cKT, oLT);
            if (_oz(z, 15, e, s, gg)) {
                oLT.wxVkey = 1;
            }
            var aNT = _n('v');
            _rz(z, aNT, 'class', 16, e, s, gg);
            var tOT = _v();
            _(aNT, tOT);
            if (_oz(z, 17, e, s, gg)) {
                tOT.wxVkey = 1;
                var bQT = _n('v');
                _rz(z, bQT, 'class', 18, e, s, gg);
                var oRT = _v();
                _(bQT, oRT);
                if (_oz(z, 19, e, s, gg)) {
                    oRT.wxVkey = 1;
                }
                var xST = _v();
                _(bQT, xST);
                var oTT = function (cVT, fUT, hWT, gg) {
                    var cYT = _v();
                    _(hWT, cYT);
                    if (_oz(z, 22, cVT, fUT, gg)) {
                        cYT.wxVkey = 1;
                    }
                    cYT.wxXCkey = 1;
                    return hWT;
                };
                xST.wxXCkey = 2;
                _2z(z, 20, oTT, e, s, gg, xST, 'item', 'index', 'index');
                oRT.wxXCkey = 1;
                _(tOT, bQT);
            } else {
                tOT.wxVkey = 2;
                var oZT = _n('v');
                _rz(z, oZT, 'class', 23, e, s, gg);
                var l1T = _v();
                _(oZT, l1T);
                if (_oz(z, 24, e, s, gg)) {
                    l1T.wxVkey = 1;
                }
                var a2T = _v();
                _(oZT, a2T);
                if (_oz(z, 25, e, s, gg)) {
                    a2T.wxVkey = 1;
                    var t3T = _v();
                    _(a2T, t3T);
                    if (_oz(z, 26, e, s, gg)) {
                        t3T.wxVkey = 1;
                    }
                    t3T.wxXCkey = 1;
                }
                l1T.wxXCkey = 1;
                a2T.wxXCkey = 1;
                _(tOT, oZT);
            }
            var ePT = _v();
            _(aNT, ePT);
            if (_oz(z, 27, e, s, gg)) {
                ePT.wxVkey = 1;
            }
            tOT.wxXCkey = 1;
            ePT.wxXCkey = 1;
            _(cKT, aNT);
            var lMT = _v();
            _(cKT, lMT);
            if (_oz(z, 28, e, s, gg)) {
                lMT.wxVkey = 1;
                var e4T = _n('v');
                _rz(z, e4T, 'class', 29, e, s, gg);
                var b5T = _v();
                _(e4T, b5T);
                if (_oz(z, 30, e, s, gg)) {
                    b5T.wxVkey = 1;
                }
                var o6T = _v();
                _(e4T, o6T);
                if (_oz(z, 31, e, s, gg)) {
                    o6T.wxVkey = 1;
                    var x7T = _v();
                    _(o6T, x7T);
                    if (_oz(z, 32, e, s, gg)) {
                        x7T.wxVkey = 1;
                    }
                    x7T.wxXCkey = 1;
                }
                b5T.wxXCkey = 1;
                o6T.wxXCkey = 1;
                _(lMT, e4T);
            }
            oLT.wxXCkey = 1;
            lMT.wxXCkey = 1;
            _(oFT, cKT);
            var o8T = _v();
            _(oFT, o8T);
            var f9T = function (hAU, c0T, oBU, gg) {
                var oDU = _v();
                _(oBU, oDU);
                if (_oz(z, 35, hAU, c0T, gg)) {
                    oDU.wxVkey = 1;
                }
                oDU.wxXCkey = 1;
                return oBU;
            };
            o8T.wxXCkey = 2;
            _2z(z, 33, f9T, e, s, gg, o8T, 'item', 'index', 'index');
            var lEU = _n('slot');
            _(oFT, lEU);
            fGT.wxXCkey = 1;
            fGT.wxXCkey = 3;
            _(bCT, oFT);
            _(r, bCT);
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
                g = '$gwx10_XC_8';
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
    $gwx10_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/h/a.wxml'] = [$gwx10_XC_8, './packageCreate/a/h/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/h/a.wxml'] = $gwx10_XC_8('./packageCreate/a/h/a.wxml');
}
__wxRoute = 'packageCreate/a/h/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/h/a.js';
define(
    'packageCreate/a/h/a.js',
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
        require('../../../n/bh/a');
        (0, e.p)({
            p: {
                goodsInfo: [
                    3,
                    {},
                    function (e) {
                        this.formatData(e);
                    }
                ]
            },
            d: {
                defaultImg: (0, e.ed)()
            },
            lifetimes: {},
            m: {
                formatData(t) {
                    var a;
                    var { priceInterval: i, marketPriceYuan: r, skuStrList: s, skuList: u } = t;
                    if (1 === u.length) {
                        a = u[0].priceInYuan;
                    } else {
                        var n = e.N.price(i[0], 1);
                        var c = e.N.price(i[1], 1);
                        a = i[0] === i[1] ? n : n + '-' + c;
                    }
                    var m = s && s.length > 0 ? '' : (0, e.k)(t, 'skuList[0].specList[0].name') || '';
                    this.s({
                        fmtPrice: a,
                        marketPriceYuan: r,
                        selectSkuName: m
                    });
                },
                agM() {
                    this.t('spikeStatusChange', {
                        unique: this.goodsInfo.unique
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/h/a.js'
    }
);
require('./packageCreate/a/h/a.js');
