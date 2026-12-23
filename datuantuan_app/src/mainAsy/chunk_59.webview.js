$gwx3_XC_57 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_57 || [];
        function gz$gwx3_XC_57_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[6], [[7], [3, 'subscribeInfo']], [3, 'guideContent']]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasSubscribed']]
                    ],
                    [
                        [2, '&&'],
                        [[7], [3, 'showBar']],
                        [[7], [3, 'showBarLimited']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'publicNumber']], [3, 'action']],
                                [[6], [[7], [3, 'ACTION']], [3, 'BAR']]
                            ],
                            [[7], [3, 'showBar']]
                        ],
                        [[7], [3, 'showBarLimited']]
                    ],
                    [[7], [3, 'isBrandHeader']]
                ]);
                Z([3, 'external-class']);
                Z([3, 'subscribe']);
                Z([3, 'baz  public-bg']);
                Z([3, 'ba0']);
                Z([a, [[6], [[7], [3, 'subscribeInfo']], [3, 'guideContent']]]);
                Z([3, 'ba1 button-class']);
                Z([3, 'vi']);
                Z([
                    a,
                    [
                        [12],
                        [[6], [[7], [3, 'text']], [3, 'displayText']],
                        [[5], [[5], [[5], [[5], [[6], [[7], [3, 'subscribeInfo']], [3, 'action']]], [[7], [3, 'ACTION_TYPE']]], [1, null]], [[7], [3, 'isSubscribed']]]
                    ]
                ]);
                Z([3, 'vj']);
                Z([3, 'handleClose']);
                Z([3, 'ba2']);
                Z([3, '7854239']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'publicNumber']], [3, 'action']],
                            [[6], [[7], [3, 'ACTION']], [3, 'BAR']]
                        ],
                        [[7], [3, 'showBar']]
                    ],
                    [[7], [3, 'showBarLimited']]
                ]);
                Z(z[3]);
                Z(z[4]);
                Z([3, 'acd container-class']);
                Z([[7], [3, 'guideContainerStyle']]);
                Z([3, 'ba0 text-class']);
                Z([a, z[7][1]]);
                Z(z[8]);
                Z(z[9]);
                Z([a, z[10][1]]);
                Z(z[11]);
                Z(z[12]);
                Z([3, 'ba2 delete-class']);
                Z(z[14]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'publicNumber']], [3, 'action']],
                        [[6], [[7], [3, 'ACTION']], [3, 'DIALOG']]
                    ],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [[7], [3, 'hasSubscribed']],
                            [
                                [2, '?:'],
                                [[7], [3, 'locationSubscribeMessage']],
                                [
                                    [2, '==='],
                                    [[7], [3, 'lockSubStatusVal']],
                                    [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                                ],
                                [1, true]
                            ]
                        ]
                    ]
                ]);
                Z([1, false]);
                Z([3, 'move']);
                Z([
                    a,
                    [3, 'ba3 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'newStyle']],
                        [1, 'bax'],
                        [1, '']
                    ]
                ]);
                Z([3, 'close']);
                Z([3, 'bq']);
                Z([[7], [3, 'newStyle']]);
                Z(z[9]);
                Z(z[4]);
                Z([3, 'bay']);
                Z([3, 'aw2']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'subscribeInfo']], [3, 'mockDialog']],
                    [1, 'margin-bottom:40rpx;'],
                    [1, '']
                ]);
                Z([3, 'ba4']);
                Z([a, [[6], [[7], [3, 'subscribeInfo']], [3, 'guideTitle']]]);
                Z([
                    a,
                    [3, 'gr '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'subscribeInfo']], [3, 'mockDialog']],
                        [1, 'dn'],
                        [1, '']
                    ]
                ]);
                Z([a, z[7][1]]);
                Z([[6], [[7], [3, 'subscribeInfo']], [3, 'mockDialog']]);
                Z([3, 'alu']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'captainInfo']], [3, 'avatar']]);
                Z([3, 'j']);
                Z([a, [3, ' '], [[12], [[6], [[7], [3, 'formate']], [3, 'ellipsisStr']], [[5], [[5], [[6], [[7], [3, 'captainInfo']], [3, 'nickName']]], [1, 10]]], [3, ' ']]);
                Z([3, 'ha']);
                Z(z[4]);
                Z([3, 'lf']);
                Z([3, 'dialog']);
                Z(z[9]);
                Z([
                    a,
                    z[50][1],
                    [
                        [12],
                        [[6], [[7], [3, 'text']], [3, 'displayText']],
                        [[5], [[5], [[5], [[6], [[7], [3, 'subscribeInfo']], [3, 'action']]], [[7], [3, 'ACTION_TYPE']]], [1, 1]]
                    ],
                    z[50][1]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showData']],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'publicNumber']], [3, 'action']],
                            [[6], [[7], [3, 'ACTION']], [3, 'BAR']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'publicNumber']], [3, 'pageName']],
                        [1, 'ktt_newpersonal']
                    ]
                ]);
                Z([3, 'ba5']);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[7], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
                Z([3, 'changeSubscribeGuide']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/4c7a']]]);
                Z([3, 'authRejectSubscribeGuide']);
                Z([[7], [3, 'showRejectGuide']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_57 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_57 = true;
        var x = ['./mainAsy/a/ci.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_57_1();
            var fKHB = _v();
            _(r, fKHB);
            if (_oz(z, 0, e, s, gg)) {
                fKHB.wxVkey = 1;
                var cLHB = _v();
                _(fKHB, cLHB);
                if (_oz(z, 1, e, s, gg)) {
                    cLHB.wxVkey = 1;
                    var cOHB = _n('slot');
                    _(cLHB, cOHB);
                }
                var hMHB = _v();
                _(fKHB, hMHB);
                if (_oz(z, 2, e, s, gg)) {
                    hMHB.wxVkey = 1;
                    var oPHB = _n('v');
                    _rz(z, oPHB, 'class', 3, e, s, gg);
                    var lQHB = _mz(z, 'v', ['bind:tap', 4, 'class', 1], [], e, s, gg);
                    var aRHB = _n('v');
                    _rz(z, aRHB, 'class', 6, e, s, gg);
                    var tSHB = _oz(z, 7, e, s, gg);
                    _(aRHB, tSHB);
                    _(lQHB, aRHB);
                    var eTHB = _n('v');
                    _rz(z, eTHB, 'class', 8, e, s, gg);
                    var bUHB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 9], [], e, s, gg);
                    var oVHB = _oz(z, 10, e, s, gg);
                    _(bUHB, oVHB);
                    _(eTHB, bUHB);
                    _(lQHB, eTHB);
                    var xWHB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 11], [], e, s, gg);
                    var oXHB = _mz(z, 'v', ['catchtap', 12, 'class', 1, 'data-log', 2], [], e, s, gg);
                    _(xWHB, oXHB);
                    _(lQHB, xWHB);
                    _(oPHB, lQHB);
                    _(hMHB, oPHB);
                } else if (_oz(z, 15, e, s, gg)) {
                    hMHB.wxVkey = 2;
                    var fYHB = _n('v');
                    _rz(z, fYHB, 'class', 16, e, s, gg);
                    var cZHB = _mz(z, 'v', ['bind:tap', 17, 'class', 1, 'style', 2], [], e, s, gg);
                    var h1HB = _n('v');
                    _rz(z, h1HB, 'class', 20, e, s, gg);
                    var o2HB = _oz(z, 21, e, s, gg);
                    _(h1HB, o2HB);
                    _(cZHB, h1HB);
                    var c3HB = _n('v');
                    _rz(z, c3HB, 'class', 22, e, s, gg);
                    var o4HB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 23], [], e, s, gg);
                    var l5HB = _oz(z, 24, e, s, gg);
                    _(o4HB, l5HB);
                    _(c3HB, o4HB);
                    _(cZHB, c3HB);
                    var a6HB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 25], [], e, s, gg);
                    var t7HB = _mz(z, 'v', ['catchtap', 26, 'class', 1, 'data-log', 2], [], e, s, gg);
                    _(a6HB, t7HB);
                    _(cZHB, a6HB);
                    _(fYHB, cZHB);
                    _(hMHB, fYHB);
                }
                var oNHB = _v();
                _(fKHB, oNHB);
                if (_oz(z, 29, e, s, gg)) {
                    oNHB.wxVkey = 1;
                    var e8HB = _n('c');
                    _rz(z, e8HB, 'showClose', 30, e, s, gg);
                    var b9HB = _mz(z, 'v', ['catchtap', 31, 'class', 1], [], e, s, gg);
                    var xAIB = _mz(z, 'v', ['bindtap', 33, 'class', 1], [], e, s, gg);
                    _(b9HB, xAIB);
                    var o0HB = _v();
                    _(b9HB, o0HB);
                    if (_oz(z, 35, e, s, gg)) {
                        o0HB.wxVkey = 1;
                        var oBIB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 36], [], e, s, gg);
                        var fCIB = _mz(z, 'v', ['bindtap', 37, 'class', 1], [], e, s, gg);
                        _(oBIB, fCIB);
                        _(o0HB, oBIB);
                    } else {
                        o0HB.wxVkey = 2;
                        var cDIB = _mz(z, 'v', ['class', 39, 'style', 1], [], e, s, gg);
                        var oFIB = _n('v');
                        _rz(z, oFIB, 'class', 41, e, s, gg);
                        var cGIB = _oz(z, 42, e, s, gg);
                        _(oFIB, cGIB);
                        _(cDIB, oFIB);
                        var oHIB = _n('v');
                        _rz(z, oHIB, 'class', 43, e, s, gg);
                        var lIIB = _oz(z, 44, e, s, gg);
                        _(oHIB, lIIB);
                        _(cDIB, oHIB);
                        var hEIB = _v();
                        _(cDIB, hEIB);
                        if (_oz(z, 45, e, s, gg)) {
                            hEIB.wxVkey = 1;
                            var aJIB = _n('v');
                            _rz(z, aJIB, 'class', 46, e, s, gg);
                            var tKIB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 47, 'src', 1], [], e, s, gg);
                            _(aJIB, tKIB);
                            var eLIB = _n('v');
                            _rz(z, eLIB, 'class', 49, e, s, gg);
                            var bMIB = _oz(z, 50, e, s, gg);
                            _(eLIB, bMIB);
                            _(aJIB, eLIB);
                            _(hEIB, aJIB);
                        }
                        hEIB.wxXCkey = 1;
                        hEIB.wxXCkey = 3;
                        _(o0HB, cDIB);
                        var oNIB = _n('v');
                        _rz(z, oNIB, 'class', 51, e, s, gg);
                        var xOIB = _mz(z, 'v', ['bindtap', 52, 'class', 1, 'data-subscribe-type', 2], [], e, s, gg);
                        var oPIB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 55], [], e, s, gg);
                        var fQIB = _oz(z, 56, e, s, gg);
                        _(oPIB, fQIB);
                        _(xOIB, oPIB);
                        _(oNIB, xOIB);
                        _(o0HB, oNIB);
                    }
                    o0HB.wxXCkey = 1;
                    o0HB.wxXCkey = 3;
                    o0HB.wxXCkey = 3;
                    _(e8HB, b9HB);
                    _(oNHB, e8HB);
                }
                cLHB.wxXCkey = 1;
                hMHB.wxXCkey = 1;
                hMHB.wxXCkey = 3;
                hMHB.wxXCkey = 3;
                oNHB.wxXCkey = 1;
                oNHB.wxXCkey = 3;
            } else if (_oz(z, 57, e, s, gg)) {
                fKHB.wxVkey = 2;
                var cRIB = _n('ej');
                _rz(z, cRIB, 'subscribeBarClass', 58, e, s, gg);
                _(fKHB, cRIB);
            }
            var hSIB = _mz(z, 'bp', ['bind:onSubscribeChange', 59, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(r, hSIB);
            var oTIB = _mz(z, 'ek', ['bind:changeSubscribeGuide', 63, 'guideSrc', 1, 'id', 2, 'show', 3], [], e, s, gg);
            _(r, oTIB);
            fKHB.wxXCkey = 1;
            fKHB.wxXCkey = 3;
            fKHB.wxXCkey = 3;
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
                g = '$gwx3_XC_57';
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
    $gwx3_XC_57();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/ci.wxml'] = [$gwx3_XC_57, './mainAsy/a/ci.wxml'];
} else {
    __wxAppCode__['mainAsy/a/ci.wxml'] = $gwx3_XC_57('./mainAsy/a/ci.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/ci.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'baz{align-items:center;background:#fff;border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 80],
            ';margin:0 ',
            [0, 24],
            ';padding:0 ',
            [0, 4],
            ' 0 ',
            [0, 12],
            '}\n.',
            [1],
            'baz .',
            [1],
            'ba0{color:#151516;flex-grow:1;font-size:',
            [0, 26],
            ';overflow:hidden;padding-left:',
            [0, 12],
            ';text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'baz .',
            [1],
            'ba1{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-shrink:0;font-size:',
            [0, 24],
            ';font-weight:500;height:',
            [0, 44],
            ';justify-content:center;margin-left:',
            [0, 16],
            ';width:',
            [0, 96],
            '}\n.',
            [1],
            'baz .',
            [1],
            'ba2{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4388.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;background-size:',
            [0, 32],
            ' ',
            [0, 32],
            ';flex-shrink:0;height:',
            [0, 32],
            ';margin-left:',
            [0, 8],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'acd{align-items:center;background:#fff9e4;border-radius:',
            [0, 16],
            ';display:flex;height:',
            [0, 72],
            ';padding:0 ',
            [0, 4],
            ' 0 ',
            [0, 12],
            ';width:100%}\n.',
            [1],
            'acd .',
            [1],
            'ba0{color:#ff6722;flex-grow:1;font-size:',
            [0, 26],
            ';overflow:hidden;padding-left:',
            [0, 12],
            ';text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'acd .',
            [1],
            'ba1{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-shrink:0;font-size:',
            [0, 24],
            ';height:',
            [0, 44],
            ';justify-content:center;margin-left:',
            [0, 24],
            ';width:',
            [0, 88],
            '}\n.',
            [1],
            'acd .',
            [1],
            'ba2{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/daba.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;background-size:',
            [0, 26],
            ' ',
            [0, 26],
            ';flex-shrink:0;height:',
            [0, 72],
            ';width:',
            [0, 66],
            '}\n.',
            [1],
            'ba3{background:#fff;border-radius:',
            [0, 16],
            ';line-height:1;padding:',
            [0, 48],
            ' ',
            [0, 40],
            ' ',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'ba3 .',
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
            'ba3 .',
            [1],
            'aw2{color:#151516;margin:0 ',
            [0, 16],
            ' ',
            [0, 60],
            ';text-align:center}\n.',
            [1],
            'ba3 .',
            [1],
            'aw2 .',
            [1],
            'ba4{font-size:',
            [0, 34],
            ';font-weight:500}\n.',
            [1],
            'ba3 .',
            [1],
            'aw2 .',
            [1],
            'gr{font-size:',
            [0, 28],
            ';line-height:',
            [0, 30],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ba3 .',
            [1],
            'aw2 .',
            [1],
            'gr.',
            [1],
            'dn{color:#58595b}\n.',
            [1],
            'ba3 .',
            [1],
            'aw2 .',
            [1],
            'alu{align-items:center;display:flex;justify-content:center;margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'ba3 .',
            [1],
            'aw2 .',
            [1],
            'alu .',
            [1],
            'h{border-radius:2px;height:',
            [0, 48],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'ba3 .',
            [1],
            'aw2 .',
            [1],
            'alu .',
            [1],
            'j{color:#58595b;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'ba3 .',
            [1],
            'ha .',
            [1],
            'lf{align-items:center;background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center}\n.',
            [1],
            'bax{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7247.png.slim.png");background-size:',
            [0, 580],
            ' ',
            [0, 678],
            ';height:',
            [0, 678],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'bax,.',
            [1],
            'bax .',
            [1],
            'bay{background-repeat:no-repeat}\n.',
            [1],
            'bax .',
            [1],
            'bay{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/fb.gif");background-size:',
            [0, 480],
            ' ',
            [0, 89],
            ';bottom:',
            [0, 48],
            ';height:',
            [0, 89],
            ';left:',
            [0, 50],
            ';position:absolute;width:',
            [0, 480],
            '}\n.',
            [1],
            'ba5{border-radius:',
            [0, 16],
            ';width:',
            [0, 702],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/ci.wxss'
        }
    );
}
