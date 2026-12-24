$gwx4_XC_28 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_28 || [];
        function gz$gwx4_XC_28_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'top: 31%;  transform: translate(-50%, 0);']);
                Z(z[0]);
                Z([3, 'ax']);
                Z([3, 'az']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '=='],
                                [[7], [3, 'lwStatus']],
                                [1, 1]
                            ],
                            [
                                [2, '=='],
                                [[7], [3, 'times']],
                                [1, 0]
                            ]
                        ],
                        [1, '去下单获得抽奖机会'],
                        [[6], [[7], [3, 'lwShowStatus']], [[7], [3, 'lwStatus']]]
                    ]
                ]);
                Z([
                    a,
                    [3, 'z-index: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'pressUrlStatus']],
                        [1, 1],
                        [1, 0]
                    ]
                ]);
                Z([3, 'wx/4ef4']);
                Z([3, 'he']);
                Z([3, 'wx/deb8']);
                Z(z[9]);
                Z([3, 'hf']);
                Z([3, 'kY']);
                Z([3, 'a1']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'selfMock']],
                        [1, '奖品预览'],
                        [1, '我的奖品']
                    ]
                ]);
                Z([3, 'hg']);
                Z([3, '当前剩余 ']);
                Z([3, 'hh']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[7], [3, 'localTimes']],
                        [1, 0]
                    ]
                ]);
                Z([3, ' 次抽奖机会']);
                Z([3, 'hn']);
                Z([3, 'hm']);
                Z([3, 'boxItem']);
                Z([[7], [3, 'boxStatus']]);
                Z([3, 'index']);
                Z([3, 'ho']);
                Z([3, 'hp']);
                Z([3, 'wheel-boxs-container']);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isStart']],
                        [
                            [2, '+'],
                            [
                                [2, '-'],
                                [
                                    [2, '+'],
                                    [
                                        [2, '*'],
                                        [[6], [[7], [3, 'prizeTargetMap']], [[7], [3, 'index']]],
                                        [[7], [3, 'goodsInterval']]
                                    ],
                                    [
                                        [2, '*'],
                                        [
                                            [2, '*'],
                                            [[7], [3, 'goodsInterval']],
                                            [
                                                [2, '?:'],
                                                [
                                                    [2, '<'],
                                                    [[7], [3, 'prizeCount']],
                                                    [1, 3]
                                                ],
                                                [1, 3],
                                                [[7], [3, 'prizeCount']]
                                            ]
                                        ],
                                        [
                                            [2, '-'],
                                            [[7], [3, 'cycleCount']],
                                            [1, 2]
                                        ]
                                    ]
                                ]
                            ],
                            [1, 'rpx']
                        ],
                        [
                            [2, '+'],
                            [
                                [2, '*'],
                                [
                                    [2, '-'],
                                    [[7], [3, 'goodsInterval']]
                                ],
                                [
                                    [2, '+'],
                                    [[7], [3, 'index']],
                                    [1, 1]
                                ]
                            ],
                            [1, 'rpx']
                        ]
                    ],
                    [3, '; transition-property: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isStart']],
                        [1, 'all'],
                        [1, 'none']
                    ],
                    [3, '; transition-delay: '],
                    [
                        [2, '+'],
                        [
                            [2, '*'],
                            [
                                [2, '+'],
                                [[7], [3, 'index']],
                                [1, 1]
                            ],
                            [1, 150]
                        ],
                        [1, 'ms']
                    ],
                    [3, ';']
                ]);
                Z([[6], [[7], [3, 'prizeGoodsImgs']], [[7], [3, 'index']]]);
                Z([[7], [3, 'item']]);
                Z([3, 'fj']);
                Z([3, 'hl']);
                Z([
                    a,
                    [3, 'background: url('],
                    [
                        [2, '?:'],
                        [[7], [3, 'coverImg']],
                        [1, 'https://promotion.pddpic.com/promo/ktt/wx/e3d9.png.slim.png'],
                        [1, 'https://promotion.pddpic.com/promo/ktt/wx/29aa.png.slim.png']
                    ],
                    [3, '); background-size: cover']
                ]);
                Z([3, 'start-box']);
                Z([3, 'ln']);
                Z([3, 'hk']);
                Z([3, 'hi']);
                Z([3, '快来抽奖吧，专属大奖等你来拿～']);
                Z([3, 'bottom']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_28_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_28 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_28 = true;
        var x = ['./activityAsy/a/v.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_28_1();
            var oN4 = _mz(z, 'c', ['bind:close', 0, 'showClose', 1, 'styles', 1], [], e, s, gg);
            var cO4 = _mz(z, 'v', ['bind:tap', 3, 'class', 1], [], e, s, gg);
            _(oN4, cO4);
            var oP4 = _n('v');
            _rz(z, oP4, 'class', 5, e, s, gg);
            var lQ4 = _oz(z, 6, e, s, gg);
            _(oP4, lQ4);
            _(oN4, oP4);
            var aR4 = _mz(z, 'a', ['externalStyle', 7, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(oN4, aR4);
            var tS4 = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
            _(oN4, tS4);
            var eT4 = _n('v');
            _rz(z, eT4, 'class', 12, e, s, gg);
            var bU4 = _mz(z, 'v', ['bind:tap', 13, 'class', 1], [], e, s, gg);
            var oV4 = _oz(z, 15, e, s, gg);
            _(bU4, oV4);
            _(eT4, bU4);
            var xW4 = _n('v');
            _rz(z, xW4, 'class', 16, e, s, gg);
            var oX4 = _oz(z, 17, e, s, gg);
            _(xW4, oX4);
            var fY4 = _n('text');
            _rz(z, fY4, 'class', 18, e, s, gg);
            var cZ4 = _oz(z, 19, e, s, gg);
            _(fY4, cZ4);
            _(xW4, fY4);
            var h14 = _oz(z, 20, e, s, gg);
            _(xW4, h14);
            _(eT4, xW4);
            var o24 = _n('v');
            _rz(z, o24, 'class', 21, e, s, gg);
            var c34 = _n('v');
            _rz(z, c34, 'class', 22, e, s, gg);
            var o44 = _v();
            _(c34, o44);
            var l54 = function (t74, a64, e84, gg) {
                var o04 = _n('v');
                _rz(z, o04, 'class', 26, t74, a64, gg);
                var xA5 = _mz(z, 'v', ['class', 27, 'id', 1, 'style', 2], [], t74, a64, gg);
                var oB5 = _v();
                _(xA5, oB5);
                var fC5 = function (hE5, cD5, oF5, gg) {
                    var oH5 = _mz(z, 'a', ['src', 31, 'vClass', 1], [], hE5, cD5, gg);
                    _(oF5, oH5);
                    return oF5;
                };
                oB5.wxXCkey = 4;
                _2z(z, 30, fC5, t74, a64, gg, oB5, 'item', 'index', '');
                _(o04, xA5);
                _(e84, o04);
                return e84;
            };
            o44.wxXCkey = 4;
            _2z(z, 24, l54, e, s, gg, o44, 'boxItem', 'index', 'index');
            _(o24, c34);
            var lI5 = _mz(z, 'v', ['class', 33, 'style', 1], [], e, s, gg);
            _(o24, lI5);
            _(eT4, o24);
            var aJ5 = _n('v');
            _rz(z, aJ5, 'class', 35, e, s, gg);
            var tK5 = _mz(z, 'v', ['bind:tap', 36, 'class', 1], [], e, s, gg);
            _(aJ5, tK5);
            _(eT4, aJ5);
            var eL5 = _n('v');
            _rz(z, eL5, 'class', 38, e, s, gg);
            var bM5 = _oz(z, 39, e, s, gg);
            _(eL5, bM5);
            _(eT4, eL5);
            var oN5 = _n('slot');
            _rz(z, oN5, 'name', 40, e, s, gg);
            _(eT4, oN5);
            _(oN4, eT4);
            _(r, oN4);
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
                g = '$gwx4_XC_28';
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
    $gwx4_XC_28();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/v.wxml'] = [$gwx4_XC_28, './activityAsy/a/v.wxml'];
} else {
    __wxAppCode__['activityAsy/a/v.wxml'] = $gwx4_XC_28('./activityAsy/a/v.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/v.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'he{height:',
            [0, 766],
            ';width:',
            [0, 640],
            '}\n.',
            [1],
            'az,.',
            [1],
            'he{position:absolute}\n.',
            [1],
            'az{background:linear-gradient(180deg,#fffaf5,#ffe4bd);-webkit-background-clip:text;background-repeat:no-repeat;background-size:contain;color:transparent;font-size:',
            [0, 44],
            ';font-weight:700;height:',
            [0, 44],
            ';line-height:',
            [0, 44],
            ';text-align:center;top:',
            [0, -166],
            ';width:',
            [0, 528],
            ';width:100%}\n.',
            [1],
            'hf{height:',
            [0, 766],
            ';margin:auto;position:relative;width:',
            [0, 640],
            ';z-index:10}\n.',
            [1],
            'hf .',
            [1],
            'a1{align-items:center;border:',
            [0, 2],
            ' solid rgba(255,219,182,.5);border-radius:',
            [0, 8],
            ';color:#ffdbb6;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 46],
            ';justify-content:center;right:',
            [0, 24],
            ';top:',
            [0, -78],
            ';width:',
            [0, 128],
            ';z-index:1}\n.',
            [1],
            'hf .',
            [1],
            'a1,.',
            [1],
            'hf .',
            [1],
            'hg{position:absolute}\n.',
            [1],
            'hf .',
            [1],
            'hg{color:hsla(0,0%,100%,.8);font-size:',
            [0, 24],
            ';height:',
            [0, 54],
            ';line-height:',
            [0, 54],
            ';text-align:center;top:',
            [0, 6],
            ';width:',
            [0, 621],
            '}\n.',
            [1],
            'hf .',
            [1],
            'hg .',
            [1],
            'hh{color:#ffc601;font-size:',
            [0, 30],
            ';font-weight:500;height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'hf .',
            [1],
            'hi{bottom:',
            [0, 370],
            ';color:hsla(0,0%,100%,.6);font-size:',
            [0, 24],
            ';line-height:',
            [0, 46],
            ';text-align:center;width:',
            [0, 610],
            '}\n.',
            [1],
            'hf .',
            [1],
            'hi,.',
            [1],
            'hf .',
            [1],
            'hk{position:absolute}\n.',
            [1],
            'hf .',
            [1],
            'hk{bottom:0;height:',
            [0, 270],
            ';left:',
            [0, 204],
            ';width:',
            [0, 200],
            '}\n.',
            [1],
            'hf .',
            [1],
            'hl,.',
            [1],
            'hf .',
            [1],
            'hm{height:',
            [0, 180],
            ';position:absolute;width:',
            [0, 394],
            '}\n.',
            [1],
            'hf .',
            [1],
            'hm{align-items:flex-start;display:flex;flex-direction:row;justify-content:space-between;padding:',
            [0, 50],
            ' ',
            [0, 10],
            ' 0}\n.',
            [1],
            'hf .',
            [1],
            'hn{height:',
            [0, 180],
            ';margin-left:',
            [0, 108],
            ';overflow:hidden;position:absolute;top:',
            [0, 118],
            ';width:',
            [0, 394],
            '}\n.',
            [1],
            'hf .',
            [1],
            'hn .',
            [1],
            'ho{height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'hf .',
            [1],
            'hn .',
            [1],
            'ho .',
            [1],
            'hp{display:flex;flex-direction:column;position:relative;transition-duration:2.5s;transition-timing-function:ease-in-out}\n.',
            [1],
            'hf .',
            [1],
            'hn .',
            [1],
            'ho .',
            [1],
            'hp .',
            [1],
            'fj{height:',
            [0, 80],
            ';margin-bottom:',
            [0, 10],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'ax{background-image:url(https://promotion.pddpic.com/promo/ktt/wx/0ca9.png.slim.png);background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 48],
            ';top:',
            [0, -260],
            ';width:',
            [0, 48],
            '}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/v.wxss'
        }
    );
}
