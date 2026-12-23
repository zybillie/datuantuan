$gwx3_XC_86 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_86 || [];
        function gz$gwx3_XC_86_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_86_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_86_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_86_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'a4c']);
                Z([3, 'a4f']);
                Z([3, 'a4e']);
                Z([3, 'ka']);
                Z([a, [[6], [[7], [3, 'bizToastData']], [3, 'finalBonus']]]);
                Z([3, '元 ']);
                Z([3, 'abi']);
                Z([3, '奖金2周内到账，可至个人中心账户查看']);
                Z(z[0]);
                Z([3, 'g0']);
                Z([3, 'tM']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_86_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_86_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_86 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_86 = true;
        var x = ['./mainAsy/a/i.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_86_1();
            var x52B = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var o62B = _n('v');
            _rz(z, o62B, 'class', 2, e, s, gg);
            var f72B = _n('v');
            _rz(z, f72B, 'class', 3, e, s, gg);
            var c82B = _n('v');
            _rz(z, c82B, 'class', 4, e, s, gg);
            var h92B = _n('text');
            _rz(z, h92B, 'class', 5, e, s, gg);
            var o02B = _oz(z, 6, e, s, gg);
            _(h92B, o02B);
            _(c82B, h92B);
            var cA3B = _oz(z, 7, e, s, gg);
            _(c82B, cA3B);
            _(f72B, c82B);
            var oB3B = _n('v');
            _rz(z, oB3B, 'class', 8, e, s, gg);
            var lC3B = _oz(z, 9, e, s, gg);
            _(oB3B, lC3B);
            _(f72B, oB3B);
            _(o62B, f72B);
            var aD3B = _mz(z, 'v', ['bind:tap', 10, 'class', 1], [], e, s, gg);
            _(o62B, aD3B);
            var tE3B = _mz(z, 'v', ['bind:tap', 12, 'class', 1], [], e, s, gg);
            _(o62B, tE3B);
            _(x52B, o62B);
            _(r, x52B);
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
                g = '$gwx3_XC_86';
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
    $gwx3_XC_86();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/i.wxml'] = [$gwx3_XC_86, './mainAsy/a/i.wxml'];
} else {
    __wxAppCode__['mainAsy/a/i.wxml'] = $gwx3_XC_86('./mainAsy/a/i.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/i.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a4c{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ebba.png.slim.png");height:',
            [0, 644],
            ';position:relative;width:',
            [0, 586],
            '}\n.',
            [1],
            'a4c,.',
            [1],
            'g0{background-size:contain}\n.',
            [1],
            'g0{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0de2.png.slim.png");background-repeat:no-repeat;height:',
            [0, 48],
            ';right:0;top:',
            [0, -80],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'btn,.',
            [1],
            'g0{position:absolute}\n.',
            [1],
            'btn{bottom:',
            [0, 32],
            ';height:',
            [0, 100],
            ';left:',
            [0, 32],
            ';right:',
            [0, 32],
            '}\n.',
            [1],
            'a4f{position:absolute;top:',
            [0, 230],
            ';width:100%}\n.',
            [1],
            'abi{font-size:',
            [0, 20],
            ';margin:0 auto;text-align:center}\n.',
            [1],
            'a4e,.',
            [1],
            'abi{color:#ee5f45}\n.',
            [1],
            'a4e{align-items:baseline;display:flex;font-size:',
            [0, 40],
            ';font-weight:700;justify-content:center}\n.',
            [1],
            'a4e .',
            [1],
            'ka{font-size:',
            [0, 84],
            ';line-height:1}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/i.wxss'
        }
    );
}
