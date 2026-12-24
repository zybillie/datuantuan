$gwx3_XC_70 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_70 || [];
        function gz$gwx3_XC_70_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_70_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_70_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_70_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'inner']);
                Z(z[0]);
                Z([3, 'bxp']);
                Z([3, 'wx/746f']);
                Z([3, 'bxw']);
                Z([3, 'ka']);
                Z([a, [[7], [3, 'completedTaskNum']], [3, '项']]);
                Z([3, 'bxx']);
                Z([3, '获得']);
                Z([3, 'a59']);
                Z([a, [[7], [3, 'modalReward']]]);
                Z([3, 'a4o']);
                Z([3, '元']);
                Z([3, '红包']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_70_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_70_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_70 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_70 = true;
        var x = ['./mainAsy/a/ct/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_70_1();
            var o4OB = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var l5OB = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var a6OB = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
            _(l5OB, a6OB);
            var t7OB = _n('v');
            _rz(z, t7OB, 'class', 6, e, s, gg);
            var e8OB = _oz(z, 7, e, s, gg);
            _(t7OB, e8OB);
            _(l5OB, t7OB);
            var b9OB = _n('v');
            _rz(z, b9OB, 'class', 8, e, s, gg);
            var o0OB = _oz(z, 9, e, s, gg);
            _(b9OB, o0OB);
            var xAPB = _n('v');
            _rz(z, xAPB, 'class', 10, e, s, gg);
            var oBPB = _oz(z, 11, e, s, gg);
            _(xAPB, oBPB);
            _(b9OB, xAPB);
            var fCPB = _n('text');
            _rz(z, fCPB, 'class', 12, e, s, gg);
            var cDPB = _oz(z, 13, e, s, gg);
            _(fCPB, cDPB);
            _(b9OB, fCPB);
            var hEPB = _oz(z, 14, e, s, gg);
            _(b9OB, hEPB);
            _(l5OB, b9OB);
            _(o4OB, l5OB);
            _(r, o4OB);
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
                g = '$gwx3_XC_70';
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
    $gwx3_XC_70();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/ct/a.wxml'] = [$gwx3_XC_70, './mainAsy/a/ct/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/ct/a.wxml'] = $gwx3_XC_70('./mainAsy/a/ct/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/ct/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bxp{position:relative}\n.',
            [1],
            'bxp,.',
            [1],
            'bxp .',
            [1],
            'bxw{height:',
            [0, 670],
            ';width:',
            [0, 560],
            '}\n.',
            [1],
            'bxp .',
            [1],
            'ka{bottom:',
            [0, 356],
            ';color:#f22;font-family:HYYakuHei-GEW;font-size:',
            [0, 56],
            ';font-weight:700;left:',
            [0, 182],
            ';line-height:',
            [0, 52],
            ';position:absolute}\n.',
            [1],
            'bxp .',
            [1],
            'bxx{align-items:center;bottom:',
            [0, 228],
            ';color:#3f0505;display:flex;font-family:PingFangSC-Semibold;font-size:',
            [0, 42],
            ';font-weight:600;justify-content:center;line-height:',
            [0, 42],
            ';position:absolute;text-align:center;width:100%}\n.',
            [1],
            'bxp .',
            [1],
            'bxx .',
            [1],
            'a4o{color:#f22}\n.',
            [1],
            'bxp .',
            [1],
            'bxx .',
            [1],
            'a59{color:#f22;font-family:PingFangSC-Semibold;font-size:',
            [0, 102],
            ';font-weight:600;line-height:',
            [0, 102],
            ';margin:0 ',
            [0, 6],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/ct/a.wxss'
        }
    );
}
