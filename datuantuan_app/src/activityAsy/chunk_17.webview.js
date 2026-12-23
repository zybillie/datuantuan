$gwx4_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_9 || [];
        function gz$gwx4_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showSupplyLimitModal']]);
                Z([3, 'close']);
                Z([[7], [3, 'cntLimit']]);
                Z([[7], [3, 'supplyCnt']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hasLoadData']],
                    [[7], [3, 'hasLoadLimitData']]
                ]);
                Z(z[1]);
                Z([1, false]);
                Z([3, 'o']);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '-'],
                        [[7], [3, 'cursorSpacing']]
                    ],
                    [3, 'rpx;']
                ]);
                Z([[6], [[7], [3, 'bubbleList']], [3, 'length']]);
                Z([3, 'p']);
                Z([3, 'q']);
                Z([3, 'r']);
                Z([3, 'd4']);
                Z([[6], [[6], [[7], [3, 'bubbleList']], [[7], [3, 'bubbleIndex']]], [3, 'showCount']]);
                Z([a, [[6], [[6], [[7], [3, 'bubbleList']], [[7], [3, 'bubbleIndex']]], [3, 'count']], [3, '人']]);
                Z([3, '团长们']);
                Z([a, [3, '评价他“'], [[6], [[6], [[7], [3, 'bubbleList']], [[7], [3, 'bubbleIndex']]], [3, 'name']], [3, '”']]);
                Z([3, 's']);
                Z([3, 't']);
                Z([3, '申请成为']);
                Z([3, 'j']);
                Z([a, [[7], [3, 'captainName']]]);
                Z([3, '的帮卖团长']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'helpSellSill']],
                    [
                        [2, '||'],
                        [[7], [3, 'autoAuditEnable']],
                        [[7], [3, 'helpSellSillDesc']]
                    ]
                ]);
                Z([3, 'u']);
                Z([[7], [3, 'autoAuditEnable']]);
                Z([a, [3, '我希望'], [[7], [3, 'passRuleText']], [3, '：']]);
                Z([[7], [3, 'fansCntMin']]);
                Z([a, [3, '1.团成员人数需大于'], [[7], [3, 'fansCntMin']], z[15][2]]);
                Z([[7], [3, 'orderCntMin']]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'fansCntMin']],
                        [1, '2'],
                        [1, '1']
                    ],
                    [3, '.跟团次数需大于'],
                    [[7], [3, 'orderCntMin']],
                    [3, '次']
                ]);
                Z([a, [3, '我的帮卖门槛：'], [[7], [3, 'helpSellSillDesc']]]);
                Z([3, 'v']);
                Z([3, 'w']);
                Z([3, 'ky']);
                Z([3, 'adjustPosition']);
                Z([3, 'kx']);
                Z([3, 'y']);
                Z([1, 100]);
                Z([[7], [3, 'placeHolderText']]);
                Z([3, 'color:#9C9C9C']);
                Z([[7], [3, 'applyText']]);
                Z([3, 'x']);
                Z([a, [[6], [[7], [3, 'applyText']], [3, 'length']], [3, '/100']]);
                Z([3, 'z']);
                Z(z[1]);
                Z([3, 'btn _']);
                Z([3, '取消']);
                Z([3, 'confirm']);
                Z([
                    a,
                    [3, 'btn aa '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'applyText']]
                        ],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_9 = true;
        var x = ['./activityAsy/a/d.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_9_1();
            var oHI = _v();
            _(r, oHI);
            if (_oz(z, 0, e, s, gg)) {
                oHI.wxVkey = 1;
                var xII = _mz(z, 'd', ['bind:close', 1, 'cntLimitNum', 1, 'supplyCntNum', 2], [], e, s, gg);
                _(oHI, xII);
            } else if (_oz(z, 4, e, s, gg)) {
                oHI.wxVkey = 2;
                var oJI = _mz(z, 'c', ['bind:close', 5, 'showClose', 1], [], e, s, gg);
                var fKI = _mz(z, 'v', ['class', 7, 'style', 1], [], e, s, gg);
                var cLI = _v();
                _(fKI, cLI);
                if (_oz(z, 9, e, s, gg)) {
                    cLI.wxVkey = 1;
                    var hMI = _n('v');
                    _rz(z, hMI, 'class', 10, e, s, gg);
                    var oNI = _n('v');
                    _rz(z, oNI, 'class', 11, e, s, gg);
                    var cOI = _n('v');
                    _rz(z, cOI, 'class', 12, e, s, gg);
                    _(oNI, cOI);
                    var oPI = _n('v');
                    _rz(z, oPI, 'class', 13, e, s, gg);
                    var lQI = _v();
                    _(oPI, lQI);
                    if (_oz(z, 14, e, s, gg)) {
                        lQI.wxVkey = 1;
                        var aRI = _n('text');
                        var tSI = _oz(z, 15, e, s, gg);
                        _(aRI, tSI);
                        _(lQI, aRI);
                    } else {
                        lQI.wxVkey = 2;
                        var eTI = _n('text');
                        var bUI = _oz(z, 16, e, s, gg);
                        _(eTI, bUI);
                        _(lQI, eTI);
                    }
                    var oVI = _n('text');
                    var xWI = _oz(z, 17, e, s, gg);
                    _(oVI, xWI);
                    _(oPI, oVI);
                    lQI.wxXCkey = 1;
                    _(oNI, oPI);
                    _(hMI, oNI);
                    _(cLI, hMI);
                }
                var oXI = _n('v');
                _rz(z, oXI, 'class', 18, e, s, gg);
                var cZI = _n('v');
                _rz(z, cZI, 'class', 19, e, s, gg);
                var h1I = _oz(z, 20, e, s, gg);
                _(cZI, h1I);
                var o2I = _n('v');
                _rz(z, o2I, 'class', 21, e, s, gg);
                var c3I = _oz(z, 22, e, s, gg);
                _(o2I, c3I);
                _(cZI, o2I);
                var o4I = _oz(z, 23, e, s, gg);
                _(cZI, o4I);
                _(oXI, cZI);
                var fYI = _v();
                _(oXI, fYI);
                if (_oz(z, 24, e, s, gg)) {
                    fYI.wxVkey = 1;
                    var l5I = _n('v');
                    _rz(z, l5I, 'class', 25, e, s, gg);
                    var a6I = _v();
                    _(l5I, a6I);
                    if (_oz(z, 26, e, s, gg)) {
                        a6I.wxVkey = 1;
                        var b9I = _n('v');
                        var o0I = _oz(z, 27, e, s, gg);
                        _(b9I, o0I);
                        _(a6I, b9I);
                        var t7I = _v();
                        _(a6I, t7I);
                        if (_oz(z, 28, e, s, gg)) {
                            t7I.wxVkey = 1;
                            var xAJ = _n('v');
                            var oBJ = _oz(z, 29, e, s, gg);
                            _(xAJ, oBJ);
                            _(t7I, xAJ);
                        }
                        var e8I = _v();
                        _(a6I, e8I);
                        if (_oz(z, 30, e, s, gg)) {
                            e8I.wxVkey = 1;
                            var fCJ = _n('v');
                            var cDJ = _oz(z, 31, e, s, gg);
                            _(fCJ, cDJ);
                            _(e8I, fCJ);
                        }
                        t7I.wxXCkey = 1;
                        e8I.wxXCkey = 1;
                    } else {
                        a6I.wxVkey = 2;
                        var hEJ = _oz(z, 32, e, s, gg);
                        _(a6I, hEJ);
                    }
                    a6I.wxXCkey = 1;
                    _(fYI, l5I);
                }
                var oFJ = _n('v');
                _rz(z, oFJ, 'class', 33, e, s, gg);
                var cGJ = _n('v');
                _rz(z, cGJ, 'class', 34, e, s, gg);
                var oHJ = _mz(
                    z,
                    'textarea',
                    [
                        'disableDefaultPadding',
                        -1,
                        'fixed',
                        -1,
                        'bindblur',
                        35,
                        'bindfocus',
                        1,
                        'bindinput',
                        2,
                        'class',
                        3,
                        'maxlength',
                        4,
                        'placeholder',
                        5,
                        'placeholderStyle',
                        6,
                        'value',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(cGJ, oHJ);
                var lIJ = _n('v');
                _rz(z, lIJ, 'class', 43, e, s, gg);
                var aJJ = _oz(z, 44, e, s, gg);
                _(lIJ, aJJ);
                _(cGJ, lIJ);
                _(oFJ, cGJ);
                _(oXI, oFJ);
                var tKJ = _n('v');
                _rz(z, tKJ, 'class', 45, e, s, gg);
                var eLJ = _mz(z, 'v', ['bindtap', 46, 'class', 1], [], e, s, gg);
                var bMJ = _oz(z, 48, e, s, gg);
                _(eLJ, bMJ);
                _(tKJ, eLJ);
                var oNJ = _mz(z, 'v', ['bindtap', 49, 'class', 1], [], e, s, gg);
                var xOJ = _oz(z, 51, e, s, gg);
                _(oNJ, xOJ);
                _(tKJ, oNJ);
                _(oXI, tKJ);
                fYI.wxXCkey = 1;
                _(fKI, oXI);
                cLI.wxXCkey = 1;
                _(oJI, fKI);
                _(oHI, oJI);
            }
            oHI.wxXCkey = 1;
            oHI.wxXCkey = 3;
            oHI.wxXCkey = 3;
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
                g = '$gwx4_XC_9';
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
    $gwx4_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/d.wxml'] = [$gwx4_XC_9, './activityAsy/a/d.wxml'];
} else {
    __wxAppCode__['activityAsy/a/d.wxml'] = $gwx4_XC_9('./activityAsy/a/d.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/d.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'o{position:relative;top:0;transition:all .4s ease-in-out}\n.',
            [1],
            'p{justify-content:center;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'p,.',
            [1],
            'q{align-items:center;display:flex}\n.',
            [1],
            'q{background:hsla(0,0%,61%,.4);border-radius:',
            [0, 32],
            ';color:#fff;font-size:',
            [0, 24],
            ';height:',
            [0, 56],
            ';line-height:1;padding:0 ',
            [0, 28],
            '}\n.',
            [1],
            'q .',
            [1],
            'r{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/16f9.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            's{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';flex-direction:column;padding:',
            [0, 40],
            ' 0 0;width:',
            [0, 580],
            '}\n.',
            [1],
            's,.',
            [1],
            's .',
            [1],
            't{display:flex}\n.',
            [1],
            's .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;justify-content:center;line-height:',
            [0, 34],
            ';margin-bottom:',
            [0, 32],
            '}\n.',
            [1],
            's .',
            [1],
            't .',
            [1],
            'j{max-width:',
            [0, 170],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            's .',
            [1],
            'u{background:#fff9e4;border-radius:',
            [0, 8],
            ';color:#151516;font-size:',
            [0, 26],
            ';line-height:',
            [0, 40],
            ';margin:0 auto ',
            [0, 20],
            ';padding:',
            [0, 16],
            ' ',
            [0, 20],
            ';width:',
            [0, 516],
            '}\n.',
            [1],
            's .',
            [1],
            'v{margin-bottom:',
            [0, 36],
            ';padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            's .',
            [1],
            'w{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';font-size:',
            [0, 30],
            ';padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' ',
            [0, 42],
            ';position:relative;width:100%}\n.',
            [1],
            's .',
            [1],
            'w .',
            [1],
            'x{bottom:',
            [0, 16],
            ';color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;position:absolute;right:',
            [0, 16],
            '}\n.',
            [1],
            's .',
            [1],
            'y{color:#58595b;height:',
            [0, 254],
            ';width:100%}\n.',
            [1],
            's .',
            [1],
            'z{border-top:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 100],
            ';width:100%}\n.',
            [1],
            's .',
            [1],
            'btn{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 34],
            ';justify-content:center;line-height:1;width:50%}\n.',
            [1],
            's .',
            [1],
            'btn.',
            [1],
            '_{border-right:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            's .',
            [1],
            'btn.',
            [1],
            'aa{color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            's .',
            [1],
            'btn.',
            [1],
            'ab{opacity:.3}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/d.wxss'
        }
    );
}
