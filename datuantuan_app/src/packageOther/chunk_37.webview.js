$gwx15_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_31 || [];
        function gz$gwx15_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_31_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'be5']);
                Z([3, 'fmo']);
                Z([3, 'un']);
                Z([3, 'd4']);
                Z([a, [[7], [3, 'text']]]);
                Z([3, 'fmp']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_31 = true;
        var x = ['./packageOther/pages/forbiddenVisit/forbiddenVisit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_31_1();
            var c1IC = _n('r');
            _rz(z, c1IC, 'style', 0, e, s, gg);
            var o2IC = _n('v');
            _rz(z, o2IC, 'class', 1, e, s, gg);
            var l3IC = _n('v');
            _rz(z, l3IC, 'class', 2, e, s, gg);
            _(o2IC, l3IC);
            var a4IC = _n('v');
            _rz(z, a4IC, 'class', 3, e, s, gg);
            _(o2IC, a4IC);
            var t5IC = _n('v');
            _rz(z, t5IC, 'class', 4, e, s, gg);
            var e6IC = _oz(z, 5, e, s, gg);
            _(t5IC, e6IC);
            _(o2IC, t5IC);
            var b7IC = _n('v');
            _rz(z, b7IC, 'class', 6, e, s, gg);
            _(o2IC, b7IC);
            _(c1IC, o2IC);
            _(r, c1IC);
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
                g = '$gwx15_XC_31';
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
    $gwx15_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/forbiddenVisit/forbiddenVisit.wxml'] = [$gwx15_XC_31, './packageOther/pages/forbiddenVisit/forbiddenVisit.wxml'];
} else {
    __wxAppCode__['packageOther/pages/forbiddenVisit/forbiddenVisit.wxml'] = $gwx15_XC_31('./packageOther/pages/forbiddenVisit/forbiddenVisit.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/forbiddenVisit/forbiddenVisit.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'be5{align-items:center;background:#fff;display:flex;flex-direction:column;height:100vh;justify-content:center;width:100vw}\n.',
            [1],
            'be5 .',
            [1],
            'fmo{flex:1}\n.',
            [1],
            'be5 .',
            [1],
            'fmp{flex:2}\n.',
            [1],
            'be5 .',
            [1],
            'un{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/21c4.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 104],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'd4{color:#151516;font-size:',
            [0, 36],
            ';font-weight:700;margin-top:',
            [0, 48],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/forbiddenVisit/forbiddenVisit.wxss'
        }
    );
}
