$gwx8_XC_25 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_25 || [];
        function gz$gwx8_XC_25_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'akd '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'discountItem']], [3, 'status']],
                            [[6], [[7], [3, 'DISCOUNT_STATUS']], [3, 'using']]
                        ],
                        [1, ''],
                        [1, 'ct4']
                    ]
                ]);
                Z([3, 'gn']);
                Z([3, 'vy']);
                Z([3, 'ka']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'discountItem']], [3, 'receivedNum']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'dl']);
                Z([3, '领取人数']);
                Z(z[2]);
                Z(z[3]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'discountItem']], [3, 'usedNum']],
                        [1, 0]
                    ]
                ]);
                Z(z[5]);
                Z([3, '使用人数']);
                Z([3, 'aiy']);
                Z([3, 'left']);
                Z([3, 'g5']);
                Z([a, [3, '新人首单立减'], [[6], [[7], [3, 'discountItem']], [3, 'couponAmountYuan']], [3, '元']]);
                Z([3, 'ct5']);
                Z([a, [3, '有效期'], [[6], [[7], [3, 'discountItem']], [3, 'period']], [3, '天，主页所有团购通用']]);
                Z([3, 'fq']);
                Z([a, [3, '领取进度'], [[6], [[7], [3, 'discountItem']], [3, 'receivedNum']], [3, '/'], [[6], [[7], [3, 'discountItem']], [3, 'totalNum']]]);
                Z([3, 'right']);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'discountItem']], [3, 'createdTime']], [3, '创建']]);
                Z([3, 'handleEnd']);
                Z([3, 'btn']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'discountItem']], [3, 'status']],
                            [[6], [[7], [3, 'DISCOUNT_STATUS']], [3, 'using']]
                        ],
                        [1, '结束'],
                        [1, '已结束']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_25 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_25 = true;
        var x = ['./packageCenter/b/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_25_1();
            var o8BE = _n('v');
            _rz(z, o8BE, 'class', 0, e, s, gg);
            var f9BE = _n('v');
            _rz(z, f9BE, 'class', 1, e, s, gg);
            var c0BE = _n('v');
            _rz(z, c0BE, 'class', 2, e, s, gg);
            var hACE = _n('v');
            _rz(z, hACE, 'class', 3, e, s, gg);
            var oBCE = _oz(z, 4, e, s, gg);
            _(hACE, oBCE);
            _(c0BE, hACE);
            var cCCE = _n('v');
            _rz(z, cCCE, 'class', 5, e, s, gg);
            var oDCE = _oz(z, 6, e, s, gg);
            _(cCCE, oDCE);
            _(c0BE, cCCE);
            _(f9BE, c0BE);
            var lECE = _n('v');
            _rz(z, lECE, 'class', 7, e, s, gg);
            var aFCE = _n('v');
            _rz(z, aFCE, 'class', 8, e, s, gg);
            var tGCE = _oz(z, 9, e, s, gg);
            _(aFCE, tGCE);
            _(lECE, aFCE);
            var eHCE = _n('v');
            _rz(z, eHCE, 'class', 10, e, s, gg);
            var bICE = _oz(z, 11, e, s, gg);
            _(eHCE, bICE);
            _(lECE, eHCE);
            _(f9BE, lECE);
            _(o8BE, f9BE);
            var oJCE = _n('v');
            _rz(z, oJCE, 'class', 12, e, s, gg);
            var xKCE = _n('v');
            _rz(z, xKCE, 'class', 13, e, s, gg);
            var oLCE = _n('v');
            _rz(z, oLCE, 'class', 14, e, s, gg);
            var fMCE = _oz(z, 15, e, s, gg);
            _(oLCE, fMCE);
            _(xKCE, oLCE);
            var cNCE = _n('v');
            _rz(z, cNCE, 'class', 16, e, s, gg);
            var hOCE = _oz(z, 17, e, s, gg);
            _(cNCE, hOCE);
            _(xKCE, cNCE);
            var oPCE = _n('v');
            _rz(z, oPCE, 'class', 18, e, s, gg);
            var cQCE = _oz(z, 19, e, s, gg);
            _(oPCE, cQCE);
            _(xKCE, oPCE);
            _(oJCE, xKCE);
            var oRCE = _n('v');
            _rz(z, oRCE, 'class', 20, e, s, gg);
            var lSCE = _n('v');
            _rz(z, lSCE, 'class', 21, e, s, gg);
            var aTCE = _oz(z, 22, e, s, gg);
            _(lSCE, aTCE);
            _(oRCE, lSCE);
            var tUCE = _mz(z, 'v', ['bindtap', 23, 'class', 1], [], e, s, gg);
            var eVCE = _oz(z, 25, e, s, gg);
            _(tUCE, eVCE);
            _(oRCE, tUCE);
            _(oJCE, oRCE);
            _(o8BE, oJCE);
            _(r, o8BE);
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
                g = '$gwx8_XC_25';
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
    $gwx8_XC_25();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/b/c/a.wxml'] = [$gwx8_XC_25, './packageCenter/b/c/a.wxml'];
} else {
    __wxAppCode__['packageCenter/b/c/a.wxml'] = $gwx8_XC_25('./packageCenter/b/c/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/b/c/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'akd{background:#fff;border-radius:',
            [0, 8],
            ';padding:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'akd.',
            [1],
            'ct4{opacity:.6}\n.',
            [1],
            'akd .',
            [1],
            'gn{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'akd .',
            [1],
            'gn .',
            [1],
            'vy{padding-top:',
            [0, 8],
            ';text-align:center;width:',
            [0, 226],
            '}\n.',
            [1],
            'akd .',
            [1],
            'gn .',
            [1],
            'vy .',
            [1],
            'ka{color:#151516;font-family:ktt-nummber;font-size:',
            [0, 32],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'akd .',
            [1],
            'gn .',
            [1],
            'vy .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 18],
            '}\n.',
            [1],
            'akd .',
            [1],
            'aiy{background:rgba(0,0,0,.03);border-radius:',
            [0, 6],
            ';display:flex;justify-content:space-between;margin-top:',
            [0, 40],
            ';padding:',
            [0, 20],
            ';width:100%}\n.',
            [1],
            'akd .',
            [1],
            'aiy .',
            [1],
            'right{align-items:flex-end;display:flex;flex-direction:column}\n.',
            [1],
            'akd .',
            [1],
            'aiy .',
            [1],
            'g5{color:#000;font-size:',
            [0, 28],
            ';font-weight:700;line-height:',
            [0, 40],
            '}\n.',
            [1],
            'akd .',
            [1],
            'aiy .',
            [1],
            'ct5{color:var(--theme-color-green,#07c160);font-size:',
            [0, 22],
            ';line-height:',
            [0, 32],
            ';margin-top:',
            [0, 4],
            '}\n.',
            [1],
            'akd .',
            [1],
            'aiy .',
            [1],
            'd1,.',
            [1],
            'akd .',
            [1],
            'aiy .',
            [1],
            'fq{color:#9c9c9c;font-size:',
            [0, 22],
            '}\n.',
            [1],
            'akd .',
            [1],
            'aiy .',
            [1],
            'fq{margin-top:',
            [0, 4],
            '}\n.',
            [1],
            'akd .',
            [1],
            'aiy .',
            [1],
            'btn{align-items:center;border:',
            [0, 2],
            ' solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 48],
            ';justify-content:center;margin-top:',
            [0, 24],
            ';width:',
            [0, 120],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/b/c/a.wxss'
        }
    );
}
