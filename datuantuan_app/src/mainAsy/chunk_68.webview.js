$gwx3_XC_67 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_67 || [];
        function gz$gwx3_XC_67_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_67_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_67_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_67_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
                Z([3, 'vJ']);
                Z([3, 'bxn']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'currentModalData']], [3, 'showClose']],
                    [
                        [2, '==='],
                        [[7], [3, 'currentDisplaySeconds']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'close']);
                Z([3, 'bq']);
                Z([3, 'vG']);
                Z([3, 'widthFix']);
                Z([[6], [[7], [3, 'currentModalData']], [3, 'imageUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'currentModalData']], [3, 'buttonText']],
                        [
                            [2, '>'],
                            [[7], [3, 'currentDisplaySeconds']],
                            [1, 0]
                        ]
                    ],
                    [[7], [3, 'loaded']]
                ]);
                Z([
                    a,
                    [3, 'lm '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'currentDisplaySeconds']],
                            [1, 0]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, 'bxo']);
                Z([a, [[6], [[7], [3, 'currentModalData']], [3, 'buttonText']], [3, ' ']]);
                Z([
                    [2, '>'],
                    [[7], [3, 'currentDisplaySeconds']],
                    [1, 0]
                ]);
                Z([3, 'a11']);
                Z([a, [3, '('], [[7], [3, 'currentDisplaySeconds']], [3, ')']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_67_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_67_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_67 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_67 = true;
        var x = ['./mainAsy/a/cr/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_67_1();
            var c5MB = _n('c');
            _rz(z, c5MB, 'showClose', 0, e, s, gg);
            var o6MB = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
            var l7MB = _v();
            _(o6MB, l7MB);
            if (_oz(z, 3, e, s, gg)) {
                l7MB.wxVkey = 1;
                var t9MB = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
                _(l7MB, t9MB);
            }
            var e0MB = _mz(z, 'g', ['bind:imgLoadFinish', 6, 'mode', 1, 'src', 2], [], e, s, gg);
            _(o6MB, e0MB);
            var a8MB = _v();
            _(o6MB, a8MB);
            if (_oz(z, 9, e, s, gg)) {
                a8MB.wxVkey = 1;
                var bANB = _n('v');
                _rz(z, bANB, 'class', 10, e, s, gg);
                var xCNB = _n('text');
                _rz(z, xCNB, 'class', 11, e, s, gg);
                var oDNB = _oz(z, 12, e, s, gg);
                _(xCNB, oDNB);
                _(bANB, xCNB);
                var oBNB = _v();
                _(bANB, oBNB);
                if (_oz(z, 13, e, s, gg)) {
                    oBNB.wxVkey = 1;
                    var fENB = _n('v');
                    _rz(z, fENB, 'class', 14, e, s, gg);
                    var cFNB = _oz(z, 15, e, s, gg);
                    _(fENB, cFNB);
                    _(oBNB, fENB);
                }
                oBNB.wxXCkey = 1;
                _(a8MB, bANB);
            }
            l7MB.wxXCkey = 1;
            a8MB.wxXCkey = 1;
            _(c5MB, o6MB);
            _(r, c5MB);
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
                g = '$gwx3_XC_67';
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
    $gwx3_XC_67();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cr/a.wxml'] = [$gwx3_XC_67, './mainAsy/a/cr/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cr/a.wxml'] = $gwx3_XC_67('./mainAsy/a/cr/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cr/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bxn{position:relative}\n.',
            [1],
            'bxn .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9b16.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:0;top:',
            [0, -16],
            ';transform:translateY(-100%);width:',
            [0, 48],
            '}\n.',
            [1],
            'bxn .',
            [1],
            'lm{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';bottom:',
            [0, 50],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;left:50%;line-height:',
            [0, 90],
            ';padding-left:',
            [0, 24],
            ';padding-right:',
            [0, 24],
            ';position:absolute;transform:translateX(-50%);width:calc(100% - ',
            [0, 80],
            ')}\n.',
            [1],
            'bxn .',
            [1],
            'lm.',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'bxn .',
            [1],
            'lm .',
            [1],
            'bxo{overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'bxn .',
            [1],
            'lm .',
            [1],
            'a11{min-width:',
            [0, 20],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/cr/a.wxss'
        }
    );
}
