$gwx3_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_38 || [];
        function gz$gwx3_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'bk']);
                Z(z[0]);
                Z([3, 'bq']);
                Z([3, 'br']);
                Z([3, 'bs']);
                Z([3, '恭喜获得']);
                Z([3, 'o']);
                Z([3, 'b2']);
                Z([3, 'b3']);
                Z([
                    a,
                    [3, 'font-size: '],
                    [
                        [12],
                        [[6], [[7], [3, 'tools']], [3, 'getSubFontSize']],
                        [
                            [5],
                            [
                                [2, '||'],
                                [[6], [[7], [3, 'mallCouponVO']], [3, 'couponAmountDesc']],
                                [[6], [[7], [3, 'globalDiscountInfo']], [3, 'couponAmountDesc']]
                            ]
                        ]
                    ],
                    [3, 'rpx;']
                ]);
                Z([3, '¥']);
                Z([3, 'b4']);
                Z([
                    a,
                    z[11][1],
                    [
                        [12],
                        [[6], [[7], [3, 'tools']], [3, 'getAmountFontSize']],
                        [
                            [5],
                            [
                                [2, '||'],
                                [[6], [[7], [3, 'mallCouponVO']], [3, 'couponAmountDesc']],
                                [[6], [[7], [3, 'globalDiscountInfo']], [3, 'couponAmountDesc']]
                            ]
                        ]
                    ],
                    z[11][3]
                ]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'mallCouponVO']], [3, 'couponAmountDesc']],
                        [[6], [[7], [3, 'globalDiscountInfo']], [3, 'couponAmountDesc']]
                    ]
                ]);
                Z([3, 'detail-panel']);
                Z([3, 'avf']);
                Z([3, '新人专享优惠']);
                Z([3, 'b6']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'mallCouponEventInfo']], [3, 'usableRange']],
                        [1, '本团购内可用'],
                        [1, '该团长所有团可用']
                    ]
                ]);
                Z([3, 'b8']);
                Z([3, 'me']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'mallCouponVO']], [3, 'duration']],
                        [[6], [[7], [3, 'globalDiscountInfo']], [3, 'duration']]
                    ]
                ]);
                Z([3, 'a8u']);
                Z([[6], [[7], [3, 'globalDiscountInfo']], [3, 'couponAmountDesc']]);
                Z([3, 'handleReceiveGlobalDiscountCoupon']);
                Z([3, 'ca']);
                Z([3, ' 领取 ']);
                Z([3, 'lk']);
                Z(z[27]);
                Z([3, '领取']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_38 = true;
        var x = ['./mainAsy/a/bv.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_38_1();
            var c22 = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var h32 = _n('v');
            _rz(z, h32, 'class', 2, e, s, gg);
            var c52 = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
            _(h32, c52);
            var o62 = _n('v');
            _rz(z, o62, 'class', 5, e, s, gg);
            var l72 = _n('v');
            _rz(z, l72, 'class', 6, e, s, gg);
            var a82 = _oz(z, 7, e, s, gg);
            _(l72, a82);
            _(o62, l72);
            _(h32, o62);
            var t92 = _n('v');
            _rz(z, t92, 'class', 8, e, s, gg);
            var e02 = _n('v');
            _rz(z, e02, 'class', 9, e, s, gg);
            var bA3 = _n('v');
            _rz(z, bA3, 'class', 10, e, s, gg);
            var oB3 = _n('v');
            _rz(z, oB3, 'style', 11, e, s, gg);
            var xC3 = _oz(z, 12, e, s, gg);
            _(oB3, xC3);
            _(bA3, oB3);
            var oD3 = _mz(z, 'v', ['class', 13, 'style', 1], [], e, s, gg);
            var fE3 = _oz(z, 15, e, s, gg);
            _(oD3, fE3);
            _(bA3, oD3);
            _(e02, bA3);
            _(t92, e02);
            var cF3 = _n('v');
            _rz(z, cF3, 'class', 16, e, s, gg);
            var hG3 = _n('v');
            _rz(z, hG3, 'class', 17, e, s, gg);
            var oH3 = _oz(z, 18, e, s, gg);
            _(hG3, oH3);
            _(cF3, hG3);
            var cI3 = _n('v');
            _rz(z, cI3, 'class', 19, e, s, gg);
            var oJ3 = _oz(z, 20, e, s, gg);
            _(cI3, oJ3);
            _(cF3, cI3);
            var lK3 = _n('v');
            _rz(z, lK3, 'class', 21, e, s, gg);
            var aL3 = _n('v');
            _rz(z, aL3, 'class', 22, e, s, gg);
            _(lK3, aL3);
            var tM3 = _n('v');
            var eN3 = _oz(z, 23, e, s, gg);
            _(tM3, eN3);
            _(lK3, tM3);
            var bO3 = _n('v');
            _rz(z, bO3, 'class', 24, e, s, gg);
            _(lK3, bO3);
            _(cF3, lK3);
            _(t92, cF3);
            _(h32, t92);
            var o42 = _v();
            _(h32, o42);
            if (_oz(z, 25, e, s, gg)) {
                o42.wxVkey = 1;
                var oP3 = _mz(z, 'button', ['bindtap', 26, 'class', 1], [], e, s, gg);
                var xQ3 = _oz(z, 28, e, s, gg);
                _(oP3, xQ3);
                _(o42, oP3);
            } else {
                o42.wxVkey = 2;
                var oR3 = _mz(z, 'button', ['bindtap', 29, 'class', 1], [], e, s, gg);
                var fS3 = _oz(z, 31, e, s, gg);
                _(oR3, fS3);
                _(o42, oR3);
            }
            o42.wxXCkey = 1;
            _(c22, h32);
            _(r, c22);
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
                g = '$gwx3_XC_38';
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
    $gwx3_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bv.wxml'] = [$gwx3_XC_38, './mainAsy/a/bv.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bv.wxml'] = $gwx3_XC_38('./mainAsy/a/bv.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bv.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bk{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 48],
            ' ',
            [0, 32],
            ';position:relative;width:',
            [0, 580],
            '}\n.',
            [1],
            'bk .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0dee.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 24],
            ';top:',
            [0, 24],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'bk .',
            [1],
            'br{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            'bk .',
            [1],
            'br .',
            [1],
            'bs{font-weight:500;font-weight:700;margin-bottom:',
            [0, 6],
            '}\n.',
            [1],
            'bk .',
            [1],
            'br .',
            [1],
            'bs,.',
            [1],
            'bk .',
            [1],
            'o{color:#151516;font-size:',
            [0, 34],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5af9.png.slim.png");background-size:100% 100%;height:',
            [0, 170],
            ';line-height:',
            [0, 48],
            ';margin:',
            [0, 48],
            ' ',
            [0, 0],
            ';position:relative;width:',
            [0, 516],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o,.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'b2{align-items:center;display:flex}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'b2{flex-direction:column;justify-content:center;width:',
            [0, 164],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'b2 .',
            [1],
            'b3{align-items:baseline;color:#ff6722;display:flex;font-family:ktt-number;font-size:',
            [0, 42],
            ';font-weight:500;justify-content:center;margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'b2 .',
            [1],
            'b3 .',
            [1],
            'b4{font-size:',
            [0, 64],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'detail-panel{padding-left:',
            [0, 26],
            ';width:',
            [0, 322],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'detail-panel .',
            [1],
            'avf{color:#ff745b;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'detail-panel .',
            [1],
            'b6{color:#58595b;font-size:',
            [0, 22],
            ';font-weight:500;line-height:',
            [0, 30],
            ';margin-bottom:',
            [0, 2],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'detail-panel .',
            [1],
            'b8{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 16],
            ';line-height:',
            [0, 16],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'detail-panel .',
            [1],
            'b8 .',
            [1],
            'a8u,.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'detail-panel .',
            [1],
            'b8 .',
            [1],
            'me{background-image:linear-gradient(269deg,#ffd485,hsla(19,16%,81%,0));height:',
            [0, 2],
            ';margin-right:',
            [0, 10],
            ';width:',
            [0, 31],
            '}\n.',
            [1],
            'bk .',
            [1],
            'o .',
            [1],
            'detail-panel .',
            [1],
            'b8 .',
            [1],
            'a8u{margin-left:',
            [0, 10],
            ';margin-right:0;transform:scaleX(-1)}\n.',
            [1],
            'bk .',
            [1],
            'ca{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:100%}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bv.wxss'
        }
    );
}
