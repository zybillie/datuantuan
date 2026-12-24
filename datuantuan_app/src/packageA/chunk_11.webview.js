$gwx6_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
        function gz$gwx6_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '']);
                Z([3, 'b0z']);
                Z([3, 'bindCreateVideoTap']);
                Z([3, 'camera']);
                Z([3, 'b00']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/22a9.png.slim.png']);
                Z(z[3]);
                Z([3, 'album']);
                Z([3, 'b01']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/2941.png.slim.png']);
                Z([
                    a,
                    [3, 'b02 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'videoList']], [3, 'length']],
                        [1, ''],
                        [1, 'a9p']
                    ]
                ]);
                Z([3, 'b04']);
                Z([3, ' 我的视频 ']);
                Z([[6], [[7], [3, 'videoList']], [3, 'length']]);
                Z([3, 'b05']);
                Z([3, 'loadVideoList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'videoList']]);
                Z([3, 'index']);
                Z([3, 'openVideo']);
                Z([3, 'iw']);
                Z([[7], [3, 'item']]);
                Z([3, 'b08']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'videoCover']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'auditStatus']],
                    [[6], [[7], [3, 'AUDIT_STATUS']], [3, 'pass']]
                ]);
                Z([3, 'b09']);
                Z(z[28]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/1d46.png.slim.png']);
                Z([[6], [[7], [3, 'item']], [3, 'durationDisplay']]);
                Z([3, 'b0_']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'durationDisplay']]]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'auditStatus']],
                        [[6], [[7], [3, 'AUDIT_STATUS']], [3, 'pending']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'auditStatus']],
                        [[6], [[7], [3, 'AUDIT_STATUS']], [3, 'refuse']]
                    ]
                ]);
                Z([3, 'b06']);
                Z([3, 'b07']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'auditStatus']],
                        [[6], [[7], [3, 'AUDIT_STATUS']], [3, 'refuse']]
                    ],
                    [1, 'padding: 20rpx'],
                    [1, '']
                ]);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'auditStatus']],
                            [[6], [[7], [3, 'AUDIT_STATUS']], [3, 'pending']]
                        ],
                        [1, '审核中'],
                        [
                            [2, '?:'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'auditStatus']],
                                [[6], [[7], [3, 'AUDIT_STATUS']], [3, 'refuse']]
                            ],
                            [1, '审核失败'],
                            [1, '']
                        ]
                    ],
                    [3, ' ']
                ]);
                Z([3, 'b0-']);
                Z([3, 'h-']);
                Z([3, 'b1a']);
                Z([a, z[41][1], [[6], [[7], [3, 'item']], [3, 'contentDesc']], z[41][1]]);
                Z([3, 'b1b']);
                Z([[6], [[7], [3, 'item']], [3, 'formatVideoPv']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'formatVideoPv']], [3, '人观看']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'formatVideoPv']],
                    [[6], [[7], [3, 'item']], [3, 'formatThumbUpCount']]
                ]);
                Z([3, 'b1c']);
                Z([[6], [[7], [3, 'item']], [3, 'formatThumbUpCount']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'formatThumbUpCount']], [3, '人点赞']]);
                Z([3, 'b1d']);
                Z([3, 'b1e']);
                Z([3, 'b1h']);
                Z([3, 'handleDelete']);
                Z([3, 'b1i']);
                Z([[7], [3, 'index']]);
                Z([3, ' 删除 ']);
                Z([3, 'handleEdit']);
                Z([3, 'b1j']);
                Z(z[58]);
                Z([3, ' 编辑 ']);
                Z([[7], [3, 'loadingFinish']]);
                Z([3, 'tt']);
                Z([3, 'bl4']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/8825.png.slim.png']);
                Z([3, 'qu']);
                Z([3, '暂无视频作品']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_3 = true;
        var x = ['./packageA/pages/createVideo/createVideo.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_3_1();
            var tO8 = _n('r');
            _rz(z, tO8, 'style', 0, e, s, gg);
            var eP8 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tO8, eP8);
            var bQ8 = _n('v');
            _rz(z, bQ8, 'class', 2, e, s, gg);
            var oR8 = _mz(z, 'g', ['bindtap', 3, 'data-type', 1, 'externalClass', 2, 'src', 3], [], e, s, gg);
            _(bQ8, oR8);
            var xS8 = _mz(z, 'g', ['bindtap', 7, 'data-type', 1, 'externalClass', 2, 'src', 3], [], e, s, gg);
            _(bQ8, xS8);
            _(tO8, bQ8);
            var oT8 = _n('v');
            _rz(z, oT8, 'class', 11, e, s, gg);
            var cV8 = _n('v');
            _rz(z, cV8, 'class', 12, e, s, gg);
            var hW8 = _oz(z, 13, e, s, gg);
            _(cV8, hW8);
            _(oT8, cV8);
            var fU8 = _v();
            _(oT8, fU8);
            if (_oz(z, 14, e, s, gg)) {
                fU8.wxVkey = 1;
                var oX8 = _n('v');
                _rz(z, oX8, 'class', 15, e, s, gg);
                var cY8 = _mz(z, 's', ['reload', -1, 'bind:loadMore', 16, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var oZ8 = _v();
                _(cY8, oZ8);
                var l18 = function (t38, a28, e48, gg) {
                    var o68 = _mz(z, 'v', ['bind:tap', 24, 'class', 1, 'data-item', 2], [], t38, a28, gg);
                    var c08 = _mz(z, 'g', ['externalClass', 27, 'mode', 1, 'src', 2], [], t38, a28, gg);
                    _(o68, c08);
                    var x78 = _v();
                    _(o68, x78);
                    if (_oz(z, 30, t38, a28, gg)) {
                        x78.wxVkey = 1;
                        var hA9 = _mz(z, 'g', ['externalClass', 31, 'mode', 1, 'src', 2], [], t38, a28, gg);
                        _(x78, hA9);
                    }
                    var o88 = _v();
                    _(o68, o88);
                    if (_oz(z, 34, t38, a28, gg)) {
                        o88.wxVkey = 1;
                        var oB9 = _n('v');
                        _rz(z, oB9, 'class', 35, t38, a28, gg);
                        var cC9 = _oz(z, 36, t38, a28, gg);
                        _(oB9, cC9);
                        _(o88, oB9);
                    }
                    var f98 = _v();
                    _(o68, f98);
                    if (_oz(z, 37, t38, a28, gg)) {
                        f98.wxVkey = 1;
                        var oD9 = _n('v');
                        _rz(z, oD9, 'class', 38, t38, a28, gg);
                        var lE9 = _mz(z, 'v', ['class', 39, 'style', 1], [], t38, a28, gg);
                        var aF9 = _oz(z, 41, t38, a28, gg);
                        _(lE9, aF9);
                        _(oD9, lE9);
                        _(f98, oD9);
                    }
                    var tG9 = _n('v');
                    _rz(z, tG9, 'class', 42, t38, a28, gg);
                    var eH9 = _n('v');
                    _rz(z, eH9, 'class', 43, t38, a28, gg);
                    var bI9 = _n('v');
                    _rz(z, bI9, 'class', 44, t38, a28, gg);
                    var oJ9 = _oz(z, 45, t38, a28, gg);
                    _(bI9, oJ9);
                    _(eH9, bI9);
                    var xK9 = _n('v');
                    _rz(z, xK9, 'class', 46, t38, a28, gg);
                    var oL9 = _v();
                    _(xK9, oL9);
                    if (_oz(z, 47, t38, a28, gg)) {
                        oL9.wxVkey = 1;
                        var hO9 = _n('v');
                        var oP9 = _oz(z, 48, t38, a28, gg);
                        _(hO9, oP9);
                        _(oL9, hO9);
                    }
                    var fM9 = _v();
                    _(xK9, fM9);
                    if (_oz(z, 49, t38, a28, gg)) {
                        fM9.wxVkey = 1;
                        var cQ9 = _n('v');
                        _rz(z, cQ9, 'class', 50, t38, a28, gg);
                        _(fM9, cQ9);
                    }
                    var cN9 = _v();
                    _(xK9, cN9);
                    if (_oz(z, 51, t38, a28, gg)) {
                        cN9.wxVkey = 1;
                        var oR9 = _n('v');
                        var lS9 = _oz(z, 52, t38, a28, gg);
                        _(oR9, lS9);
                        _(cN9, oR9);
                    }
                    oL9.wxXCkey = 1;
                    fM9.wxXCkey = 1;
                    cN9.wxXCkey = 1;
                    _(eH9, xK9);
                    _(tG9, eH9);
                    var aT9 = _n('v');
                    _rz(z, aT9, 'class', 53, t38, a28, gg);
                    var tU9 = _n('v');
                    _rz(z, tU9, 'class', 54, t38, a28, gg);
                    _(aT9, tU9);
                    var eV9 = _n('v');
                    _rz(z, eV9, 'class', 55, t38, a28, gg);
                    var bW9 = _mz(z, 'v', ['catch:tap', 56, 'class', 1, 'data-idx', 2], [], t38, a28, gg);
                    var oX9 = _oz(z, 59, t38, a28, gg);
                    _(bW9, oX9);
                    _(eV9, bW9);
                    var xY9 = _mz(z, 'v', ['catch:tap', 60, 'class', 1, 'data-idx', 2], [], t38, a28, gg);
                    var oZ9 = _oz(z, 63, t38, a28, gg);
                    _(xY9, oZ9);
                    _(eV9, xY9);
                    _(aT9, eV9);
                    _(tG9, aT9);
                    _(o68, tG9);
                    x78.wxXCkey = 1;
                    x78.wxXCkey = 3;
                    o88.wxXCkey = 1;
                    f98.wxXCkey = 1;
                    _(e48, o68);
                    return e48;
                };
                oZ8.wxXCkey = 4;
                _2z(z, 22, l18, e, s, gg, oZ8, 'item', 'index', 'index');
                _(oX8, cY8);
                _(fU8, oX8);
            } else if (_oz(z, 64, e, s, gg)) {
                fU8.wxVkey = 2;
                var f19 = _n('v');
                _rz(z, f19, 'class', 65, e, s, gg);
                var c29 = _mz(z, 'g', ['externalClass', 66, 'src', 1], [], e, s, gg);
                _(f19, c29);
                var h39 = _n('v');
                _rz(z, h39, 'class', 68, e, s, gg);
                var o49 = _oz(z, 69, e, s, gg);
                _(h39, o49);
                _(f19, h39);
                _(fU8, f19);
            }
            fU8.wxXCkey = 1;
            fU8.wxXCkey = 3;
            fU8.wxXCkey = 3;
            _(tO8, oT8);
            var c59 = _n('an');
            _rz(z, c59, 'id', 70, e, s, gg);
            _(tO8, c59);
            _(r, tO8);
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
                g = '$gwx6_XC_3';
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
    $gwx6_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/createVideo/createVideo.wxml'] = [$gwx6_XC_3, './packageA/pages/createVideo/createVideo.wxml'];
} else {
    __wxAppCode__['packageA/pages/createVideo/createVideo.wxml'] = $gwx6_XC_3('./packageA/pages/createVideo/createVideo.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/pages/createVideo/createVideo.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b0z{background-color:#fff;display:flex;flex-direction:row;justify-content:space-between;padding:',
            [0, 40],
            ' ',
            [0, 24],
            ' ',
            [0, 48],
            ';width:100%}\n.',
            [1],
            'b0z .',
            [1],
            'b00,.',
            [1],
            'b0z .',
            [1],
            'b01{height:',
            [0, 230],
            ';width:',
            [0, 340],
            '}\n.',
            [1],
            'b02{background-image:linear-gradient(180deg,#fff,#f0f0f0 13%);display:flex;flex-direction:column}\n.',
            [1],
            'b02.',
            [1],
            'a9p{background-image:linear-gradient(180deg,#fff,#f0f0f0 40%)}\n.',
            [1],
            'b02 .',
            [1],
            'b04{color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 30],
            ';padding:0 ',
            [0, 24],
            ' ',
            [0, 8],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05{padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw{background:#fff;border-radius:',
            [0, 12],
            ';display:flex;height:',
            [0, 226],
            ';margin-top:',
            [0, 16],
            ';padding:',
            [0, 16],
            ';position:relative;width:',
            [0, 702],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b06{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6660.png");background-repeat:no-repeat;background-size:contain;border-radius:',
            [0, 8],
            ';height:',
            [0, 194],
            ';position:absolute;top:',
            [0, 16],
            ';width:',
            [0, 194],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b06,.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b06 .',
            [1],
            'b07{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b06 .',
            [1],
            'b07{border-radius:',
            [0, 50],
            ';color:#fff;font-size:',
            [0, 24],
            ';font-weight:400;height:',
            [0, 100],
            ';text-align:center;width:',
            [0, 100],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b08{flex-shrink:0;margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b08,.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b09{border-radius:',
            [0, 8],
            ';height:',
            [0, 194],
            ';width:',
            [0, 194],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b09{position:absolute}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0_{bottom:',
            [0, 28],
            ';color:#fff;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 30],
            ';left:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';position:absolute;width:91px}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0-{align-items:stretch;display:flex;flex:1;flex-direction:column;justify-content:space-between}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1a{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 26],
            ';font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:normal;width:',
            [0, 460],
            ';word-break:break-all}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1b{align-items:center;color:#9c9c9c;display:flex;flex-direction:row;font-size:',
            [0, 24],
            ';font-weight:400;margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1b .',
            [1],
            'b1c{background:#f1f1f1;height:',
            [0, 24],
            ';margin:0 ',
            [0, 16],
            ';width:1px}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1d{display:flex;flex-direction:row;justify-content:space-between}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1d .',
            [1],
            'b1e{align-items:center;display:flex}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1d .',
            [1],
            'b1h{display:flex}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1d .',
            [1],
            'b1h .',
            [1],
            'b1i{line-height:',
            [0, 42],
            ';margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1d .',
            [1],
            'b1h .',
            [1],
            'b1i,.',
            [1],
            'b02 .',
            [1],
            'b05 .',
            [1],
            'iw .',
            [1],
            'b0- .',
            [1],
            'b1d .',
            [1],
            'b1h .',
            [1],
            'b1j{border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';box-sizing:border-box;color:#58595b;font-size:',
            [0, 26],
            ';font-weight:400;height:',
            [0, 42],
            ';text-align:center;width:',
            [0, 76],
            '}\n.',
            [1],
            'tt{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.',
            [1],
            'tt .',
            [1],
            'bl4{height:',
            [0, 260],
            ';margin-top:',
            [0, 180],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'tt .',
            [1],
            'qu{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 24],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageA/pages/createVideo/createVideo.wxss'
        }
    );
}
