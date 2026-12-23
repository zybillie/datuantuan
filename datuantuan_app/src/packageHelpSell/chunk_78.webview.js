$gwx19_XC_76 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_76 || [];
        function gz$gwx19_XC_76_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '推荐佣金支出详情']);
                Z([3, 'e0q']);
                Z([3, 'Kq']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'e0r']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'bkw']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'c2f']);
                Z([3, 'e0s']);
                Z([3, '帮卖金额 ']);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'recommendOrderAmtYuan']]]);
                Z(z[17]);
                Z([3, '推荐佣金 ']);
                Z([a, z[19][1], [[6], [[7], [3, 'item']], [3, 'recommendAmtYuan']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_76_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_76 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_76 = true;
        var x = ['./packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_76_1();
            var a00E = _n('r');
            _rz(z, a00E, 'style', 0, e, s, gg);
            var tAAF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a00E, tAAF);
            var eBAF = _n('v');
            _rz(z, eBAF, 'class', 2, e, s, gg);
            var bCAF = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
            var oDAF = _v();
            _(bCAF, oDAF);
            var xEAF = function (fGAF, oFAF, cHAF, gg) {
                var oJAF = _n('v');
                _rz(z, oJAF, 'class', 10, fGAF, oFAF, gg);
                var cKAF = _mz(z, 'j', ['externalClass', 11, 'src', 1], [], fGAF, oFAF, gg);
                _(oJAF, cKAF);
                var oLAF = _n('v');
                _rz(z, oLAF, 'class', 13, fGAF, oFAF, gg);
                var lMAF = _n('v');
                _rz(z, lMAF, 'class', 14, fGAF, oFAF, gg);
                var aNAF = _oz(z, 15, fGAF, oFAF, gg);
                _(lMAF, aNAF);
                _(oLAF, lMAF);
                var tOAF = _n('v');
                _rz(z, tOAF, 'class', 16, fGAF, oFAF, gg);
                var ePAF = _n('v');
                _rz(z, ePAF, 'class', 17, fGAF, oFAF, gg);
                var bQAF = _oz(z, 18, fGAF, oFAF, gg);
                _(ePAF, bQAF);
                var oRAF = _n('text');
                var xSAF = _oz(z, 19, fGAF, oFAF, gg);
                _(oRAF, xSAF);
                _(ePAF, oRAF);
                _(tOAF, ePAF);
                var oTAF = _n('v');
                _rz(z, oTAF, 'class', 20, fGAF, oFAF, gg);
                var fUAF = _oz(z, 21, fGAF, oFAF, gg);
                _(oTAF, fUAF);
                var cVAF = _n('text');
                var hWAF = _oz(z, 22, fGAF, oFAF, gg);
                _(cVAF, hWAF);
                _(oTAF, cVAF);
                _(tOAF, oTAF);
                _(oLAF, tOAF);
                _(oJAF, oLAF);
                _(cHAF, oJAF);
                return cHAF;
            };
            oDAF.wxXCkey = 4;
            _2z(z, 8, xEAF, e, s, gg, oDAF, 'item', 'index', 'index');
            _(eBAF, bCAF);
            var oXAF = _n('t');
            _(eBAF, oXAF);
            _(a00E, eBAF);
            _(r, a00E);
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
                g = '$gwx19_XC_76';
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
    $gwx19_XC_76();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml'] = [$gwx19_XC_76, './packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml'] = $gwx19_XC_76('./packageHelpSell/pages/recoCommDetail/recoCommDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/recoCommDetail/recoCommDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'e0q,body{background:#fff}\n.',
            [1],
            'e0q .',
            [1],
            'e0r{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            '}\n.',
            [1],
            'e0q .',
            [1],
            'e0r .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 76],
            ';width:',
            [0, 76],
            '}\n.',
            [1],
            'e0q .',
            [1],
            'e0r .',
            [1],
            'bkw{margin-left:',
            [0, 20],
            '}\n.',
            [1],
            'e0q .',
            [1],
            'e0r .',
            [1],
            'bkw .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 580],
            '}\n.',
            [1],
            'e0q .',
            [1],
            'e0r .',
            [1],
            'bkw .',
            [1],
            'c2f{align-items:center;display:flex;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'e0q .',
            [1],
            'e0r .',
            [1],
            'bkw .',
            [1],
            'c2f .',
            [1],
            'e0s{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'e0q .',
            [1],
            'e0r .',
            [1],
            'bkw .',
            [1],
            'c2f .',
            [1],
            'e0s:first-child{margin-left:0}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/recoCommDetail/recoCommDetail.wxss:1:6)',
        {
            path: './packageHelpSell/pages/recoCommDetail/recoCommDetail.wxss'
        }
    );
}
