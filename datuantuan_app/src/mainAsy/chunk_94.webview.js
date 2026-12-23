$gwx3_XC_96 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_96 || [];
        function gz$gwx3_XC_96_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_96_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_96_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_96_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'act']);
                Z([3, 'a4q']);
                Z([3, 'a4r']);
                Z([
                    a,
                    [
                        [6],
                        [[7], [3, 'MONTH']],
                        [
                            [2, '-'],
                            [[6], [[7], [3, 'info']], [3, 'month']],
                            [1, 1]
                        ]
                    ],
                    [3, '月榜新团长得现金奖励']
                ]);
                Z([3, 'g5']);
                Z([3, 'eo']);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'info']], [3, 'feeAmount']]]);
                Z([3, 'a4s']);
                Z([3, '已自动打款到【个人中心-余额】']);
                Z([3, 'tN']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_96_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_96_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_96 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_96 = true;
        var x = ['./mainAsy/a/r.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_96_1();
            var tA7B = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var eB7B = _n('v');
            _rz(z, eB7B, 'class', 2, e, s, gg);
            var bC7B = _n('v');
            _rz(z, bC7B, 'class', 3, e, s, gg);
            var oD7B = _oz(z, 4, e, s, gg);
            _(bC7B, oD7B);
            _(eB7B, bC7B);
            var xE7B = _n('v');
            _rz(z, xE7B, 'class', 5, e, s, gg);
            var oF7B = _n('text');
            _rz(z, oF7B, 'class', 6, e, s, gg);
            var fG7B = _oz(z, 7, e, s, gg);
            _(oF7B, fG7B);
            _(xE7B, oF7B);
            var cH7B = _oz(z, 8, e, s, gg);
            _(xE7B, cH7B);
            _(eB7B, xE7B);
            var hI7B = _n('v');
            _rz(z, hI7B, 'class', 9, e, s, gg);
            var oJ7B = _oz(z, 10, e, s, gg);
            _(hI7B, oJ7B);
            _(eB7B, hI7B);
            var cK7B = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
            _(eB7B, cK7B);
            _(tA7B, eB7B);
            _(r, tA7B);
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
                g = '$gwx3_XC_96';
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
    $gwx3_XC_96();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/r.wxml'] = [$gwx3_XC_96, './mainAsy/a/r.wxml'];
} else {
    __wxAppCode__['mainAsy/a/r.wxml'] = $gwx3_XC_96('./mainAsy/a/r.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/r.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a4q{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/cf81.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;display:flex;flex-direction:column;height:',
            [0, 588],
            ';justify-content:flex-start;line-height:1;padding-top:',
            [0, 36],
            ';width:',
            [0, 592],
            '}\n.',
            [1],
            'a4r{color:#b98547;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'g5{color:#ff6722;font-family:ktt-number;font-size:',
            [0, 96],
            ';font-weight:700;line-height:1;margin-top:',
            [0, 118],
            '}\n.',
            [1],
            'g5 .',
            [1],
            'eo{font-size:',
            [0, 56],
            ';margin-right:',
            [0, 3],
            '}\n.',
            [1],
            'a4s{color:#fff;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 88],
            ';opacity:.6}\n.',
            [1],
            'btn{height:',
            [0, 96],
            ';margin-top:',
            [0, 40],
            ';width:',
            [0, 536],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/r.wxss'
        }
    );
}
