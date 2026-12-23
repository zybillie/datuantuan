$gwx8_XC_52 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_52 || [];
        function gz$gwx8_XC_52_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'newStyle']]
                ]);
                Z([3, 'ao']);
                Z([
                    a,
                    [3, 'top: '],
                    [[7], [3, 'navBarHeight']],
                    [3, 'px; height: calc(100vh - '],
                    [[7], [3, 'navBarHeight']],
                    [3, 'px - 316rpx - constant(safe-area-inset-bottom)); height: calc(100vh - '],
                    [[7], [3, 'navBarHeight']],
                    [3, 'px - 316rpx - env(safe-area-inset-bottom));']
                ]);
                Z([1, false]);
                Z([3, 'B4']);
                Z([3, 'kQ']);
                Z([3, 'kP']);
                Z([3, 'kR']);
                Z([3, 'aq']);
                Z([3, 'all']);
                Z([[7], [3, 'movableX']]);
                Z([[7], [3, 'movableY']]);
                Z([3, 'gk']);
                Z([3, 'akg']);
                Z([3, 'gp']);
                Z([3, '￥']);
                Z([3, 'g5']);
                Z([a, [[7], [3, 'couponAmount']]]);
                Z(z[4]);
                Z([3, 'gk dr']);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z([a, z[17][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_52_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_52 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_52 = true;
        var x = ['./packageCenter/pages/captain/p/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_52_1();
            var oJYF = _v();
            _(r, oJYF);
            if (_oz(z, 0, e, s, gg)) {
                oJYF.wxVkey = 1;
                var fKYF = _mz(z, 'movable-area', ['class', 1, 'style', 1], [], e, s, gg);
                var cLYF = _mz(
                    z,
                    'movable-view',
                    ['animation', 3, 'bind:tap', 1, 'bind:touchstart', 2, 'bindchange', 3, 'bindtouchend', 4, 'class', 5, 'direction', 6, 'x', 7, 'y', 8],
                    [],
                    e,
                    s,
                    gg
                );
                var hMYF = _n('v');
                _rz(z, hMYF, 'class', 12, e, s, gg);
                var oNYF = _n('v');
                _rz(z, oNYF, 'class', 13, e, s, gg);
                var cOYF = _n('v');
                _rz(z, cOYF, 'class', 14, e, s, gg);
                var oPYF = _oz(z, 15, e, s, gg);
                _(cOYF, oPYF);
                _(oNYF, cOYF);
                var lQYF = _n('v');
                _rz(z, lQYF, 'class', 16, e, s, gg);
                var aRYF = _oz(z, 17, e, s, gg);
                _(lQYF, aRYF);
                _(oNYF, lQYF);
                _(hMYF, oNYF);
                _(cLYF, hMYF);
                _(fKYF, cLYF);
                _(oJYF, fKYF);
            } else {
                oJYF.wxVkey = 2;
                var tSYF = _mz(z, 'v', ['bind:tap', 18, 'class', 1], [], e, s, gg);
                var eTYF = _n('v');
                _rz(z, eTYF, 'class', 20, e, s, gg);
                var bUYF = _n('v');
                _rz(z, bUYF, 'class', 21, e, s, gg);
                var oVYF = _oz(z, 22, e, s, gg);
                _(bUYF, oVYF);
                _(eTYF, bUYF);
                var xWYF = _n('v');
                _rz(z, xWYF, 'class', 23, e, s, gg);
                var oXYF = _oz(z, 24, e, s, gg);
                _(xWYF, oXYF);
                _(eTYF, xWYF);
                _(tSYF, eTYF);
                _(oJYF, tSYF);
            }
            oJYF.wxXCkey = 1;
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
                g = '$gwx8_XC_52';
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
    $gwx8_XC_52();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/p/a.wxml'] = [$gwx8_XC_52, './packageCenter/pages/captain/p/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/p/a.wxml'] = $gwx8_XC_52('./packageCenter/pages/captain/p/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/captain/p/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ao{background:transparent;bottom:0;left:0;margin:0 auto;pointer-events:none;position:fixed;right:0;top:none;width:',
            [0, 702],
            ';z-index:200}\n.',
            [1],
            'aq{height:',
            [0, 107],
            ';overflow:hidden;pointer-events:auto;position:relative;width:',
            [0, 114],
            '}\n.',
            [1],
            'gk{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7541.png.slim.png");display:flex;flex-direction:column;height:',
            [0, 107],
            ';left:0;position:absolute;top:0;width:',
            [0, 114],
            '}\n.',
            [1],
            'gk,.',
            [1],
            'gk.',
            [1],
            'dr{background-position:50%;background-repeat:no-repeat;background-size:contain}\n.',
            [1],
            'gk.',
            [1],
            'dr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9bbb.png.slim.png");bottom:var(--widget-bottom);height:',
            [0, 108],
            ';left:auto;position:fixed;right:',
            [0, 16],
            ';top:auto;width:',
            [0, 108],
            ';z-index:200}\n.',
            [1],
            'gk .',
            [1],
            'akg{color:#fffcea;font-family:PingFangSC-Medium;font-size:',
            [0, 18],
            ';font-weight:500;margin-top:',
            [0, 2],
            ';text-align:justify;text-shadow:0 ',
            [0, 2],
            ' 0 rgba(193,40,55,.72)}\n.',
            [1],
            'gk .',
            [1],
            'akg .',
            [1],
            'g5,.',
            [1],
            'gk .',
            [1],
            'akg .',
            [1],
            'gp{display:inline-block}\n.',
            [1],
            'gk .',
            [1],
            'akg .',
            [1],
            'g5{font-size:',
            [0, 36],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/captain/p/a.wxss'
        }
    );
}
