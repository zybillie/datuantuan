$gwx8_XC_68 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_68 || [];
        function gz$gwx8_XC_68_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店优惠记录']);
                Z([3, 'c28']);
                Z([[6], [[7], [3, 'recordList']], [3, 'length']]);
                Z([3, 'queryDiscountRecord']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([3, 'l7']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'recordList']], [3, 'length']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无优惠记录']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_68 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_68 = true;
        var x = ['./packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_68_1();
            var xSGG = _n('r');
            _rz(z, xSGG, 'style', 0, e, s, gg);
            var fUGG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xSGG, fUGG);
            var cVGG = _n('v');
            _rz(z, cVGG, 'class', 2, e, s, gg);
            var hWGG = _v();
            _(cVGG, hWGG);
            if (_oz(z, 3, e, s, gg)) {
                hWGG.wxVkey = 1;
                var oXGG = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var cYGG = _v();
                _(oXGG, cYGG);
                var oZGG = function (a2GG, l1GG, t3GG, gg) {
                    var b5GG = _n('v');
                    _rz(z, b5GG, 'class', 11, a2GG, l1GG, gg);
                    var o6GG = _n('j9');
                    _rz(z, o6GG, 'discountItem', 12, a2GG, l1GG, gg);
                    _(b5GG, o6GG);
                    _(t3GG, b5GG);
                    return t3GG;
                };
                cYGG.wxXCkey = 4;
                _2z(z, 9, oZGG, e, s, gg, cYGG, 'item', 'index', 'index');
                _(hWGG, oXGG);
            }
            var x7GG = _n('t');
            _(cVGG, x7GG);
            hWGG.wxXCkey = 1;
            hWGG.wxXCkey = 3;
            _(xSGG, cVGG);
            var oTGG = _v();
            _(xSGG, oTGG);
            if (_oz(z, 13, e, s, gg)) {
                oTGG.wxVkey = 1;
                var o8GG = _n('v');
                _rz(z, o8GG, 'class', 14, e, s, gg);
                var f9GG = _n('bw');
                _rz(z, f9GG, 'hintText', 15, e, s, gg);
                _(o8GG, f9GG);
                _(oTGG, o8GG);
            }
            oTGG.wxXCkey = 1;
            oTGG.wxXCkey = 3;
            _(r, xSGG);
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
                g = '$gwx8_XC_68';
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
    $gwx8_XC_68();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml'] = [$gwx8_XC_68, './packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml'] = $gwx8_XC_68('./packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxss'] = setCssToHead(
        ['.', [1], 'c28{padding:', [0, 24], '}\n.', [1], 'c28 .', [1], 'l7{margin-top:', [0, 24], '}\n.', [1], 'c28 .', [1], 'l7:first-child{margin-top:0}\n'],
        undefined,
        {
            path: './packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxss'
        }
    );
}
