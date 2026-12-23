$gwx8_XC_77 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_77 || [];
        function gz$gwx8_XC_77_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'submit']);
                Z([3, '再想想']);
                Z([3, '确认']);
                Z([3, 'vu']);
                Z([3, 'vv']);
                Z([3, 'vw']);
                Z([3, '确认发送红包？']);
                Z([[7], [3, 'isExclusivePacket']]);
                Z([3, 'vx']);
                Z([3, '红包将自动发送到团员的优惠账户']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showRange']],
                    [[7], [3, 'rangeText']]
                ]);
                Z(z[9]);
                Z([
                    a,
                    [[7], [3, 'rangeText']],
                    [3, '，金额由'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isFromMall']],
                        [1, '团长'],
                        [1, '官方']
                    ],
                    [3, '承担']
                ]);
                Z(z[9]);
                Z([a, [3, '红包合计'], [[7], [3, 'totalAmount']], [3, '元，金额由'], z[13][3], z[13][4]]);
                Z([3, 'dh']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isRandomRed']]
                ]);
                Z([3, 'vy']);
                Z([3, 'dl']);
                Z([3, '单个金额']);
                Z([3, 'ka']);
                Z([a, [[7], [3, 'oneAmount']]]);
                Z(z[18]);
                Z(z[8]);
                Z(z[19]);
                Z([3, '接收团员']);
                Z(z[21]);
                Z([a, [[7], [3, 'packetNum']], [3, '人']]);
                Z(z[19]);
                Z([3, '红包个数']);
                Z(z[21]);
                Z([a, z[28][1], [3, '个']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isExclusivePacket']],
                    [[7], [3, 'everyNumber']]
                ]);
                Z(z[18]);
                Z(z[19]);
                Z(z[30]);
                Z(z[21]);
                Z([a, [3, '每人'], [[7], [3, 'everyNumber']], z[32][2]]);
                Z([[7], [3, 'couponRange']]);
                Z(z[18]);
                Z(z[19]);
                Z([3, '适用范围']);
                Z(z[21]);
                Z([
                    [2, '==='],
                    [[7], [3, 'couponRange']],
                    [[6], [[7], [3, 'COUPON_RANGE']], [3, 'ALL']]
                ]);
                Z([3, '全部团购可用']);
                Z([3, '指定团购可用']);
                Z(z[18]);
                Z(z[19]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isRandomRed']],
                        [1, '红包总额'],
                        [1, '合计']
                    ]
                ]);
                Z([3, 'ka vz']);
                Z([a, [3, '¥'], z[15][2]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_77_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_77 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_77 = true;
        var x = ['./packageCenter/$/ck.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_77_1();
            var fW7G = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3], [], e, s, gg);
            var cX7G = _n('v');
            _rz(z, cX7G, 'class', 5, e, s, gg);
            var oZ7G = _n('v');
            _rz(z, oZ7G, 'class', 6, e, s, gg);
            var c17G = _oz(z, 7, e, s, gg);
            _(oZ7G, c17G);
            _(cX7G, oZ7G);
            var hY7G = _v();
            _(cX7G, hY7G);
            if (_oz(z, 8, e, s, gg)) {
                hY7G.wxVkey = 1;
                var o27G = _n('v');
                _rz(z, o27G, 'class', 9, e, s, gg);
                var l37G = _oz(z, 10, e, s, gg);
                _(o27G, l37G);
                _(hY7G, o27G);
            } else if (_oz(z, 11, e, s, gg)) {
                hY7G.wxVkey = 2;
                var a47G = _n('v');
                _rz(z, a47G, 'class', 12, e, s, gg);
                var t57G = _oz(z, 13, e, s, gg);
                _(a47G, t57G);
                _(hY7G, a47G);
            } else {
                hY7G.wxVkey = 3;
                var e67G = _n('v');
                _rz(z, e67G, 'class', 14, e, s, gg);
                var b77G = _oz(z, 15, e, s, gg);
                _(e67G, b77G);
                _(hY7G, e67G);
            }
            var o87G = _n('v');
            _rz(z, o87G, 'class', 16, e, s, gg);
            var x97G = _v();
            _(o87G, x97G);
            if (_oz(z, 17, e, s, gg)) {
                x97G.wxVkey = 1;
                var cB8G = _n('v');
                _rz(z, cB8G, 'class', 18, e, s, gg);
                var hC8G = _n('text');
                _rz(z, hC8G, 'class', 19, e, s, gg);
                var oD8G = _oz(z, 20, e, s, gg);
                _(hC8G, oD8G);
                _(cB8G, hC8G);
                var cE8G = _n('text');
                _rz(z, cE8G, 'class', 21, e, s, gg);
                var oF8G = _oz(z, 22, e, s, gg);
                _(cE8G, oF8G);
                _(cB8G, cE8G);
                _(x97G, cB8G);
            }
            var lG8G = _n('v');
            _rz(z, lG8G, 'class', 23, e, s, gg);
            var aH8G = _v();
            _(lG8G, aH8G);
            if (_oz(z, 24, e, s, gg)) {
                aH8G.wxVkey = 1;
                var tI8G = _n('text');
                _rz(z, tI8G, 'class', 25, e, s, gg);
                var eJ8G = _oz(z, 26, e, s, gg);
                _(tI8G, eJ8G);
                _(aH8G, tI8G);
                var bK8G = _n('text');
                _rz(z, bK8G, 'class', 27, e, s, gg);
                var oL8G = _oz(z, 28, e, s, gg);
                _(bK8G, oL8G);
                _(aH8G, bK8G);
            } else {
                aH8G.wxVkey = 2;
                var xM8G = _n('text');
                _rz(z, xM8G, 'class', 29, e, s, gg);
                var oN8G = _oz(z, 30, e, s, gg);
                _(xM8G, oN8G);
                _(aH8G, xM8G);
                var fO8G = _n('text');
                _rz(z, fO8G, 'class', 31, e, s, gg);
                var cP8G = _oz(z, 32, e, s, gg);
                _(fO8G, cP8G);
                _(aH8G, fO8G);
            }
            aH8G.wxXCkey = 1;
            _(o87G, lG8G);
            var o07G = _v();
            _(o87G, o07G);
            if (_oz(z, 33, e, s, gg)) {
                o07G.wxVkey = 1;
                var hQ8G = _n('v');
                _rz(z, hQ8G, 'class', 34, e, s, gg);
                var oR8G = _n('text');
                _rz(z, oR8G, 'class', 35, e, s, gg);
                var cS8G = _oz(z, 36, e, s, gg);
                _(oR8G, cS8G);
                _(hQ8G, oR8G);
                var oT8G = _n('text');
                _rz(z, oT8G, 'class', 37, e, s, gg);
                var lU8G = _oz(z, 38, e, s, gg);
                _(oT8G, lU8G);
                _(hQ8G, oT8G);
                _(o07G, hQ8G);
            }
            var fA8G = _v();
            _(o87G, fA8G);
            if (_oz(z, 39, e, s, gg)) {
                fA8G.wxVkey = 1;
                var aV8G = _n('v');
                _rz(z, aV8G, 'class', 40, e, s, gg);
                var tW8G = _n('text');
                _rz(z, tW8G, 'class', 41, e, s, gg);
                var eX8G = _oz(z, 42, e, s, gg);
                _(tW8G, eX8G);
                _(aV8G, tW8G);
                var bY8G = _n('text');
                _rz(z, bY8G, 'class', 43, e, s, gg);
                var oZ8G = _v();
                _(bY8G, oZ8G);
                if (_oz(z, 44, e, s, gg)) {
                    oZ8G.wxVkey = 1;
                    var x18G = _oz(z, 45, e, s, gg);
                    _(oZ8G, x18G);
                } else {
                    oZ8G.wxVkey = 2;
                    var o28G = _oz(z, 46, e, s, gg);
                    _(oZ8G, o28G);
                }
                oZ8G.wxXCkey = 1;
                _(aV8G, bY8G);
                _(fA8G, aV8G);
            }
            var f38G = _n('v');
            _rz(z, f38G, 'class', 47, e, s, gg);
            var c48G = _n('text');
            _rz(z, c48G, 'class', 48, e, s, gg);
            var h58G = _oz(z, 49, e, s, gg);
            _(c48G, h58G);
            _(f38G, c48G);
            var o68G = _n('text');
            _rz(z, o68G, 'class', 50, e, s, gg);
            var c78G = _oz(z, 51, e, s, gg);
            _(o68G, c78G);
            _(f38G, o68G);
            _(o87G, f38G);
            x97G.wxXCkey = 1;
            o07G.wxXCkey = 1;
            fA8G.wxXCkey = 1;
            _(cX7G, o87G);
            hY7G.wxXCkey = 1;
            _(fW7G, cX7G);
            _(r, fW7G);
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
                g = '$gwx8_XC_77';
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
    $gwx8_XC_77();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/ck.wxml'] = [$gwx8_XC_77, './packageCenter/$/ck.wxml'];
} else {
    __wxAppCode__['packageCenter/$/ck.wxml'] = $gwx8_XC_77('./packageCenter/$/ck.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/ck.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'vu{padding:',
            [0, 48],
            ' 0 ',
            [0, 32],
            '!important}\n.',
            [1],
            'vu .',
            [1],
            'vv{align-items:center;background:#fff;display:flex;flex-direction:column}\n.',
            [1],
            'vu .',
            [1],
            'vw{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 34],
            '}\n.',
            [1],
            'vu .',
            [1],
            'vx{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'vu .',
            [1],
            'dh{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin-top:',
            [0, 32],
            ';padding:',
            [0, 32],
            ';width:',
            [0, 516],
            '}\n.',
            [1],
            'vu .',
            [1],
            'dh .',
            [1],
            'vy{align-items:center;display:flex;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'vu .',
            [1],
            'dh .',
            [1],
            'vy:first-child{margin-top:0}\n.',
            [1],
            'vu .',
            [1],
            'dh .',
            [1],
            'vy wx-text{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';text-align:left}\n.',
            [1],
            'vu .',
            [1],
            'dh .',
            [1],
            'vy .',
            [1],
            'dl{width:',
            [0, 160],
            '}\n.',
            [1],
            'vu .',
            [1],
            'dh .',
            [1],
            'vy .',
            [1],
            'ka{color:#151516;font-weight:700}\n.',
            [1],
            'vu .',
            [1],
            'dh .',
            [1],
            'vy .',
            [1],
            'vz{color:#ff6722}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/$/ck.wxss:1:468)',
        {
            path: './packageCenter/$/ck.wxss'
        }
    );
}
