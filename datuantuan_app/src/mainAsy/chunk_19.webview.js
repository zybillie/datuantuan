$gwx3_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_13 || [];
        function gz$gwx3_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'showOperateBefore']]);
                Z([[7], [3, 'operationList']]);
                Z([[7], [3, 'show']]);
                Z(z[2]);
                Z([3, 'onGotoSupplyTap']);
                Z([3, 'a_7']);
                Z([3, 'before']);
                Z([3, 'a6j']);
                Z([3, '前往供货团长的主页']);
                Z([3, 'a_8']);
                Z([[6], [[7], [3, 'supplyInfo']], [3, 'supplyAvatar']]);
                Z([3, 'a_9']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'supplyInfo']], [3, 'supplyUserName']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_13 = true;
        var x = ['./mainAsy/a/b7.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_13_1();
            var oFL = _mz(z, 'd2', ['bind:cancel', 0, 'bind:chooseChange', 1, 'haveBefore', 1, 'options', 2, 'show', 3], [], e, s, gg);
            var lGL = _v();
            _(oFL, lGL);
            if (_oz(z, 5, e, s, gg)) {
                lGL.wxVkey = 1;
                var aHL = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'slot', 2], [], e, s, gg);
                var tIL = _n('text');
                _rz(z, tIL, 'class', 9, e, s, gg);
                var eJL = _oz(z, 10, e, s, gg);
                _(tIL, eJL);
                _(aHL, tIL);
                var bKL = _n('v');
                _rz(z, bKL, 'class', 11, e, s, gg);
                var oLL = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                _(bKL, oLL);
                var xML = _n('text');
                _rz(z, xML, 'class', 14, e, s, gg);
                var oNL = _oz(z, 15, e, s, gg);
                _(xML, oNL);
                _(bKL, xML);
                _(aHL, bKL);
                _(lGL, aHL);
            }
            lGL.wxXCkey = 1;
            lGL.wxXCkey = 3;
            _(r, oFL);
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
                g = '$gwx3_XC_13';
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
    $gwx3_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b7.wxml'] = [$gwx3_XC_13, './mainAsy/a/b7.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b7.wxml'] = $gwx3_XC_13('./mainAsy/a/b7.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/b7.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a_7{display:flex;flex-flow:column nowrap;justify-content:center;padding:',
            [0, 34],
            ' 0}\n.',
            [1],
            'a_7 .',
            [1],
            'a6j{color:#151516;font-size:',
            [0, 32],
            ';font-weight:400;height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'a_7 .',
            [1],
            'a_8{display:flex;flex-flow:row nowrap;justify-content:center;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'a_7 .',
            [1],
            'a_8 .',
            [1],
            'a_9{border-radius:',
            [0, 4],
            ';height:',
            [0, 40],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'a_7 .',
            [1],
            'a_8 .',
            [1],
            'j2{color:#58595b;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/b7.wxss'
        }
    );
}
