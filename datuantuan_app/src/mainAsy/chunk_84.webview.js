$gwx3_XC_85 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_85 || [];
        function gz$gwx3_XC_85_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_85_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_85_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_85_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([
                    a,
                    [3, 'a4c '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'rewardAuth']]
                        ],
                        [1, 'a4d'],
                        [1, '']
                    ]
                ]);
                Z([3, 'a4e']);
                Z([3, 'ka']);
                Z([a, [[7], [3, 'currBonus']]]);
                Z([3, '元 ']);
                Z(z[0]);
                Z([3, 'g0']);
                Z([3, 'tM']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_85_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_85_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_85 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_85 = true;
        var x = ['./mainAsy/a/h.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_85_1();
            var oV2B = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var cW2B = _n('v');
            _rz(z, cW2B, 'class', 2, e, s, gg);
            var oX2B = _n('v');
            _rz(z, oX2B, 'class', 3, e, s, gg);
            var lY2B = _n('text');
            _rz(z, lY2B, 'class', 4, e, s, gg);
            var aZ2B = _oz(z, 5, e, s, gg);
            _(lY2B, aZ2B);
            _(oX2B, lY2B);
            var t12B = _oz(z, 6, e, s, gg);
            _(oX2B, t12B);
            _(cW2B, oX2B);
            var e22B = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
            _(cW2B, e22B);
            var b32B = _mz(z, 'v', ['bind:tap', 9, 'class', 1], [], e, s, gg);
            _(cW2B, b32B);
            _(oV2B, cW2B);
            _(r, oV2B);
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
                g = '$gwx3_XC_85';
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
    $gwx3_XC_85();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/h.wxml'] = [$gwx3_XC_85, './mainAsy/a/h.wxml'];
} else {
    __wxAppCode__['mainAsy/a/h.wxml'] = $gwx3_XC_85('./mainAsy/a/h.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/h.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a4c{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8fa7.png.slim.png");background-size:contain;height:',
            [0, 644],
            ';position:relative;width:',
            [0, 586],
            '}\n.',
            [1],
            'a4c.',
            [1],
            'a4d{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6e2a.png.slim.png")}\n.',
            [1],
            'g0{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0de2.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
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
            'a4e{align-items:baseline;color:#ee5f45;display:flex;font-size:',
            [0, 40],
            ';font-weight:700;justify-content:center;position:absolute;top:',
            [0, 262],
            ';width:100%}\n.',
            [1],
            'a4e .',
            [1],
            'ka{font-size:',
            [0, 84],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/h.wxss'
        }
    );
}
