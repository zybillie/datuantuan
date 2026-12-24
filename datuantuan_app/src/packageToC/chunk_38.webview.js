$gwx14_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_32 || [];
        function gz$gwx14_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, 'gl']);
                Z([3, 'g2o']);
                Z([3, 'g2p']);
                Z([3, 'g2q']);
                Z([3, '仅展示已关注团长的团购']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'activityList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'loadActivityList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([3, 'f78']);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z([3, 'forwardActivity']);
                Z([3, 'fi']);
                Z([[7], [3, 'item']]);
                Z([3, 'handleActivityImpr']);
                Z(z[19]);
                Z([3, 'alu']);
                Z([3, 'h']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'ownerNickName']]]);
                Z([3, 'ef']);
                Z([3, 'fj']);
                Z(z[24]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPic']]);
                Z([3, 'g2r']);
                Z([3, 'apx']);
                Z([3, 'ek']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'participateCount']],
                    [1, 0]
                ]);
                Z([3, 'em']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'participateCount']],
                        [1, 0]
                    ],
                    [3, '人跟团中']
                ]);
                Z([3, 'fl']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'visitCount']],
                        [1, 0]
                    ],
                    [3, '人看过']
                ]);
                Z(z[37]);
                Z([3, '一群人正赶来跟团']);
                Z([3, 's-']);
                Z([3, 'ep']);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'fmtPrice']]]);
                Z([3, 'fn']);
                Z([3, '立即跟团']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_32 = true;
        var x = ['./packageToC/pages/hotSellActivityList/hotSellActivityList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_32_1();
            var eD3D = _n('r');
            _rz(z, eD3D, 'style', 0, e, s, gg);
            var bE3D = _mz(z, 'el', ['hideHeader', -1, 'showHeader', 1], [], e, s, gg);
            _(eD3D, bE3D);
            var oF3D = _n('v');
            _rz(z, oF3D, 'class', 2, e, s, gg);
            _(eD3D, oF3D);
            var xG3D = _n('v');
            _rz(z, xG3D, 'class', 3, e, s, gg);
            var oH3D = _n('v');
            _rz(z, oH3D, 'class', 4, e, s, gg);
            var cJ3D = _n('v');
            _rz(z, cJ3D, 'class', 5, e, s, gg);
            var hK3D = _oz(z, 6, e, s, gg);
            _(cJ3D, hK3D);
            _(oH3D, cJ3D);
            var fI3D = _v();
            _(oH3D, fI3D);
            if (_oz(z, 7, e, s, gg)) {
                fI3D.wxVkey = 1;
                var oL3D = _mz(z, 's', ['bind:loadMore', 8, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var cM3D = _n('v');
                _rz(z, cM3D, 'class', 14, e, s, gg);
                var oN3D = _v();
                _(cM3D, oN3D);
                var lO3D = function (tQ3D, aP3D, eR3D, gg) {
                    var oT3D = _mz(z, 'v', ['bindtap', 17, 'class', 1, 'data-activity-info', 2], [], tQ3D, aP3D, gg);
                    var xU3D = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 20, 'data-activity-info', 1], [], tQ3D, aP3D, gg);
                    var oV3D = _n('v');
                    _rz(z, oV3D, 'class', 22, tQ3D, aP3D, gg);
                    var fW3D = _n('v');
                    _rz(z, fW3D, 'class', 23, tQ3D, aP3D, gg);
                    var cX3D = _mz(z, 'j', ['mode', 24, 'src', 1], [], tQ3D, aP3D, gg);
                    _(fW3D, cX3D);
                    _(oV3D, fW3D);
                    var hY3D = _n('v');
                    _rz(z, hY3D, 'class', 26, tQ3D, aP3D, gg);
                    var oZ3D = _oz(z, 27, tQ3D, aP3D, gg);
                    _(hY3D, oZ3D);
                    _(oV3D, hY3D);
                    _(xU3D, oV3D);
                    var c13D = _n('v');
                    _rz(z, c13D, 'class', 28, tQ3D, aP3D, gg);
                    var o23D = _n('v');
                    _rz(z, o23D, 'class', 29, tQ3D, aP3D, gg);
                    var l33D = _mz(z, 'j', ['mode', 30, 'src', 1], [], tQ3D, aP3D, gg);
                    _(o23D, l33D);
                    _(c13D, o23D);
                    var a43D = _n('v');
                    _rz(z, a43D, 'class', 32, tQ3D, aP3D, gg);
                    var t53D = _n('v');
                    _rz(z, t53D, 'class', 33, tQ3D, aP3D, gg);
                    var b73D = _n('v');
                    _rz(z, b73D, 'class', 34, tQ3D, aP3D, gg);
                    var o83D = _oz(z, 35, tQ3D, aP3D, gg);
                    _(b73D, o83D);
                    _(t53D, b73D);
                    var e63D = _v();
                    _(t53D, e63D);
                    if (_oz(z, 36, tQ3D, aP3D, gg)) {
                        e63D.wxVkey = 1;
                        var x93D = _n('v');
                        _rz(z, x93D, 'class', 37, tQ3D, aP3D, gg);
                        var o03D = _n('text');
                        var fA4D = _oz(z, 38, tQ3D, aP3D, gg);
                        _(o03D, fA4D);
                        _(x93D, o03D);
                        var cB4D = _n('text');
                        _rz(z, cB4D, 'class', 39, tQ3D, aP3D, gg);
                        _(x93D, cB4D);
                        var hC4D = _n('text');
                        var oD4D = _oz(z, 40, tQ3D, aP3D, gg);
                        _(hC4D, oD4D);
                        _(x93D, hC4D);
                        _(e63D, x93D);
                    } else {
                        e63D.wxVkey = 2;
                        var cE4D = _n('v');
                        _rz(z, cE4D, 'class', 41, tQ3D, aP3D, gg);
                        var oF4D = _oz(z, 42, tQ3D, aP3D, gg);
                        _(cE4D, oF4D);
                        _(e63D, cE4D);
                    }
                    e63D.wxXCkey = 1;
                    _(a43D, t53D);
                    var lG4D = _n('v');
                    _rz(z, lG4D, 'class', 43, tQ3D, aP3D, gg);
                    var aH4D = _n('v');
                    _rz(z, aH4D, 'class', 44, tQ3D, aP3D, gg);
                    var tI4D = _oz(z, 45, tQ3D, aP3D, gg);
                    _(aH4D, tI4D);
                    var eJ4D = _n('text');
                    var bK4D = _oz(z, 46, tQ3D, aP3D, gg);
                    _(eJ4D, bK4D);
                    _(aH4D, eJ4D);
                    _(lG4D, aH4D);
                    var oL4D = _n('v');
                    _rz(z, oL4D, 'class', 47, tQ3D, aP3D, gg);
                    var xM4D = _oz(z, 48, tQ3D, aP3D, gg);
                    _(oL4D, xM4D);
                    _(lG4D, oL4D);
                    _(a43D, lG4D);
                    _(c13D, a43D);
                    _(xU3D, c13D);
                    _(oT3D, xU3D);
                    _(eR3D, oT3D);
                    return eR3D;
                };
                oN3D.wxXCkey = 4;
                _2z(z, 15, lO3D, e, s, gg, oN3D, 'item', 'index', 'index');
                _(oL3D, cM3D);
                _(fI3D, oL3D);
            }
            var oN4D = _n('t');
            _(oH3D, oN4D);
            fI3D.wxXCkey = 1;
            fI3D.wxXCkey = 3;
            _(xG3D, oH3D);
            _(eD3D, xG3D);
            _(r, eD3D);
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
                g = '$gwx14_XC_32';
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
    $gwx14_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/hotSellActivityList/hotSellActivityList.wxml'] = [$gwx14_XC_32, './packageToC/pages/hotSellActivityList/hotSellActivityList.wxml'];
} else {
    __wxAppCode__['packageToC/pages/hotSellActivityList/hotSellActivityList.wxml'] = $gwx14_XC_32('./packageToC/pages/hotSellActivityList/hotSellActivityList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/hotSellActivityList/hotSellActivityList.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh}\n.',
            [1],
            'gl{background-position:50%;background-position:top;background-size:contain;background-size:cover;flex-shrink:0;height:',
            [0, 294],
            ';position:-webkit-sticky;position:sticky;top:0;z-index:10}\n.',
            [1],
            'g2o,.',
            [1],
            'gl{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/97e1.png.slim.png");background-repeat:no-repeat;width:100%}\n.',
            [1],
            'g2o{background-position:50%;background-position:center ',
            [0, -294],
            ';background-size:contain;background-size:100% auto;display:flex;flex-direction:column;flex-grow:1;height:auto}\n.',
            [1],
            'g2o .',
            [1],
            'g2p{background-image:linear-gradient(hsla(0,0%,100%,.91),#eaeaea ',
            [0, 268],
            ',#eaeaea);border-radius:',
            [0, 36],
            ' ',
            [0, 36],
            ' 0 0;border-top:1px solid #fff;flex-grow:1;overflow:hidden;width:100%}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'g2q{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';justify-content:center;line-height:',
            [0, 28],
            ';padding:',
            [0, 22],
            ' 0 ',
            [0, 18],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'g2q:before{background-image:linear-gradient(90deg,transparent,#000);margin-right:',
            [0, 6],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'g2q:after,.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'g2q:before{content:"";height:',
            [0, 4],
            ';opacity:.3;width:',
            [0, 36],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'g2q:after{background-image:linear-gradient(270deg,transparent,#000);margin-left:',
            [0, 6],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi{background-color:#fff;border-radius:',
            [0, 16],
            ';box-shadow:0 ',
            [0, -2],
            ' 0 0 #f4f4f4;margin-left:',
            [0, 24],
            ';margin-right:',
            [0, 24],
            ';overflow:hidden;padding:',
            [0, 24],
            ' ',
            [0, 16],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi:not(:first-child){margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'alu{align-items:center;display:flex;overflow:hidden}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'alu .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 48],
            ';overflow:hidden;width:',
            [0, 48],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'alu .',
            [1],
            'j{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 48],
            ';margin-left:',
            [0, 12],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef{align-items:stretch;display:flex;margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'fj{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 272],
            ';margin-right:',
            [0, 16],
            ';overflow:hidden;width:',
            [0, 272],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r{display:flex;flex-direction:column;flex-grow:1;justify-content:space-between}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r .',
            [1],
            'apx{width:100%}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r .',
            [1],
            'apx .',
            [1],
            'ek{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 28],
            ';font-weight:700;line-height:',
            [0, 36],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r .',
            [1],
            'apx .',
            [1],
            'em{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r .',
            [1],
            'apx .',
            [1],
            'em .',
            [1],
            'fl{background-color:rgba(0,0,0,.05);display:inline-block;height:',
            [0, 24],
            ';margin:0 ',
            [0, 12],
            ';vertical-align:top;width:',
            [0, 4],
            '}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r .',
            [1],
            's-{align-items:center;display:flex;justify-content:space-between;width:100%}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r .',
            [1],
            's- .',
            [1],
            'ep{color:#ff6722;font-size:',
            [0, 28],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r .',
            [1],
            's- .',
            [1],
            'ep wx-text{font-family:ktt-number;font-size:',
            [0, 40],
            ';font-weight:400}\n.',
            [1],
            'g2o .',
            [1],
            'g2p .',
            [1],
            'f78 .',
            [1],
            'fi .',
            [1],
            'ef .',
            [1],
            'g2r .',
            [1],
            's- .',
            [1],
            'fn{background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';line-height:',
            [0, 60],
            ';text-align:center;width:',
            [0, 140],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToC/pages/hotSellActivityList/hotSellActivityList.wxss:1:2774)',
        {
            path: './packageToC/pages/hotSellActivityList/hotSellActivityList.wxss'
        }
    );
}
