$gwx3_XC_94 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_94 || [];
        function gz$gwx3_XC_94_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_94_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_94_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_94_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'inner']);
                Z([3, 'gm']);
                Z([3, 'wx/540e']);
                Z([3, 'gp']);
                Z([3, 'd4']);
                Z([3, '明星团可延长曝光啦！']);
                Z([3, 'dl']);
                Z([a, [3, '您的'], [[7], [3, 'extendNum']], [3, '个明星团数据较好，可申请延长曝光时间']]);
                Z([3, 'confirm']);
                Z([3, 'wx/83eb']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_94_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_94_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_94 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_94 = true;
        var x = ['./mainAsy/a/p.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_94_1();
            var oN6B = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var fO6B = _n('v');
            _rz(z, fO6B, 'class', 2, e, s, gg);
            var cP6B = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(fO6B, cP6B);
            var hQ6B = _n('v');
            _rz(z, hQ6B, 'class', 5, e, s, gg);
            var oR6B = _oz(z, 6, e, s, gg);
            _(hQ6B, oR6B);
            _(fO6B, hQ6B);
            var cS6B = _n('v');
            _rz(z, cS6B, 'class', 7, e, s, gg);
            var oT6B = _oz(z, 8, e, s, gg);
            _(cS6B, oT6B);
            _(fO6B, cS6B);
            var lU6B = _mz(z, 'a', ['catchtap', 9, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(fO6B, lU6B);
            _(oN6B, fO6B);
            _(r, oN6B);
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
                g = '$gwx3_XC_94';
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
    $gwx3_XC_94();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/p.wxml'] = [$gwx3_XC_94, './mainAsy/a/p.wxml'];
} else {
    __wxAppCode__['mainAsy/a/p.wxml'] = $gwx3_XC_94('./mainAsy/a/p.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/p.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gm{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 48],
            ' ',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'gm .',
            [1],
            'gp{height:',
            [0, 280],
            ';width:',
            [0, 280],
            '}\n.',
            [1],
            'gm .',
            [1],
            'd4{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'gm .',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'gm .',
            [1],
            'btn{height:',
            [0, 90],
            ';margin-top:',
            [0, 48],
            ';width:',
            [0, 516],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/p.wxss'
        }
    );
}
