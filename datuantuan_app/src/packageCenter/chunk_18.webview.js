$gwx8_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_20 || [];
        function gz$gwx8_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClick']);
                Z([
                    a,
                    [3, 'x5 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'x6 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'yf'],
                        [1, 'yg']
                    ]
                ]);
                Z([3, 'yc']);
                Z([3, 'o7']);
                Z([3, 'yd']);
                Z([3, '取消']);
                Z([3, 'onChange']);
                Z([3, 'ye']);
                Z([3, '确认']);
                Z([3, 'o8']);
                Z([3, 'x7']);
                Z([3, 'height: 38px;']);
                Z([[7], [3, 'editValue']]);
                Z([[7], [3, 'provinces']]);
                Z([3, 'regionId']);
                Z([3, 'line-height: 38px; text-align: center']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'regionName']], [3, ' ']]);
                Z([[7], [3, 'cities']]);
                Z(z[15]);
                Z(z[16]);
                Z([a, z[17][1], z[17][2], z[17][1]]);
                Z([[7], [3, 'districts']]);
                Z(z[15]);
                Z(z[16]);
                Z([a, z[17][1], z[17][2], z[17][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_20 = true;
        var x = ['./packageCenter/$/mj.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_20_1();
            var lI2D = _n('v');
            _rz(z, lI2D, 'bindtap', 0, e, s, gg);
            var aJ2D = _n('slot');
            _(lI2D, aJ2D);
            _(r, lI2D);
            var tK2D = _n('v');
            _rz(z, tK2D, 'class', 1, e, s, gg);
            var eL2D = _n('v');
            _rz(z, eL2D, 'class', 2, e, s, gg);
            var bM2D = _n('v');
            _rz(z, bM2D, 'class', 3, e, s, gg);
            var oN2D = _mz(z, 'v', ['catchtap', 4, 'class', 1], [], e, s, gg);
            var xO2D = _oz(z, 6, e, s, gg);
            _(oN2D, xO2D);
            _(bM2D, oN2D);
            var oP2D = _mz(z, 'v', ['catchtap', 7, 'class', 1], [], e, s, gg);
            var fQ2D = _oz(z, 9, e, s, gg);
            _(oP2D, fQ2D);
            _(bM2D, oP2D);
            _(eL2D, bM2D);
            var cR2D = _mz(z, 'picker-view', ['bindchange', 10, 'class', 1, 'indicatorStyle', 2, 'value', 3], [], e, s, gg);
            var hS2D = _n('picker-view-column');
            var oT2D = _v();
            _(hS2D, oT2D);
            var cU2D = function (lW2D, oV2D, aX2D, gg) {
                var eZ2D = _n('v');
                _rz(z, eZ2D, 'style', 16, lW2D, oV2D, gg);
                var b12D = _oz(z, 17, lW2D, oV2D, gg);
                _(eZ2D, b12D);
                _(aX2D, eZ2D);
                return aX2D;
            };
            oT2D.wxXCkey = 2;
            _2z(z, 14, cU2D, e, s, gg, oT2D, 'item', 'index', 'regionId');
            _(cR2D, hS2D);
            var o22D = _n('picker-view-column');
            var x32D = _v();
            _(o22D, x32D);
            var o42D = function (c62D, f52D, h72D, gg) {
                var c92D = _n('v');
                _rz(z, c92D, 'style', 20, c62D, f52D, gg);
                var o02D = _oz(z, 21, c62D, f52D, gg);
                _(c92D, o02D);
                _(h72D, c92D);
                return h72D;
            };
            x32D.wxXCkey = 2;
            _2z(z, 18, o42D, e, s, gg, x32D, 'item', 'index', 'regionId');
            _(cR2D, o22D);
            var lA3D = _n('picker-view-column');
            var aB3D = _v();
            _(lA3D, aB3D);
            var tC3D = function (bE3D, eD3D, oF3D, gg) {
                var oH3D = _n('v');
                _rz(z, oH3D, 'style', 24, bE3D, eD3D, gg);
                var fI3D = _oz(z, 25, bE3D, eD3D, gg);
                _(oH3D, fI3D);
                _(oF3D, oH3D);
                return oF3D;
            };
            aB3D.wxXCkey = 2;
            _2z(z, 22, tC3D, e, s, gg, aB3D, 'item', 'index', 'regionId');
            _(cR2D, lA3D);
            _(eL2D, cR2D);
            _(tK2D, eL2D);
            _(r, tK2D);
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
                g = '$gwx8_XC_20';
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
    $gwx8_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/mj.wxml'] = [$gwx8_XC_20, './packageCenter/$/mj.wxml'];
} else {
    __wxAppCode__['packageCenter/$/mj.wxml'] = $gwx8_XC_20('./packageCenter/$/mj.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/mj.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'x5{background-color:initial;height:100vh;left:0;position:fixed;top:0;transform:translateY(100%);width:100%;z-index:0}\n.',
            [1],
            'x5.',
            [1],
            'h4{background-color:rgba(0,0,0,.5);transform:translateY(0);z-index:10000}\n.',
            [1],
            'x6{background-color:#fff;bottom:-350px;position:fixed;transition:bottom .15s ease-in-out .15s;width:100%;z-index:10001}\n.',
            [1],
            'yf{bottom:0!important}\n.',
            [1],
            'yg{bottom:-100vh!important}\n.',
            [1],
            'yc{background-color:#f5f5f5;overflow:hidden;width:100%}\n.',
            [1],
            'yc .',
            [1],
            'yd{color:#999;float:left}\n.',
            [1],
            'yc .',
            [1],
            'yd,.',
            [1],
            'yc .',
            [1],
            'ye{font-size:16px;padding:17px 27px}\n.',
            [1],
            'yc .',
            [1],
            'ye{color:#09bb07;float:right}\n.',
            [1],
            'x7{font-size:',
            [0, 34],
            ';height:190px;width:100%}\n'
        ],
        undefined,
        {
            path: './packageCenter/$/mj.wxss'
        }
    );
}
