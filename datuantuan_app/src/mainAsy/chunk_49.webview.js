$gwx3_XC_46 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_46 || [];
        function gz$gwx3_XC_46_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'agf']);
                Z([3, 'byd']);
                Z([3, 'bye']);
                Z([3, '供货商系统结算赢奖金']);
                Z([3, 'byf']);
                Z([3, ' 预计']);
                Z([3, 'color: #E90404']);
                Z([3, '可领取奖励']);
                Z([3, 'byg']);
                Z([3, ' ¥']);
                Z([3, 'byh']);
                Z([a, [[7], [3, 'awardAmount']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_46 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_46 = true;
        var x = ['./mainAsy/a/c2/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_46_1();
            var a28 = _n('c');
            _rz(z, a28, 'bind:close', 0, e, s, gg);
            var t38 = _mz(z, 'v', ['bind:tap', 1, 'class', 1], [], e, s, gg);
            var e48 = _n('v');
            _rz(z, e48, 'class', 3, e, s, gg);
            var b58 = _oz(z, 4, e, s, gg);
            _(e48, b58);
            _(t38, e48);
            var o68 = _n('v');
            _rz(z, o68, 'class', 5, e, s, gg);
            var x78 = _oz(z, 6, e, s, gg);
            _(o68, x78);
            var o88 = _n('text');
            _rz(z, o88, 'style', 7, e, s, gg);
            var f98 = _oz(z, 8, e, s, gg);
            _(o88, f98);
            _(o68, o88);
            _(t38, o68);
            var c08 = _n('v');
            _rz(z, c08, 'class', 9, e, s, gg);
            var hA9 = _oz(z, 10, e, s, gg);
            _(c08, hA9);
            var oB9 = _n('text');
            _rz(z, oB9, 'class', 11, e, s, gg);
            var cC9 = _oz(z, 12, e, s, gg);
            _(oB9, cC9);
            _(c08, oB9);
            _(t38, c08);
            _(a28, t38);
            _(r, a28);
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
                g = '$gwx3_XC_46';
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
    $gwx3_XC_46();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/c2/a.wxml'] = [$gwx3_XC_46, './mainAsy/a/c2/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/c2/a.wxml'] = $gwx3_XC_46('./mainAsy/a/c2/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/c2/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'byd{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5c48.png.slim.png");background-size:100% 100%;display:flex;flex-direction:column;height:',
            [0, 612],
            ';position:relative;width:',
            [0, 580],
            '}\n.',
            [1],
            'byd .',
            [1],
            'bye{color:#994d40;font-size:',
            [0, 32],
            ';font-weight:600;margin-top:',
            [0, 219],
            '}\n.',
            [1],
            'byd .',
            [1],
            'byf{color:#712918;font-size:',
            [0, 36],
            ';font-weight:600;margin-top:',
            [0, 36],
            '}\n.',
            [1],
            'byd .',
            [1],
            'byg{color:#e90404;font-size:',
            [0, 36],
            ';font-weight:700;margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'byd .',
            [1],
            'byg .',
            [1],
            'byh{font-family:ktt-number;font-size:',
            [0, 92],
            ';font-weight:400;margin-left:',
            [0, 2],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/c2/a.wxss'
        }
    );
}
