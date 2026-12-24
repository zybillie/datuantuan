$gwx10_XC_25 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_25 || [];
        function gz$gwx10_XC_25_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '修改'],
                        [1, '新增']
                    ],
                    [3, '常用'],
                    [[7], [3, 'showSpecName']]
                ]);
                Z([3, 'dsx']);
                Z([3, 'aga']);
                Z([3, 'j2 aiz']);
                Z([a, [[7], [3, 'showSpecName']], [3, '组名称']]);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'a_e']);
                Z([[7], [3, 'MAX_NAME_LENGTH']]);
                Z([a, [3, '不能超过'], z[10], [3, '个字']]);
                Z([3, 'parentName']);
                Z([3, '请输入']);
                Z([3, 'color: #9c9c9c;']);
                Z([[7], [3, 'parentName']]);
                Z([3, 'dua']);
                Z([[7], [3, 'specList']]);
                Z([3, 'index']);
                Z(z[4]);
                Z([3, 'j2']);
                Z([
                    a,
                    z[6][1],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z([a, z[11][1], z[10], [3, '字']]);
                Z([a, [3, 'specList['], [[7], [3, 'index']], [3, '].name']]);
                Z(z[13]);
                Z(z[14]);
                Z([[6], [[7], [3, 'item']], [3, 'name']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'specList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'handleDelete']);
                Z([3, 'b34']);
                Z(z[27][2]);
                Z([3, '删除']);
                Z([3, 'jr']);
                Z([3, 'handleAddSpecAttr']);
                Z([3, 'a1a']);
                Z([3, 'ax3']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isFromAcg']],
                        [1, '添加角色'],
                        [1, '添加具体规格']
                    ],
                    [3, ' ']
                ]);
                Z([3, 'handleConfirm']);
                Z([3, '保存']);
                Z([3, 'confirm']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_25 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_25 = true;
        var x = ['./packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_25_1();
            var oFIE = _n('r');
            _rz(z, oFIE, 'style', 0, e, s, gg);
            var fGIE = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(oFIE, fGIE);
            var cHIE = _n('v');
            _rz(z, cHIE, 'class', 3, e, s, gg);
            var hIIE = _n('v');
            _rz(z, hIIE, 'class', 4, e, s, gg);
            var oJIE = _n('v');
            _rz(z, oJIE, 'class', 5, e, s, gg);
            var cKIE = _oz(z, 6, e, s, gg);
            _(oJIE, cKIE);
            _(hIIE, oJIE);
            var oLIE = _mz(
                z,
                'textarea',
                [
                    'autoHeight',
                    -1,
                    'disableDefaultPadding',
                    -1,
                    'bindblur',
                    7,
                    'bindinput',
                    1,
                    'class',
                    2,
                    'data-maxlength',
                    3,
                    'data-maxlength-message',
                    4,
                    'data-path',
                    5,
                    'placeholder',
                    6,
                    'placeholderStyle',
                    7,
                    'value',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(hIIE, oLIE);
            _(cHIE, hIIE);
            var lMIE = _n('v');
            _rz(z, lMIE, 'class', 16, e, s, gg);
            var aNIE = _v();
            _(lMIE, aNIE);
            var tOIE = function (bQIE, ePIE, oRIE, gg) {
                var oTIE = _n('v');
                _rz(z, oTIE, 'class', 19, bQIE, ePIE, gg);
                var cVIE = _n('v');
                _rz(z, cVIE, 'class', 20, bQIE, ePIE, gg);
                var hWIE = _oz(z, 21, bQIE, ePIE, gg);
                _(cVIE, hWIE);
                _(oTIE, cVIE);
                var oXIE = _mz(
                    z,
                    'textarea',
                    [
                        'autoHeight',
                        -1,
                        'disableDefaultPadding',
                        -1,
                        'bindblur',
                        22,
                        'bindinput',
                        1,
                        'class',
                        2,
                        'data-maxlength',
                        3,
                        'data-maxlength-message',
                        4,
                        'data-path',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'value',
                        8
                    ],
                    [],
                    bQIE,
                    ePIE,
                    gg
                );
                _(oTIE, oXIE);
                var fUIE = _v();
                _(oTIE, fUIE);
                if (_oz(z, 31, bQIE, ePIE, gg)) {
                    fUIE.wxVkey = 1;
                    var cYIE = _mz(z, 'v', ['bindtap', 32, 'class', 1, 'data-index', 2], [], bQIE, ePIE, gg);
                    var oZIE = _oz(z, 35, bQIE, ePIE, gg);
                    _(cYIE, oZIE);
                    _(fUIE, cYIE);
                }
                fUIE.wxXCkey = 1;
                _(oRIE, oTIE);
                return oRIE;
            };
            aNIE.wxXCkey = 2;
            _2z(z, 17, tOIE, e, s, gg, aNIE, 'item', 'index', 'index');
            var l1IE = _n('v');
            _rz(z, l1IE, 'class', 36, e, s, gg);
            var a2IE = _mz(z, 'v', ['bindtap', 37, 'class', 1], [], e, s, gg);
            var t3IE = _n('v');
            _rz(z, t3IE, 'class', 39, e, s, gg);
            _(a2IE, t3IE);
            var e4IE = _oz(z, 40, e, s, gg);
            _(a2IE, e4IE);
            _(l1IE, a2IE);
            _(lMIE, l1IE);
            _(cHIE, lMIE);
            var b5IE = _mz(z, 'hw', ['bindconfirm', 41, 'okText', 1, 'type', 2], [], e, s, gg);
            _(cHIE, b5IE);
            _(oFIE, cHIE);
            var o6IE = _n('an');
            _rz(z, o6IE, 'id', 44, e, s, gg);
            _(oFIE, o6IE);
            _(r, oFIE);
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
                g = '$gwx10_XC_25';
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
    $gwx10_XC_25();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml'] = [$gwx10_XC_25, './packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml'] = $gwx10_XC_25('./packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/addSpecTemplete/addSpecTemplete.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aga{align-items:flex-start;background:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;min-height:',
            [0, 96],
            ';padding:',
            [0, 28],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'aga .',
            [1],
            'j2{color:#151516;flex-shrink:0;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';width:',
            [0, 120],
            '}\n.',
            [1],
            'aga .',
            [1],
            'j2.',
            [1],
            'aiz{font-weight:700;width:',
            [0, 190],
            '}\n.',
            [1],
            'aga .',
            [1],
            'a_e{color:#58595b;flex-grow:1;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';max-height:',
            [0, 210],
            '}\n.',
            [1],
            'aga .',
            [1],
            'b34{align-items:center;border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;flex-shrink:0;font-size:',
            [0, 26],
            ';height:',
            [0, 42],
            ';justify-content:center;line-height:1;margin-left:',
            [0, 32],
            ';width:',
            [0, 84],
            '}\n.',
            [1],
            'dua{background:#fff;margin:',
            [0, 16],
            ' auto}\n.',
            [1],
            'dua .',
            [1],
            'jr{padding:',
            [0, 24],
            '}\n.',
            [1],
            'dua .',
            [1],
            'a1a{align-items:center;border:1px solid #07c160;border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:1;width:',
            [0, 702],
            '}\n.',
            [1],
            'dua .',
            [1],
            'a1a .',
            [1],
            'ax3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/db4b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 30],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 30],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/addSpecTemplete/addSpecTemplete.wxss'
        }
    );
}
