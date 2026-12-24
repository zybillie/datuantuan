$gwx7_XC_46 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_46 || [];
        function gz$gwx7_XC_46_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '企业微信绑定']);
                Z([3, 'giw']);
                Z([3, 'gix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/377f']]]);
                Z([3, 't']);
                Z([3, '快团团账号绑定']);
                Z([3, 'ctz']);
                Z([a, [3, '企业：'], [[7], [3, 'corpName']]]);
                Z(z[7]);
                Z([a, [3, '快团团账号：'], [[7], [3, 'kttNickName']]]);
                Z([[7], [3, 'success']]);
                Z([3, 'dal']);
                Z([3, '绑定成功']);
                Z([3, 'bindWorkWechat']);
                Z([3, 'fw9']);
                Z([3, '确认绑定']);
                Z([3, 's-']);
                Z([3, 'un']);
                Z([3, 'm4']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b74b']]]);
                Z([3, 'd4']);
                Z([3, '快团团']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_46 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_46 = true;
        var x = ['./packageToB/pages/bindWorkWechat/bindWorkWechat.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_46_1();
            var cVIE = _n('r');
            _rz(z, cVIE, 'style', 0, e, s, gg);
            var hWIE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cVIE, hWIE);
            var oXIE = _n('v');
            _rz(z, oXIE, 'class', 2, e, s, gg);
            var oZIE = _mz(z, 'g', ['externalClass', 3, 'src', 1], [], e, s, gg);
            _(oXIE, oZIE);
            var l1IE = _n('v');
            _rz(z, l1IE, 'class', 5, e, s, gg);
            var a2IE = _oz(z, 6, e, s, gg);
            _(l1IE, a2IE);
            _(oXIE, l1IE);
            var t3IE = _n('v');
            _rz(z, t3IE, 'class', 7, e, s, gg);
            var e4IE = _oz(z, 8, e, s, gg);
            _(t3IE, e4IE);
            _(oXIE, t3IE);
            var b5IE = _n('v');
            _rz(z, b5IE, 'class', 9, e, s, gg);
            var o6IE = _oz(z, 10, e, s, gg);
            _(b5IE, o6IE);
            _(oXIE, b5IE);
            var cYIE = _v();
            _(oXIE, cYIE);
            if (_oz(z, 11, e, s, gg)) {
                cYIE.wxVkey = 1;
                var x7IE = _n('v');
                _rz(z, x7IE, 'class', 12, e, s, gg);
                var o8IE = _oz(z, 13, e, s, gg);
                _(x7IE, o8IE);
                _(cYIE, x7IE);
            } else {
                cYIE.wxVkey = 2;
                var f9IE = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
                var c0IE = _oz(z, 16, e, s, gg);
                _(f9IE, c0IE);
                _(cYIE, f9IE);
            }
            var hAJE = _n('v');
            _rz(z, hAJE, 'class', 17, e, s, gg);
            var oBJE = _n('v');
            _rz(z, oBJE, 'class', 18, e, s, gg);
            var cCJE = _mz(z, 'g', ['externalClass', 19, 'src', 1], [], e, s, gg);
            _(oBJE, cCJE);
            var oDJE = _n('v');
            _rz(z, oDJE, 'class', 21, e, s, gg);
            var lEJE = _oz(z, 22, e, s, gg);
            _(oDJE, lEJE);
            _(oBJE, oDJE);
            _(hAJE, oBJE);
            _(oXIE, hAJE);
            cYIE.wxXCkey = 1;
            _(cVIE, oXIE);
            var aFJE = _n('an');
            _rz(z, aFJE, 'id', 23, e, s, gg);
            _(cVIE, aFJE);
            _(r, cVIE);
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
                g = '$gwx7_XC_46';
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
    $gwx7_XC_46();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/bindWorkWechat/bindWorkWechat.wxml'] = [$gwx7_XC_46, './packageToB/pages/bindWorkWechat/bindWorkWechat.wxml'];
} else {
    __wxAppCode__['packageToB/pages/bindWorkWechat/bindWorkWechat.wxml'] = $gwx7_XC_46('./packageToB/pages/bindWorkWechat/bindWorkWechat.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/bindWorkWechat/bindWorkWechat.wxss'] = setCssToHead(
        [
            'body{height:100vh}\n.',
            [1],
            'giw{align-items:center;display:flex;flex-direction:column;margin-top:',
            [0, 100],
            '}\n.',
            [1],
            'gix{height:',
            [0, 278],
            ';width:',
            [0, 360],
            '}\n.',
            [1],
            't{color:#151516;font-size:',
            [0, 40],
            ';font-weight:500;height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';margin:',
            [0, 32],
            ' 0}\n.',
            [1],
            'ctz{color:#58595b;font-size:',
            [0, 30],
            ';height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';text-align:left;width:',
            [0, 520],
            '}\n.',
            [1],
            'ctz + .',
            [1],
            'ctz{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'dal{border:',
            [0, 2],
            ' solid #07c160;border-radius:',
            [0, 8],
            ';color:#07c160;width:',
            [0, 462],
            '}\n.',
            [1],
            'dal,.',
            [1],
            'fw9{align-items:center;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 92],
            ';justify-content:center;margin-top:',
            [0, 120],
            '}\n.',
            [1],
            'fw9{background:#07c160;border-radius:5.76px;color:#fff;width:',
            [0, 460],
            '}\n.',
            [1],
            's-{bottom:0;height:',
            [0, 120],
            ';position:fixed;width:100%}\n.',
            [1],
            'un{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'un .',
            [1],
            'm4{height:',
            [0, 52],
            ';width:',
            [0, 52],
            '}\n.',
            [1],
            'un .',
            [1],
            'd4{color:#07c160;font-size:',
            [0, 38],
            ';margin-left:',
            [0, 8],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/bindWorkWechat/bindWorkWechat.wxss:1:1)',
        {
            path: './packageToB/pages/bindWorkWechat/bindWorkWechat.wxss'
        }
    );
}
