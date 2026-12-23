$gwx3_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_6 || [];
        function gz$gwx3_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '请选择团购']);
                Z([[7], [3, 'hasShowed']]);
                Z([3, 'tp']);
                Z([3, 'body']);
                Z([[7], [3, 'showSelectedTab']]);
                Z([3, 'a9m']);
                Z([[7], [3, 'FILTER_TAB_LIST']]);
                Z([3, 'id']);
                Z([3, 'handleTapTab']);
                Z([
                    a,
                    [3, 'a9n '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'id']],
                            [[7], [3, 'selectedTab']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'text']], [3, ' ']]);
                Z([3, 'scroll-container']);
                Z([[7], [3, 'scrollTop']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z([1, 100]);
                Z([3, 'tq']);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z([3, 'uc']);
                Z([3, 'tr']);
                Z(z[12]);
                Z([3, 'j2']);
                Z([3, 'l_']);
                Z([
                    a,
                    z[13][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'displayType']],
                            [[6], [[7], [3, 'DISPLAY_TYPE']], [3, 'mall']]
                        ],
                        [1, '(店铺)'],
                        [1, '']
                    ],
                    [[6], [[7], [3, 'item']], [3, 'activityTitle']],
                    z[13][1]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'createAt']]);
                Z([3, 'd1']);
                Z([a, z[13][1], [[6], [[7], [3, 'item']], [3, 'createAt']], [3, '发布 ']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'toRefundMap']], [[6], [[7], [3, 'item']], [3, 'activityNo']]],
                    [1, 0]
                ]);
                Z([3, 'a9o']);
                Z([3, ' 待处理 ']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'id']],
                    [[6], [[7], [3, 'selectActivity']], [3, 'id']]
                ]);
                Z([3, 'gu']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_6 = true;
        var x = ['./mainAsy/a/b0.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_6_1();
            var oHC = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var lIC = _v();
            _(oHC, lIC);
            if (_oz(z, 3, e, s, gg)) {
                lIC.wxVkey = 1;
                var aJC = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
                var tKC = _v();
                _(aJC, tKC);
                if (_oz(z, 6, e, s, gg)) {
                    tKC.wxVkey = 1;
                    var eLC = _n('v');
                    _rz(z, eLC, 'class', 7, e, s, gg);
                    var bMC = _v();
                    _(eLC, bMC);
                    var oNC = function (oPC, xOC, fQC, gg) {
                        var hSC = _mz(z, 'v', ['bind:tap', 10, 'class', 1, 'data-item', 2], [], oPC, xOC, gg);
                        var oTC = _oz(z, 13, oPC, xOC, gg);
                        _(hSC, oTC);
                        _(fQC, hSC);
                        return fQC;
                    };
                    bMC.wxXCkey = 2;
                    _2z(z, 8, oNC, e, s, gg, bMC, 'item', 'index', 'id');
                    _(tKC, eLC);
                }
                var cUC = _mz(z, 'scroll-view', ['scrollWithAnimation', -1, 'scrollY', -1, 'class', 14, 'scrollTop', 1], [], e, s, gg);
                var oVC = _mz(z, 's', ['bind:loadMore', 16, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var lWC = _n('v');
                _rz(z, lWC, 'class', 22, e, s, gg);
                var aXC = _v();
                _(lWC, aXC);
                var tYC = function (b1C, eZC, o2C, gg) {
                    var o4C = _mz(z, 'v', ['bindtap', 25, 'class', 1, 'data-item', 2], [], b1C, eZC, gg);
                    var c6C = _n('v');
                    _rz(z, c6C, 'class', 28, b1C, eZC, gg);
                    var o8C = _n('v');
                    _rz(z, o8C, 'class', 29, b1C, eZC, gg);
                    var c9C = _oz(z, 30, b1C, eZC, gg);
                    _(o8C, c9C);
                    _(c6C, o8C);
                    var h7C = _v();
                    _(c6C, h7C);
                    if (_oz(z, 31, b1C, eZC, gg)) {
                        h7C.wxVkey = 1;
                        var o0C = _n('v');
                        _rz(z, o0C, 'class', 32, b1C, eZC, gg);
                        var aBD = _oz(z, 33, b1C, eZC, gg);
                        _(o0C, aBD);
                        var lAD = _v();
                        _(o0C, lAD);
                        if (_oz(z, 34, b1C, eZC, gg)) {
                            lAD.wxVkey = 1;
                            var tCD = _n('v');
                            _rz(z, tCD, 'class', 35, b1C, eZC, gg);
                            var eDD = _oz(z, 36, b1C, eZC, gg);
                            _(tCD, eDD);
                            _(lAD, tCD);
                        }
                        lAD.wxXCkey = 1;
                        _(h7C, o0C);
                    }
                    h7C.wxXCkey = 1;
                    _(o4C, c6C);
                    var f5C = _v();
                    _(o4C, f5C);
                    if (_oz(z, 37, b1C, eZC, gg)) {
                        f5C.wxVkey = 1;
                        var bED = _n('v');
                        var oFD = _n('v');
                        _rz(z, oFD, 'class', 38, b1C, eZC, gg);
                        _(bED, oFD);
                        _(f5C, bED);
                    }
                    f5C.wxXCkey = 1;
                    _(o2C, o4C);
                    return o2C;
                };
                aXC.wxXCkey = 2;
                _2z(z, 23, tYC, e, s, gg, aXC, 'item', 'index', 'index');
                _(oVC, lWC);
                _(cUC, oVC);
                var xGD = _n('t');
                _(cUC, xGD);
                _(aJC, cUC);
                tKC.wxXCkey = 1;
                _(lIC, aJC);
            }
            lIC.wxXCkey = 1;
            lIC.wxXCkey = 3;
            _(r, oHC);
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
                g = '$gwx3_XC_6';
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
    $gwx3_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b0.wxml'] = [$gwx3_XC_6, './mainAsy/a/b0.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b0.wxml'] = $gwx3_XC_6('./mainAsy/a/b0.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/b0.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'tp{background:#fff;overflow:hidden;width:100%}\n.',
            [1],
            'tp .',
            [1],
            'a9m{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 18],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'tp .',
            [1],
            'a9m .',
            [1],
            'a9n{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';line-height:',
            [0, 60],
            ';text-align:center;width:',
            [0, 218],
            '}\n.',
            [1],
            'tp .',
            [1],
            'a9m .',
            [1],
            'a9n.',
            [1],
            'lz{background-color:rgba(7,193,96,.12);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'tp .',
            [1],
            'scroll-container{height:calc(80vh - ',
            [0, 108],
            ' - ',
            [0, 96],
            ')}\n.',
            [1],
            'tp .',
            [1],
            'scroll-container .',
            [1],
            'tq{padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'tp .',
            [1],
            'tr{align-items:center;background:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:auto;justify-content:space-between;min-height:',
            [0, 110],
            ';padding:',
            [0, 26],
            ' ',
            [0, 32],
            ' ',
            [0, 26],
            ' 0}\n.',
            [1],
            'tp .',
            [1],
            'tr .',
            [1],
            'j2 .',
            [1],
            'l_{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';max-height:',
            [0, 42],
            ';max-width:',
            [0, 622],
            ';overflow:hidden}\n.',
            [1],
            'tp .',
            [1],
            'tr .',
            [1],
            'j2 .',
            [1],
            'd1{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            ';line-height:',
            [0, 36],
            ';margin-top:',
            [0, 4],
            '}\n.',
            [1],
            'tp .',
            [1],
            'tr .',
            [1],
            'j2 .',
            [1],
            'd1 .',
            [1],
            'a9o{background-color:rgba(255,103,34,.12);border-radius:',
            [0, 4],
            ';color:#ff6722;font-size:',
            [0, 24],
            ';line-height:',
            [0, 36],
            ';margin-left:',
            [0, 18],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'tp .',
            [1],
            'tr .',
            [1],
            'gu{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';width:',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/b0.wxss'
        }
    );
}
