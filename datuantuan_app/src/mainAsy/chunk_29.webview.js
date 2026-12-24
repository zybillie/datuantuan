$gwx3_XC_24 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_24 || [];
        function gz$gwx3_XC_24_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'a6r']);
                Z([3, 'a6s']);
                Z([3, 'a6u']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isCreate']],
                    [[7], [3, 'isRestart']]
                ]);
                Z([3, '当前有红包补贴可使用']);
                Z([3, '恭喜获得红包补贴']);
                Z([3, 'g5']);
                Z([3, 'ka']);
                Z([a, [[6], [[7], [3, 'subsidyInfo']], [3, 'remainBudgetAmountDesc']]]);
                Z([3, 'azy']);
                Z([3, '元']);
                Z([3, 'hi']);
                Z([3, '开团即可使用，系统帮你默认设置']);
                Z(z[0]);
                Z([3, 'a6t']);
                Z([3, 'a6v']);
                Z([3, 'vy']);
                Z([3, 'lj']);
                Z([3, '单个红包金额：']);
                Z([3, 'dd']);
                Z([a, [[6], [[7], [3, 'subsidyInfo']], [3, 'packetAmountDesc']], z[12]]);
                Z(z[18]);
                Z(z[19]);
                Z([3, '红包个数：']);
                Z(z[21]);
                Z([a, [[6], [[7], [3, 'subsidyInfo']], [3, 'packetNum']], [3, '个']]);
                Z(z[18]);
                Z(z[19]);
                Z([3, '预计花费：']);
                Z(z[21]);
                Z([a, [[6], [[7], [3, 'subsidyInfo']], [3, 'spendAmountDesc']], z[12]]);
                Z([a, [3, '(余额'], z[10][1], [3, '元)']]);
                Z([3, 'a6w']);
                Z([3, 't1']);
                Z([3, 'a6x jq']);
                Z([[7], [3, 'isCreate']]);
                Z([3, '使用红包，发布团购']);
                Z([[7], [3, 'isRestart']]);
                Z([3, '使用红包，开启团购']);
                Z([3, '使用红包去开团']);
                Z([3, 't2']);
                Z([3, 'a6x a6y']);
                Z(z[37]);
                Z([3, '暂时不用红包，发布团购']);
                Z(z[39]);
                Z([3, '暂时不用红包，开启团购']);
                Z([3, '暂时不用红包，去开团']);
                Z([3, 'abi']);
                Z([3, '红包设置可在[团购设置]-[快团团红包]内修改']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_24 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_24 = true;
        var x = ['./mainAsy/a/bi.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_24_1();
            var eRR = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var bSR = _n('v');
            _rz(z, bSR, 'class', 2, e, s, gg);
            var oTR = _n('v');
            _rz(z, oTR, 'class', 3, e, s, gg);
            var xUR = _n('v');
            _rz(z, xUR, 'class', 4, e, s, gg);
            var oVR = _v();
            _(xUR, oVR);
            if (_oz(z, 5, e, s, gg)) {
                oVR.wxVkey = 1;
                var fWR = _n('text');
                var cXR = _oz(z, 6, e, s, gg);
                _(fWR, cXR);
                _(oVR, fWR);
            } else {
                oVR.wxVkey = 2;
                var hYR = _n('text');
                var oZR = _oz(z, 7, e, s, gg);
                _(hYR, oZR);
                _(oVR, hYR);
            }
            oVR.wxXCkey = 1;
            _(oTR, xUR);
            var c1R = _n('v');
            _rz(z, c1R, 'class', 8, e, s, gg);
            var o2R = _n('text');
            _rz(z, o2R, 'class', 9, e, s, gg);
            var l3R = _oz(z, 10, e, s, gg);
            _(o2R, l3R);
            _(c1R, o2R);
            var a4R = _n('text');
            _rz(z, a4R, 'class', 11, e, s, gg);
            var t5R = _oz(z, 12, e, s, gg);
            _(a4R, t5R);
            _(c1R, a4R);
            _(oTR, c1R);
            var e6R = _n('v');
            _rz(z, e6R, 'class', 13, e, s, gg);
            var b7R = _oz(z, 14, e, s, gg);
            _(e6R, b7R);
            _(oTR, e6R);
            var o8R = _mz(z, 'v', ['bindtap', 15, 'class', 1], [], e, s, gg);
            _(oTR, o8R);
            _(bSR, oTR);
            var x9R = _n('v');
            _rz(z, x9R, 'class', 17, e, s, gg);
            var o0R = _n('v');
            _rz(z, o0R, 'class', 18, e, s, gg);
            var fAS = _n('v');
            _rz(z, fAS, 'class', 19, e, s, gg);
            var cBS = _oz(z, 20, e, s, gg);
            _(fAS, cBS);
            _(o0R, fAS);
            var hCS = _n('v');
            _rz(z, hCS, 'class', 21, e, s, gg);
            var oDS = _oz(z, 22, e, s, gg);
            _(hCS, oDS);
            _(o0R, hCS);
            _(x9R, o0R);
            var cES = _n('v');
            _rz(z, cES, 'class', 23, e, s, gg);
            var oFS = _n('v');
            _rz(z, oFS, 'class', 24, e, s, gg);
            var lGS = _oz(z, 25, e, s, gg);
            _(oFS, lGS);
            _(cES, oFS);
            var aHS = _n('v');
            _rz(z, aHS, 'class', 26, e, s, gg);
            var tIS = _oz(z, 27, e, s, gg);
            _(aHS, tIS);
            _(cES, aHS);
            _(x9R, cES);
            var eJS = _n('v');
            _rz(z, eJS, 'class', 28, e, s, gg);
            var bKS = _n('v');
            _rz(z, bKS, 'class', 29, e, s, gg);
            var oLS = _oz(z, 30, e, s, gg);
            _(bKS, oLS);
            _(eJS, bKS);
            var xMS = _n('v');
            _rz(z, xMS, 'class', 31, e, s, gg);
            var oNS = _oz(z, 32, e, s, gg);
            _(xMS, oNS);
            var fOS = _n('text');
            var cPS = _oz(z, 33, e, s, gg);
            _(fOS, cPS);
            _(xMS, fOS);
            _(eJS, xMS);
            _(x9R, eJS);
            _(bSR, x9R);
            var hQS = _n('v');
            _rz(z, hQS, 'class', 34, e, s, gg);
            var oRS = _mz(z, 'v', ['bind:tap', 35, 'class', 1], [], e, s, gg);
            var cSS = _v();
            _(oRS, cSS);
            if (_oz(z, 37, e, s, gg)) {
                cSS.wxVkey = 1;
                var oTS = _n('text');
                var lUS = _oz(z, 38, e, s, gg);
                _(oTS, lUS);
                _(cSS, oTS);
            } else if (_oz(z, 39, e, s, gg)) {
                cSS.wxVkey = 2;
                var aVS = _n('text');
                var tWS = _oz(z, 40, e, s, gg);
                _(aVS, tWS);
                _(cSS, aVS);
            } else {
                cSS.wxVkey = 3;
                var eXS = _n('text');
                var bYS = _oz(z, 41, e, s, gg);
                _(eXS, bYS);
                _(cSS, eXS);
            }
            cSS.wxXCkey = 1;
            _(hQS, oRS);
            var oZS = _mz(z, 'v', ['bind:tap', 42, 'class', 1], [], e, s, gg);
            var x1S = _v();
            _(oZS, x1S);
            if (_oz(z, 44, e, s, gg)) {
                x1S.wxVkey = 1;
                var o2S = _n('text');
                var f3S = _oz(z, 45, e, s, gg);
                _(o2S, f3S);
                _(x1S, o2S);
            } else if (_oz(z, 46, e, s, gg)) {
                x1S.wxVkey = 2;
                var c4S = _n('text');
                var h5S = _oz(z, 47, e, s, gg);
                _(c4S, h5S);
                _(x1S, c4S);
            } else {
                x1S.wxVkey = 3;
                var o6S = _n('text');
                var c7S = _oz(z, 48, e, s, gg);
                _(o6S, c7S);
                _(x1S, o6S);
            }
            x1S.wxXCkey = 1;
            _(hQS, oZS);
            _(bSR, hQS);
            _(eRR, bSR);
            var o8S = _n('v');
            _rz(z, o8S, 'class', 49, e, s, gg);
            var l9S = _oz(z, 50, e, s, gg);
            _(o8S, l9S);
            _(eRR, o8S);
            _(r, eRR);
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
                g = '$gwx3_XC_24';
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
    $gwx3_XC_24();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bi.wxml'] = [$gwx3_XC_24, './mainAsy/a/bi.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bi.wxml'] = $gwx3_XC_24('./mainAsy/a/bi.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bi.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a6r{align-items:flex-start;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;overflow:hidden;width:',
            [0, 590],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6s{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/988b.png.slim.png");background-size:contain;height:',
            [0, 360],
            ';position:relative;width:',
            [0, 590],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6s .',
            [1],
            'a6t{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1959.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 24],
            ';top:',
            [0, 24],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6s .',
            [1],
            'a6u{color:#ff4f3b;font-size:',
            [0, 36],
            ';font-weight:500;line-height:',
            [0, 36],
            ';padding-top:',
            [0, 48],
            ';text-align:center}\n.',
            [1],
            'a6r .',
            [1],
            'a6s .',
            [1],
            'g5{align-items:flex-end;display:flex;height:',
            [0, 72],
            ';justify-content:center;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6s .',
            [1],
            'g5 wx-text{color:#ff4f3b;font-weight:600}\n.',
            [1],
            'a6r .',
            [1],
            'a6s .',
            [1],
            'g5 .',
            [1],
            'ka{font-size:',
            [0, 72],
            ';height:',
            [0, 72],
            ';line-height:',
            [0, 72],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6s .',
            [1],
            'g5 .',
            [1],
            'azy{font-size:',
            [0, 28],
            ';height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-bottom:',
            [0, 6],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6s .',
            [1],
            'hi{color:#bf7948;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            ';text-align:center}\n.',
            [1],
            'a6r .',
            [1],
            'a6v{padding-left:',
            [0, 44],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6v .',
            [1],
            'vy{align-items:center;display:flex;margin-bottom:',
            [0, 20],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6v .',
            [1],
            'vy .',
            [1],
            'dd,.',
            [1],
            'a6r .',
            [1],
            'a6v .',
            [1],
            'vy .',
            [1],
            'lj{color:#bf7948;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6v .',
            [1],
            'vy .',
            [1],
            'dd wx-text{color:#bf7948;margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6w{flex-direction:column;margin-top:',
            [0, 40],
            ';width:100%}\n.',
            [1],
            'a6r .',
            [1],
            'a6w,.',
            [1],
            'a6r .',
            [1],
            'a6x{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'a6r .',
            [1],
            'a6x{border-radius:',
            [0, 8],
            ';height:',
            [0, 90],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6x.',
            [1],
            'jq{background:#ff6722;color:#fff;font-size:',
            [0, 34],
            '}\n.',
            [1],
            'a6r .',
            [1],
            'a6x.',
            [1],
            'a6y{background-color:#fff;color:#bf7948;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'abi{color:#dbcfcd;font-size:',
            [0, 28],
            ';margin-top:',
            [0, 32],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mainAsy/a/bi.wxss:1:1217)',
        {
            path: './mainAsy/a/bi.wxss'
        }
    );
}
