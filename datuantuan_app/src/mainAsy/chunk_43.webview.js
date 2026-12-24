$gwx3_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_40 || [];
        function gz$gwx3_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 't5']);
                Z([3, 'handleTouchEnd']);
                Z([3, 'handleTouchStart']);
                Z([3, 'handleTouchMove']);
                Z([
                    a,
                    [3, 'a84 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([3, 'a85']);
                Z([3, 't6']);
                Z([[6], [[7], [3, 'message']], [3, 'pushImage']]);
                Z([3, 'a86']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'message']], [3, 'pushType']],
                    [1, 2]
                ]);
                Z([3, 'badge']);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'message']], [3, 'unreadCount']],
                            [1, 99]
                        ],
                        [1, '99+'],
                        [[6], [[7], [3, 'message']], [3, 'unreadCount']]
                    ],
                    [3, ' ']
                ]);
                Z([3, 'a87']);
                Z([3, 'a88']);
                Z([3, 'a89']);
                Z([a, [[6], [[7], [3, 'message']], [3, 'pushTitle']]]);
                Z([3, 'a8_']);
                Z([a, [[7], [3, 'formatTime']]]);
                Z([3, 'a8-']);
                Z([a, [[6], [[7], [3, 'message']], [3, 'pushContent']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_40 = true;
        var x = ['./mainAsy/a/bx.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_40_1();
            var hS5 = _mz(z, 'v', ['bind:tap', 0, 'bind:touchend', 1, 'bind:touchstart', 1, 'catch:touchmove', 2, 'class', 3], [], e, s, gg);
            var oT5 = _n('v');
            _rz(z, oT5, 'class', 5, e, s, gg);
            var oV5 = _mz(z, 'a', ['bind:onError', 6, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(oT5, oV5);
            var cU5 = _v();
            _(oT5, cU5);
            if (_oz(z, 9, e, s, gg)) {
                cU5.wxVkey = 1;
                var lW5 = _n('v');
                _rz(z, lW5, 'class', 10, e, s, gg);
                var aX5 = _oz(z, 11, e, s, gg);
                _(lW5, aX5);
                _(cU5, lW5);
            }
            cU5.wxXCkey = 1;
            _(hS5, oT5);
            var tY5 = _n('v');
            _rz(z, tY5, 'class', 12, e, s, gg);
            var eZ5 = _n('v');
            _rz(z, eZ5, 'class', 13, e, s, gg);
            var b15 = _n('text');
            _rz(z, b15, 'class', 14, e, s, gg);
            var o25 = _oz(z, 15, e, s, gg);
            _(b15, o25);
            _(eZ5, b15);
            var x35 = _n('text');
            _rz(z, x35, 'class', 16, e, s, gg);
            var o45 = _oz(z, 17, e, s, gg);
            _(x35, o45);
            _(eZ5, x35);
            _(tY5, eZ5);
            var f55 = _n('text');
            _rz(z, f55, 'class', 18, e, s, gg);
            var c65 = _oz(z, 19, e, s, gg);
            _(f55, c65);
            _(tY5, f55);
            _(hS5, tY5);
            _(r, hS5);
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
                g = '$gwx3_XC_40';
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
    $gwx3_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bx.wxml'] = [$gwx3_XC_40, './mainAsy/a/bx.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bx.wxml'] = $gwx3_XC_40('./mainAsy/a/bx.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bx.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a84{align-items:center;background-color:#fff;border-radius:',
            [0, 16],
            ';box-shadow:0 0 12px 0 rgba(0,0,0,.12);display:flex;left:',
            [0, 24],
            ';min-height:',
            [0, 132],
            ';opacity:0;overflow:hidden;padding:',
            [0, 24],
            ';position:absolute;right:',
            [0, 24],
            ';top:',
            [0, -360],
            ';transition:all .5s ease;will-change:top;z-index:99999}\n.',
            [1],
            'a84.',
            [1],
            'h4{opacity:1;top:0}\n.',
            [1],
            'a85{margin-right:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'a86{border-radius:',
            [0, 12],
            ';height:',
            [0, 84],
            ';width:',
            [0, 84],
            '}\n.',
            [1],
            'badge{align-items:center;background-color:#ff6722;border-radius:',
            [0, 18],
            ';color:#fff;font-size:',
            [0, 24],
            ';height:',
            [0, 36],
            ';justify-content:center;min-width:',
            [0, 36],
            ';position:absolute;right:',
            [0, -10],
            ';top:',
            [0, -10],
            '}\n.',
            [1],
            'a87,.',
            [1],
            'badge{display:flex}\n.',
            [1],
            'a87{flex:1;flex-direction:column;overflow:hidden}\n.',
            [1],
            'a88{align-items:center;display:flex;justify-content:space-between;margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'a89{color:#151516;font-size:',
            [0, 30],
            ';font-weight:500;line-height:',
            [0, 32],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 384],
            '}\n.',
            [1],
            'a8_{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'a8-{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#58595b;display:-webkit-box;font-size:',
            [0, 26],
            ';line-height:',
            [0, 32],
            ';overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bx.wxss'
        }
    );
}
