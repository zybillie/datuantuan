$gwx3_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_31 || [];
        function gz$gwx3_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
                Z(z[0]);
                Z([3, 'gk']);
                Z([3, 'handleClose']);
                Z([3, 'a70']);
                Z([3, 'm1']);
                Z([[7], [3, 'qrCode']]);
                Z([3, 't4']);
                Z([3, 'a71']);
                Z([3, '保存二维码']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_31 = true;
        var x = ['./mainAsy/a/bp.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_31_1();
            var oVY = _mz(z, 'c', ['overHeader', -1, 'canBgClose', 0, 'showClose', 1], [], e, s, gg);
            var fWY = _n('v');
            _rz(z, fWY, 'class', 2, e, s, gg);
            var cXY = _mz(z, 'v', ['bind:tap', 3, 'class', 1], [], e, s, gg);
            _(fWY, cXY);
            var hYY = _n('v');
            _rz(z, hYY, 'class', 5, e, s, gg);
            var oZY = _n('a');
            _rz(z, oZY, 'src', 6, e, s, gg);
            _(hYY, oZY);
            _(fWY, hYY);
            var c1Y = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
            var o2Y = _oz(z, 9, e, s, gg);
            _(c1Y, o2Y);
            _(fWY, c1Y);
            _(oVY, fWY);
            _(r, oVY);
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
                g = '$gwx3_XC_31';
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
    $gwx3_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bp.wxml'] = [$gwx3_XC_31, './mainAsy/a/bp.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bp.wxml'] = $gwx3_XC_31('./mainAsy/a/bp.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bp.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c24b.png.slim.png");height:',
            [0, 1014],
            ';position:relative;width:100vw}\n.',
            [1],
            'gk,.',
            [1],
            'gk .',
            [1],
            'a70{background-position:50%;background-repeat:no-repeat;background-size:contain}\n.',
            [1],
            'gk .',
            [1],
            'a70{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/afd5.png.slim.png");height:',
            [0, 68],
            ';right:',
            [0, 53],
            ';top:',
            [0, 20],
            ';width:',
            [0, 68],
            '}\n.',
            [1],
            'gk .',
            [1],
            'a70,.',
            [1],
            'gk .',
            [1],
            'm1{position:absolute}\n.',
            [1],
            'gk .',
            [1],
            'm1{bottom:',
            [0, 242],
            ';height:',
            [0, 280],
            ';left:50%;transform:translateX(-50%);width:',
            [0, 280],
            '}\n.',
            [1],
            'gk .',
            [1],
            'm1 > wx-image{display:block;height:100%;width:100%}\n.',
            [1],
            'gk .',
            [1],
            'a71{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4d33.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;bottom:',
            [0, 84],
            ';color:#744b14;display:flex;font-size:',
            [0, 34],
            ';font-weight:700;height:',
            [0, 100],
            ';justify-content:center;left:50%;position:absolute;transform:translateX(-50%);width:',
            [0, 450],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mainAsy/a/bp.wxss:1:493)',
        {
            path: './mainAsy/a/bp.wxss'
        }
    );
}
