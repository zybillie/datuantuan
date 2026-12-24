$gwx3_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_32 || [];
        function gz$gwx3_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'inner']);
                Z([3, 'a72']);
                Z([3, 'a73']);
                Z([3, 'dd']);
                Z([3, '您有明星团订单']);
                Z([3, 'a74']);
                Z([3, '即将逾期发货']);
                Z(z[4]);
                Z([3, '请尽快处理']);
                Z([3, 'a75']);
                Z([3, '(如已处理请忽略)']);
                Z([3, 'confirm']);
                Z([3, 'btn']);
                Z([3, '去处理']);
                Z(z[0]);
                Z([3, 'a76']);
                Z([3, '稍后处理']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_32 = true;
        var x = ['./mainAsy/a/bq.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_32_1();
            var a4Y = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var t5Y = _n('v');
            _rz(z, t5Y, 'class', 2, e, s, gg);
            var e6Y = _n('v');
            _rz(z, e6Y, 'class', 3, e, s, gg);
            _(t5Y, e6Y);
            var b7Y = _n('v');
            _rz(z, b7Y, 'class', 4, e, s, gg);
            var o8Y = _oz(z, 5, e, s, gg);
            _(b7Y, o8Y);
            var x9Y = _n('text');
            _rz(z, x9Y, 'class', 6, e, s, gg);
            var o0Y = _oz(z, 7, e, s, gg);
            _(x9Y, o0Y);
            _(b7Y, x9Y);
            _(t5Y, b7Y);
            var fAZ = _n('v');
            _rz(z, fAZ, 'class', 8, e, s, gg);
            var cBZ = _oz(z, 9, e, s, gg);
            _(fAZ, cBZ);
            var hCZ = _n('text');
            _rz(z, hCZ, 'class', 10, e, s, gg);
            var oDZ = _oz(z, 11, e, s, gg);
            _(hCZ, oDZ);
            _(fAZ, hCZ);
            _(t5Y, fAZ);
            var cEZ = _mz(z, 'v', ['bindtap', 12, 'class', 1], [], e, s, gg);
            var oFZ = _oz(z, 14, e, s, gg);
            _(cEZ, oFZ);
            _(t5Y, cEZ);
            var lGZ = _mz(z, 'v', ['bindtap', 15, 'class', 1], [], e, s, gg);
            var aHZ = _oz(z, 17, e, s, gg);
            _(lGZ, aHZ);
            _(t5Y, lGZ);
            _(a4Y, t5Y);
            _(r, a4Y);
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
                g = '$gwx3_XC_32';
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
    $gwx3_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bq.wxml'] = [$gwx3_XC_32, './mainAsy/a/bq.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bq.wxml'] = $gwx3_XC_32('./mainAsy/a/bq.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bq.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a72{background-color:#fff;border-radius:',
            [0, 16],
            ';height:',
            [0, 540],
            ';padding-top:',
            [0, 56],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'a72 .',
            [1],
            'a73{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1a33.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 128],
            ';margin:0 auto ',
            [0, 32],
            ';width:',
            [0, 128],
            '}\n.',
            [1],
            'a72 .',
            [1],
            'dd{color:#151516;font-size:',
            [0, 34],
            ';text-align:center}\n.',
            [1],
            'a72 .',
            [1],
            'dd .',
            [1],
            'a74{color:#ff6722}\n.',
            [1],
            'a72 .',
            [1],
            'dd .',
            [1],
            'a75{color:#9c9c9c}\n.',
            [1],
            'a72 .',
            [1],
            'btn{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin:',
            [0, 48],
            ' auto ',
            [0, 24],
            ';text-align:center;width:',
            [0, 516],
            '}\n.',
            [1],
            'a72 .',
            [1],
            'a76{color:#58595b;font-size:',
            [0, 26],
            ';line-height:1;text-align:center}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bq.wxss'
        }
    );
}
