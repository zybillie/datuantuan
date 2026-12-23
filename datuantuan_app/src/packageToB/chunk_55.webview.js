$gwx7_XC_65 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_65 || [];
        function gz$gwx7_XC_65_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([[7], [3, 'actualCommission']]);
                Z([[7], [3, 'actualHelpSiteCommission']]);
                Z([[7], [3, 'actualOrderHelpSellCommission']]);
                Z(z[1]);
                Z([[7], [3, 'extraCommissionAmount']]);
                Z([[7], [3, 'recHelpSellCommission']]);
                Z([3, 'reqNumbersList']);
                Z([[7], [3, 'commissionList']]);
                Z([[7], [3, 'noMoreText']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_65_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_65 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_65 = true;
        var x = ['./packageToB/pages/hadDeliveredCommission/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_65_1();
            var o88F = _n('r');
            _rz(z, o88F, 'style', 0, e, s, gg);
            var x98F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o88F, x98F);
            var o08F = _mz(
                z,
                'tt',
                [
                    'actualCommission',
                    2,
                    'actualHelpSiteCommission',
                    1,
                    'actualOrderHelpSellCommission',
                    2,
                    'commissionText',
                    3,
                    'extraCommissionAmount',
                    4,
                    'recHelpSellCommission',
                    5
                ],
                [],
                e,
                s,
                gg
            );
            _(o88F, o08F);
            var fA9F = _mz(z, 'tu', ['bind:reqNumbersList', 8, 'commissionList', 1, 'noMoreText', 2], [], e, s, gg);
            _(o88F, fA9F);
            _(r, o88F);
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
                g = '$gwx7_XC_65';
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
    $gwx7_XC_65();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/hadDeliveredCommission/index.wxml'] = [$gwx7_XC_65, './packageToB/pages/hadDeliveredCommission/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/hadDeliveredCommission/index.wxml'] = $gwx7_XC_65('./packageToB/pages/hadDeliveredCommission/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/hadDeliveredCommission/index.wxss'] = setCssToHead([], undefined, {
        path: './packageToB/pages/hadDeliveredCommission/index.wxss'
    });
}
