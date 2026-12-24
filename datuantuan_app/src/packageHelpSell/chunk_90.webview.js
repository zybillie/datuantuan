$gwx19_XC_90 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_90 || [];
        function gz$gwx19_XC_90_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '地推二维码']);
                Z([3, 'position: relative']);
                Z([[7], [3, 'url']]);
                Z([3, 'KT']);
                Z([3, 'widthFix']);
                Z(z[3]);
                Z([3, 'm1']);
                Z([1, false]);
                Z([3, 'dl']);
                Z([3, '实时更新，若二维码跳转异常或无法扫描可手动点击二维码更新']);
                Z([3, '注意：分享或保存后的二维码仅供1人扫码开通权限']);
                Z([3, 'saveImg']);
                Z([3, 'shareImg']);
                Z([3, '保存']);
                Z([3, '分享']);
                Z([3, 'cancel-confirm']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_90_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_90 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_90 = true;
        var x = ['./packageHelpSell/pages/todayStarQr/todayStarQr.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_90_1();
            var h59F = _n('r');
            _rz(z, h59F, 'style', 0, e, s, gg);
            var o69F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(h59F, o69F);
            var c79F = _n('v');
            _rz(z, c79F, 'style', 2, e, s, gg);
            var o89F = _v();
            _(c79F, o89F);
            if (_oz(z, 3, e, s, gg)) {
                o89F.wxVkey = 1;
                var l99F = _mz(z, 'a', ['noProcessUrl', -1, 'bindtap', 4, 'mode', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], e, s, gg);
                _(o89F, l99F);
            }
            var a09F = _n('v');
            _rz(z, a09F, 'class', 9, e, s, gg);
            var tA0F = _n('v');
            var eB0F = _oz(z, 10, e, s, gg);
            _(tA0F, eB0F);
            _(a09F, tA0F);
            var bC0F = _n('v');
            var oD0F = _oz(z, 11, e, s, gg);
            _(bC0F, oD0F);
            _(a09F, bC0F);
            _(c79F, a09F);
            o89F.wxXCkey = 1;
            o89F.wxXCkey = 3;
            _(h59F, c79F);
            var xE0F = _mz(z, 'hw', ['bindcancel', 12, 'bindconfirm', 1, 'cancelText', 2, 'okText', 3, 'type', 4], [], e, s, gg);
            _(h59F, xE0F);
            _(r, h59F);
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
                g = '$gwx19_XC_90';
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
    $gwx19_XC_90();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/todayStarQr/todayStarQr.wxml'] = [$gwx19_XC_90, './packageHelpSell/pages/todayStarQr/todayStarQr.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/todayStarQr/todayStarQr.wxml'] = $gwx19_XC_90('./packageHelpSell/pages/todayStarQr/todayStarQr.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/todayStarQr/todayStarQr.wxss'] = setCssToHead(
        [
            'body{background-color:#fff}\n.',
            [1],
            'm1{display:block;margin:0 auto;position:relative;top:',
            [0, -36],
            ';width:',
            [0, 706],
            '}\n.',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 24],
            ';left:0;line-height:1.5;position:absolute;text-align:center;top:',
            [0, 868],
            ';width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/todayStarQr/todayStarQr.wxss:1:1)',
        {
            path: './packageHelpSell/pages/todayStarQr/todayStarQr.wxss'
        }
    );
}
