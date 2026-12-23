$gwx8_XC_33 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_33 || [];
        function gz$gwx8_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ul']);
                Z([3, 'um']);
                Z([3, 'wx/783e']);
                Z([3, 'un']);
                Z([3, 't']);
                Z([3, '授权手机号查看']);
                Z([3, 'dl']);
                Z([3, '为了给您提供更优质的服务，请授权后查看']);
                Z([3, 'getPhoneNumber']);
                Z([3, 'uo']);
                Z([3, 'display: contents;']);
                Z([3, '授权手机号']);
                Z([3, 'up']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_33 = true;
        var x = ['./packageCenter/$/ca.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_33_1();
            var cW6E = _n('v');
            _rz(z, cW6E, 'class', 0, e, s, gg);
            var oX6E = _n('v');
            _rz(z, oX6E, 'class', 1, e, s, gg);
            _(cW6E, oX6E);
            var lY6E = _mz(z, 'a', ['src', 2, 'vClass', 1], [], e, s, gg);
            _(cW6E, lY6E);
            var aZ6E = _n('v');
            _rz(z, aZ6E, 'class', 4, e, s, gg);
            var t16E = _oz(z, 5, e, s, gg);
            _(aZ6E, t16E);
            _(cW6E, aZ6E);
            var e26E = _n('v');
            _rz(z, e26E, 'class', 6, e, s, gg);
            var b36E = _oz(z, 7, e, s, gg);
            _(e26E, b36E);
            _(cW6E, e26E);
            var o46E = _mz(z, 'b8', ['bind:getPhoneNumber', 8, 'externalClass', 1, 'style', 2], [], e, s, gg);
            var x56E = _n('b9');
            _rz(z, x56E, 'text', 11, e, s, gg);
            _(o46E, x56E);
            _(cW6E, o46E);
            var o66E = _n('v');
            _rz(z, o66E, 'class', 12, e, s, gg);
            _(cW6E, o66E);
            _(r, cW6E);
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
                g = '$gwx8_XC_33';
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
    $gwx8_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/ca.wxml'] = [$gwx8_XC_33, './packageCenter/$/ca.wxml'];
} else {
    __wxAppCode__['packageCenter/$/ca.wxml'] = $gwx8_XC_33('./packageCenter/$/ca.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/ca.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ul{background-color:#fff;bottom:0;display:flex;flex-direction:column;left:0;position:fixed;right:0;top:0;z-index:99999}\n.',
            [1],
            'um{flex:1}\n.',
            [1],
            'un{display:block;height:',
            [0, 106],
            ';margin:auto;width:',
            [0, 104],
            '}\n.',
            [1],
            't{color:#151516;font-size:',
            [0, 40],
            ';font-weight:500;line-height:',
            [0, 40],
            ';margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'dl,.',
            [1],
            't{text-align:center}\n.',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'uo{border:none;display:block;margin:',
            [0, 68],
            ' ',
            [0, 40],
            ' 0;padding:0}\n.',
            [1],
            'uo::after{content:unset}\n.',
            [1],
            'up{flex:2}\n'
        ],
        undefined,
        {
            path: './packageCenter/$/ca.wxss'
        }
    );
}
