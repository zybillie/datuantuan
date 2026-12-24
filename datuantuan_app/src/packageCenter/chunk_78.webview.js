$gwx8_XC_86 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_86 || [];
        function gz$gwx8_XC_86_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_86_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_86_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_86_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '高级设置']);
                Z([3, 'aiy']);
                Z([3, 't']);
                Z([3, '自动取消最早置顶团']);
                Z([3, 'c-e']);
                Z([3, '置顶超过上限时，优先取消最早置顶的团购']);
                Z([3, 'handleSwitchTopRemoveLowest']);
                Z([[7], [3, 'groupTopRemoveLowestEnable']]);
                Z([3, '#07C160']);
                Z([3, 'scale: 0.88']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_86_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_86_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_86 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_86 = true;
        var x = ['./packageCenter/pages/orderAdjustSetting/orderAdjustSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_86_1();
            var cIVH = _n('r');
            _rz(z, cIVH, 'style', 0, e, s, gg);
            var oJVH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cIVH, oJVH);
            var lKVH = _n('v');
            _rz(z, lKVH, 'class', 2, e, s, gg);
            var aLVH = _n('v');
            var tMVH = _n('v');
            _rz(z, tMVH, 'class', 3, e, s, gg);
            var eNVH = _oz(z, 4, e, s, gg);
            _(tMVH, eNVH);
            _(aLVH, tMVH);
            var bOVH = _n('v');
            _rz(z, bOVH, 'class', 5, e, s, gg);
            var oPVH = _oz(z, 6, e, s, gg);
            _(bOVH, oPVH);
            _(aLVH, bOVH);
            _(lKVH, aLVH);
            var xQVH = _mz(z, 'switch', ['bindtap', 7, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
            _(lKVH, xQVH);
            _(cIVH, lKVH);
            _(r, cIVH);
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
                g = '$gwx8_XC_86';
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
    $gwx8_XC_86();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/orderAdjustSetting/orderAdjustSetting.wxml'] = [$gwx8_XC_86, './packageCenter/pages/orderAdjustSetting/orderAdjustSetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/orderAdjustSetting/orderAdjustSetting.wxml'] = $gwx8_XC_86('./packageCenter/pages/orderAdjustSetting/orderAdjustSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/orderAdjustSetting/orderAdjustSetting.wxss'] = setCssToHead(
        [
            'body{background-color:#fff}\n.',
            [1],
            'aiy{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'c-e{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 14],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/orderAdjustSetting/orderAdjustSetting.wxss:1:1)',
        {
            path: './packageCenter/pages/orderAdjustSetting/orderAdjustSetting.wxss'
        }
    );
}
