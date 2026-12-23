$gwx7_XC_93 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_93 || [];
        function gz$gwx7_XC_93_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '更换模版']);
                Z([3, 'h6']);
                Z([[7], [3, 'categoryModels']]);
                Z([3, 'index']);
                Z([3, 'toggleCategoryId']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'curCategoryId']],
                            [[6], [[7], [3, 'item']], [3, 'categoryId']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'categoryId']]);
                Z([3, 'a97']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'categoryName']]]);
                Z([3, 'fwb']);
                Z([[6], [[7], [3, 'categoryTemplatesMap']], [[7], [3, 'curCategoryId']]]);
                Z(z[4]);
                Z([3, 'selectTemplate']);
                Z([3, 'dt_']);
                Z([[7], [3, 'item']]);
                Z([
                    a,
                    [3, 'gp '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'curTemplate']], [3, 'templateId']],
                            [[6], [[7], [3, 'item']], [3, 'templateId']]
                        ],
                        [1, 'b4-'],
                        [1, '']
                    ]
                ]);
                Z([3, 'gj4']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'showContent']]]);
                Z([
                    [2, '+'],
                    [1, 140],
                    [1, 24]
                ]);
                Z([3, 'cy5']);
                Z([3, 'handleConfirm']);
                Z([3, 'lm']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_93 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_93 = true;
        var x = ['./packageToB/pages/msgTemplate/msgTemplate.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_93_1();
            var bMYG = _n('r');
            _rz(z, bMYG, 'style', 0, e, s, gg);
            var oNYG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bMYG, oNYG);
            var xOYG = _n('v');
            _rz(z, xOYG, 'class', 2, e, s, gg);
            var oPYG = _v();
            _(xOYG, oPYG);
            var fQYG = function (hSYG, cRYG, oTYG, gg) {
                var oVYG = _mz(z, 'v', ['bindtap', 5, 'class', 1, 'data-id', 2], [], hSYG, cRYG, gg);
                var lWYG = _n('v');
                _rz(z, lWYG, 'class', 8, hSYG, cRYG, gg);
                var aXYG = _oz(z, 9, hSYG, cRYG, gg);
                _(lWYG, aXYG);
                _(oVYG, lWYG);
                _(oTYG, oVYG);
                return oTYG;
            };
            oPYG.wxXCkey = 2;
            _2z(z, 3, fQYG, e, s, gg, oPYG, 'item', 'index', 'index');
            _(bMYG, xOYG);
            var tYYG = _n('v');
            _rz(z, tYYG, 'class', 10, e, s, gg);
            var eZYG = _v();
            _(tYYG, eZYG);
            var b1YG = function (x3YG, o2YG, o4YG, gg) {
                var c6YG = _mz(z, 'v', ['bindtap', 13, 'class', 1, 'data-template', 2], [], x3YG, o2YG, gg);
                var h7YG = _n('v');
                _rz(z, h7YG, 'class', 16, x3YG, o2YG, gg);
                _(c6YG, h7YG);
                var o8YG = _n('v');
                _rz(z, o8YG, 'class', 17, x3YG, o2YG, gg);
                var c9YG = _oz(z, 18, x3YG, o2YG, gg);
                _(o8YG, c9YG);
                _(c6YG, o8YG);
                _(o4YG, c6YG);
                return o4YG;
            };
            eZYG.wxXCkey = 2;
            _2z(z, 11, b1YG, e, s, gg, eZYG, 'item', 'index', 'index');
            _(bMYG, tYYG);
            var o0YG = _n('t');
            _rz(z, o0YG, 'deltaHeight', 19, e, s, gg);
            _(bMYG, o0YG);
            var lAZG = _n('v');
            _rz(z, lAZG, 'class', 20, e, s, gg);
            var aBZG = _mz(z, 'button', ['bindtap', 21, 'class', 1], [], e, s, gg);
            var tCZG = _oz(z, 23, e, s, gg);
            _(aBZG, tCZG);
            _(lAZG, aBZG);
            var eDZG = _n('t');
            _(lAZG, eDZG);
            _(bMYG, lAZG);
            _(r, bMYG);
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
                g = '$gwx7_XC_93';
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
    $gwx7_XC_93();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/msgTemplate/msgTemplate.wxml'] = [$gwx7_XC_93, './packageToB/pages/msgTemplate/msgTemplate.wxml'];
} else {
    __wxAppCode__['packageToB/pages/msgTemplate/msgTemplate.wxml'] = $gwx7_XC_93('./packageToB/pages/msgTemplate/msgTemplate.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/msgTemplate/msgTemplate.wxss'] = setCssToHead(
        [
            'wx-button,wx-button::after{border:none}\n.',
            [1],
            'h6{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            '}\n.',
            [1],
            'h6 .',
            [1],
            'tab-item{color:#58595b;display:flex;flex:1;font-size:',
            [0, 32],
            ';height:100%;justify-content:center;line-height:',
            [0, 96],
            ';text-align:center}\n.',
            [1],
            'h6 .',
            [1],
            'tab-item .',
            [1],
            'a97{position:relative}\n.',
            [1],
            'h6 .',
            [1],
            'tab-item.',
            [1],
            'lz{color:#07c160}\n.',
            [1],
            'h6 .',
            [1],
            'tab-item.',
            [1],
            'lz .',
            [1],
            'a97::after{background:#07c160;bottom:0;content:"";display:block;height:2px;left:0;position:absolute;right:0;width:100%}\n.',
            [1],
            'fwb{background-color:#fff;padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'fwb .',
            [1],
            'dt_{align-items:center;display:flex}\n.',
            [1],
            'fwb .',
            [1],
            'dt_:not(:first-child){margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'fwb .',
            [1],
            'gp{flex:none;position:relative}\n.',
            [1],
            'fwb .',
            [1],
            'gp::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 20],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'fwb .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6599.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'fwb .',
            [1],
            'gp.',
            [1],
            'b4-{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/28b4.png.slim.png")}\n.',
            [1],
            'fwb .',
            [1],
            'gp{margin:0 ',
            [0, 32],
            ' 0 ',
            [0, 24],
            '}\n.',
            [1],
            'fwb .',
            [1],
            'gj4{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-right:',
            [0, 32],
            ';padding:',
            [0, 32],
            ';text-align:justify}\n.',
            [1],
            'cy5{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:10}\n.',
            [1],
            'cy5 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/msgTemplate/msgTemplate.wxss:1:1)',
        {
            path: './packageToB/pages/msgTemplate/msgTemplate.wxss'
        }
    );
}
