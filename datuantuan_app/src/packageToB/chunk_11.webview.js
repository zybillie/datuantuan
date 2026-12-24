$gwx7_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_13 || [];
        function gz$gwx7_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'y6']);
                Z([3, 't']);
                Z([3, '设置备注']);
                Z([[6], [[7], [3, 'followerInfo']], [3, 'avatar']]);
                Z([3, 'gn']);
                Z([3, 'h']);
                Z(z[5]);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'followerInfo']], [3, 'nickName']]]);
                Z([3, 'y7']);
                Z([3, 'L']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'y8']);
                Z([3, '100']);
                Z([3, '8']);
                Z([3, '最多可以输入8个字符']);
                Z([3, 'text']);
                Z([3, '请输入备注']);
                Z([3, 'y9']);
                Z(z[18]);
                Z([[7], [3, 'text']]);
                Z([3, 'h9']);
                Z([a, [[6], [[7], [3, 'text']], [3, 'length']]]);
                Z([3, '/8']);
                Z([3, 'onConfirm']);
                Z([3, 'x4']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_13 = true;
        var x = ['./packageToB/$/cw.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_13_1();
            var hIEB = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oJEB = _n('v');
            _rz(z, oJEB, 'class', 2, e, s, gg);
            var oLEB = _n('v');
            _rz(z, oLEB, 'class', 3, e, s, gg);
            var lMEB = _oz(z, 4, e, s, gg);
            _(oLEB, lMEB);
            _(oJEB, oLEB);
            var cKEB = _v();
            _(oJEB, cKEB);
            if (_oz(z, 5, e, s, gg)) {
                cKEB.wxVkey = 1;
                var aNEB = _n('v');
                _rz(z, aNEB, 'class', 6, e, s, gg);
                var tOEB = _mz(z, 'j', ['externalClass', 7, 'src', 1], [], e, s, gg);
                _(aNEB, tOEB);
                var ePEB = _n('v');
                _rz(z, ePEB, 'class', 9, e, s, gg);
                var bQEB = _oz(z, 10, e, s, gg);
                _(ePEB, bQEB);
                _(aNEB, ePEB);
                _(cKEB, aNEB);
            }
            var oREB = _n('v');
            _rz(z, oREB, 'class', 11, e, s, gg);
            var xSEB = _mz(
                z,
                'input',
                [
                    'focus',
                    -1,
                    'bind:blur',
                    12,
                    'bind:input',
                    1,
                    'class',
                    2,
                    'cursorSpacing',
                    3,
                    'data-maxlength',
                    4,
                    'data-maxlength-message',
                    5,
                    'data-path',
                    6,
                    'placeholder',
                    7,
                    'placeholderClass',
                    8,
                    'type',
                    9,
                    'value',
                    10
                ],
                [],
                e,
                s,
                gg
            );
            _(oREB, xSEB);
            var oTEB = _n('v');
            _rz(z, oTEB, 'class', 23, e, s, gg);
            var fUEB = _n('text');
            var cVEB = _oz(z, 24, e, s, gg);
            _(fUEB, cVEB);
            _(oTEB, fUEB);
            var hWEB = _oz(z, 25, e, s, gg);
            _(oTEB, hWEB);
            _(oREB, oTEB);
            _(oJEB, oREB);
            var oXEB = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
            var cYEB = _oz(z, 28, e, s, gg);
            _(oXEB, cYEB);
            _(oJEB, oXEB);
            cKEB.wxXCkey = 1;
            cKEB.wxXCkey = 3;
            _(hIEB, oJEB);
            _(r, hIEB);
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
                g = '$gwx7_XC_13';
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
    $gwx7_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/cw.wxml'] = [$gwx7_XC_13, './packageToB/$/cw.wxml'];
} else {
    __wxAppCode__['packageToB/$/cw.wxml'] = $gwx7_XC_13('./packageToB/$/cw.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/$/cw.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'y6{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 40],
            ';position:relative;width:',
            [0, 580],
            '}\n.',
            [1],
            'y6 .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'y6 .',
            [1],
            'gn{align-items:center;display:flex;justify-content:center;margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'y6 .',
            [1],
            'gn .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'y6 .',
            [1],
            'gn .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-left:',
            [0, 8],
            ';max-width:',
            [0, 400],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'y6 .',
            [1],
            'y7{align-items:center;background:rgba(0,0,0,.03);border-radius:4px;display:flex;height:',
            [0, 90],
            ';justify-content:space-between;margin-top:',
            [0, 28],
            ';padding:0 ',
            [0, 24],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'y6 .',
            [1],
            'y7 .',
            [1],
            'y8{color:#151516;font-size:',
            [0, 30],
            ';height:',
            [0, 80],
            ';line-height:',
            [0, 80],
            ';width:',
            [0, 400],
            '}\n.',
            [1],
            'y6 .',
            [1],
            'y7 .',
            [1],
            'h9,.',
            [1],
            'y6 .',
            [1],
            'y7 .',
            [1],
            'y9{color:#9c9c9c}\n.',
            [1],
            'y6 .',
            [1],
            'y7 .',
            [1],
            'h9{font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'y6 .',
            [1],
            'y7 .',
            [1],
            'h9 wx-text{color:#58595b}\n.',
            [1],
            'y6 .',
            [1],
            'x4{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 40],
            ';width:',
            [0, 500],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/$/cw.wxss:1:814)',
        {
            path: './packageToB/$/cw.wxss'
        }
    );
}
