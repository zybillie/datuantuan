$gwx3_XC_42 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_42 || [];
        function gz$gwx3_XC_42_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([[7], [3, 'show']]);
                Z([3, '转移会话']);
                Z([3, 'a9j']);
                Z([3, 'body']);
                Z([3, 'ale']);
                Z([[7], [3, 'csUserNoList']]);
                Z([3, 'id']);
                Z([3, 't7']);
                Z([3, 'item']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, 'dy']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'a9k']);
                Z([3, 'a9l']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectIdx']],
                    [[7], [3, 'index']]
                ]);
                Z([3, 'gu']);
                Z([3, 'jr']);
                Z([3, 'confirm']);
                Z([3, 'btn']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectIdx']],
                        [
                            [2, '-'],
                            [1, 1]
                        ]
                    ],
                    [1, 'opacity:0.5'],
                    [1, '']
                ]);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_42 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_42 = true;
        var x = ['./mainAsy/a/bz.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_42_1();
            var b76 = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var o86 = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var x96 = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 5], [], e, s, gg);
            var o06 = _v();
            _(x96, o06);
            var fA7 = function (hC7, cB7, oD7, gg) {
                var oF7 = _mz(z, 'v', ['bind:tap', 8, 'class', 1, 'data-idx', 2, 'data-item', 3], [], hC7, cB7, gg);
                var aH7 = _n('v');
                _rz(z, aH7, 'class', 12, hC7, cB7, gg);
                var tI7 = _mz(z, 'a', ['src', 13, 'vClass', 1], [], hC7, cB7, gg);
                _(aH7, tI7);
                var eJ7 = _n('v');
                _rz(z, eJ7, 'class', 15, hC7, cB7, gg);
                var bK7 = _oz(z, 16, hC7, cB7, gg);
                _(eJ7, bK7);
                _(aH7, eJ7);
                _(oF7, aH7);
                var lG7 = _v();
                _(oF7, lG7);
                if (_oz(z, 17, hC7, cB7, gg)) {
                    lG7.wxVkey = 1;
                    var oL7 = _n('v');
                    _rz(z, oL7, 'class', 18, hC7, cB7, gg);
                    _(lG7, oL7);
                }
                lG7.wxXCkey = 1;
                _(oD7, oF7);
                return oD7;
            };
            o06.wxXCkey = 4;
            _2z(z, 6, fA7, e, s, gg, o06, 'item', 'index', 'id');
            _(o86, x96);
            var xM7 = _n('v');
            _rz(z, xM7, 'class', 19, e, s, gg);
            var oN7 = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'style', 2], [], e, s, gg);
            var fO7 = _oz(z, 23, e, s, gg);
            _(oN7, fO7);
            _(xM7, oN7);
            _(o86, xM7);
            _(b76, o86);
            _(r, b76);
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
                g = '$gwx3_XC_42';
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
    $gwx3_XC_42();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bz.wxml'] = [$gwx3_XC_42, './mainAsy/a/bz.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bz.wxml'] = $gwx3_XC_42('./mainAsy/a/bz.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bz.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a9j{background:#fff}\n.',
            [1],
            'a9j .',
            [1],
            'ale{max-height:calc(80vh - ',
            [0, 108],
            ');min-height:',
            [0, 544],
            '}\n.',
            [1],
            'a9j .',
            [1],
            'ale .',
            [1],
            'item{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 112],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'a9j .',
            [1],
            'ale .',
            [1],
            'item .',
            [1],
            'dy{display:flex}\n.',
            [1],
            'a9j .',
            [1],
            'ale .',
            [1],
            'item .',
            [1],
            'dy .',
            [1],
            'a9k{height:',
            [0, 56],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'a9j .',
            [1],
            'ale .',
            [1],
            'item .',
            [1],
            'dy .',
            [1],
            'a9l{max-width:',
            [0, 480],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'a9j .',
            [1],
            'ale .',
            [1],
            'item .',
            [1],
            'gu{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0e6e.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 46],
            ';width:',
            [0, 44],
            '}\n.',
            [1],
            'a9j .',
            [1],
            'jr{padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' calc(',
            [0, 24],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'a9j .',
            [1],
            'jr .',
            [1],
            'btn{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 92],
            ';justify-content:center}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bz.wxss'
        }
    );
}
