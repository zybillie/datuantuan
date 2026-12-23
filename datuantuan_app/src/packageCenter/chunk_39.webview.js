$gwx8_XC_43 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_43 || [];
        function gz$gwx8_XC_43_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleBubbleChange']);
                Z([3, 'f']);
                Z([[7], [3, 'bubbleList']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '<='],
                        [[6], [[7], [3, 'bubbleList']], [3, 'length']],
                        [1, 5]
                    ],
                    [1, 1000],
                    [1, 0]
                ]);
                Z([3, 'navToDetail']);
                Z([3, 'g']);
                Z([[6], [[7], [3, 'curBubble']], [3, 'avatar']]);
                Z(z[6]);
                Z([3, 'h']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curBubble']], [3, 'type']],
                    [1, 'order']
                ]);
                Z([3, 'i']);
                Z([a, [[6], [[7], [3, 'curBubble']], [3, 'timeDesc']], [3, '跟团了 '], [[6], [[7], [3, 'curBubble']], [3, 'limitActivityTitle']]]);
                Z([3, 'wx/275b']);
                Z([3, 'im']);
                Z([3, 'i dn']);
                Z([a, [[6], [[7], [3, 'curBubble']], [3, 'nickName']]]);
                Z([a, z[11][1], [3, '订阅了']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_43 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_43 = true;
        var x = ['./packageCenter/pages/captain/e/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_43_1();
            var lQRF = _mz(z, 'b', ['bindbubbleChange', 0, 'bubbleClass', 1, 'bubbleList', 1, 'turnIntervalTime', 2], [], e, s, gg);
            var aRRF = _mz(z, 'v', ['catchtap', 4, 'class', 1], [], e, s, gg);
            var tSRF = _v();
            _(aRRF, tSRF);
            if (_oz(z, 6, e, s, gg)) {
                tSRF.wxVkey = 1;
                var bURF = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                _(tSRF, bURF);
            }
            var eTRF = _v();
            _(aRRF, eTRF);
            if (_oz(z, 9, e, s, gg)) {
                eTRF.wxVkey = 1;
                var oVRF = _n('v');
                _rz(z, oVRF, 'class', 10, e, s, gg);
                var xWRF = _oz(z, 11, e, s, gg);
                _(oVRF, xWRF);
                _(eTRF, oVRF);
                var oXRF = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                _(eTRF, oXRF);
            } else {
                eTRF.wxVkey = 2;
                var fYRF = _n('v');
                _rz(z, fYRF, 'class', 14, e, s, gg);
                var cZRF = _oz(z, 15, e, s, gg);
                _(fYRF, cZRF);
                _(eTRF, fYRF);
                var h1RF = _n('text');
                var o2RF = _oz(z, 16, e, s, gg);
                _(h1RF, o2RF);
                _(eTRF, h1RF);
            }
            tSRF.wxXCkey = 1;
            tSRF.wxXCkey = 3;
            eTRF.wxXCkey = 1;
            eTRF.wxXCkey = 3;
            _(lQRF, aRRF);
            _(r, lQRF);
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
                g = '$gwx8_XC_43';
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
    $gwx8_XC_43();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/e/a.wxml'] = [$gwx8_XC_43, './packageCenter/pages/captain/e/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/e/a.wxml'] = $gwx8_XC_43('./packageCenter/pages/captain/e/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/captain/e/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'f{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'g{align-items:center;background:rgba(0,0,0,.7);border-radius:',
            [0, 32],
            ';color:#fff;display:inline-flex;font-size:',
            [0, 24],
            ';height:',
            [0, 64],
            ';line-height:',
            [0, 32],
            ';padding:0 ',
            [0, 16],
            ' 0 ',
            [0, 8],
            '}\n.',
            [1],
            'g .',
            [1],
            'h{border-radius:50%;height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'g .',
            [1],
            'i{margin-left:',
            [0, 8],
            ';max-width:',
            [0, 310],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'g .',
            [1],
            'i.',
            [1],
            'dn{margin-right:',
            [0, 8],
            ';max-width:',
            [0, 200],
            '}\n.',
            [1],
            'g .',
            [1],
            'im{height:',
            [0, 36],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 18],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/captain/e/a.wxss'
        }
    );
}
