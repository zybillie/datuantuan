$gwx8_XC_105 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_105 || [];
        function gz$gwx8_XC_105_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '退货设置']);
                Z([[6], [[7], [3, 'tracking']], [3, 'setBtn']]);
                Z([3, 'dd4']);
                Z([3, 'left']);
                Z([3, 't']);
                Z([3, '团员7天未上传退货单号关闭售后']);
                Z([3, 'dl']);
                Z([3, '仅针对功能开启后同意退货的售后单生效']);
                Z([3, 'handleSwitch']);
                Z([[7], [3, 'isSelected']]);
                Z([3, '#07C160']);
                Z([3, 'scale: 0.88']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_105_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_105 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_105 = true;
        var x = ['./packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_105_1();
            var c3VI = _n('r');
            _rz(z, c3VI, 'style', 0, e, s, gg);
            var o4VI = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c3VI, o4VI);
            var l5VI = _mz(z, 'e', ['useNew', -1, 'log', 2, 'observerClass', 1], [], e, s, gg);
            var a6VI = _n('v');
            _rz(z, a6VI, 'class', 4, e, s, gg);
            var t7VI = _n('v');
            _rz(z, t7VI, 'class', 5, e, s, gg);
            var e8VI = _oz(z, 6, e, s, gg);
            _(t7VI, e8VI);
            _(a6VI, t7VI);
            var b9VI = _n('v');
            _rz(z, b9VI, 'class', 7, e, s, gg);
            var o0VI = _oz(z, 8, e, s, gg);
            _(b9VI, o0VI);
            _(a6VI, b9VI);
            _(l5VI, a6VI);
            var xAWI = _mz(z, 'switch', ['bindtap', 9, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
            _(l5VI, xAWI);
            _(c3VI, l5VI);
            _(r, c3VI);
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
                g = '$gwx8_XC_105';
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
    $gwx8_XC_105();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'] = [
        $gwx8_XC_105,
        './packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'] = $gwx8_XC_105(
        './packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dd4{align-items:center;background-color:#fff;display:flex;height:',
            [0, 136],
            '!important;justify-content:space-between;margin-bottom:',
            [0, 24],
            ';padding:0 ',
            [0, 15],
            ' 0 ',
            [0, 32],
            ';width:100%!important}\n.',
            [1],
            'dd4 .',
            [1],
            'left .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'dd4 .',
            [1],
            'left .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/returnAutoCloseSetting/returnAutoCloseSetting.wxss'
        }
    );
}
