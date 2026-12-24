$gwx6_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_12 || [];
        function gz$gwx6_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'wg']);
                Z([
                    a,
                    [3, 'padding-top:'],
                    [[6], [[7], [3, 'kttHeader']], [3, 'statusBarHeight']],
                    [3, 'px;height: '],
                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']],
                    [3, 'px;']
                ]);
                Z([3, 'wi']);
                Z([[7], [3, 'enableNavBack']]);
                Z([3, 'aeY']);
                Z([3, 'wj ws']);
                Z([3, 'aeZ']);
                Z([3, 'wl']);
                Z([[7], [3, 'customeHome']]);
                Z(z[5]);
                Z([3, 'wk wj wt wm']);
                Z([3, 'wh']);
                Z([3, 'nav-item']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1;
        }
        function gz$gwx6_XC_12_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ai6']);
                Z([3, 'afK']);
                Z([3, 'ai7']);
                Z([3, 'ai8']);
                Z([[6], [[7], [3, 'organizer']], [3, 'avatar']]);
                Z([3, 'ai_']);
                Z([3, 'ai-']);
                Z([a, [[6], [[7], [3, 'organizer']], [3, 'nickName']]]);
                Z([[7], [3, 'audienceCountTip']]);
                Z([3, 'aja']);
                Z([a, [[7], [3, 'audienceCountTip']]]);
                Z([
                    [2, '!'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isSubscribed']],
                        [
                            [2, '?:'],
                            [[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']],
                            [
                                [2, '==='],
                                [[7], [3, 'lockSubStatusVal']],
                                [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                            ],
                            [1, true]
                        ]
                    ]
                ]);
                Z([3, 'subscribeLive']);
                Z([3, 'ai9']);
                Z([3, 'h9']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/9806']]]);
                Z([3, 'dn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_12 = true;
        var x = ['./packageA/$/co.wxml', './packageA/$/dp.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_12_1();
            var h1VB = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var o2VB = _n('v');
            _rz(z, o2VB, 'class', 2, e, s, gg);
            var c3VB = _v();
            _(o2VB, c3VB);
            if (_oz(z, 3, e, s, gg)) {
                c3VB.wxVkey = 1;
                var o4VB = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
                _(c3VB, o4VB);
            } else {
                c3VB.wxVkey = 2;
                var l5VB = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
                var a6VB = _v();
                _(l5VB, a6VB);
                if (_oz(z, 8, e, s, gg)) {
                    a6VB.wxVkey = 1;
                    var t7VB = _n('v');
                    _rz(z, t7VB, 'class', 9, e, s, gg);
                    _(a6VB, t7VB);
                } else {
                    a6VB.wxVkey = 2;
                    var e8VB = _n('v');
                    _rz(z, e8VB, 'class', 10, e, s, gg);
                    _(a6VB, e8VB);
                }
                a6VB.wxXCkey = 1;
                _(c3VB, l5VB);
            }
            c3VB.wxXCkey = 1;
            _(h1VB, o2VB);
            var b9VB = _n('v');
            _rz(z, b9VB, 'class', 11, e, s, gg);
            var o0VB = _n('slot');
            _rz(z, o0VB, 'name', 12, e, s, gg);
            _(b9VB, o0VB);
            _(h1VB, b9VB);
            _(r, h1VB);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_12_2();
            var oBWB = _n('v');
            _rz(z, oBWB, 'class', 0, e, s, gg);
            var fCWB = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
            var hEWB = _n('v');
            _rz(z, hEWB, 'class', 3, e, s, gg);
            var oFWB = _n('a');
            _rz(z, oFWB, 'src', 4, e, s, gg);
            _(hEWB, oFWB);
            _(fCWB, hEWB);
            var cGWB = _n('v');
            _rz(z, cGWB, 'class', 5, e, s, gg);
            var lIWB = _n('v');
            _rz(z, lIWB, 'class', 6, e, s, gg);
            var aJWB = _oz(z, 7, e, s, gg);
            _(lIWB, aJWB);
            _(cGWB, lIWB);
            var oHWB = _v();
            _(cGWB, oHWB);
            if (_oz(z, 8, e, s, gg)) {
                oHWB.wxVkey = 1;
                var tKWB = _n('v');
                _rz(z, tKWB, 'class', 9, e, s, gg);
                var eLWB = _oz(z, 10, e, s, gg);
                _(tKWB, eLWB);
                _(oHWB, tKWB);
            }
            oHWB.wxXCkey = 1;
            _(fCWB, cGWB);
            var cDWB = _v();
            _(fCWB, cDWB);
            if (_oz(z, 11, e, s, gg)) {
                cDWB.wxVkey = 1;
                var bMWB = _mz(z, 'v', ['catch:tap', 12, 'class', 1], [], e, s, gg);
                var oNWB = _n('v');
                _rz(z, oNWB, 'class', 14, e, s, gg);
                _(bMWB, oNWB);
                var xOWB = _mz(z, 'a', ['src', 15, 'vClass', 1], [], e, s, gg);
                _(bMWB, xOWB);
                _(cDWB, bMWB);
            }
            cDWB.wxXCkey = 1;
            cDWB.wxXCkey = 3;
            _(oBWB, fCWB);
            _(r, oBWB);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx6_XC_12';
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
    $gwx6_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/co.wxml'] = [$gwx6_XC_12, './packageA/$/co.wxml'];
} else {
    __wxAppCode__['packageA/$/co.wxml'] = $gwx6_XC_12('./packageA/$/co.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/dp.wxml'] = [$gwx6_XC_12, './packageA/$/dp.wxml'];
} else {
    __wxAppCode__['packageA/$/dp.wxml'] = $gwx6_XC_12('./packageA/$/dp.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/$/co.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'wg{background:transparent;box-sizing:border-box;opacity:1;text-align:center;transition:opacity .5s;z-index:10}\n.',
            [1],
            'wg,.',
            [1],
            'wh{align-items:center;display:flex;position:relative;width:100%}\n.',
            [1],
            'wh{height:100%}\n.',
            [1],
            'wi{box-sizing:border-box;padding:0 ',
            [0, 14],
            ';z-index:10}\n.',
            [1],
            'wj,.',
            [1],
            'wk{align-items:center;height:',
            [0, 64],
            ';justify-content:center;width:',
            [0, 64],
            '}\n.',
            [1],
            'wj,.',
            [1],
            'wk,.',
            [1],
            'wl{display:flex}\n.',
            [1],
            'wm{margin-left:6px}\n.',
            [1],
            'wj::before{content:"";display:block}\n.',
            [1],
            'ws{background:url(https://promotion.pddpic.com/promo/ktt/wx/e5bb.png.slim.png) no-repeat;background-size:contain}\n.',
            [1],
            'wt{background:url(https://promotion.pddpic.com/promo/ktt/wx/c963.png.slim.png) no-repeat;background-size:contain}\n'
        ],
        undefined,
        {
            path: './packageA/$/co.wxss'
        }
    );
    __wxAppCode__['packageA/$/dp.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ai6{line-height:1}\n.',
            [1],
            'ai7{align-items:center;background:rgba(0,0,0,.24);border-radius:',
            [0, 36],
            ';display:flex;height:',
            [0, 72],
            ';justify-content:flex-start;max-width:',
            [0, 400],
            ';padding-right:',
            [0, 16],
            '}\n.',
            [1],
            'ai7 .',
            [1],
            'ai8{height:',
            [0, 64],
            ';margin-left:',
            [0, 4],
            ';min-width:',
            [0, 64],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'ai7 .',
            [1],
            'ai8 wx-image{border-radius:50%;height:',
            [0, 64],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'ai9{align-items:center;display:flex;padding-left:',
            [0, 12],
            ';padding-right:',
            [0, 10],
            '}\n.',
            [1],
            'ai9 .',
            [1],
            'h9{background:#fff;height:',
            [0, 44],
            ';width:',
            [0, 2],
            '}\n.',
            [1],
            'ai9 .',
            [1],
            'dn{height:',
            [0, 26],
            ';margin-left:',
            [0, 16],
            ';width:',
            [0, 78],
            '}\n.',
            [1],
            'ai7 .',
            [1],
            'ai_{display:flex;flex:1;flex-direction:column;height:',
            [0, 72],
            ';justify-content:center;overflow:hidden;padding-left:',
            [0, 10],
            ';padding-right:',
            [0, 12],
            ';text-align:left}\n.',
            [1],
            'ai7 .',
            [1],
            'ai_ .',
            [1],
            'ai-{color:#fff;font-size:',
            [0, 24],
            ';font-weight:700;max-width:',
            [0, 120],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ai7 .',
            [1],
            'ai_ .',
            [1],
            'aja{color:#fff;font-size:',
            [0, 20],
            ';margin-top:',
            [0, 8],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/$/dp.wxss:1:259)',
        {
            path: './packageA/$/dp.wxss'
        }
    );
}
