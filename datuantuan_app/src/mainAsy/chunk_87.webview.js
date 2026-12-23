$gwx3_XC_88 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_88 || [];
        function gz$gwx3_XC_88_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'a4c']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'bizToastData']], [3, 'type']],
                    [1, 1]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'bizToastData']], [3, 'conference']],
                    [1, 2]
                ]);
                Z([3, 'wx/8dca']);
                Z([3, 'a4g']);
                Z([3, 'wx/03a8']);
                Z([3, ' a4g adn']);
                Z(z[4]);
                Z([3, 'wx/534f']);
                Z(z[6]);
                Z([3, 'wx/4d6e']);
                Z([3, 'a4g adn']);
                Z(z[0]);
                Z([3, 'g0']);
                Z([3, 'tM']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_88_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_88 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_88 = true;
        var x = ['./mainAsy/a/k.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_88_1();
            var hM3B = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var oN3B = _n('v');
            _rz(z, oN3B, 'class', 2, e, s, gg);
            var cO3B = _v();
            _(oN3B, cO3B);
            if (_oz(z, 3, e, s, gg)) {
                cO3B.wxVkey = 1;
                var oP3B = _v();
                _(cO3B, oP3B);
                if (_oz(z, 4, e, s, gg)) {
                    oP3B.wxVkey = 1;
                    var lQ3B = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                    _(oP3B, lQ3B);
                } else {
                    oP3B.wxVkey = 2;
                    var aR3B = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                    _(oP3B, aR3B);
                }
                oP3B.wxXCkey = 1;
                oP3B.wxXCkey = 3;
                oP3B.wxXCkey = 3;
            } else {
                cO3B.wxVkey = 2;
                var tS3B = _v();
                _(cO3B, tS3B);
                if (_oz(z, 9, e, s, gg)) {
                    tS3B.wxVkey = 1;
                    var eT3B = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                    _(tS3B, eT3B);
                } else {
                    tS3B.wxVkey = 2;
                    var bU3B = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                    _(tS3B, bU3B);
                }
                tS3B.wxXCkey = 1;
                tS3B.wxXCkey = 3;
                tS3B.wxXCkey = 3;
            }
            var oV3B = _mz(z, 'v', ['bind:tap', 14, 'class', 1], [], e, s, gg);
            _(oN3B, oV3B);
            var xW3B = _mz(z, 'v', ['bind:tap', 16, 'class', 1], [], e, s, gg);
            _(oN3B, xW3B);
            cO3B.wxXCkey = 1;
            cO3B.wxXCkey = 3;
            cO3B.wxXCkey = 3;
            _(hM3B, oN3B);
            _(r, hM3B);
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
                g = '$gwx3_XC_88';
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
    $gwx3_XC_88();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/k.wxml'] = [$gwx3_XC_88, './mainAsy/a/k.wxml'];
} else {
    __wxAppCode__['mainAsy/a/k.wxml'] = $gwx3_XC_88('./mainAsy/a/k.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/k.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a4c{position:relative;width:',
            [0, 586],
            '}\n.',
            [1],
            'g0{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0de2.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:0;top:',
            [0, -80],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'a4g{display:block;height:',
            [0, 644],
            ';width:100%}\n.',
            [1],
            'adn{height:',
            [0, 772],
            '}\n.',
            [1],
            'btn{bottom:',
            [0, 32],
            ';height:',
            [0, 100],
            ';left:',
            [0, 32],
            ';position:absolute;right:',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/k.wxss'
        }
    );
}
