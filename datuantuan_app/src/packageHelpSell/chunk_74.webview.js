$gwx19_XC_72 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_72 || [];
        function gz$gwx19_XC_72_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '不参与龙虎榜的团']);
                Z([[6], [[7], [3, 'feedsList']], [3, 'length']]);
                Z([[7], [3, 'feedsList']]);
                Z([3, 'index']);
                Z([3, 'handleShare']);
                Z([3, 'updateFeedsItem']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, 'hideShare']);
                Z([[7], [3, 'shareInfo']]);
                Z([[7], [3, 'shareTrackingInfo']]);
                Z([[7], [3, 'showShare']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_72 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_72 = true;
        var x = ['./packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_72_1();
            var oP1E = _n('r');
            _rz(z, oP1E, 'style', 0, e, s, gg);
            var cR1E = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oP1E, cR1E);
            var fQ1E = _v();
            _(oP1E, fQ1E);
            if (_oz(z, 2, e, s, gg)) {
                fQ1E.wxVkey = 1;
                var hS1E = _v();
                _(fQ1E, hS1E);
                var oT1E = function (oV1E, cU1E, lW1E, gg) {
                    var tY1E = _mz(z, 'cn', ['bind:handleShare', 5, 'bind:updateFeedsItem', 1, 'canCreateModifyGroup', 2, 'index', 3, 'item', 4], [], oV1E, cU1E, gg);
                    _(lW1E, tY1E);
                    return lW1E;
                };
                hS1E.wxXCkey = 4;
                _2z(z, 3, oT1E, e, s, gg, hS1E, 'item', 'index', 'index');
                var eZ1E = _n('t');
                _(fQ1E, eZ1E);
            } else if (_oz(z, 10, e, s, gg)) {
                fQ1E.wxVkey = 2;
                var b11E = _n('v');
                _rz(z, b11E, 'class', 11, e, s, gg);
                var o21E = _n('bw');
                _rz(z, o21E, 'hintText', 12, e, s, gg);
                _(b11E, o21E);
                _(fQ1E, b11E);
            }
            var x31E = _mz(z, 'eu', ['bind:close', 13, 'shareInfo', 1, 'shareTrackingInfo', 2, 'show', 3], [], e, s, gg);
            _(oP1E, x31E);
            fQ1E.wxXCkey = 1;
            fQ1E.wxXCkey = 3;
            fQ1E.wxXCkey = 3;
            _(r, oP1E);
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
                g = '$gwx19_XC_72';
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
    $gwx19_XC_72();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml'] = [$gwx19_XC_72, './packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml'] = $gwx19_XC_72('./packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxss'] = setCssToHead(
        ['body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.', [1], 'tt{flex-grow:1;min-height:', [0, 400], ';position:relative}\n'],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxss:1:1)',
        {
            path: './packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxss'
        }
    );
}
