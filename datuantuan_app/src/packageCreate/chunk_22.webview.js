$gwx10_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_15 || [];
        function gz$gwx10_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'b69']);
                Z([[7], [3, 'isCreateOrEdit']]);
                Z([3, 'af-']);
                Z([3, 't dpq']);
                Z([3, '模板名称']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'dpt']);
                Z([3, '40']);
                Z([3, '最多可以输入40个字']);
                Z([3, 'materialName']);
                Z([3, '请输入模板名称']);
                Z([3, 'brc']);
                Z([[7], [3, 'materialName']]);
                Z([3, 'gr']);
                Z([3, '若已设置默认运费模板，将自动填充对应的运费规则']);
                Z([3, 'FM']);
                Z(z[4]);
                Z([3, 't']);
                Z([3, '运费模板']);
                Z([3, 'ev']);
                Z([3, 'ai1']);
                Z(z[4]);
                Z(z[5]);
                Z([3, '运费规则']);
                Z([3, 'handleDeliverRuleAdd']);
                Z([3, 'dpr']);
                Z([3, 'ax3']);
                Z([3, '添加规则 ']);
                Z([[6], [[7], [3, 'shippingCostRegions']], [3, 'length']]);
                Z([3, 'dpu']);
                Z([[7], [3, 'shippingCostRegions']]);
                Z([3, 'index']);
                Z([3, 'dpv']);
                Z([3, 'ka']);
                Z([
                    a,
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'ai2']);
                Z([3, 'handleDeliverRuleRemove']);
                Z([3, 'b34']);
                Z([[7], [3, 'index']]);
                Z([3, '删除']);
                Z([3, 'gotoChooseArea']);
                Z(z[38]);
                Z(z[41]);
                Z([[6], [[7], [3, 'LOCATION_SELECT_TYPE']], [3, 'shippingCostArea']]);
                Z([3, 'ai3']);
                Z([3, '选择省市']);
                Z([3, 'f6']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'regionList']], [3, 'length']]);
                Z([a, [3, '已选择'], [[6], [[6], [[7], [3, 'item']], [3, 'regionList']], [3, 'length']], [3, '个省市']]);
                Z([3, 'cx0']);
                Z([3, '去选择']);
                Z(z[22]);
                Z([3, 'ai2 dpw']);
                Z(z[47]);
                Z([3, '运费']);
                Z([3, 'ah4']);
                Z(z[7]);
                Z(z[8]);
                Z([3, 'dpx']);
                Z([a, [3, 'shippingCostRegions['], z[41], [3, '].shippingCostYuan']]);
                Z([3, 'price']);
                Z([3, '请输入']);
                Z(z[14]);
                Z([3, 'digit']);
                Z([[6], [[7], [3, 'item']], [3, 'shippingCostYuan']]);
                Z([3, 'azy']);
                Z([3, '元']);
                Z(z[43]);
                Z([3, 'af- dpp']);
                Z([[6], [[7], [3, 'LOCATION_SELECT_TYPE']], [3, 'noShippingArea']]);
                Z(z[20]);
                Z([3, '不配送地区']);
                Z([3, 'ctq']);
                Z([3, '团购发布后不可修改']);
                Z([3, 'b0c']);
                Z([[6], [[7], [3, 'noShippingRegions']], [3, 'length']]);
                Z([a, z[51][1], [[6], [[7], [3, 'noShippingRegions']], [3, 'length']], z[51][3]]);
                Z([3, 'dps']);
                Z(z[53]);
                Z(z[22]);
                Z([[6], [[7], [3, 'freeShippingRegions']], [3, 'length']]);
                Z([3, 'bm-']);
                Z([a, [3, '未设置的'], [[6], [[7], [3, 'freeShippingRegions']], [3, 'length']], [3, '个省市（全部地区/部分地区）默认包邮']]);
                Z([[7], [3, 'isEdit']]);
                Z([3, 'FL']);
                Z([3, 'dph']);
                Z([3, '删除运费模版']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isCreateOrEdit']]
                ]);
                Z(z[23]);
                Z([3, 'FN']);
                Z([3, 'af- dpo']);
                Z([3, 'isNeedSave']);
                Z(z[20]);
                Z([3, '保存为新模板']);
                Z([[7], [3, 'isNeedSave']]);
                Z([3, '#07C160']);
                Z([3, 'scale: 0.88']);
                Z(z[97]);
                Z([3, 'af- dpn']);
                Z(z[20]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z([3, 'dpy']);
                Z([3, 'handleConfirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isCreateOrEdit']],
                    [1, '保存'],
                    [1, '确定']
                ]);
                Z([3, 'confirm']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_15 = true;
        var x = ['./packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_15_1();
            var cPJC = _n('r');
            _rz(z, cPJC, 'style', 0, e, s, gg);
            var hQJC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cPJC, hQJC);
            var oRJC = _n('v');
            _rz(z, oRJC, 'class', 2, e, s, gg);
            var cSJC = _v();
            _(oRJC, cSJC);
            if (_oz(z, 3, e, s, gg)) {
                cSJC.wxVkey = 1;
                var lUJC = _n('v');
                _rz(z, lUJC, 'class', 4, e, s, gg);
                var aVJC = _n('v');
                _rz(z, aVJC, 'class', 5, e, s, gg);
                var tWJC = _oz(z, 6, e, s, gg);
                _(aVJC, tWJC);
                _(lUJC, aVJC);
                var eXJC = _mz(
                    z,
                    'input',
                    [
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
                        'placeholderClass',
                        7,
                        'value',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(lUJC, eXJC);
                _(cSJC, lUJC);
            } else {
                cSJC.wxVkey = 2;
                var bYJC = _n('v');
                _rz(z, bYJC, 'class', 16, e, s, gg);
                var oZJC = _oz(z, 17, e, s, gg);
                _(bYJC, oZJC);
                _(cSJC, bYJC);
                var x1JC = _mz(z, 'v', ['bindtap', 18, 'class', 1], [], e, s, gg);
                var o2JC = _n('v');
                _rz(z, o2JC, 'class', 20, e, s, gg);
                var f3JC = _oz(z, 21, e, s, gg);
                _(o2JC, f3JC);
                _(x1JC, o2JC);
                var c4JC = _n('v');
                _rz(z, c4JC, 'class', 22, e, s, gg);
                _(x1JC, c4JC);
                _(cSJC, x1JC);
            }
            var h5JC = _n('v');
            _rz(z, h5JC, 'class', 23, e, s, gg);
            var o8JC = _n('v');
            _rz(z, o8JC, 'class', 24, e, s, gg);
            var l9JC = _n('v');
            _rz(z, l9JC, 'class', 25, e, s, gg);
            var a0JC = _oz(z, 26, e, s, gg);
            _(l9JC, a0JC);
            _(o8JC, l9JC);
            var tAKC = _mz(z, 'v', ['bindtap', 27, 'class', 1], [], e, s, gg);
            var eBKC = _n('v');
            _rz(z, eBKC, 'class', 29, e, s, gg);
            _(tAKC, eBKC);
            var bCKC = _oz(z, 30, e, s, gg);
            _(tAKC, bCKC);
            _(o8JC, tAKC);
            _(h5JC, o8JC);
            var o6JC = _v();
            _(h5JC, o6JC);
            if (_oz(z, 31, e, s, gg)) {
                o6JC.wxVkey = 1;
                var oDKC = _n('v');
                _rz(z, oDKC, 'class', 32, e, s, gg);
                var xEKC = _v();
                _(oDKC, xEKC);
                var oFKC = function (cHKC, fGKC, hIKC, gg) {
                    var cKKC = _n('v');
                    _rz(z, cKKC, 'class', 35, cHKC, fGKC, gg);
                    var oLKC = _n('v');
                    _rz(z, oLKC, 'class', 36, cHKC, fGKC, gg);
                    var lMKC = _oz(z, 37, cHKC, fGKC, gg);
                    _(oLKC, lMKC);
                    _(cKKC, oLKC);
                    var aNKC = _n('v');
                    _rz(z, aNKC, 'class', 38, cHKC, fGKC, gg);
                    var tOKC = _n('v');
                    _(aNKC, tOKC);
                    var ePKC = _mz(z, 'v', ['catchtap', 39, 'class', 1, 'data-index', 2], [], cHKC, fGKC, gg);
                    var bQKC = _oz(z, 42, cHKC, fGKC, gg);
                    _(ePKC, bQKC);
                    _(aNKC, ePKC);
                    _(cKKC, aNKC);
                    var oRKC = _mz(z, 'v', ['bindtap', 43, 'class', 1, 'data-index', 2, 'data-type', 3], [], cHKC, fGKC, gg);
                    var xSKC = _n('v');
                    _rz(z, xSKC, 'class', 47, cHKC, fGKC, gg);
                    var oTKC = _oz(z, 48, cHKC, fGKC, gg);
                    _(xSKC, oTKC);
                    _(oRKC, xSKC);
                    var fUKC = _n('v');
                    _rz(z, fUKC, 'class', 49, cHKC, fGKC, gg);
                    var cVKC = _v();
                    _(fUKC, cVKC);
                    if (_oz(z, 50, cHKC, fGKC, gg)) {
                        cVKC.wxVkey = 1;
                        var hWKC = _n('v');
                        var oXKC = _oz(z, 51, cHKC, fGKC, gg);
                        _(hWKC, oXKC);
                        _(cVKC, hWKC);
                    } else {
                        cVKC.wxVkey = 2;
                        var cYKC = _n('v');
                        _rz(z, cYKC, 'class', 52, cHKC, fGKC, gg);
                        var oZKC = _oz(z, 53, cHKC, fGKC, gg);
                        _(cYKC, oZKC);
                        _(cVKC, cYKC);
                    }
                    var l1KC = _n('v');
                    _rz(z, l1KC, 'class', 54, cHKC, fGKC, gg);
                    _(fUKC, l1KC);
                    cVKC.wxXCkey = 1;
                    _(oRKC, fUKC);
                    _(cKKC, oRKC);
                    var a2KC = _n('v');
                    _rz(z, a2KC, 'class', 55, cHKC, fGKC, gg);
                    var t3KC = _n('v');
                    _rz(z, t3KC, 'class', 56, cHKC, fGKC, gg);
                    var e4KC = _oz(z, 57, cHKC, fGKC, gg);
                    _(t3KC, e4KC);
                    _(a2KC, t3KC);
                    var b5KC = _n('v');
                    _rz(z, b5KC, 'class', 58, cHKC, fGKC, gg);
                    var o6KC = _mz(
                        z,
                        'input',
                        ['bindblur', 59, 'bindinput', 1, 'class', 2, 'data-path', 3, 'data-type', 4, 'placeholder', 5, 'placeholderClass', 6, 'type', 7, 'value', 8],
                        [],
                        cHKC,
                        fGKC,
                        gg
                    );
                    _(b5KC, o6KC);
                    var x7KC = _n('v');
                    _rz(z, x7KC, 'class', 68, cHKC, fGKC, gg);
                    var o8KC = _oz(z, 69, cHKC, fGKC, gg);
                    _(x7KC, o8KC);
                    _(b5KC, x7KC);
                    _(a2KC, b5KC);
                    _(cKKC, a2KC);
                    _(hIKC, cKKC);
                    return hIKC;
                };
                xEKC.wxXCkey = 2;
                _2z(z, 33, oFKC, e, s, gg, xEKC, 'item', 'index', 'index');
                _(o6JC, oDKC);
            }
            var f9KC = _mz(z, 'v', ['bindtap', 70, 'class', 1, 'data-type', 2], [], e, s, gg);
            var c0KC = _n('v');
            var hALC = _n('v');
            _rz(z, hALC, 'class', 73, e, s, gg);
            var oBLC = _oz(z, 74, e, s, gg);
            _(hALC, oBLC);
            _(c0KC, hALC);
            var cCLC = _n('v');
            _rz(z, cCLC, 'class', 75, e, s, gg);
            var oDLC = _oz(z, 76, e, s, gg);
            _(cCLC, oDLC);
            _(c0KC, cCLC);
            _(f9KC, c0KC);
            var lELC = _n('v');
            _rz(z, lELC, 'class', 77, e, s, gg);
            var aFLC = _v();
            _(lELC, aFLC);
            if (_oz(z, 78, e, s, gg)) {
                aFLC.wxVkey = 1;
                var tGLC = _n('text');
                var eHLC = _oz(z, 79, e, s, gg);
                _(tGLC, eHLC);
                _(aFLC, tGLC);
            } else {
                aFLC.wxVkey = 2;
                var bILC = _n('v');
                _rz(z, bILC, 'class', 80, e, s, gg);
                var oJLC = _oz(z, 81, e, s, gg);
                _(bILC, oJLC);
                _(aFLC, bILC);
            }
            var xKLC = _n('v');
            _rz(z, xKLC, 'class', 82, e, s, gg);
            _(lELC, xKLC);
            aFLC.wxXCkey = 1;
            _(f9KC, lELC);
            _(h5JC, f9KC);
            var c7JC = _v();
            _(h5JC, c7JC);
            if (_oz(z, 83, e, s, gg)) {
                c7JC.wxVkey = 1;
                var oLLC = _n('v');
                _rz(z, oLLC, 'class', 84, e, s, gg);
                var fMLC = _oz(z, 85, e, s, gg);
                _(oLLC, fMLC);
                _(c7JC, oLLC);
            }
            o6JC.wxXCkey = 1;
            c7JC.wxXCkey = 1;
            _(oRJC, h5JC);
            var oTJC = _v();
            _(oRJC, oTJC);
            if (_oz(z, 86, e, s, gg)) {
                oTJC.wxVkey = 1;
                var cNLC = _mz(z, 'v', ['bindtap', 87, 'class', 1], [], e, s, gg);
                var hOLC = _oz(z, 89, e, s, gg);
                _(cNLC, hOLC);
                _(oTJC, cNLC);
            } else if (_oz(z, 90, e, s, gg)) {
                oTJC.wxVkey = 2;
                var oPLC = _n('v');
                _rz(z, oPLC, 'class', 91, e, s, gg);
                var oRLC = _mz(z, 'v', ['bindtap', 92, 'class', 1, 'data-path', 2], [], e, s, gg);
                var lSLC = _n('v');
                _rz(z, lSLC, 'class', 95, e, s, gg);
                var aTLC = _oz(z, 96, e, s, gg);
                _(lSLC, aTLC);
                _(oRLC, lSLC);
                var tULC = _mz(z, 'switch', ['checked', 97, 'color', 1, 'style', 2], [], e, s, gg);
                _(oRLC, tULC);
                _(oPLC, oRLC);
                var cQLC = _v();
                _(oPLC, cQLC);
                if (_oz(z, 100, e, s, gg)) {
                    cQLC.wxVkey = 1;
                    var eVLC = _n('v');
                    _rz(z, eVLC, 'class', 101, e, s, gg);
                    var bWLC = _n('v');
                    _rz(z, bWLC, 'class', 102, e, s, gg);
                    var oXLC = _oz(z, 103, e, s, gg);
                    _(bWLC, oXLC);
                    _(eVLC, bWLC);
                    var xYLC = _mz(
                        z,
                        'input',
                        [
                            'bindblur',
                            104,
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
                            'placeholderClass',
                            7,
                            'value',
                            8
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(eVLC, xYLC);
                    _(cQLC, eVLC);
                }
                cQLC.wxXCkey = 1;
                _(oTJC, oPLC);
            }
            var oZLC = _n('v');
            _rz(z, oZLC, 'class', 113, e, s, gg);
            _(oRJC, oZLC);
            var f1LC = _mz(z, 'hw', ['bindconfirm', 114, 'okText', 1, 'type', 2], [], e, s, gg);
            _(oRJC, f1LC);
            cSJC.wxXCkey = 1;
            oTJC.wxXCkey = 1;
            _(cPJC, oRJC);
            var c2LC = _n('an');
            _rz(z, c2LC, 'id', 117, e, s, gg);
            _(cPJC, c2LC);
            _(r, cPJC);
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
                g = '$gwx10_XC_15';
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
    $gwx10_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'] = [
        $gwx10_XC_15,
        './packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'] = $gwx10_XC_15(
        './packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gr{align-items:center;background:#fff9e4;color:#58595b;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c668.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'ai1{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'af-,.',
            [1],
            'ai1{background:#fff}\n.',
            [1],
            'af-{align-items:center;display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'af-.',
            [1],
            'dpn{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'af-.',
            [1],
            'dpo{padding-right:',
            [0, 20],
            '}\n.',
            [1],
            'af-.',
            [1],
            'dpp{height:',
            [0, 136],
            '}\n.',
            [1],
            'af- .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'af- .',
            [1],
            't.',
            [1],
            'dpq{font-weight:700}\n.',
            [1],
            'af- .',
            [1],
            'ctq{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'af- .',
            [1],
            'dpr{align-items:center;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;width:',
            [0, 162],
            '}\n.',
            [1],
            'af- .',
            [1],
            'dpr .',
            [1],
            'ax3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d31b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 22],
            '}\n.',
            [1],
            'af- .',
            [1],
            'b0c{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'af- .',
            [1],
            'b0c .',
            [1],
            'dps{color:#9c9c9c}\n.',
            [1],
            'af- .',
            [1],
            'dpt{color:#58595b;font-size:',
            [0, 30],
            ';width:',
            [0, 526],
            '}\n.',
            [1],
            'af- .',
            [1],
            'dpt,.',
            [1],
            'bm-{align-items:center;display:flex;height:',
            [0, 80],
            ';line-height:1}\n.',
            [1],
            'bm-{border-top:1px solid rgba(0,0,0,.03);color:#ff6722;font-size:',
            [0, 24],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'brc{color:#9c9c9c}\n.',
            [1],
            'dpu{border-bottom:1px solid rgba(0,0,0,.03);border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            ' 0}\n.',
            [1],
            'dpu .',
            [1],
            'dpv{background:rgba(0,0,0,.03);border-radius:',
            [0, 16],
            ';margin:0 auto;position:relative;width:',
            [0, 686],
            '}\n.',
            [1],
            'dpu .',
            [1],
            'dpv:not(:first-child){margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ka{background:rgba(7,193,96,.08);border-radius:',
            [0, 16],
            ' 0 ',
            [0, 16],
            ' 0;color:var(--theme-color-green,#07c160);font-size:',
            [0, 26],
            ';height:',
            [0, 40],
            ';justify-content:center;left:0;position:absolute;top:0;width:',
            [0, 56],
            ';z-index:9}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2,.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ka{align-items:center;display:flex}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2{border-bottom:1px solid rgba(0,0,0,.03);height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2.',
            [1],
            'dpw{border-bottom:none;height:',
            [0, 112],
            '}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2 .',
            [1],
            'b34{align-items:center;border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 42],
            ';justify-content:center;line-height:1;width:',
            [0, 84],
            '}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2 .',
            [1],
            'ai3{color:#151516;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2 .',
            [1],
            'f6{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2 .',
            [1],
            'f6 .',
            [1],
            'cx0{color:#9c9c9c}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2 .',
            [1],
            'ah4{border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';color:#58595b;height:',
            [0, 66],
            ';justify-content:space-between;padding:0 ',
            [0, 16],
            ';width:',
            [0, 208],
            '}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2 .',
            [1],
            'ah4,.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2 .',
            [1],
            'ah4 .',
            [1],
            'dpx{align-items:center;display:flex;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'dpu .',
            [1],
            'dpv .',
            [1],
            'ai2 .',
            [1],
            'ah4 .',
            [1],
            'dpx{color:#ff6722;height:',
            [0, 60],
            ';width:',
            [0, 120],
            '}\n.',
            [1],
            'dph{align-items:center;background:#fff;color:#fa5151;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:center;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'dph,.',
            [1],
            'dpy{width:100%}\n.',
            [1],
            'dpy{height:',
            [0, 16],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/acgEditShippingTemplate/acgEditShippingTemplate.wxss'
        }
    );
}
