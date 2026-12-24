$gwx16_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
        function gz$gwx16_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '模板预览']);
                Z([3, 'e6']);
                Z([a, [3, 'margin-top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, 'widthFix']);
                Z([[7], [3, 'previewImg']]);
                Z([3, 'e_']);
                Z([1, 144]);
                Z([3, 'fbs']);
                Z([3, 'handleSubmit']);
                Z([3, 'vt']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [[7], [3, 'disabled']],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'disabled']],
                        [1, '使用中'],
                        [1, '立即使用']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_4 = true;
        var x = ['./packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_4_1();
            var c2N = _n('r');
            _rz(z, c2N, 'style', 0, e, s, gg);
            var h3N = _n('el');
            _rz(z, h3N, 'title', 1, e, s, gg);
            _(c2N, h3N);
            var o4N = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var c5N = _mz(z, 'a', ['mode', 4, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(o4N, c5N);
            var o6N = _n('t');
            _rz(z, o6N, 'deltaHeight', 7, e, s, gg);
            _(o4N, o6N);
            _(c2N, o4N);
            var l7N = _n('v');
            _rz(z, l7N, 'class', 8, e, s, gg);
            var a8N = _mz(z, 'v', ['bindtap', 9, 'class', 1], [], e, s, gg);
            var t9N = _n('v');
            _rz(z, t9N, 'class', 11, e, s, gg);
            var e0N = _oz(z, 12, e, s, gg);
            _(t9N, e0N);
            _(a8N, t9N);
            _(l7N, a8N);
            var bAO = _n('t');
            _(l7N, bAO);
            _(c2N, l7N);
            _(r, c2N);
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
                g = '$gwx16_XC_4';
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
    $gwx16_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml'] = [$gwx16_XC_4, './packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml'] = $gwx16_XC_4('./packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fbs{background-color:#fff;bottom:0;left:0;position:fixed;width:100vw;z-index:2}\n.',
            [1],
            'fbs .',
            [1],
            'vt{padding:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'fbs .',
            [1],
            'vt .',
            [1],
            'btn{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 34],
            ';text-align:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'e6{margin-left:',
            [0, 24],
            ';margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'e6,.',
            [1],
            'e_{width:',
            [0, 702],
            '}\n.',
            [1],
            'e_{border-radius:',
            [0, 16],
            ';margin-top:',
            [0, 22],
            '}\n.',
            [1],
            'b{background-color:#84e0af!important}\n'
        ],
        undefined,
        {
            path: './packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxss'
        }
    );
}
