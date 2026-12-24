$gwx19_XC_45 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_45 || [];
        function gz$gwx19_XC_45_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ad0']);
                Z([3, 'aea']);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'no-margin-search']);
                Z([3, '搜索帮卖团长昵称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'ad1']);
                Z([3, 'pP']);
                Z([
                    a,
                    [3, 'tab-item help-amount '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showDateSelectorTab']],
                        [1, 'ad2'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'j2 '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'helpActiveTab']],
                                [[6], [[7], [3, 'HELP_TAB']], [3, 'amountUp']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'helpActiveTab']],
                                [[6], [[7], [3, 'HELP_TAB']], [3, 'amountDown']]
                            ]
                        ],
                        [1, 'ad4'],
                        [1, '']
                    ]
                ]);
                Z([3, '帮卖金额']);
                Z([3, 'ad6']);
                Z([
                    a,
                    [3, 'ad7 ad8 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'helpActiveTab']],
                            [[6], [[7], [3, 'HELP_TAB']], [3, 'amountUp']]
                        ],
                        [1, 'ad9'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [3, 'ad7 ad_ '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'helpActiveTab']],
                            [[6], [[7], [3, 'HELP_TAB']], [3, 'amountDown']]
                        ],
                        [1, 'ad-'],
                        [1, '']
                    ]
                ]);
                Z([3, 'h9']);
                Z([3, 'pQ']);
                Z([3, 'tab-item help-order']);
                Z([
                    a,
                    z[11][1],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'helpActiveTab']],
                                [[6], [[7], [3, 'HELP_TAB']], [3, 'orderUp']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'helpActiveTab']],
                                [[6], [[7], [3, 'HELP_TAB']], [3, 'orderDown']]
                            ]
                        ],
                        [1, 'ad4'],
                        [1, '']
                    ]
                ]);
                Z([3, '帮卖订单数量']);
                Z(z[13]);
                Z([
                    a,
                    z[14][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'helpActiveTab']],
                            [[6], [[7], [3, 'HELP_TAB']], [3, 'orderUp']]
                        ],
                        [1, 'ad9'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    z[15][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'helpActiveTab']],
                            [[6], [[7], [3, 'HELP_TAB']], [3, 'orderDown']]
                        ],
                        [1, 'ad-'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'showDateSelectorTab']]);
                Z(z[16]);
                Z(z[17]);
                Z([
                    a,
                    [3, 'tab-item help-order '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showDateSelectorTab']],
                        [1, 'ad3'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'SOURCE_TYPE']], [3, 'HELP_SELLER_MANAGE']]);
                Z([
                    a,
                    z[11][1],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '!=='],
                                [[6], [[7], [3, 'dateRangeVo']], [3, 'displayLabel']],
                                [1, '全部日期']
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'dateRangeVo']], [3, 'helpSellerType']],
                                [1, 1]
                            ]
                        ],
                        [1, 'ad4'],
                        [1, '']
                    ]
                ]);
                Z([3, ' 筛选 ']);
                Z([
                    a,
                    [3, 'ad5 '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '!=='],
                                [[6], [[7], [3, 'dateRangeVo']], [3, 'displayLabel']],
                                [1, '全部日期']
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'dateRangeVo']], [3, 'helpSellerType']],
                                [1, 1]
                            ]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_45 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_45 = true;
        var x = ['./packageHelpSell/$/dc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_45_1();
            var fKMD = _n('v');
            _rz(z, fKMD, 'class', 0, e, s, gg);
            var cLMD = _n('v');
            _rz(z, cLMD, 'class', 1, e, s, gg);
            var hMMD = _mz(z, 'cq', ['backStyle', 2, 'bind:onSearch', 1, 'customClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
            _(cLMD, hMMD);
            _(fKMD, cLMD);
            var oNMD = _n('v');
            _rz(z, oNMD, 'class', 8, e, s, gg);
            var oPMD = _mz(z, 'v', ['catchtap', 9, 'class', 1], [], e, s, gg);
            var lQMD = _n('v');
            _rz(z, lQMD, 'class', 11, e, s, gg);
            var aRMD = _oz(z, 12, e, s, gg);
            _(lQMD, aRMD);
            _(oPMD, lQMD);
            var tSMD = _n('v');
            _rz(z, tSMD, 'class', 13, e, s, gg);
            var eTMD = _n('v');
            _rz(z, eTMD, 'class', 14, e, s, gg);
            _(tSMD, eTMD);
            var bUMD = _n('v');
            _rz(z, bUMD, 'class', 15, e, s, gg);
            _(tSMD, bUMD);
            _(oPMD, tSMD);
            _(oNMD, oPMD);
            var oVMD = _n('v');
            _rz(z, oVMD, 'class', 16, e, s, gg);
            _(oNMD, oVMD);
            var xWMD = _mz(z, 'v', ['catchtap', 17, 'class', 1], [], e, s, gg);
            var oXMD = _n('v');
            _rz(z, oXMD, 'class', 19, e, s, gg);
            var fYMD = _oz(z, 20, e, s, gg);
            _(oXMD, fYMD);
            _(xWMD, oXMD);
            var cZMD = _n('v');
            _rz(z, cZMD, 'class', 21, e, s, gg);
            var h1MD = _n('v');
            _rz(z, h1MD, 'class', 22, e, s, gg);
            _(cZMD, h1MD);
            var o2MD = _n('v');
            _rz(z, o2MD, 'class', 23, e, s, gg);
            _(cZMD, o2MD);
            _(xWMD, cZMD);
            _(oNMD, xWMD);
            var cOMD = _v();
            _(oNMD, cOMD);
            if (_oz(z, 24, e, s, gg)) {
                cOMD.wxVkey = 1;
                var c3MD = _n('v');
                _rz(z, c3MD, 'class', 25, e, s, gg);
                _(cOMD, c3MD);
                var o4MD = _mz(z, 'v', ['catchtap', 26, 'class', 1, 'data-source-type', 2], [], e, s, gg);
                var l5MD = _n('v');
                _rz(z, l5MD, 'class', 29, e, s, gg);
                var a6MD = _oz(z, 30, e, s, gg);
                _(l5MD, a6MD);
                _(o4MD, l5MD);
                var t7MD = _n('v');
                _rz(z, t7MD, 'class', 31, e, s, gg);
                _(o4MD, t7MD);
                _(cOMD, o4MD);
            }
            cOMD.wxXCkey = 1;
            _(fKMD, oNMD);
            _(r, fKMD);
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
                g = '$gwx19_XC_45';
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
    $gwx19_XC_45();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/dc.wxml'] = [$gwx19_XC_45, './packageHelpSell/$/dc.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/dc.wxml'] = $gwx19_XC_45('./packageHelpSell/$/dc.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/$/dc.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ad0{background-color:#fff}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;width:100%}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'h9{background-color:rgba(0,0,0,.03);height:',
            [0, 26],
            ';width:',
            [0, 2],
            '}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item{align-items:center;display:flex;flex:1;height:',
            [0, 96],
            ';justify-content:center}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item.',
            [1],
            'ad2{flex:none;width:',
            [0, 228],
            '}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item.',
            [1],
            'ad3{flex:none;justify-content:space-between;padding-right:',
            [0, 32],
            ';width:',
            [0, 236],
            '}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item.',
            [1],
            'ad3 .',
            [1],
            'j2{flex:1;flex:2;line-height:1;margin-right:0;text-align:right}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'j2{color:#58595b;font-size:',
            [0, 30],
            ';font-weight:400;margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'j2.',
            [1],
            'ad4{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'j2 .',
            [1],
            'ad3{font-size:',
            [0, 24],
            '}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'ad5{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1295.png.slim.png");background-repeat:no-repeat;background-size:contain;flex:none;flex:1;height:',
            [0, 30],
            ';width:',
            [0, 30],
            '}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'ad5.',
            [1],
            'lz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/cb5c.png.slim.png")}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'ad6 .',
            [1],
            'ad7{border-color:transparent;border-style:solid;border-width:',
            [0, 8],
            ' ',
            [0, 7],
            '}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'ad6 .',
            [1],
            'ad7.',
            [1],
            'ad8{border-bottom-color:#ccc;border-top:none;margin-bottom:',
            [0, 4],
            '}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'ad6 .',
            [1],
            'ad7.',
            [1],
            'ad9{border-bottom-color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'ad6 .',
            [1],
            'ad7.',
            [1],
            'ad_{border-bottom:none;border-top-color:#ccc}\n.',
            [1],
            'ad0 .',
            [1],
            'ad1 .',
            [1],
            'tab-item .',
            [1],
            'ad6 .',
            [1],
            'ad7.',
            [1],
            'ad-{border-top-color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ad0 .',
            [1],
            'aea{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 112],
            ';justify-content:center;width:100%}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/$/dc.wxss'
        }
    );
}
