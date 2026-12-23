$gwx3_XC_25 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_25 || [];
        function gz$gwx3_XC_25_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'a5p']);
                Z([3, 'a5q']);
                Z([[7], [3, 'brandList']]);
                Z([3, 'index']);
                Z([3, 'a5r']);
                Z([[6], [[7], [3, 'item']], [3, 'brandPicture']]);
                Z([3, 'a5s']);
                Z([[6], [[7], [3, 'item']], [3, 'hotSell']]);
                Z([3, 'a5t']);
                Z([3, 'tT']);
                Z([3, 'a5u']);
                Z([3, '去看看']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_25 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_25 = true;
        var x = ['./mainAsy/a/3.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_25_1();
            var tAT = _n('c');
            _rz(z, tAT, 'bind:close', 0, e, s, gg);
            var eBT = _n('v');
            _rz(z, eBT, 'class', 1, e, s, gg);
            var bCT = _n('v');
            _rz(z, bCT, 'class', 2, e, s, gg);
            var oDT = _v();
            _(bCT, oDT);
            var xET = function (fGT, oFT, cHT, gg) {
                var oJT = _n('v');
                _rz(z, oJT, 'class', 5, fGT, oFT, gg);
                var oLT = _mz(z, 'a', ['src', 6, 'vClass', 1], [], fGT, oFT, gg);
                _(oJT, oLT);
                var cKT = _v();
                _(oJT, cKT);
                if (_oz(z, 8, fGT, oFT, gg)) {
                    cKT.wxVkey = 1;
                    var lMT = _n('v');
                    _rz(z, lMT, 'class', 9, fGT, oFT, gg);
                    _(cKT, lMT);
                }
                cKT.wxXCkey = 1;
                _(cHT, oJT);
                return cHT;
            };
            oDT.wxXCkey = 4;
            _2z(z, 3, xET, e, s, gg, oDT, 'item', 'index', 'index');
            _(eBT, bCT);
            var aNT = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
            var tOT = _oz(z, 12, e, s, gg);
            _(aNT, tOT);
            _(eBT, aNT);
            _(tAT, eBT);
            _(r, tAT);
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
                g = '$gwx3_XC_25';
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
    $gwx3_XC_25();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/3.wxml'] = [$gwx3_XC_25, './mainAsy/a/3.wxml'];
} else {
    __wxAppCode__['mainAsy/a/3.wxml'] = $gwx3_XC_25('./mainAsy/a/3.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/3.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a5p{background-image:url(https://promotion.pddpic.com/promo/ktt/wx/db51.png.slim.png);background-position:50%;background-repeat:no-repeat;background-size:cover;border-radius:',
            [0, 16],
            ';height:',
            [0, 690],
            ';overflow:hidden;padding:',
            [0, 24],
            ' ',
            [0, 40],
            ';width:',
            [0, 582],
            '}\n.',
            [1],
            'a5p .',
            [1],
            'a5q{align-items:center;display:flex;flex-wrap:wrap;justify-content:space-between;margin-top:',
            [0, 170],
            '}\n.',
            [1],
            'a5p .',
            [1],
            'a5q .',
            [1],
            'a5r{background-color:#fff;border-radius:',
            [0, 18],
            ';box-shadow:0 0 ',
            [0, 8],
            ' 0 rgba(0,0,0,.1);height:',
            [0, 156],
            ';margin-top:',
            [0, 12],
            ';overflow:hidden;position:relative;width:',
            [0, 156],
            '}\n.',
            [1],
            'a5p .',
            [1],
            'a5q .',
            [1],
            'a5r:nth-child(1),.',
            [1],
            'a5p .',
            [1],
            'a5q .',
            [1],
            'a5r:nth-child(2),.',
            [1],
            'a5p .',
            [1],
            'a5q .',
            [1],
            'a5r:nth-child(3){margin-top:0}\n.',
            [1],
            'a5p .',
            [1],
            'a5q .',
            [1],
            'a5r:nth-child(3n){margin-right:0}\n.',
            [1],
            'a5p .',
            [1],
            'a5q .',
            [1],
            'a5r .',
            [1],
            'a5s{height:100%;width:100%}\n.',
            [1],
            'a5p .',
            [1],
            'a5q .',
            [1],
            'a5r .',
            [1],
            'a5t{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ec92.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 58],
            ';left:0;position:absolute;top:0;width:',
            [0, 58],
            '}\n.',
            [1],
            'a5p .',
            [1],
            'a5u{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 40],
            ';width:100%}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/3.wxss'
        }
    );
}
