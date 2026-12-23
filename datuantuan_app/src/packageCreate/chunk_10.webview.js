$gwx10_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
        function gz$gwx10_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'gm']);
                Z([3, 'j2']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'categoryId']],
                        [1, '修改分类'],
                        [1, '添加分类']
                    ]
                ]);
                Z([3, 'dd']);
                Z([3, 'changeCategory']);
                Z([3, 'y4']);
                Z([3, '120']);
                Z([[7], [3, 'focus']]);
                Z([3, '请输入分类名称']);
                Z([3, 'c']);
                Z([[7], [3, 'categoryName']]);
                Z([3, 'dl']);
                Z([a, [[6], [[7], [3, 'categoryName']], [3, 'length']]]);
                Z([3, 'gn']);
                Z([3, '/10']);
                Z([3, 'addCategory']);
                Z([3, 'btn']);
                Z([
                    a,
                    [3, '确认'],
                    [
                        [2, '?:'],
                        [[7], [3, 'categoryId']],
                        [1, '修改'],
                        [1, '添加']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_2 = true;
        var x = ['./packageCreate/a/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_2_1();
            var xS8 = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oT8 = _n('v');
            _rz(z, oT8, 'class', 2, e, s, gg);
            var fU8 = _n('v');
            _rz(z, fU8, 'class', 3, e, s, gg);
            var cV8 = _oz(z, 4, e, s, gg);
            _(fU8, cV8);
            _(oT8, fU8);
            var hW8 = _n('v');
            _rz(z, hW8, 'class', 5, e, s, gg);
            var oX8 = _mz(z, 'input', ['bindinput', 6, 'class', 1, 'cursorSpacing', 2, 'focus', 3, 'placeholder', 4, 'placeholderClass', 5, 'value', 6], [], e, s, gg);
            _(hW8, oX8);
            var cY8 = _n('v');
            _rz(z, cY8, 'class', 13, e, s, gg);
            var oZ8 = _oz(z, 14, e, s, gg);
            _(cY8, oZ8);
            var l18 = _n('text');
            _rz(z, l18, 'class', 15, e, s, gg);
            var a28 = _oz(z, 16, e, s, gg);
            _(l18, a28);
            _(cY8, l18);
            _(hW8, cY8);
            _(oT8, hW8);
            var t38 = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], e, s, gg);
            var e48 = _oz(z, 19, e, s, gg);
            _(t38, e48);
            _(oT8, t38);
            _(xS8, oT8);
            _(r, xS8);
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
                g = '$gwx10_XC_2';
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
    $gwx10_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/a/a.wxml'] = [$gwx10_XC_2, './packageCreate/a/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/a/a.wxml'] = $gwx10_XC_2('./packageCreate/a/a/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/a/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gm{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 48],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'gm .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:1;text-align:center}\n.',
            [1],
            'gm .',
            [1],
            'dd{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 90],
            ';justify-content:space-between;margin-top:',
            [0, 48],
            ';padding:0 ',
            [0, 24],
            ';width:',
            [0, 516],
            '}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'y4{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 90],
            ';width:',
            [0, 360],
            '}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'c,.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'dl{color:#9c9c9c}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'dl{font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'gm .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 48],
            ';width:',
            [0, 516],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/a/a/a.wxss'
        }
    );
}
