$gwx4_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_11 || [];
        function gz$gwx4_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [[7], [3, 'hasFollow']],
                            [
                                [2, '?:'],
                                [
                                    [2, '&&'],
                                    [[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']],
                                    [[7], [3, 'useIsSubscribe']]
                                ],
                                [
                                    [2, '==='],
                                    [[7], [3, 'lockSubStatusVal']],
                                    [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                                ],
                                [1, true]
                            ]
                        ]
                    ],
                    [[7], [3, 'loadFinish']]
                ]);
                Z([3, 'kE']);
                Z([a, [3, '__'], [[7], [3, 'position']]]);
                Z([[7], [3, 'canReceiveSubscribeCoupon']]);
                Z([3, 'ag']);
                Z([[6], [[6], [[7], [3, 'imgMap']], [[7], [3, 'position']]], [1, 'redpacket']]);
                Z([3, 'ak']);
                Z([[7], [3, 'canReceiveGrowthValue']]);
                Z(z[4]);
                Z([[6], [[6], [[7], [3, 'imgMap']], [[7], [3, 'position']]], [1, 'czz']]);
                Z([3, 'al']);
                Z([[7], [3, 'canReceiveMallPoint']]);
                Z(z[4]);
                Z([[6], [[6], [[7], [3, 'imgMap']], [[7], [3, 'position']]], [1, 'jf']]);
                Z([3, 'aj']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [[7], [3, 'visible']],
                                [
                                    [2, '!'],
                                    [[7], [3, 'subscribeChange']]
                                ]
                            ],
                            [[7], [3, 'hasSubscribed']]
                        ],
                        [
                            [2, '!=='],
                            [[7], [3, 'lockSubStatusVal']],
                            [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                        ]
                    ],
                    [[7], [3, 'cloudStorageShowToast']]
                ]);
                Z([
                    a,
                    [3, 'ag '],
                    [
                        [2, '?:'],
                        [[7], [3, 'shortSubscribeTip']],
                        [1, ''],
                        [1, 'ah']
                    ]
                ]);
                Z([
                    [6],
                    [[6], [[7], [3, 'imgMap']], [[7], [3, 'position']]],
                    [
                        [2, '?:'],
                        [[7], [3, 'shortSubscribeTip']],
                        [1, 'shortSubscribe'],
                        [1, 'subscribe']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'shortSubscribeTip']],
                    [1, 'ai'],
                    [1, 'ah']
                ]);
                Z([3, 'kG']);
                Z([3, 'am']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_11 = true;
        var x = ['./activityAsy/a/f.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_11_1();
            var oTJ = _v();
            _(r, oTJ);
            if (_oz(z, 0, e, s, gg)) {
                oTJ.wxVkey = 1;
                var cUJ = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
                var oVJ = _v();
                _(cUJ, oVJ);
                if (_oz(z, 3, e, s, gg)) {
                    oVJ.wxVkey = 1;
                    var lWJ = _n('v');
                    _rz(z, lWJ, 'class', 4, e, s, gg);
                    var aXJ = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                    _(lWJ, aXJ);
                    _(oVJ, lWJ);
                } else if (_oz(z, 7, e, s, gg)) {
                    oVJ.wxVkey = 2;
                    var tYJ = _n('v');
                    _rz(z, tYJ, 'class', 8, e, s, gg);
                    var eZJ = _mz(z, 'a', ['src', 9, 'vClass', 1], [], e, s, gg);
                    _(tYJ, eZJ);
                    _(oVJ, tYJ);
                } else if (_oz(z, 11, e, s, gg)) {
                    oVJ.wxVkey = 3;
                    var b1J = _n('v');
                    _rz(z, b1J, 'class', 12, e, s, gg);
                    var o2J = _mz(z, 'a', ['src', 13, 'vClass', 1], [], e, s, gg);
                    _(b1J, o2J);
                    _(oVJ, b1J);
                } else if (_oz(z, 15, e, s, gg)) {
                    oVJ.wxVkey = 4;
                    var x3J = _n('v');
                    _rz(z, x3J, 'class', 16, e, s, gg);
                    var o4J = _mz(z, 'a', ['src', 17, 'vClass', 1], [], e, s, gg);
                    _(x3J, o4J);
                    var f5J = _n('e');
                    _rz(z, f5J, 'bind:onImpr', 19, e, s, gg);
                    _(x3J, f5J);
                    _(oVJ, x3J);
                } else {
                    oVJ.wxVkey = 5;
                    var c6J = _n('v');
                    _rz(z, c6J, 'class', 20, e, s, gg);
                    _(oVJ, c6J);
                }
                oVJ.wxXCkey = 1;
                oVJ.wxXCkey = 3;
                oVJ.wxXCkey = 3;
                oVJ.wxXCkey = 3;
                oVJ.wxXCkey = 3;
                _(oTJ, cUJ);
            }
            oTJ.wxXCkey = 1;
            oTJ.wxXCkey = 3;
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
                g = '$gwx4_XC_11';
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
    $gwx4_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/f.wxml'] = [$gwx4_XC_11, './activityAsy/a/f.wxml'];
} else {
    __wxAppCode__['activityAsy/a/f.wxml'] = $gwx4_XC_11('./activityAsy/a/f.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/f.wxss'] = setCssToHead(
        [
            '.',
            [1],
            '__bottom .',
            [1],
            'ag{position:absolute;right:0;top:',
            [0, 58],
            ';z-index:110}\n.',
            [1],
            '__left .',
            [1],
            'ag{font-size:0;left:0;padding-right:',
            [0, 4],
            ';position:absolute;right:auto;top:50%;transform:translate(-100%,-50%)}\n.',
            [1],
            '__left .',
            [1],
            'ag .',
            [1],
            'ah{height:',
            [0, 50],
            ';width:',
            [0, 376],
            '}\n.',
            [1],
            '__left .',
            [1],
            'ag .',
            [1],
            'ai{height:',
            [0, 40],
            ';width:',
            [0, 168],
            '}\n.',
            [1],
            '__left .',
            [1],
            'ag .',
            [1],
            'aj,.',
            [1],
            '__left .',
            [1],
            'ag .',
            [1],
            'ak{height:',
            [0, 44],
            ';width:',
            [0, 124],
            '}\n.',
            [1],
            '__left .',
            [1],
            'ag .',
            [1],
            'al{height:',
            [0, 44],
            ';width:',
            [0, 148],
            '}\n.',
            [1],
            '__top .',
            [1],
            'ag{font-size:0;left:50%;padding-bottom:',
            [0, 8],
            ';position:absolute;top:0;transform:translate(-50%,-100%)}\n.',
            [1],
            '__top .',
            [1],
            'ag.',
            [1],
            'ah{bottom:',
            [0, 52],
            ';left:auto;right:0;top:auto;transform:none}\n.',
            [1],
            '__top .',
            [1],
            'ag .',
            [1],
            'ai{height:',
            [0, 46],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            '__top .',
            [1],
            'ag .',
            [1],
            'ah{height:',
            [0, 56],
            ';width:',
            [0, 370],
            '}\n.',
            [1],
            '__top .',
            [1],
            'ag .',
            [1],
            'aj,.',
            [1],
            '__top .',
            [1],
            'ag .',
            [1],
            'ak{height:',
            [0, 50],
            ';width:',
            [0, 118],
            '}\n.',
            [1],
            '__top .',
            [1],
            'ag .',
            [1],
            'al{height:',
            [0, 50],
            ';width:',
            [0, 142],
            '}\n.',
            [1],
            'ah{height:',
            [0, 56],
            ';width:',
            [0, 370],
            '}\n.',
            [1],
            'ai{height:',
            [0, 46],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            'aj,.',
            [1],
            'ak{width:',
            [0, 144],
            '}\n.',
            [1],
            'aj,.',
            [1],
            'ak,.',
            [1],
            'al{height:',
            [0, 56],
            '}\n.',
            [1],
            'al{width:',
            [0, 170],
            '}\n.',
            [1],
            'am{background:#fa5151;border:',
            [0, 2],
            ' solid #fff;border-radius:',
            [0, 20],
            ';height:',
            [0, 20],
            ';position:absolute;right:',
            [0, -8],
            ';top:',
            [0, -8],
            ';width:',
            [0, 20],
            '}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/f.wxss'
        }
    );
}
