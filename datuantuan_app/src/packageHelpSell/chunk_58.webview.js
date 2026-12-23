$gwx19_XC_54 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_54 || [];
        function gz$gwx19_XC_54_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择团购']);
                Z([3, 'eu5']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'list']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '暂无可选择的团购']);
                Z([3, 'getNextPage']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 2000]);
                Z([[7], [3, 'list']]);
                Z([3, 'ack']);
                Z([[7], [3, 'item']]);
                Z([3, 'duf']);
                Z([3, 'm2']);
                Z([3, 'll']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']], [3, 'alreadyHelpSellCount']]]);
                Z([3, '位团长正在帮卖']);
                Z([3, 'handleSelect']);
                Z([3, 'eu6']);
                Z([[7], [3, 'index']]);
                Z([3, '选择此团购']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_54_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_54 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_54 = true;
        var x = ['./packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_54_1();
            var lQ8D = _n('r');
            _rz(z, lQ8D, 'style', 0, e, s, gg);
            var aR8D = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lQ8D, aR8D);
            var tS8D = _n('v');
            _rz(z, tS8D, 'class', 2, e, s, gg);
            var eT8D = _v();
            _(tS8D, eT8D);
            if (_oz(z, 3, e, s, gg)) {
                eT8D.wxVkey = 1;
                var bU8D = _n('bw');
                _rz(z, bU8D, 'hintText', 4, e, s, gg);
                _(eT8D, bU8D);
            } else {
                eT8D.wxVkey = 2;
                var oV8D = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var xW8D = _v();
                _(oV8D, xW8D);
                var oX8D = function (cZ8D, fY8D, h18D, gg) {
                    var c38D = _n('v');
                    _rz(z, c38D, 'class', 11, cZ8D, fY8D, gg);
                    var o48D = _n('co');
                    _rz(z, o48D, 'item', 12, cZ8D, fY8D, gg);
                    _(c38D, o48D);
                    var l58D = _n('v');
                    _rz(z, l58D, 'class', 13, cZ8D, fY8D, gg);
                    var a68D = _n('v');
                    _rz(z, a68D, 'class', 14, cZ8D, fY8D, gg);
                    var t78D = _n('text');
                    _rz(z, t78D, 'class', 15, cZ8D, fY8D, gg);
                    var e88D = _oz(z, 16, cZ8D, fY8D, gg);
                    _(t78D, e88D);
                    _(a68D, t78D);
                    var b98D = _oz(z, 17, cZ8D, fY8D, gg);
                    _(a68D, b98D);
                    _(l58D, a68D);
                    var o08D = _mz(z, 'v', ['bindtap', 18, 'class', 1, 'data-index', 2], [], cZ8D, fY8D, gg);
                    var xA9D = _oz(z, 21, cZ8D, fY8D, gg);
                    _(o08D, xA9D);
                    _(l58D, o08D);
                    _(c38D, l58D);
                    _(h18D, c38D);
                    return h18D;
                };
                xW8D.wxXCkey = 4;
                _2z(z, 10, oX8D, e, s, gg, xW8D, 'item', 'index', '');
                _(eT8D, oV8D);
            }
            eT8D.wxXCkey = 1;
            eT8D.wxXCkey = 3;
            eT8D.wxXCkey = 3;
            _(lQ8D, tS8D);
            _(r, lQ8D);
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
                g = '$gwx19_XC_54';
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
    $gwx19_XC_54();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'] = [
        $gwx19_XC_54,
        './packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'] = $gwx19_XC_54(
        './packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'eu5{padding:',
            [0, 24],
            '}\n.',
            [1],
            'eu5 .',
            [1],
            'ack{background-color:#fff;border-radius:',
            [0, 16],
            ';margin-bottom:',
            [0, 24],
            ';overflow:hidden}\n.',
            [1],
            'eu5 .',
            [1],
            'duf{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 22],
            '}\n.',
            [1],
            'eu5 .',
            [1],
            'duf .',
            [1],
            'm2{color:#58595b;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'eu5 .',
            [1],
            'duf .',
            [1],
            'll{color:#151516}\n.',
            [1],
            'eu5 .',
            [1],
            'duf .',
            [1],
            'eu6{align-items:center;border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';color:#151516;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;padding:0 ',
            [0, 16],
            '}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/pages/helpSellerGroupSelect/helpSellerGroupSelect.wxss'
        }
    );
}
