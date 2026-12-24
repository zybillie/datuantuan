$gwx4_XC_35 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_35 || [];
        function gz$gwx4_XC_35_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
                Z([3, 'i1']);
                Z([3, 'closeDialog']);
                Z([3, 'i2']);
                Z([3, 'i3']);
                Z([3, 'i4']);
                Z([3, 'i5']);
                Z([[7], [3, 'aggregationList']]);
                Z([3, 'index']);
                Z([3, 'i7']);
                Z([[7], [3, 'receivedAggregateCoupon']]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'item']], [3, 'receiveSuccess']],
                    [1, 'i9'],
                    [1, 'i_']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'PROMOTION_TYPE']], [3, 'ASSIST_HELP']]
                ]);
                Z([3, 'i8']);
                Z([a, [3, '__'], [[6], [[7], [3, 'item']], [3, 'classIcon']]]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'PROMOTION_TYPE']], [3, 'ASSIST_HELP']]
                    ],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'background-image: url('],
                            [[6], [[7], [3, 'item']], [3, 'goodsUrl']]
                        ],
                        [1, ')']
                    ],
                    [1, '']
                ]);
                Z([a, z[14][1], z[14][2]]);
                Z([3, 'i-']);
                Z([
                    a,
                    [3, 'ja '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'itemfail']],
                        [1, 'i6'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'receivedAggregateCoupon']],
                    [
                        [2, '!='],
                        [[6], [[7], [3, 'item']], [3, 'usableRange']],
                        [1, null]
                    ]
                ]);
                Z([3, 'jb jc']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'usableRange']],
                            [1, 0]
                        ],
                        [1, '本团长的团购内通用'],
                        [1, '本团购内使用']
                    ]
                ]);
                Z([a, [3, 'jb '], z[18][2]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'text']]]);
                Z([3, 'jf']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'PROMOTION_TYPE']], [3, 'SUPERISE_COUPON']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'receiveSuccess']]
                    ]
                ]);
                Z([a, [3, 'i- '], z[18][2]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'amount']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'PROMOTION_TYPE']], [3, 'NEW_COMMER']]
                ]);
                Z([a, [3, 'jg '], z[18][2]]);
                Z([a, [3, 'font-size: '], [[6], [[7], [3, 'item']], [3, 'fontSize']], [3, 'rpx;']]);
                Z([a, [3, 'jh '], z[18][2]]);
                Z([a, z[31][1], [[6], [[6], [[7], [3, 'item']], [3, 'item']], [3, 'subFontSize']], [3, 'rpx']]);
                Z([3, '¥']);
                Z([a, z[28][1]]);
                Z([a, [3, 'ji '], z[18][2]]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'amountExplain']]]);
                Z([a, z[30][1], z[18][2]]);
                Z([a, z[32][1], z[18][2]]);
                Z(z[34]);
                Z([a, z[28][1]]);
                Z([a, z[36][1], z[18][2]]);
                Z([a, z[37][1]]);
                Z([3, 'jj']);
                Z([3, '可叠加使用，每单最多可使用两种优惠']);
                Z([3, 'lB']);
                Z([3, 'jk']);
                Z([3, 'jl']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'receivedAggregateCoupon']],
                        [
                            [2, '?:'],
                            [[7], [3, 'isAllFail']],
                            [1, '去下单'],
                            [1, '去使用']
                        ],
                        [1, '一键领取']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_35 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_35 = true;
        var x = ['./activityAsy/a/3.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_35_1();
            var lACB = _n('c');
            _rz(z, lACB, 'showClose', 0, e, s, gg);
            var aBCB = _n('v');
            _rz(z, aBCB, 'class', 1, e, s, gg);
            var tCCB = _mz(z, 'v', ['catchtap', 2, 'class', 1], [], e, s, gg);
            _(aBCB, tCCB);
            var eDCB = _n('v');
            _rz(z, eDCB, 'class', 4, e, s, gg);
            _(aBCB, eDCB);
            var bECB = _n('v');
            _rz(z, bECB, 'class', 5, e, s, gg);
            _(aBCB, bECB);
            var oFCB = _n('v');
            _rz(z, oFCB, 'class', 6, e, s, gg);
            var xGCB = _v();
            _(oFCB, xGCB);
            var oHCB = function (cJCB, fICB, hKCB, gg) {
                var cMCB = _n('v');
                _rz(z, cMCB, 'class', 9, cJCB, fICB, gg);
                var oNCB = _v();
                _(cMCB, oNCB);
                if (_oz(z, 10, cJCB, fICB, gg)) {
                    oNCB.wxVkey = 1;
                    var aPCB = _n('v');
                    _rz(z, aPCB, 'class', 11, cJCB, fICB, gg);
                    _(oNCB, aPCB);
                }
                var lOCB = _v();
                _(cMCB, lOCB);
                if (_oz(z, 12, cJCB, fICB, gg)) {
                    lOCB.wxVkey = 1;
                    var tQCB = _n('v');
                    _rz(z, tQCB, 'class', 13, cJCB, fICB, gg);
                    _(lOCB, tQCB);
                    var eRCB = _mz(z, 'v', ['class', 14, 'style', 1], [], cJCB, fICB, gg);
                    _(lOCB, eRCB);
                } else {
                    lOCB.wxVkey = 2;
                    var bSCB = _n('v');
                    _rz(z, bSCB, 'class', 16, cJCB, fICB, gg);
                    _(lOCB, bSCB);
                }
                var oTCB = _n('v');
                _rz(z, oTCB, 'class', 17, cJCB, fICB, gg);
                var oVCB = _n('v');
                _rz(z, oVCB, 'class', 18, cJCB, fICB, gg);
                var fWCB = _oz(z, 19, cJCB, fICB, gg);
                _(oVCB, fWCB);
                _(oTCB, oVCB);
                var xUCB = _v();
                _(oTCB, xUCB);
                if (_oz(z, 20, cJCB, fICB, gg)) {
                    xUCB.wxVkey = 1;
                    var cXCB = _n('v');
                    _rz(z, cXCB, 'class', 21, cJCB, fICB, gg);
                    var hYCB = _oz(z, 22, cJCB, fICB, gg);
                    _(cXCB, hYCB);
                    _(xUCB, cXCB);
                }
                var oZCB = _n('v');
                _rz(z, oZCB, 'class', 23, cJCB, fICB, gg);
                var c1CB = _oz(z, 24, cJCB, fICB, gg);
                _(oZCB, c1CB);
                _(oTCB, oZCB);
                xUCB.wxXCkey = 1;
                _(cMCB, oTCB);
                var o2CB = _n('v');
                _rz(z, o2CB, 'class', 25, cJCB, fICB, gg);
                var l3CB = _v();
                _(o2CB, l3CB);
                if (_oz(z, 26, cJCB, fICB, gg)) {
                    l3CB.wxVkey = 1;
                    var a4CB = _n('v');
                    _rz(z, a4CB, 'class', 27, cJCB, fICB, gg);
                    var t5CB = _oz(z, 28, cJCB, fICB, gg);
                    _(a4CB, t5CB);
                    _(l3CB, a4CB);
                } else if (_oz(z, 29, cJCB, fICB, gg)) {
                    l3CB.wxVkey = 2;
                    var e6CB = _mz(z, 'v', ['class', 30, 'style', 1], [], cJCB, fICB, gg);
                    var b7CB = _mz(z, 'text', ['class', 32, 'style', 1], [], cJCB, fICB, gg);
                    var o8CB = _oz(z, 34, cJCB, fICB, gg);
                    _(b7CB, o8CB);
                    _(e6CB, b7CB);
                    var x9CB = _oz(z, 35, cJCB, fICB, gg);
                    _(e6CB, x9CB);
                    _(l3CB, e6CB);
                    var o0CB = _n('v');
                    _rz(z, o0CB, 'class', 36, cJCB, fICB, gg);
                    var fADB = _oz(z, 37, cJCB, fICB, gg);
                    _(o0CB, fADB);
                    _(l3CB, o0CB);
                } else {
                    l3CB.wxVkey = 3;
                    var cBDB = _n('v');
                    _rz(z, cBDB, 'class', 38, cJCB, fICB, gg);
                    var hCDB = _n('text');
                    _rz(z, hCDB, 'class', 39, cJCB, fICB, gg);
                    var oDDB = _oz(z, 40, cJCB, fICB, gg);
                    _(hCDB, oDDB);
                    _(cBDB, hCDB);
                    var cEDB = _oz(z, 41, cJCB, fICB, gg);
                    _(cBDB, cEDB);
                    _(l3CB, cBDB);
                    var oFDB = _n('v');
                    _rz(z, oFDB, 'class', 42, cJCB, fICB, gg);
                    var lGDB = _oz(z, 43, cJCB, fICB, gg);
                    _(oFDB, lGDB);
                    _(l3CB, oFDB);
                }
                l3CB.wxXCkey = 1;
                _(cMCB, o2CB);
                oNCB.wxXCkey = 1;
                lOCB.wxXCkey = 1;
                _(hKCB, cMCB);
                return hKCB;
            };
            xGCB.wxXCkey = 2;
            _2z(z, 7, oHCB, e, s, gg, xGCB, 'item', 'index', 'index');
            var aHDB = _n('v');
            _rz(z, aHDB, 'class', 44, e, s, gg);
            var tIDB = _oz(z, 45, e, s, gg);
            _(aHDB, tIDB);
            _(oFCB, aHDB);
            var eJDB = _mz(z, 'v', ['bindtap', 46, 'class', 1], [], e, s, gg);
            var bKDB = _n('text');
            _rz(z, bKDB, 'class', 48, e, s, gg);
            var oLDB = _oz(z, 49, e, s, gg);
            _(bKDB, oLDB);
            _(eJDB, bKDB);
            _(oFCB, eJDB);
            _(aBCB, oFCB);
            _(lACB, aBCB);
            _(r, lACB);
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
                g = '$gwx4_XC_35';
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
    $gwx4_XC_35();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/3.wxml'] = [$gwx4_XC_35, './activityAsy/a/3.wxml'];
} else {
    __wxAppCode__['activityAsy/a/3.wxml'] = $gwx4_XC_35('./activityAsy/a/3.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/3.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'i1{width:',
            [0, 640],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i2{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/db2a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 48],
            ' ',
            [0, 48],
            ';height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 10],
            ';top:',
            [0, -56],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0c41.png.slim.png");background-size:',
            [0, 670],
            ' ',
            [0, 328],
            ';height:',
            [0, 290],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i3,.',
            [1],
            'i1 .',
            [1],
            'i4{background-position:50%;background-repeat:no-repeat;width:',
            [0, 640],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i4{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d24a.png.slim.png");background-size:',
            [0, 672],
            ' ',
            [0, 58],
            ';height:',
            [0, 56],
            ';margin-top:',
            [0, -114],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5{background-color:#f83f46;border-radius:0 0 ',
            [0, 20],
            ' ',
            [0, 20],
            ';box-shadow:0 ',
            [0, 16],
            ' ',
            [0, 16],
            ' ',
            [0, -10],
            ' #ce031e,',
            [0, 18],
            ' 0 ',
            [0, 16],
            ' ',
            [0, -16],
            ' #ce031e,',
            [0, -18],
            ' 0 ',
            [0, 16],
            ' ',
            [0, -16],
            ' #ce031e;display:flex;flex-direction:column;margin-top:',
            [0, -6],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 40],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i6{color:#c5c5c5!important}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7{background:#fff;border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 160],
            ';margin-bottom:',
            [0, 16],
            ';padding:',
            [0, 24],
            ';position:relative;width:',
            [0, 576],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i8{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';height:',
            [0, 112],
            ';left:',
            [0, 24],
            ';pointer-events:none;position:absolute;top:',
            [0, 24],
            ';width:',
            [0, 112],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i9{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/202e.png.slim.png")}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i9,.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i_{background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 84],
            ' ',
            [0, 84],
            ';bottom:0;height:',
            [0, 84],
            ';position:absolute;right:0;width:',
            [0, 84],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c82f.png.slim.png")}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__first-discount-icon{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1864.png.slim.png")}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__first-discount-gray,.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__first-discount-icon{background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 112],
            ' ',
            [0, 112],
            ';height:',
            [0, 112],
            ';width:',
            [0, 112],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__first-discount-gray{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ac1b.png.slim.png")}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__surprie-red-icon{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/174a.png.slim.png")}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__surprie-red-gray,.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__surprie-red-icon{background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 112],
            ' ',
            [0, 112],
            ';height:',
            [0, 112],
            ';width:',
            [0, 112],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__surprie-red-gray{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a4fb.png.slim.png")}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__assist-help-gray,.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__assist-help-icon{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/174a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 112],
            ' ',
            [0, 112],
            ';border-radius:',
            [0, 8],
            ';height:',
            [0, 112],
            ';width:',
            [0, 112],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            '__assist-help-gray{filter:alpha(opacity=20);opacity:.2}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i-{display:flex;flex-direction:column;justify-content:center;margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i- .',
            [1],
            'ja{color:#151516;font-size:',
            [0, 32],
            ';font-weight:600;line-height:',
            [0, 32],
            ';margin-bottom:',
            [0, 12],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 256],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i- .',
            [1],
            'jb{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';width:',
            [0, 256],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'i- .',
            [1],
            'jc{margin-bottom:',
            [0, 6],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'jf{align-items:center;color:#f83f46;display:flex;flex-direction:column;height:',
            [0, 112],
            ';justify-content:center;margin-left:',
            [0, 16],
            ';width:',
            [0, 120],
            ';z-index:1}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'jf .',
            [1],
            'i-{font-size:',
            [0, 40],
            ';font-weight:600;letter-spacing:',
            [0, 2],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'jf .',
            [1],
            'jg{font-size:',
            [0, 52],
            ';font-weight:500}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'jf .',
            [1],
            'jg .',
            [1],
            'jh{font-size:',
            [0, 36],
            ';font-weight:600;margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'i7 .',
            [1],
            'jf .',
            [1],
            'ji{font-size:',
            [0, 24],
            ';margin-top:',
            [0, -4],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'jj{color:hsla(0,0%,100%,.8);font-size:',
            [0, 24],
            ';margin-top:',
            [0, 8],
            ';width:100%}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'jj,.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'jk{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'jk{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b74d.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 604],
            ' ',
            [0, 118],
            ';color:#de230e;font-size:',
            [0, 36],
            ';font-weight:600;height:',
            [0, 96],
            ';margin-top:',
            [0, 24],
            ';width:',
            [0, 576],
            '}\n.',
            [1],
            'i1 .',
            [1],
            'i5 .',
            [1],
            'jk .',
            [1],
            'jl{margin-top:',
            [0, -6],
            '}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/3.wxss'
        }
    );
}
