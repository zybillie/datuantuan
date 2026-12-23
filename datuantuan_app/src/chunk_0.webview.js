$gwx_XC_0 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
        function gz$gwx_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'displayBanners']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'displayBanners']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([
                    a,
                    [3, 'lv external-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isInHeader']],
                        [1, 'lw'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isInHeader']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'margin-top: '],
                            [
                                [2, '?:'],
                                [
                                    [2, '>'],
                                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                                    [1, 168]
                                ],
                                [1, 0],
                                [
                                    [2, '-'],
                                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                                    [1, 168]
                                ]
                            ]
                        ],
                        [1, 'rpx']
                    ],
                    [1, '']
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'displayBanners']], [3, 'length']],
                    [1, 1]
                ]);
                Z([[7], [3, 'autoPlay']]);
                Z([3, 'handleChange']);
                Z([a, [3, 'e7 '], z[1][2]]);
                Z([1, false]);
                Z([[7], [3, 'displayBanners']]);
                Z([3, 'index']);
                Z([[9], [[9], [[8], 'displayBanners', [[7], [3, 'displayBanners']]], [[8], 'index', [[7], [3, 'index']]]], [[8], 'isInHeader', [[7], [3, 'isInHeader']]]]);
                Z([3, 'swiperItem']);
                Z([a, [3, 'lx '], z[1][2]]);
                Z(z[8]);
                Z(z[9]);
                Z([
                    a,
                    [3, 'ly '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'current']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[9], [[9], [[8], 'displayBanners', [[7], [3, 'displayBanners']]], [[8], 'index', [1, 0]]], [[8], 'isInHeader', [[7], [3, 'isInHeader']]]]);
                Z(z[11]);
                Z(z[11]);
                Z([3, 'l0']);
                Z([3, 'lT']);
                Z([[6], [[6], [[7], [3, 'displayBanners']], [[7], [3, 'index']]], [3, 'id']]);
                Z([[7], [3, 'index']]);
                Z([3, 'lU']);
                Z([
                    a,
                    [3, 'l1 '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'isInHeader']]
                        ],
                        [1, 'l2'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'displayBanners']], [[7], [3, 'index']]]);
                Z(z[22]);
                Z([a, [3, "background-image: url('"], [[6], [[6], [[7], [3, 'displayBanners']], [[7], [3, 'index']]], [3, 'imageUrl']], [3, "')"]]);
                Z([[6], [[6], [[7], [3, 'displayBanners']], [[7], [3, 'index']]], [3, 'canClose']]);
                Z([3, 'lV']);
                Z([a, [3, 'fp '], z[1][2]]);
                Z(z[21]);
                Z(z[22]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_0 = true;
        var x = ['./d/a/a.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['swiperItem'] = function (e, s, r, gg) {
            var z = gz$gwx_XC_0_1();
            var b = x[0] + ':swiperItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./d/a/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 19, e, s, gg);
                var xC = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 20, 'data-banner-id', 1, 'data-idx', 2], [], e, s, gg);
                var fE = _mz(z, 'v', ['bindtap', 23, 'class', 1, 'data-banner-info', 2, 'data-idx', 3, 'style', 4], [], e, s, gg);
                _(xC, fE);
                var oD = _v();
                _(xC, oD);
                if (_oz(z, 28, e, s, gg)) {
                    oD.wxVkey = 1;
                    var cF = _mz(z, 'v', ['bindtap', 29, 'class', 1, 'data-banner-id', 2, 'data-idx', 3], [], e, s, gg);
                    _(oD, cF);
                }
                oD.wxXCkey = 1;
                _(oB, xC);
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_0_1();
            var o0 = _v();
            _(r, o0);
            if (_oz(z, 0, e, s, gg)) {
                o0.wxVkey = 1;
                var cAB = _mz(z, 'v', ['class', 1, 'style', 1], [], e, s, gg);
                var oBB = _v();
                _(cAB, oBB);
                if (_oz(z, 3, e, s, gg)) {
                    oBB.wxVkey = 1;
                    var lCB = _mz(z, 'swiper', ['circular', -1, 'autoplay', 4, 'bindchange', 1, 'class', 2, 'indicatorDots', 3], [], e, s, gg);
                    var aDB = _v();
                    _(lCB, aDB);
                    var tEB = function (bGB, eFB, oHB, gg) {
                        var oJB = _n('swiper-item');
                        var fKB = _v();
                        _(oJB, fKB);
                        var cLB = _oz(z, 11, bGB, eFB, gg);
                        var hMB = _gd(x[0], cLB, e_, d_);
                        if (hMB) {
                            var oNB = _1z(z, 10, bGB, eFB, gg) || {};
                            var cur_globalf = gg.f;
                            fKB.wxXCkey = 3;
                            hMB(oNB, oNB, fKB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(cLB, x[0], 1, 490);
                        }
                        _(oHB, oJB);
                        return oHB;
                    };
                    aDB.wxXCkey = 2;
                    _2z(z, 8, tEB, e, s, gg, aDB, 'item', 'index', 'index');
                    _(oBB, lCB);
                    var cOB = _n('v');
                    _rz(z, cOB, 'class', 12, e, s, gg);
                    var oPB = _v();
                    _(cOB, oPB);
                    var lQB = function (tSB, aRB, eTB, gg) {
                        var oVB = _n('v');
                        _rz(z, oVB, 'class', 15, tSB, aRB, gg);
                        _(eTB, oVB);
                        return eTB;
                    };
                    oPB.wxXCkey = 2;
                    _2z(z, 13, lQB, e, s, gg, oPB, 'item', 'index', 'index');
                    _(oBB, cOB);
                } else {
                    oBB.wxVkey = 2;
                    var xWB = _v();
                    _(oBB, xWB);
                    var oXB = _oz(z, 17, e, s, gg);
                    var fYB = _gd(x[0], oXB, e_, d_);
                    if (fYB) {
                        var cZB = _1z(z, 16, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        xWB.wxXCkey = 3;
                        fYB(cZB, cZB, xWB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oXB, x[0], 1, 753);
                    }
                }
                oBB.wxXCkey = 1;
                _(o0, cAB);
            }
            o0.wxXCkey = 1;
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
                g = '$gwx_XC_0';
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
    $gwx_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['d/a/a.wxml'] = [$gwx_XC_0, './d/a/a.wxml'];
} else {
    __wxAppCode__['d/a/a.wxml'] = $gwx_XC_0('./d/a/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['d/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'lv{border-radius:',
            [0, 16],
            ';height:',
            [0, 168],
            ';margin:0 ',
            [0, 24],
            ';overflow:hidden;position:relative}\n.',
            [1],
            'lv.',
            [1],
            'lw{border-radius:0;height:',
            [0, 440],
            ';margin:0}\n.',
            [1],
            'lv .',
            [1],
            'e7{border-radius:',
            [0, 16],
            ';height:100%;overflow:hidden;transform:translateY(0);width:100%}\n.',
            [1],
            'lv .',
            [1],
            'e7.',
            [1],
            'lw{border-radius:0}\n.',
            [1],
            'lv .',
            [1],
            'lx{align-items:center;bottom:',
            [0, 10],
            ';display:flex;left:50%;position:absolute;transform:translateX(-50%)}\n.',
            [1],
            'lv .',
            [1],
            'lx.',
            [1],
            'lw{bottom:',
            [0, 96],
            '}\n.',
            [1],
            'lv .',
            [1],
            'lx .',
            [1],
            'ly{background-color:hsla(0,0%,100%,.6);border-radius:50%;height:',
            [0, 10],
            ';margin:0 ',
            [0, 5],
            ';width:',
            [0, 10],
            '}\n.',
            [1],
            'lv .',
            [1],
            'lx .',
            [1],
            'ly.',
            [1],
            'lz{background-color:#fff}\n.',
            [1],
            'l0{height:100%;position:relative;width:100%}\n.',
            [1],
            'l0 .',
            [1],
            'fp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/134d.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';position:absolute;right:',
            [0, 4],
            ';top:',
            [0, 2],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'l0 .',
            [1],
            'fp.',
            [1],
            'lw{right:',
            [0, 28],
            ';top:',
            [0, 194],
            '}\n.',
            [1],
            'l1{background-position:50%;background-repeat:no-repeat;background-size:cover;display:block;height:100%;width:100%}\n.',
            [1],
            'l1.',
            [1],
            'l2{background-position:',
            [0, -24],
            ' ',
            [0, -192],
            ';width:',
            [0, 750],
            '}\n'
        ],
        undefined,
        {
            path: './d/a/a.wxss'
        }
    );
}
