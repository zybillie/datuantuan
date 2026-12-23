$gwx8_XC_49 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_49 || [];
        function gz$gwx8_XC_49_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'hlc']);
                Z([[6], [[7], [3, 'captainData']], [3, 'avatar']]);
                Z([3, 'gn']);
                Z([3, 'j']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'captainData']], [3, 'nickName']],
                            [[6], [[7], [3, 'captainData']], [3, 'userName']]
                        ],
                        [1, '']
                    ]
                ]);
                Z([3, '邀请你成为管理员 ']);
                Z([3, 'confirm']);
                Z([3, 'lm']);
                Z([3, '接受邀请']);
                Z(z[0]);
                Z([3, 'fp']);
                Z([3, '暂不接受，先看看']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_49 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_49 = true;
        var x = ['./packageCenter/pages/captain/m/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_49_1();
            var tUWF = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0], [], e, s, gg);
            var eVWF = _n('v');
            _rz(z, eVWF, 'class', 1, e, s, gg);
            var bWWF = _n('a');
            _rz(z, bWWF, 'src', 2, e, s, gg);
            _(eVWF, bWWF);
            var oXWF = _n('v');
            _rz(z, oXWF, 'class', 3, e, s, gg);
            var xYWF = _n('v');
            _rz(z, xYWF, 'class', 4, e, s, gg);
            var oZWF = _oz(z, 5, e, s, gg);
            _(xYWF, oZWF);
            _(oXWF, xYWF);
            var f1WF = _oz(z, 6, e, s, gg);
            _(oXWF, f1WF);
            _(eVWF, oXWF);
            var c2WF = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
            var h3WF = _oz(z, 9, e, s, gg);
            _(c2WF, h3WF);
            _(eVWF, c2WF);
            var o4WF = _mz(z, 'v', ['bind:tap', 10, 'class', 1], [], e, s, gg);
            var c5WF = _oz(z, 12, e, s, gg);
            _(o4WF, c5WF);
            _(eVWF, o4WF);
            _(tUWF, eVWF);
            _(r, tUWF);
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
                g = '$gwx8_XC_49';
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
    $gwx8_XC_49();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/m/a.wxml'] = [$gwx8_XC_49, './packageCenter/pages/captain/m/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/m/a.wxml'] = $gwx8_XC_49('./packageCenter/pages/captain/m/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/captain/m/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hlc{align-items:center;display:flex;flex-direction:column;padding:',
            [0, 48],
            ' 0 ',
            [0, 28],
            '}\n.',
            [1],
            'hlc wx-image{border-radius:50%;height:',
            [0, 108],
            ';margin-bottom:',
            [0, 20],
            ';width:',
            [0, 108],
            '}\n.',
            [1],
            'hlc .',
            [1],
            'gn{align-items:center;color:#151516;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 44],
            '}\n.',
            [1],
            'hlc .',
            [1],
            'gn .',
            [1],
            'j{max-width:8em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'hlc .',
            [1],
            'lm{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-bottom:',
            [0, 4],
            '}\n.',
            [1],
            'hlc .',
            [1],
            'fp,.',
            [1],
            'hlc .',
            [1],
            'lm{text-align:center;width:',
            [0, 502],
            '}\n.',
            [1],
            'hlc .',
            [1],
            'fp{color:#9c9c9c;font-size:',
            [0, 26],
            ';height:',
            [0, 66],
            ';line-height:',
            [0, 66],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/captain/m/a.wxss:1:87)',
        {
            path: './packageCenter/pages/captain/m/a.wxss'
        }
    );
}
