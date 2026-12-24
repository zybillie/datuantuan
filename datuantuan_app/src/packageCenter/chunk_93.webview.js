$gwx8_XC_103 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_103 || [];
        function gz$gwx8_XC_103_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([[7], [3, 'list']]);
                Z([3, 'bzt']);
                Z([3, 'bzu']);
                Z([3, 'ddt']);
                Z([[6], [[7], [3, 'item']], [3, 'couponThreshold']]);
                Z([a, [3, '满'], [[6], [[7], [3, 'item']], [3, 'couponThresholdYuan']], [3, '元减'], [[6], [[7], [3, 'item']], [3, 'couponAmountYuan']], [3, '元']]);
                Z([a, z[11][4], [3, '元无门槛']]);
                Z([
                    a,
                    [3, 'ddu '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'status']],
                            [1, 0]
                        ],
                        [1, ''],
                        [1, 'ej']
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'status']],
                            [1, 0]
                        ],
                        [1, '进行中'],
                        [1, '已结束']
                    ]
                ]);
                Z([3, 'ddv']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'createdTimeStr']]]);
                Z([3, 'bzj']);
                Z([3, 'ah-']);
                Z([3, 'g5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'totalNum']]]);
                Z([3, 'dl']);
                Z([3, '红包总数']);
                Z(z[18]);
                Z(z[19]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'sendNum']]]);
                Z(z[21]);
                Z([3, '已领红包']);
                Z(z[18]);
                Z(z[19]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'usedNum']]]);
                Z(z[21]);
                Z([3, '已用红包']);
                Z(z[18]);
                Z(z[19]);
                Z([3, 'a8m']);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'orderAmountYuan']]]);
                Z(z[21]);
                Z([3, '促进下单']);
                Z(z[18]);
                Z(z[19]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'proportion']]]);
                Z(z[21]);
                Z([3, '产出比']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_103_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_103 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_103 = true;
        var x = ['./packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_103_1();
            var e4SI = _n('r');
            _rz(z, e4SI, 'style', 0, e, s, gg);
            var b5SI = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(e4SI, b5SI);
            var o6SI = _mz(z, 's', ['bind:loadMore', 2, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3], [], e, s, gg);
            var x7SI = _v();
            _(o6SI, x7SI);
            var o8SI = function (c0SI, f9SI, hATI, gg) {
                var cCTI = _n('v');
                _rz(z, cCTI, 'class', 7, c0SI, f9SI, gg);
                var oDTI = _n('v');
                _rz(z, oDTI, 'class', 8, c0SI, f9SI, gg);
                var lETI = _n('v');
                _rz(z, lETI, 'class', 9, c0SI, f9SI, gg);
                var aFTI = _v();
                _(lETI, aFTI);
                if (_oz(z, 10, c0SI, f9SI, gg)) {
                    aFTI.wxVkey = 1;
                    var tGTI = _oz(z, 11, c0SI, f9SI, gg);
                    _(aFTI, tGTI);
                } else {
                    aFTI.wxVkey = 2;
                    var eHTI = _oz(z, 12, c0SI, f9SI, gg);
                    _(aFTI, eHTI);
                }
                var bITI = _n('v');
                _rz(z, bITI, 'class', 13, c0SI, f9SI, gg);
                var oJTI = _oz(z, 14, c0SI, f9SI, gg);
                _(bITI, oJTI);
                _(lETI, bITI);
                aFTI.wxXCkey = 1;
                _(oDTI, lETI);
                var xKTI = _n('v');
                _rz(z, xKTI, 'class', 15, c0SI, f9SI, gg);
                var oLTI = _oz(z, 16, c0SI, f9SI, gg);
                _(xKTI, oLTI);
                _(oDTI, xKTI);
                _(cCTI, oDTI);
                var fMTI = _n('v');
                _rz(z, fMTI, 'class', 17, c0SI, f9SI, gg);
                var cNTI = _n('v');
                _rz(z, cNTI, 'class', 18, c0SI, f9SI, gg);
                var hOTI = _n('v');
                _rz(z, hOTI, 'class', 19, c0SI, f9SI, gg);
                var oPTI = _oz(z, 20, c0SI, f9SI, gg);
                _(hOTI, oPTI);
                _(cNTI, hOTI);
                var cQTI = _n('v');
                _rz(z, cQTI, 'class', 21, c0SI, f9SI, gg);
                var oRTI = _oz(z, 22, c0SI, f9SI, gg);
                _(cQTI, oRTI);
                _(cNTI, cQTI);
                _(fMTI, cNTI);
                var lSTI = _n('v');
                _rz(z, lSTI, 'class', 23, c0SI, f9SI, gg);
                var aTTI = _n('v');
                _rz(z, aTTI, 'class', 24, c0SI, f9SI, gg);
                var tUTI = _oz(z, 25, c0SI, f9SI, gg);
                _(aTTI, tUTI);
                _(lSTI, aTTI);
                var eVTI = _n('v');
                _rz(z, eVTI, 'class', 26, c0SI, f9SI, gg);
                var bWTI = _oz(z, 27, c0SI, f9SI, gg);
                _(eVTI, bWTI);
                _(lSTI, eVTI);
                _(fMTI, lSTI);
                var oXTI = _n('v');
                _rz(z, oXTI, 'class', 28, c0SI, f9SI, gg);
                var xYTI = _n('v');
                _rz(z, xYTI, 'class', 29, c0SI, f9SI, gg);
                var oZTI = _oz(z, 30, c0SI, f9SI, gg);
                _(xYTI, oZTI);
                _(oXTI, xYTI);
                var f1TI = _n('v');
                _rz(z, f1TI, 'class', 31, c0SI, f9SI, gg);
                var c2TI = _oz(z, 32, c0SI, f9SI, gg);
                _(f1TI, c2TI);
                _(oXTI, f1TI);
                _(fMTI, oXTI);
                var h3TI = _n('v');
                _rz(z, h3TI, 'class', 33, c0SI, f9SI, gg);
                var o4TI = _n('v');
                _rz(z, o4TI, 'class', 34, c0SI, f9SI, gg);
                var c5TI = _n('text');
                _rz(z, c5TI, 'class', 35, c0SI, f9SI, gg);
                var o6TI = _oz(z, 36, c0SI, f9SI, gg);
                _(c5TI, o6TI);
                _(o4TI, c5TI);
                var l7TI = _oz(z, 37, c0SI, f9SI, gg);
                _(o4TI, l7TI);
                _(h3TI, o4TI);
                var a8TI = _n('v');
                _rz(z, a8TI, 'class', 38, c0SI, f9SI, gg);
                var t9TI = _oz(z, 39, c0SI, f9SI, gg);
                _(a8TI, t9TI);
                _(h3TI, a8TI);
                _(fMTI, h3TI);
                var e0TI = _n('v');
                _rz(z, e0TI, 'class', 40, c0SI, f9SI, gg);
                var bAUI = _n('v');
                _rz(z, bAUI, 'class', 41, c0SI, f9SI, gg);
                var oBUI = _oz(z, 42, c0SI, f9SI, gg);
                _(bAUI, oBUI);
                _(e0TI, bAUI);
                var xCUI = _n('v');
                _rz(z, xCUI, 'class', 43, c0SI, f9SI, gg);
                var oDUI = _oz(z, 44, c0SI, f9SI, gg);
                _(xCUI, oDUI);
                _(e0TI, xCUI);
                _(fMTI, e0TI);
                _(cCTI, fMTI);
                _(hATI, cCTI);
                return hATI;
            };
            x7SI.wxXCkey = 2;
            _2z(z, 6, o8SI, e, s, gg, x7SI, 'item', 'index', '');
            _(e4SI, o6SI);
            var fEUI = _n('t');
            _(e4SI, fEUI);
            _(r, e4SI);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx8_XC_103';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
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
    $gwx8_XC_103();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml'] = [$gwx8_XC_103, './packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml'] = $gwx8_XC_103('./packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bzt{background:#fff;border-radius:',
            [0, 16],
            ';margin:',
            [0, 24],
            '}\n.',
            [1],
            'bzt .',
            [1],
            'bzu{border-bottom:1px solid rgba(0,0,0,.03);color:#151516;font-size:',
            [0, 26],
            ';height:',
            [0, 78],
            ';justify-content:space-between;padding-left:',
            [0, 24],
            ';padding-right:',
            [0, 20],
            '}\n.',
            [1],
            'bzt .',
            [1],
            'bzu,.',
            [1],
            'bzt .',
            [1],
            'bzu .',
            [1],
            'ddt{align-items:center;display:flex}\n.',
            [1],
            'bzt .',
            [1],
            'bzu .',
            [1],
            'ddt{font-weight:700}\n.',
            [1],
            'bzt .',
            [1],
            'bzu .',
            [1],
            'ddu{background:rgba(7,193,96,.1);border-radius:',
            [0, 4],
            ';color:#07c160;font-size:',
            [0, 24],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'bzt .',
            [1],
            'bzu .',
            [1],
            'ddu.',
            [1],
            'ej{background-color:rgba(0,0,0,.09);color:#9c9c9c}\n.',
            [1],
            'bzt .',
            [1],
            'bzu .',
            [1],
            'ddv{color:#9c9c9c;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'bzt .',
            [1],
            'bzj{height:',
            [0, 136],
            ';justify-content:space-between}\n.',
            [1],
            'bzt .',
            [1],
            'bzj,.',
            [1],
            'bzt .',
            [1],
            'bzj .',
            [1],
            'ah-{align-items:center;display:flex}\n.',
            [1],
            'bzt .',
            [1],
            'bzj .',
            [1],
            'ah-{flex-direction:column;height:100%;justify-content:center;line-height:1;width:20%}\n.',
            [1],
            'bzt .',
            [1],
            'bzj .',
            [1],
            'ah- .',
            [1],
            'g5{color:#151516;font-family:ktt-number;font-size:',
            [0, 26],
            ';font-weight:700;white-space:nowrap}\n.',
            [1],
            'bzt .',
            [1],
            'bzj .',
            [1],
            'ah- .',
            [1],
            'a8m{font-weight:400}\n.',
            [1],
            'bzt .',
            [1],
            'bzj .',
            [1],
            'ah- .',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 20],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/redPacketUseDetail/redPacketUseDetail.wxss'
        }
    );
}
