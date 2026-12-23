$gwx4_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_31 || [];
        function gz$gwx4_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showSupplyLimitModal']]);
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '去管理']);
                Z([3, 'is']);
                Z([3, 'it']);
                Z([
                    a,
                    [3, '已'],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'supplyCnt']],
                            [[7], [3, 'cntLimit']]
                        ],
                        [1, '超'],
                        [1, '达']
                    ],
                    [3, '可帮卖供货团长数上限']
                ]);
                Z([3, 'iu']);
                Z([3, '当前可帮卖供货团长数：']);
                Z([a, [[7], [3, 'supplyCnt']]]);
                Z([a, [3, '/'], [[7], [3, 'cntLimit']]]);
                Z([3, 'iv']);
                Z([3, '管理建议：1. 删除不常帮卖的供货团长 2. 撤销长时间未通过的申请']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_31 = true;
        var x = ['./activityAsy/a/y.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_31_1();
            var hW8 = _v();
            _(r, hW8);
            if (_oz(z, 0, e, s, gg)) {
                hW8.wxVkey = 1;
                var oX8 = _mz(z, 'i', ['overDialog', -1, 'show', -1, 'wxModal', -1, 'bind:cancel', 1, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3], [], e, s, gg);
                var cY8 = _n('v');
                _rz(z, cY8, 'class', 5, e, s, gg);
                var oZ8 = _n('v');
                _rz(z, oZ8, 'class', 6, e, s, gg);
                var l18 = _oz(z, 7, e, s, gg);
                _(oZ8, l18);
                _(cY8, oZ8);
                var a28 = _n('v');
                _rz(z, a28, 'class', 8, e, s, gg);
                var t38 = _oz(z, 9, e, s, gg);
                _(a28, t38);
                var e48 = _n('text');
                var b58 = _oz(z, 10, e, s, gg);
                _(e48, b58);
                _(a28, e48);
                var o68 = _oz(z, 11, e, s, gg);
                _(a28, o68);
                _(cY8, a28);
                var x78 = _n('v');
                _rz(z, x78, 'class', 12, e, s, gg);
                var o88 = _oz(z, 13, e, s, gg);
                _(x78, o88);
                _(cY8, x78);
                _(oX8, cY8);
                _(hW8, oX8);
            }
            hW8.wxXCkey = 1;
            hW8.wxXCkey = 3;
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
                g = '$gwx4_XC_31';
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
    $gwx4_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/y.wxml'] = [$gwx4_XC_31, './activityAsy/a/y.wxml'];
} else {
    __wxAppCode__['activityAsy/a/y.wxml'] = $gwx4_XC_31('./activityAsy/a/y.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/y.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'is{text-align:center}\n.',
            [1],
            'is .',
            [1],
            'it{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            '}\n.',
            [1],
            'is .',
            [1],
            'iu{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'is .',
            [1],
            'iu wx-text{color:#ff6722}\n.',
            [1],
            'is .',
            [1],
            'iv{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin:',
            [0, 32],
            ' auto 0;width:',
            [0, 450],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./activityAsy/a/y.wxss:1:172)',
        {
            path: './activityAsy/a/y.wxss'
        }
    );
}
