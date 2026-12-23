$gwx_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
        function gz$gwx_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showMask']]);
                Z([3, 'close']);
                Z([3, 'move']);
                Z([
                    a,
                    [3, 'k3 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'overHeader']],
                        [1, 'afn'],
                        [1, '']
                    ]
                ]);
                Z([3, 'bg']);
                Z([
                    a,
                    [3, 'background-color:'],
                    [[7], [3, 'maskBgColor']],
                    [3, '; '],
                    [[12], [[6], [[7], [3, 'calcIndex']], [3, 'getMaskIndex']], [[5], [[7], [3, 'customIndex']]]]
                ]);
                Z([[7], [3, 'innerShow']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'disableScroll']],
                    [1, 'move'],
                    [1, '']
                ]);
                Z(z[7]);
                Z([
                    a,
                    [3, 'afo body-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'innerVisible']],
                        [1, 'h4'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'slow']],
                        [1, 'afp'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'hasTabBar']],
                        [1, 'afq'],
                        [1, '']
                    ]
                ]);
                Z([[12], [[6], [[7], [3, 'calcIndex']], [3, 'getBodyIndex']], [[5], [[7], [3, 'customIndex']]]]);
                Z([[7], [3, 'title']]);
                Z([
                    a,
                    [3, 'h- title-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showGrayBottomLine']],
                        [1, 'afr'],
                        [1, '']
                    ]
                ]);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'sup-title']);
                Z([[7], [3, 'showClose']]);
                Z(z[1]);
                Z([3, 'bq']);
                Z([3, 'icon']);
                Z([3, 'body']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_2 = true;
        var x = ['./e/b7/c.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_2_1();
            var o8E = _v();
            _(r, o8E);
            if (_oz(z, 0, e, s, gg)) {
                o8E.wxVkey = 1;
                var a0E = _mz(z, 'v', ['bindtap', 1, 'catchtouchmove', 1, 'class', 2, 'data-close-type', 3, 'style', 4], [], e, s, gg);
                _(o8E, a0E);
            }
            var l9E = _v();
            _(r, l9E);
            if (_oz(z, 6, e, s, gg)) {
                l9E.wxVkey = 1;
                var tAF = _mz(z, 'v', ['catchtap', 7, 'catchtouchmove', 1, 'class', 2, 'style', 3], [], e, s, gg);
                var eBF = _v();
                _(tAF, eBF);
                if (_oz(z, 11, e, s, gg)) {
                    eBF.wxVkey = 1;
                    var bCF = _n('v');
                    _rz(z, bCF, 'class', 12, e, s, gg);
                    var xEF = _n('v');
                    _rz(z, xEF, 'class', 13, e, s, gg);
                    var oFF = _oz(z, 14, e, s, gg);
                    _(xEF, oFF);
                    _(bCF, xEF);
                    var fGF = _n('slot');
                    _rz(z, fGF, 'name', 15, e, s, gg);
                    _(bCF, fGF);
                    var oDF = _v();
                    _(bCF, oDF);
                    if (_oz(z, 16, e, s, gg)) {
                        oDF.wxVkey = 1;
                        var cHF = _mz(z, 'v', ['bindtap', 17, 'class', 1, 'data-close-type', 2], [], e, s, gg);
                        _(oDF, cHF);
                    }
                    oDF.wxXCkey = 1;
                    _(eBF, bCF);
                }
                var hIF = _n('slot');
                _rz(z, hIF, 'name', 20, e, s, gg);
                _(tAF, hIF);
                eBF.wxXCkey = 1;
                _(l9E, tAF);
            }
            o8E.wxXCkey = 1;
            l9E.wxXCkey = 1;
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
                g = '$gwx_XC_2';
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
    $gwx_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b7/c.wxml'] = [$gwx_XC_2, './e/b7/c.wxml'];
} else {
    __wxAppCode__['e/b7/c.wxml'] = $gwx_XC_2('./e/b7/c.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['e/b7/c.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'k3{background-color:initial;height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:9998}\n.',
            [1],
            'afo,.',
            [1],
            'k3.',
            [1],
            'afn{z-index:9999}\n.',
            [1],
            'afo{border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;bottom:0;left:0;overflow:hidden;position:fixed;transform:translateY(100%);transition:transform .2s ease-in-out;width:100%}\n.',
            [1],
            'afo.',
            [1],
            'h4{transform:translateY(0)}\n.',
            [1],
            'afo.',
            [1],
            'afp{transition:all .4s ease-in-out}\n.',
            [1],
            'afo.',
            [1],
            'afq{bottom:-1px}\n.',
            [1],
            'afo .',
            [1],
            'h-{background-color:#fff;color:#151516;font-size:',
            [0, 36],
            ';font-weight:700;height:',
            [0, 108],
            ';line-height:',
            [0, 108],
            ';padding-left:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'afo .',
            [1],
            'h-.',
            [1],
            'afr{border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'afo .',
            [1],
            'h- .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 48],
            ';height:',
            [0, 108],
            ';position:absolute;right:0;top:50%;transform:translate(0,-50%);width:',
            [0, 108],
            ';z-index:10}\n'
        ],
        undefined,
        {
            path: './e/b7/c.wxss'
        }
    );
}
