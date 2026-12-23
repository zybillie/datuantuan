$gwx19_XC_77 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_77 || [];
        function gz$gwx19_XC_77_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleHome']);
                Z([3, '回到明星团']);
                Z([
                    [2, '!'],
                    [[7], [3, 'bg']]
                ]);
                Z([3, '推荐明星团']);
                Z(z[3]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'activityList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'e0t']);
                Z([[7], [3, 'contentStyle']]);
                Z([3, 'bwr']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'bg']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'background-image: url('],
                            [[7], [3, 'bg']]
                        ],
                        [1, ');height:420rpx;margin-bottom:20rpx;']
                    ],
                    [1, '']
                ]);
                Z([
                    a,
                    [3, 'dd '],
                    [
                        [2, '?:'],
                        [[7], [3, 'recDesc']],
                        [1, ''],
                        [1, 'c83']
                    ]
                ]);
                Z([[7], [3, 'recDesc']]);
                Z([3, 'dl']);
                Z([3, 't']);
                Z([3, '快团团选品官推荐理由：']);
                Z([3, 'd4']);
                Z([a, [[7], [3, 'recDesc']]]);
                Z([3, 'loadStarActivities']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isloading']]);
                Z([3, '']);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z([[7], [3, 'bUserNo']]);
                Z([3, 'fO']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'activityList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'Io']);
                Z([3, 'aa']);
                Z([3, '查看更多明星团']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'activityList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z(z[30]);
                Z([3, 's-']);
                Z(z[30]);
                Z(z[31]);
                Z(z[32]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'isloading']]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'activityList']], [3, 'length']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无相关团购~']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_77_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_77 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_77 = true;
        var x = ['./packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_77_1();
            var oZAF = _n('r');
            _rz(z, oZAF, 'style', 0, e, s, gg);
            var t3AF = _mz(z, 'el', ['customHomeHandle', -1, 'bindhome', 1, 'customHomeText', 1, 'showHeader', 2, 'title', 3, 'usePlace', 4], [], e, s, gg);
            _(oZAF, t3AF);
            var l1AF = _v();
            _(oZAF, l1AF);
            if (_oz(z, 6, e, s, gg)) {
                l1AF.wxVkey = 1;
                var e4AF = _mz(z, 'v', ['class', 7, 'style', 1], [], e, s, gg);
                var x7AF = _mz(z, 'v', ['class', 9, 'style', 1], [], e, s, gg);
                _(e4AF, x7AF);
                var o8AF = _n('v');
                _rz(z, o8AF, 'class', 11, e, s, gg);
                var f9AF = _v();
                _(o8AF, f9AF);
                if (_oz(z, 12, e, s, gg)) {
                    f9AF.wxVkey = 1;
                    var c0AF = _n('v');
                    _rz(z, c0AF, 'class', 13, e, s, gg);
                    var hABF = _n('v');
                    _rz(z, hABF, 'class', 14, e, s, gg);
                    var oBBF = _oz(z, 15, e, s, gg);
                    _(hABF, oBBF);
                    _(c0AF, hABF);
                    var cCBF = _n('v');
                    _rz(z, cCBF, 'class', 16, e, s, gg);
                    var oDBF = _oz(z, 17, e, s, gg);
                    _(cCBF, oDBF);
                    _(c0AF, cCBF);
                    _(f9AF, c0AF);
                }
                var lEBF = _mz(z, 's', ['bind:loadMore', 18, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var aFBF = _v();
                _(lEBF, aFBF);
                var tGBF = function (bIBF, eHBF, oJBF, gg) {
                    var oLBF = _mz(z, 'or', ['bUserNo', 24, 'bind:updateFeedsItemEvent', 1, 'canCreateModifyGroup', 2, 'index', 3, 'item', 4], [], bIBF, eHBF, gg);
                    _(oJBF, oLBF);
                    return oJBF;
                };
                aFBF.wxXCkey = 4;
                _2z(z, 22, tGBF, e, s, gg, aFBF, 'item', 'index', 'index');
                _(o8AF, lEBF);
                f9AF.wxXCkey = 1;
                _(e4AF, o8AF);
                var b5AF = _v();
                _(e4AF, b5AF);
                if (_oz(z, 29, e, s, gg)) {
                    b5AF.wxVkey = 1;
                    var fMBF = _mz(z, 'v', ['bindtap', 30, 'class', 1], [], e, s, gg);
                    var cNBF = _oz(z, 32, e, s, gg);
                    _(fMBF, cNBF);
                    _(b5AF, fMBF);
                }
                var hOBF = _n('t');
                _(e4AF, hOBF);
                var o6AF = _v();
                _(e4AF, o6AF);
                if (_oz(z, 33, e, s, gg)) {
                    o6AF.wxVkey = 1;
                    var oPBF = _mz(z, 'v', ['bindtap', 34, 'class', 1], [], e, s, gg);
                    var cQBF = _mz(z, 'v', ['bindtap', 36, 'class', 1], [], e, s, gg);
                    var oRBF = _oz(z, 38, e, s, gg);
                    _(cQBF, oRBF);
                    _(oPBF, cQBF);
                    var lSBF = _n('t');
                    _(oPBF, lSBF);
                    _(o6AF, oPBF);
                }
                b5AF.wxXCkey = 1;
                o6AF.wxXCkey = 1;
                o6AF.wxXCkey = 3;
                _(l1AF, e4AF);
            }
            var a2AF = _v();
            _(oZAF, a2AF);
            if (_oz(z, 39, e, s, gg)) {
                a2AF.wxVkey = 1;
                var aTBF = _n('v');
                _rz(z, aTBF, 'class', 40, e, s, gg);
                var tUBF = _n('bw');
                _rz(z, tUBF, 'hintText', 41, e, s, gg);
                _(aTBF, tUBF);
                _(a2AF, aTBF);
            }
            l1AF.wxXCkey = 1;
            l1AF.wxXCkey = 3;
            a2AF.wxXCkey = 1;
            a2AF.wxXCkey = 3;
            _(r, oZAF);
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
                g = '$gwx19_XC_77';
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
    $gwx19_XC_77();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'] = [
        $gwx19_XC_77,
        './packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'] = $gwx19_XC_77(
        './packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'e0t{padding-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'bwr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ac45.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 344],
            ';margin-bottom:',
            [0, -98],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'dd .',
            [1],
            'dl{background:#fff;border-radius:',
            [0, 16],
            ';margin:auto;padding:',
            [0, 32],
            ' ',
            [0, 28],
            ' ',
            [0, 28],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'dd .',
            [1],
            'dl .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'dd .',
            [1],
            'dl .',
            [1],
            'd4{color:#151516;font-size:',
            [0, 24],
            ';line-height:',
            [0, 32],
            ';margin-top:',
            [0, 20],
            ';opacity:.8}\n.',
            [1],
            'aa{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin:',
            [0, 48],
            ' auto 0;width:',
            [0, 702],
            '}\n.',
            [1],
            's-{background:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed}\n.',
            [1],
            's- .',
            [1],
            'aa{margin:0}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxss:1:1)',
        {
            path: './packageHelpSell/pages/recommendStarActivity/recommendStarActivity.wxss'
        }
    );
}
