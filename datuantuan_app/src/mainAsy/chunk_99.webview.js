$gwx3_XC_101 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_101 || [];
        function gz$gwx3_XC_101_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_101_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_101_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_101_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'act']);
                Z([3, 'a44']);
                Z([3, 'a43']);
                Z([3, 'dd']);
                Z([
                    a,
                    [3, '本周'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'bizToastData']], [3, 'cnt']],
                        [1, '']
                    ],
                    [3, '个帮卖龙虎榜即将结束，您已经上榜了哦～赶快继续帮卖，向更丰厚的奖励冲刺吧！']
                ]);
                Z([3, 'handleConfirm']);
                Z([3, 'uo']);
                Z([3, '去看看']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_101_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_101_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_101 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_101 = true;
        var x = ['./mainAsy/a/y.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_101_1();
            var eF0B = _mz(z, 'c', ['bind:close', 0, 'closeType', 1, 'exClsCloseIconStyle', 1], [], e, s, gg);
            var bG0B = _n('v');
            _rz(z, bG0B, 'class', 3, e, s, gg);
            var oH0B = _n('v');
            _rz(z, oH0B, 'class', 4, e, s, gg);
            var xI0B = _oz(z, 5, e, s, gg);
            _(oH0B, xI0B);
            _(bG0B, oH0B);
            var oJ0B = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
            var fK0B = _oz(z, 8, e, s, gg);
            _(oJ0B, fK0B);
            _(bG0B, oJ0B);
            _(eF0B, bG0B);
            _(r, eF0B);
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
                g = '$gwx3_XC_101';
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
    $gwx3_XC_101();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/y.wxml'] = [$gwx3_XC_101, './mainAsy/a/y.wxml'];
} else {
    __wxAppCode__['mainAsy/a/y.wxml'] = $gwx3_XC_101('./mainAsy/a/y.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/y.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a43{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bcb9.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 752],
            ';width:',
            [0, 620],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'dd{color:#6e350a;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';padding:',
            [0, 436],
            ' ',
            [0, 84],
            ' 0}\n.',
            [1],
            'a43 .',
            [1],
            'uo{background:#07c160;border-radius:',
            [0, 12],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin:',
            [0, 46],
            ' auto;text-align:center;width:',
            [0, 496],
            '}\n.',
            [1],
            'a44{right:',
            [0, 27],
            '!important;top:0!important}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/y.wxss'
        }
    );
}
