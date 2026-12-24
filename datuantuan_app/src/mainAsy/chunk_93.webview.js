$gwx3_XC_95 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_95 || [];
        function gz$gwx3_XC_95_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_95_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_95_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_95_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'aia']);
                Z([3, 't']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'info']], [3, 'extMap']], [3, 'title']],
                        [
                            [2, '+'],
                            [[6], [[7], [3, 'info']], [3, 'month']],
                            [[7], [3, 'title']]
                        ]
                    ]
                ]);
                Z([3, 'a4n']);
                Z([3, 'a4o']);
                Z([3, '￥']);
                Z([a, [[6], [[7], [3, 'info']], [3, 'feeAmount']]]);
                Z([3, 'gr']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'info']], [3, 'extMap']], [3, 'tips']],
                        [[7], [3, 'tip']]
                    ]
                ]);
                Z([3, 'afY']);
                Z([3, 'a4p']);
                Z([3, '去查看']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_95_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_95_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_95 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_95 = true;
        var x = ['./mainAsy/a/q.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_95_1();
            var tW6B = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0], [], e, s, gg);
            var eX6B = _n('v');
            _rz(z, eX6B, 'class', 1, e, s, gg);
            var bY6B = _n('text');
            _rz(z, bY6B, 'class', 2, e, s, gg);
            var oZ6B = _oz(z, 3, e, s, gg);
            _(bY6B, oZ6B);
            _(eX6B, bY6B);
            var x16B = _n('v');
            _rz(z, x16B, 'class', 4, e, s, gg);
            var o26B = _n('text');
            _rz(z, o26B, 'class', 5, e, s, gg);
            var f36B = _oz(z, 6, e, s, gg);
            _(o26B, f36B);
            _(x16B, o26B);
            var c46B = _n('text');
            var h56B = _oz(z, 7, e, s, gg);
            _(c46B, h56B);
            _(x16B, c46B);
            _(eX6B, x16B);
            var o66B = _n('text');
            _rz(z, o66B, 'class', 8, e, s, gg);
            var c76B = _oz(z, 9, e, s, gg);
            _(o66B, c76B);
            _(eX6B, o66B);
            var o86B = _mz(z, 'button', ['bind:tap', 10, 'class', 1], [], e, s, gg);
            var l96B = _oz(z, 12, e, s, gg);
            _(o86B, l96B);
            _(eX6B, o86B);
            _(tW6B, eX6B);
            _(r, tW6B);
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
                g = '$gwx3_XC_95';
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
    $gwx3_XC_95();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/q.wxml'] = [$gwx3_XC_95, './mainAsy/a/q.wxml'];
} else {
    __wxAppCode__['mainAsy/a/q.wxml'] = $gwx3_XC_95('./mainAsy/a/q.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/q.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aia{align-items:center;display:flex;flex-direction:column;padding:',
            [0, 60],
            ' ',
            [0, 44],
            ' ',
            [0, 40],
            '}\n.',
            [1],
            'aia .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';line-height:',
            [0, 30],
            ';white-space:nowrap}\n.',
            [1],
            'aia .',
            [1],
            'a4n{color:#151516;font-size:',
            [0, 52],
            ';font-weight:600;line-height:',
            [0, 40],
            ';margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'aia .',
            [1],
            'a4n .',
            [1],
            'a4o{font-size:',
            [0, 32],
            '}\n.',
            [1],
            'aia .',
            [1],
            'gr{color:#58595b;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 48],
            ';text-align:center}\n.',
            [1],
            'aia .',
            [1],
            'a4p{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';margin-top:',
            [0, 40],
            ';width:100%}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/q.wxss'
        }
    );
}
