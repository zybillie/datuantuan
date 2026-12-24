$gwx10_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_39 || [];
        function gz$gwx10_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '地区选择']);
                Z([3, 'd6g']);
                Z([3, 'df0']);
                Z([a, [3, ' '], [[6], [[7], [3, 'region']], [3, 'regionName']]]);
                Z([3, 'eeo']);
                Z([a, [3, '('], [[7], [3, 'selectNum']], [3, '/'], [[6], [[7], [3, 'cityList']], [3, 'length']], [3, ')']]);
                Z([3, 'd6h']);
                Z([[7], [3, 'cityList']]);
                Z([3, 'index']);
                Z([3, 'handleCityClick']);
                Z([
                    a,
                    [3, 'df2 '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[6], [[7], [3, 'item']], [3, 'regionName']], [3, 'length']],
                            [1, 5]
                        ],
                        [1, 'j6'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'DISABLED']]
                ]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'UNSELECT']]
                ]);
                Z([3, 'df3']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'regionName']]]);
                Z([3, 'ha']);
                Z([3, 'cy6']);
                Z([3, 'handleSelectAll']);
                Z([3, 'azs']);
                Z([[7], [3, 'selectAll']]);
                Z([3, 'dsz']);
                Z([3, '全选']);
                Z([3, 'handleConfirm']);
                Z([3, 'lm']);
                Z([3, ' 确定']);
                Z([
                    [2, '>'],
                    [[7], [3, 'selectNum']],
                    [1, 0]
                ]);
                Z([a, [3, '（已选'], z[6][2], [3, '个市）']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_39 = true;
        var x = ['./packageCreate/pages/deliverManageCity/deliverManageCity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_39_1();
            var lMAF = _n('r');
            _rz(z, lMAF, 'style', 0, e, s, gg);
            var aNAF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lMAF, aNAF);
            var tOAF = _n('v');
            _rz(z, tOAF, 'class', 2, e, s, gg);
            var ePAF = _n('v');
            _rz(z, ePAF, 'class', 3, e, s, gg);
            var bQAF = _oz(z, 4, e, s, gg);
            _(ePAF, bQAF);
            var oRAF = _n('text');
            _rz(z, oRAF, 'class', 5, e, s, gg);
            var xSAF = _oz(z, 6, e, s, gg);
            _(oRAF, xSAF);
            _(ePAF, oRAF);
            _(tOAF, ePAF);
            var oTAF = _n('v');
            _rz(z, oTAF, 'class', 7, e, s, gg);
            var fUAF = _v();
            _(oTAF, fUAF);
            var cVAF = function (oXAF, hWAF, cYAF, gg) {
                var l1AF = _mz(z, 'v', ['catch:tap', 10, 'class', 1, 'data-city', 2, 'data-index', 3], [], oXAF, hWAF, gg);
                var a2AF = _mz(z, 'm', ['useNewTheme', -1, 'disabled', 14, 'select', 1], [], oXAF, hWAF, gg);
                _(l1AF, a2AF);
                var t3AF = _n('v');
                _rz(z, t3AF, 'class', 16, oXAF, hWAF, gg);
                var e4AF = _oz(z, 17, oXAF, hWAF, gg);
                _(t3AF, e4AF);
                _(l1AF, t3AF);
                _(cYAF, l1AF);
                return cYAF;
            };
            fUAF.wxXCkey = 4;
            _2z(z, 8, cVAF, e, s, gg, fUAF, 'item', 'index', 'index');
            _(tOAF, oTAF);
            var b5AF = _n('v');
            _rz(z, b5AF, 'class', 18, e, s, gg);
            var o6AF = _n('v');
            _rz(z, o6AF, 'class', 19, e, s, gg);
            var x7AF = _mz(z, 'v', ['bind:tap', 20, 'class', 1], [], e, s, gg);
            var o8AF = _n('m');
            _rz(z, o8AF, 'select', 22, e, s, gg);
            _(x7AF, o8AF);
            var f9AF = _n('v');
            _rz(z, f9AF, 'class', 23, e, s, gg);
            var c0AF = _oz(z, 24, e, s, gg);
            _(f9AF, c0AF);
            _(x7AF, f9AF);
            _(o6AF, x7AF);
            var hABF = _mz(z, 'v', ['bind:tap', 25, 'class', 1], [], e, s, gg);
            var cCBF = _oz(z, 27, e, s, gg);
            _(hABF, cCBF);
            var oBBF = _v();
            _(hABF, oBBF);
            if (_oz(z, 28, e, s, gg)) {
                oBBF.wxVkey = 1;
                var oDBF = _n('text');
                var lEBF = _oz(z, 29, e, s, gg);
                _(oDBF, lEBF);
                _(oBBF, oDBF);
            }
            oBBF.wxXCkey = 1;
            _(o6AF, hABF);
            _(b5AF, o6AF);
            var aFBF = _n('t');
            _(b5AF, aFBF);
            _(tOAF, b5AF);
            _(lMAF, tOAF);
            _(r, lMAF);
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
                g = '$gwx10_XC_39';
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
    $gwx10_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverManageCity/deliverManageCity.wxml'] = [$gwx10_XC_39, './packageCreate/pages/deliverManageCity/deliverManageCity.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deliverManageCity/deliverManageCity.wxml'] = $gwx10_XC_39('./packageCreate/pages/deliverManageCity/deliverManageCity.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/deliverManageCity/deliverManageCity.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'd6g{background-color:#fff;line-height:1;min-height:100vh}\n.',
            [1],
            'd6g .',
            [1],
            'df0{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;padding:',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'd6g .',
            [1],
            'd6h{display:flex;flex-wrap:wrap;padding-left:',
            [0, 2],
            ';padding-right:',
            [0, 4],
            '}\n.',
            [1],
            'd6g .',
            [1],
            'd6h .',
            [1],
            'df2{align-items:center;display:flex;margin-bottom:',
            [0, 40],
            ';margin-left:',
            [0, 28],
            ';margin-right:',
            [0, 28],
            ';overflow:hidden;white-space:nowrap;width:',
            [0, 192],
            '}\n.',
            [1],
            'd6g .',
            [1],
            'd6h .',
            [1],
            'df2.',
            [1],
            'j6{width:',
            [0, 440],
            '}\n.',
            [1],
            'd6g .',
            [1],
            'd6h .',
            [1],
            'df2 .',
            [1],
            'df3{color:#151516;font-size:',
            [0, 28],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'd6g .',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;position:fixed;right:0}\n.',
            [1],
            'd6g .',
            [1],
            'ha .',
            [1],
            'cy6{height:',
            [0, 138],
            ';justify-content:space-between;padding:',
            [0, 24],
            '}\n.',
            [1],
            'd6g .',
            [1],
            'ha .',
            [1],
            'cy6,.',
            [1],
            'd6g .',
            [1],
            'ha .',
            [1],
            'cy6 .',
            [1],
            'azs{align-items:center;display:flex}\n.',
            [1],
            'd6g .',
            [1],
            'ha .',
            [1],
            'cy6 .',
            [1],
            'azs .',
            [1],
            'dsz{color:#58595b;font-size:',
            [0, 28],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'd6g .',
            [1],
            'ha .',
            [1],
            'cy6 .',
            [1],
            'lm{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 456],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/deliverManageCity/deliverManageCity.wxss'
        }
    );
}
