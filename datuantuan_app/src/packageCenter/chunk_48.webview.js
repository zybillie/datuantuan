$gwx8_XC_53 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_53 || [];
        function gz$gwx8_XC_53_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'hld']);
                Z([3, 't']);
                Z([3, '帮卖团长申请已提交']);
                Z([3, 'gr']);
                Z([a, [[7], [3, 'showTips']]]);
                Z([[7], [3, 'fetchSuccess']]);
                Z([3, 'ha']);
                Z([[7], [3, 'closeText']]);
                Z(z[0]);
                Z([3, 'fp']);
                Z([a, [[7], [3, 'closeText']]]);
                Z([3, 'confirm']);
                Z([3, 'lm']);
                Z([a, [[7], [3, 'confirmText']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_53_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_53 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_53 = true;
        var x = ['./packageCenter/pages/captain/q/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_53_1();
            var cZYF = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'showClose', 1], [], e, s, gg);
            var h1YF = _n('v');
            _rz(z, h1YF, 'class', 2, e, s, gg);
            var c3YF = _n('v');
            _rz(z, c3YF, 'class', 3, e, s, gg);
            var o4YF = _oz(z, 4, e, s, gg);
            _(c3YF, o4YF);
            _(h1YF, c3YF);
            var l5YF = _n('v');
            _rz(z, l5YF, 'class', 5, e, s, gg);
            var a6YF = _oz(z, 6, e, s, gg);
            _(l5YF, a6YF);
            _(h1YF, l5YF);
            var o2YF = _v();
            _(h1YF, o2YF);
            if (_oz(z, 7, e, s, gg)) {
                o2YF.wxVkey = 1;
                var t7YF = _n('v');
                _rz(z, t7YF, 'class', 8, e, s, gg);
                var e8YF = _v();
                _(t7YF, e8YF);
                if (_oz(z, 9, e, s, gg)) {
                    e8YF.wxVkey = 1;
                    var b9YF = _mz(z, 'v', ['bind:tap', 10, 'class', 1], [], e, s, gg);
                    var o0YF = _oz(z, 12, e, s, gg);
                    _(b9YF, o0YF);
                    _(e8YF, b9YF);
                }
                var xAZF = _mz(z, 'v', ['bind:tap', 13, 'class', 1], [], e, s, gg);
                var oBZF = _oz(z, 15, e, s, gg);
                _(xAZF, oBZF);
                _(t7YF, xAZF);
                e8YF.wxXCkey = 1;
                _(o2YF, t7YF);
            }
            o2YF.wxXCkey = 1;
            _(cZYF, h1YF);
            _(r, cZYF);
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
                g = '$gwx8_XC_53';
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
    $gwx8_XC_53();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/q/a.wxml'] = [$gwx8_XC_53, './packageCenter/pages/captain/q/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/q/a.wxml'] = $gwx8_XC_53('./packageCenter/pages/captain/q/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/captain/q/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hld{background-color:#fff;border-radius:',
            [0, 20],
            ';padding-top:',
            [0, 56],
            '}\n.',
            [1],
            'hld .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'hld .',
            [1],
            'gr,.',
            [1],
            'hld .',
            [1],
            't{line-height:1;text-align:center}\n.',
            [1],
            'hld .',
            [1],
            'gr{color:#58595b;font-size:',
            [0, 28],
            ';margin:0 ',
            [0, 36],
            ' ',
            [0, 40],
            '}\n.',
            [1],
            'hld .',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.04);display:flex}\n.',
            [1],
            'hld .',
            [1],
            'ha .',
            [1],
            'fp,.',
            [1],
            'hld .',
            [1],
            'ha .',
            [1],
            'lm{font-size:',
            [0, 34],
            ';line-height:',
            [0, 112],
            ';text-align:center}\n.',
            [1],
            'hld .',
            [1],
            'ha .',
            [1],
            'fp{border-right:1px solid rgba(0,0,0,.04);color:#9c9c9c;flex-grow:1}\n.',
            [1],
            'hld .',
            [1],
            'ha .',
            [1],
            'lm{color:var(--theme-color-green,#07c160);flex-grow:1}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/captain/q/a.wxss'
        }
    );
}
