$gwx7_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_38 || [];
        function gz$gwx7_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ggi']);
                Z([3, 'h-']);
                Z([3, 't']);
                Z([3, '团员晒单说明']);
                Z([3, 'ggj']);
                Z([3, ' 设置晒单奖励，邀请团员晒单，提高复购 ']);
                Z([3, 'yj']);
                Z([3, 'ggk']);
                Z([3, '查看玩法 ']);
                Z([3, 'efl']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_38 = true;
        var x = ['./packageToB/a/s/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_38_1();
            var oV3D = _n('v');
            _rz(z, oV3D, 'class', 0, e, s, gg);
            var fW3D = _n('v');
            _rz(z, fW3D, 'class', 1, e, s, gg);
            var cX3D = _n('v');
            _rz(z, cX3D, 'class', 2, e, s, gg);
            var hY3D = _oz(z, 3, e, s, gg);
            _(cX3D, hY3D);
            _(fW3D, cX3D);
            var oZ3D = _n('v');
            _rz(z, oZ3D, 'class', 4, e, s, gg);
            var c13D = _oz(z, 5, e, s, gg);
            _(oZ3D, c13D);
            _(fW3D, oZ3D);
            _(oV3D, fW3D);
            var o23D = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
            var l33D = _oz(z, 8, e, s, gg);
            _(o23D, l33D);
            var a43D = _n('v');
            _rz(z, a43D, 'class', 9, e, s, gg);
            _(o23D, a43D);
            _(oV3D, o23D);
            _(r, oV3D);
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
                g = '$gwx7_XC_38';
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
    $gwx7_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/s/a.wxml'] = [$gwx7_XC_38, './packageToB/a/s/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/s/a.wxml'] = $gwx7_XC_38('./packageToB/a/s/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/a/s/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ggi{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 30],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'ggi .',
            [1],
            'h- .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1.1}\n.',
            [1],
            'ggi .',
            [1],
            'h- .',
            [1],
            'ggj{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;padding-top:',
            [0, 14],
            '}\n.',
            [1],
            'ggi .',
            [1],
            'ggk{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'ggi .',
            [1],
            'ggk .',
            [1],
            'efl{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e26a.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 36],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/a/s/a.wxss'
        }
    );
}
