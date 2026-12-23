$gwx4_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_5 || [];
        function gz$gwx4_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'kt']);
                Z([3, '帮卖团长排行']);
                Z([3, 'kv']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'ownSellRecord']], [3, 'userNo']],
                    [[7], [3, 'hasHelpSell']]
                ]);
                Z([3, 'ku']);
                Z([[9], [[8], 'item', [[7], [3, 'ownSellRecord']]], [[8], 'isSelf', [1, true]]]);
                Z([3, 'recordItem']);
                Z([[6], [[7], [3, 'recordList']], [3, 'length']]);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([3, 'kw']);
                Z([[8], 'item', [[7], [3, 'item']]]);
                Z(z[6]);
                Z(z[6]);
                Z([3, 'kx']);
                Z([3, 'left']);
                Z([3, 'ky']);
                Z([
                    a,
                    [3, 'font-size: '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'item']], [3, 'rankNo']],
                            [1, 9999]
                        ],
                        [1, 20],
                        [
                            [2, '?:'],
                            [
                                [2, '>'],
                                [[6], [[7], [3, 'item']], [3, 'rankNo']],
                                [1, 999]
                            ],
                            [1, 24],
                            [1, 28]
                        ]
                    ],
                    [3, 'rpx']
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'rankNo']]]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, 'kz j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([[7], [3, 'isSelf']]);
                Z([3, 'kz']);
                Z([3, '(我自己)']);
                Z([3, 'right']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'item']], [3, 'sellAmount']],
                    [1, 0]
                ]);
                Z([3, 'dl']);
                Z([3, '已帮卖']);
                Z([3, 'g5']);
                Z([a, [3, '￥'], [[6], [[7], [3, 'item']], [3, 'sellAmount']]]);
                Z(z[28]);
                Z([3, '正在帮卖']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_5 = true;
        var x = ['./activityAsy/a/ba.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['recordItem'] = function (e, s, r, gg) {
            var z = gz$gwx4_XC_5_1();
            var b = x[0] + ':recordItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./activityAsy/a/ba.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 14, e, s, gg);
                var xC = _n('v');
                _rz(z, xC, 'class', 15, e, s, gg);
                var fE = _mz(z, 'text', ['class', 16, 'style', 1], [], e, s, gg);
                var cF = _oz(z, 18, e, s, gg);
                _(fE, cF);
                _(xC, fE);
                var hG = _mz(z, 'a', ['src', 19, 'vClass', 1], [], e, s, gg);
                _(xC, hG);
                var oH = _n('text');
                _rz(z, oH, 'class', 21, e, s, gg);
                var cI = _oz(z, 22, e, s, gg);
                _(oH, cI);
                _(xC, oH);
                var oD = _v();
                _(xC, oD);
                if (_oz(z, 23, e, s, gg)) {
                    oD.wxVkey = 1;
                    var oJ = _n('text');
                    _rz(z, oJ, 'class', 24, e, s, gg);
                    var lK = _oz(z, 25, e, s, gg);
                    _(oJ, lK);
                    _(oD, oJ);
                }
                oD.wxXCkey = 1;
                _(oB, xC);
                var aL = _n('v');
                _rz(z, aL, 'class', 26, e, s, gg);
                var tM = _v();
                _(aL, tM);
                if (_oz(z, 27, e, s, gg)) {
                    tM.wxVkey = 1;
                    var eN = _n('text');
                    _rz(z, eN, 'class', 28, e, s, gg);
                    var bO = _oz(z, 29, e, s, gg);
                    _(eN, bO);
                    _(tM, eN);
                    var oP = _n('v');
                    _rz(z, oP, 'class', 30, e, s, gg);
                    var xQ = _oz(z, 31, e, s, gg);
                    _(oP, xQ);
                    _(tM, oP);
                } else {
                    tM.wxVkey = 2;
                    var oR = _n('text');
                    _rz(z, oR, 'class', 32, e, s, gg);
                    var fS = _oz(z, 33, e, s, gg);
                    _(oR, fS);
                    _(tM, oR);
                }
                tM.wxXCkey = 1;
                _(oB, aL);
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
            var z = gz$gwx4_XC_5_1();
            var cCG = _n('v');
            _rz(z, cCG, 'class', 0, e, s, gg);
            var oDG = _oz(z, 1, e, s, gg);
            _(cCG, oDG);
            _(r, cCG);
            var lEG = _n('v');
            _rz(z, lEG, 'class', 2, e, s, gg);
            var aFG = _v();
            _(lEG, aFG);
            if (_oz(z, 3, e, s, gg)) {
                aFG.wxVkey = 1;
                var eHG = _n('v');
                _rz(z, eHG, 'class', 4, e, s, gg);
                var bIG = _v();
                _(eHG, bIG);
                var oJG = _oz(z, 6, e, s, gg);
                var xKG = _gd(x[0], oJG, e_, d_);
                if (xKG) {
                    var oLG = _1z(z, 5, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    bIG.wxXCkey = 3;
                    xKG(oLG, oLG, bIG, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(oJG, x[0], 2, 92);
                }
                _(aFG, eHG);
            }
            var tGG = _v();
            _(lEG, tGG);
            if (_oz(z, 7, e, s, gg)) {
                tGG.wxVkey = 1;
                var fMG = _v();
                _(tGG, fMG);
                var cNG = function (oPG, hOG, cQG, gg) {
                    var lSG = _n('v');
                    _rz(z, lSG, 'class', 10, oPG, hOG, gg);
                    var aTG = _v();
                    _(lSG, aTG);
                    var tUG = _oz(z, 12, oPG, hOG, gg);
                    var eVG = _gd(x[0], tUG, e_, d_);
                    if (eVG) {
                        var bWG = _1z(z, 11, oPG, hOG, gg) || {};
                        var cur_globalf = gg.f;
                        aTG.wxXCkey = 3;
                        eVG(bWG, bWG, aTG, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(tUG, x[0], 2, 262);
                    }
                    _(cQG, lSG);
                    return cQG;
                };
                fMG.wxXCkey = 2;
                _2z(z, 8, cNG, e, s, gg, fMG, 'item', 'index', 'index');
            }
            aFG.wxXCkey = 1;
            tGG.wxXCkey = 1;
            _(r, lEG);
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
                g = '$gwx4_XC_5';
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
    $gwx4_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/ba.wxml'] = [$gwx4_XC_5, './activityAsy/a/ba.wxml'];
} else {
    __wxAppCode__['activityAsy/a/ba.wxml'] = $gwx4_XC_5('./activityAsy/a/ba.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/ba.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'kt{background:#fff;color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 32],
            ';margin-top:',
            [0, 24],
            ';padding:',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'ku{background:rgba(7,193,96,.07);margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 16],
            ' 0}\n.',
            [1],
            'kv{padding-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'kv,.',
            [1],
            'kw{background:#fff}\n.',
            [1],
            'kw{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'kw:first-child{margin-top:0}\n.',
            [1],
            'kx{justify-content:space-between;padding:0 ',
            [0, 32],
            ' 0 ',
            [0, 26],
            '}\n.',
            [1],
            'kx,.',
            [1],
            'kx .',
            [1],
            'left{align-items:center;display:flex}\n.',
            [1],
            'kx .',
            [1],
            'left{flex:1 0 auto;justify-content:flex-start;margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'kx .',
            [1],
            'left .',
            [1],
            'ky{color:#58595b;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';text-align:center;width:',
            [0, 80],
            '}\n.',
            [1],
            'kx .',
            [1],
            'left .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'kx .',
            [1],
            'left .',
            [1],
            'j2{margin-left:',
            [0, 8],
            ';max-width:',
            [0, 314],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'kx .',
            [1],
            'left .',
            [1],
            'kz{color:#58595b}\n.',
            [1],
            'kx .',
            [1],
            'left .',
            [1],
            'kz,.',
            [1],
            'kx .',
            [1],
            'right{font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'kx .',
            [1],
            'right{color:#9c9c9c;overflow:hidden}\n.',
            [1],
            'kx .',
            [1],
            'right .',
            [1],
            'g5{color:#ff793d;float:right;margin-left:',
            [0, 8],
            ';max-width:',
            [0, 168],
            ';overflow:hidden}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/ba.wxss'
        }
    );
}
