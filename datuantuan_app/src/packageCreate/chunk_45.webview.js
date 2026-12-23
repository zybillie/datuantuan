$gwx10_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_40 || [];
        function gz$gwx10_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '地区选择']);
                Z([3, 'd6i']);
                Z([3, 'ck-']);
                Z([3, 'metaId']);
                Z([[7], [3, 'metaList']]);
                Z([3, '*this']);
                Z([3, 'dfm']);
                Z([3, 'handleTapMeta']);
                Z([3, 'dfn']);
                Z([[7], [3, 'metaId']]);
                Z([3, 'r8']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'metaMap']], [[7], [3, 'metaId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'DISABLED']]
                ]);
                Z([1, 32]);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'metaMap']], [[7], [3, 'metaId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'UNSELECT']]
                ]);
                Z(z[13]);
                Z([a, [3, ' '], [[6], [[6], [[7], [3, 'metaMap']], [[7], [3, 'metaId']]], [3, 'metaName']], [3, ' ']]);
                Z([3, 'dfp']);
                Z([3, 'regionId']);
                Z([[6], [[6], [[7], [3, 'metaMap']], [[7], [3, 'metaId']]], [3, 'metaRegions']]);
                Z(z[6]);
                Z([3, 'dfq']);
                Z([3, 'handleTapRegion']);
                Z(z[11]);
                Z(z[10]);
                Z([[7], [3, 'regionId']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'DISABLED']]
                ]);
                Z(z[13]);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]], [3, 'checkStatus']],
                    [[6], [[7], [3, 'CheckStatus']], [3, 'UNSELECT']]
                ]);
                Z(z[13]);
                Z([3, 'handleTapRegionName']);
                Z([3, 'dfr']);
                Z(z[10]);
                Z(z[25]);
                Z([a, [[6], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]], [3, 'regionName']]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, '$gray']], [3, 'useMultiFreight']],
                    [
                        [2, '!'],
                        [[7], [3, 'noMultiFreight']]
                    ]
                ]);
                Z([
                    a,
                    [3, 'd6j __'],
                    [[12], [[6], [[7], [3, 'tools']], [3, 'getRegionNameCss']], [[5], [[6], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]], [3, 'regionName']]]]
                ]);
                Z([
                    a,
                    [3, ' ('],
                    [
                        [12],
                        [[6], [[7], [3, 'tools']], [3, 'getRegionSelectCityNum']],
                        [[5], [[5], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]]], [[7], [3, 'CheckStatus']]]
                    ],
                    [3, '/'],
                    [[6], [[6], [[7], [3, 'regionMap']], [[7], [3, 'regionId']]], [3, 'cityNum']],
                    [3, ') ']
                ]);
                Z([3, 'd6k']);
                Z([3, 'dfs bcp']);
                Z([3, 'bk6']);
                Z([3, 'handleTapAll']);
                Z([3, 'b-c']);
                Z(z[11]);
                Z([[7], [3, 'disabledAll']]);
                Z(z[13]);
                Z([[7], [3, 'selectedAll']]);
                Z(z[13]);
                Z([3, ' 全选 ']);
                Z([3, 'handleSubmit']);
                Z([3, 'btn']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_40 = true;
        var x = ['./packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_40_1();
            var eHBF = _n('r');
            _rz(z, eHBF, 'style', 0, e, s, gg);
            var bIBF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eHBF, bIBF);
            var oJBF = _n('v');
            _rz(z, oJBF, 'class', 2, e, s, gg);
            var xKBF = _n('v');
            _rz(z, xKBF, 'class', 3, e, s, gg);
            var oLBF = _v();
            _(xKBF, oLBF);
            var fMBF = function (hOBF, cNBF, oPBF, gg) {
                var oRBF = _n('v');
                _rz(z, oRBF, 'class', 7, hOBF, cNBF, gg);
                var lSBF = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'data-meta-id', 2], [], hOBF, cNBF, gg);
                var aTBF = _n('v');
                _rz(z, aTBF, 'class', 11, hOBF, cNBF, gg);
                var tUBF = _mz(z, 'm', ['disabled', 12, 'height', 1, 'select', 2, 'width', 3], [], hOBF, cNBF, gg);
                _(aTBF, tUBF);
                _(lSBF, aTBF);
                var eVBF = _oz(z, 16, hOBF, cNBF, gg);
                _(lSBF, eVBF);
                _(oRBF, lSBF);
                var bWBF = _n('v');
                _rz(z, bWBF, 'class', 17, hOBF, cNBF, gg);
                var oXBF = _v();
                _(bWBF, oXBF);
                var xYBF = function (f1BF, oZBF, c2BF, gg) {
                    var o4BF = _n('v');
                    _rz(z, o4BF, 'class', 21, f1BF, oZBF, gg);
                    var c5BF = _mz(z, 'v', ['catch:tap', 22, 'class', 1, 'data-meta-id', 2, 'data-region-id', 3], [], f1BF, oZBF, gg);
                    var o6BF = _mz(z, 'm', ['useNewTheme', -1, 'disabled', 26, 'height', 1, 'select', 2, 'width', 3], [], f1BF, oZBF, gg);
                    _(c5BF, o6BF);
                    _(o4BF, c5BF);
                    var l7BF = _mz(z, 'v', ['catch:tap', 30, 'class', 1, 'data-meta-id', 2, 'data-region-id', 3], [], f1BF, oZBF, gg);
                    var t9BF = _n('v');
                    var e0BF = _oz(z, 34, f1BF, oZBF, gg);
                    _(t9BF, e0BF);
                    _(l7BF, t9BF);
                    var a8BF = _v();
                    _(l7BF, a8BF);
                    if (_oz(z, 35, f1BF, oZBF, gg)) {
                        a8BF.wxVkey = 1;
                        var bACF = _n('v');
                        _rz(z, bACF, 'class', 36, f1BF, oZBF, gg);
                        var oBCF = _oz(z, 37, f1BF, oZBF, gg);
                        _(bACF, oBCF);
                        _(a8BF, bACF);
                        var xCCF = _n('v');
                        _rz(z, xCCF, 'class', 38, f1BF, oZBF, gg);
                        _(a8BF, xCCF);
                    }
                    a8BF.wxXCkey = 1;
                    _(o4BF, l7BF);
                    _(c2BF, o4BF);
                    return c2BF;
                };
                oXBF.wxXCkey = 4;
                _2z(z, 19, xYBF, hOBF, cNBF, gg, oXBF, 'regionId', 'index', '*this');
                _(oRBF, bWBF);
                _(oPBF, oRBF);
                return oPBF;
            };
            oLBF.wxXCkey = 4;
            _2z(z, 5, fMBF, e, s, gg, oLBF, 'metaId', 'index', '*this');
            _(oJBF, xKBF);
            var oDCF = _n('t');
            _(oJBF, oDCF);
            var fECF = _n('v');
            _rz(z, fECF, 'class', 39, e, s, gg);
            var cFCF = _n('v');
            _rz(z, cFCF, 'class', 40, e, s, gg);
            var hGCF = _mz(z, 'v', ['bindtap', 41, 'class', 1], [], e, s, gg);
            var oHCF = _n('v');
            _rz(z, oHCF, 'class', 43, e, s, gg);
            var cICF = _mz(z, 'm', ['disabled', 44, 'height', 1, 'select', 2, 'width', 3], [], e, s, gg);
            _(oHCF, cICF);
            _(hGCF, oHCF);
            var oJCF = _oz(z, 48, e, s, gg);
            _(hGCF, oJCF);
            _(cFCF, hGCF);
            var lKCF = _mz(z, 'v', ['bindtap', 49, 'class', 1], [], e, s, gg);
            var aLCF = _oz(z, 51, e, s, gg);
            _(lKCF, aLCF);
            _(cFCF, lKCF);
            _(fECF, cFCF);
            var tMCF = _n('t');
            _(fECF, tMCF);
            _(oJBF, fECF);
            _(eHBF, oJBF);
            _(r, eHBF);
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
                g = '$gwx10_XC_40';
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
    $gwx10_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml'] = [
        $gwx10_XC_40,
        './packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml'] = $gwx10_XC_40('./packageCreate/pages/deliverManageLocation/deliverManageLocation.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/deliverManageLocation/deliverManageLocation.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'd6i{padding-bottom:',
            [0, 162],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck-{background-color:#fff}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfm{border-top:',
            [0, 2],
            ' solid #f4f4f4;padding:',
            [0, 40],
            ' 0 ',
            [0, 16],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfm .',
            [1],
            'dfn{margin-bottom:',
            [0, 40],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfm .',
            [1],
            'dfn,.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfm .',
            [1],
            'dfp{align-items:center;display:flex;justify-content:flex-start}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfm .',
            [1],
            'dfp{flex-wrap:wrap;margin-left:',
            [0, 48],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfm .',
            [1],
            'dfp .',
            [1],
            'dfq{align-items:center;display:flex;justify-content:flex-start;margin-bottom:',
            [0, 44],
            ';min-width:',
            [0, 334],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfm:first-child{border-top:0}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'r8{margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfr{align-items:center;display:flex;font-size:',
            [0, 28],
            ';white-space:nowrap}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfr .',
            [1],
            'd6j{font-size:',
            [0, 24],
            ';width:',
            [0, 96],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfr .',
            [1],
            'd6j.',
            [1],
            '__small{width:',
            [0, 90],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfr .',
            [1],
            'd6j.',
            [1],
            '__more-small{width:',
            [0, 80],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'ck- .',
            [1],
            'dfr .',
            [1],
            'd6k{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/f6aa.png.slim.png");background-repeat:no-repeat;background-size:cover;height:',
            [0, 48],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'dfs{background:#fff;border-top:',
            [0, 2],
            ' solid #f4f4f4;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;width:100%;z-index:102}\n.',
            [1],
            'd6i .',
            [1],
            'dfs .',
            [1],
            'b-c,.',
            [1],
            'd6i .',
            [1],
            'dfs .',
            [1],
            'bk6{align-items:center;display:flex;justify-content:flext-start}\n.',
            [1],
            'd6i .',
            [1],
            'dfs .',
            [1],
            'b-c{color:#151516;flex-shrink:0;font-size:',
            [0, 28],
            ';margin-right:',
            [0, 40],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'dfs .',
            [1],
            'b-c .',
            [1],
            'r8{margin-right:',
            [0, 20],
            '}\n.',
            [1],
            'd6i .',
            [1],
            'dfs .',
            [1],
            'btn{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 554],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/deliverManageLocation/deliverManageLocation.wxss'
        }
    );
}
