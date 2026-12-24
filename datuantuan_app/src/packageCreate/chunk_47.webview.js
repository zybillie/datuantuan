$gwx10_XC_42 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_42 || [];
        function gz$gwx10_XC_42_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'move']);
                Z([3, 'v2']);
                Z([3, 'aw2']);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']]]);
                Z([[7], [3, 'content']]);
                Z([3, 'dd']);
                Z([a, [[7], [3, 'content']]]);
                Z([3, 'ha']);
                Z([3, 'cancel']);
                Z([3, 'u6']);
                Z([a, [[7], [3, 'cancelText']]]);
                Z([3, 'confirm']);
                Z([3, 'lf']);
                Z([a, [[7], [3, 'confirmText']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1;
        }
        function gz$gwx10_XC_42_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '编辑'],
                        [1, '创建']
                    ],
                    [3, '运费模板']
                ]);
                Z([3, 'b6p']);
                Z([3, 'aiy']);
                Z([3, 'baf d6p']);
                Z([3, 'bkl']);
                Z([3, '模板名称']);
                Z([3, 'template-name-input']);
                Z([1, false]);
                Z([3, 'handleInput']);
                Z(z[9]);
                Z([3, 'cx1']);
                Z([3, '40']);
                Z([3, 'materialName']);
                Z([3, '-1']);
                Z([3, '如：生鲜专用模板']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'materialName']]);
                Z(z[3]);
                Z([3, 'baf']);
                Z(z[5]);
                Z([3, '运费规则']);
                Z([3, 'handleDeliverRuleAdd']);
                Z([3, 'd6q']);
                Z([3, 'd6r']);
                Z([3, ' 添加规则 ']);
                Z([[6], [[7], [3, 'shippingCostRegions']], [3, 'length']]);
                Z([3, 'd6s d6t']);
                Z([[7], [3, 'shippingCostRegions']]);
                Z([3, 'index']);
                Z([3, 'd6u']);
                Z([3, 'd6v']);
                Z([3, 'ky']);
                Z([
                    a,
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'handleDeliverRuleRemove']);
                Z([3, 'b34']);
                Z([[7], [3, 'index']]);
                Z([3, '删除']);
                Z([3, 'gotoChooseArea']);
                Z([3, 'rt rule-area']);
                Z(z[36]);
                Z([[6], [[7], [3, 'LOCATION_SELECT_TYPE']], [3, 'shippingCostArea']]);
                Z([3, 'row-left lj']);
                Z([3, '选择省市']);
                Z([3, 'ru']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'regionList']], [3, 'length']]);
                Z([3, 'lk']);
                Z([a, [3, '已选'], [[6], [[6], [[7], [3, 'item']], [3, 'regionList']], [3, 'length']], [3, '个省市']]);
                Z([3, 'v4']);
                Z([3, '去选择']);
                Z([3, 'c6']);
                Z([3, 'gotoManageDeliverRule']);
                Z([3, 'rt rule-charge']);
                Z(z[36]);
                Z(z[42]);
                Z([3, '对应运费规则']);
                Z(z[44]);
                Z([[6], [[7], [3, 'item']], [3, 'rule']]);
                Z(z[46]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'rule']]]);
                Z(z[48]);
                Z([3, '去设置']);
                Z(z[50]);
                Z(z[38]);
                Z([3, 'd6s d6w']);
                Z([[6], [[7], [3, 'LOCATION_SELECT_TYPE']], [3, 'noShippingArea']]);
                Z(z[42]);
                Z([3, '不配送地区']);
                Z(z[44]);
                Z([[6], [[7], [3, 'noShippingRegions']], [3, 'length']]);
                Z(z[46]);
                Z([a, [3, '已选择'], [[6], [[7], [3, 'noShippingRegions']], [3, 'length']], z[47][3]]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z([[7], [3, 'freeShippingRegionsCount']]);
                Z([3, 'd6s d6x dnd']);
                Z([a, [3, '未设置的'], [[7], [3, 'freeShippingRegionsCount']], [3, '个省市（全部地区/部分地区）默认包邮']]);
                Z([[7], [3, 'isEdit']]);
                Z(z[3]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'd6y']);
                Z([3, 'showDeleteConfirmDialog']);
                Z([3, '删除运费模板']);
                Z([3, 'dt1']);
                Z([3, 'dt2']);
                Z([3, 'handleSubmitTap']);
                Z([3, 'a4p bcp']);
                Z([3, '保存']);
                Z([[7], [3, 'showDeleteConfirmDialog']]);
                Z(z[80]);
                Z(z[80]);
                Z([3, 'handleDeleteConfirmDialogConfirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'goodsCount']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, '该模板已用于'],
                            [[7], [3, 'goodsCount']]
                        ],
                        [1, '个商品；删除后，这些商品将默认包邮']
                    ],
                    [1, '']
                ]);
                Z(z[82]);
                Z([3, '确定删除该运费模版吗？']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_42 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_42 = true;
        var x = ['./packageCreate/pages/deliverTemplateManage/a/a.wxml', './packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_42_1();
            var a6DF = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var t7DF = _mz(z, 'v', ['catchtap', 2, 'class', 1], [], e, s, gg);
            var e8DF = _n('v');
            _rz(z, e8DF, 'class', 4, e, s, gg);
            var o0DF = _n('v');
            _rz(z, o0DF, 'class', 5, e, s, gg);
            var xAEF = _oz(z, 6, e, s, gg);
            _(o0DF, xAEF);
            _(e8DF, o0DF);
            var b9DF = _v();
            _(e8DF, b9DF);
            if (_oz(z, 7, e, s, gg)) {
                b9DF.wxVkey = 1;
                var oBEF = _n('v');
                _rz(z, oBEF, 'class', 8, e, s, gg);
                var fCEF = _oz(z, 9, e, s, gg);
                _(oBEF, fCEF);
                _(b9DF, oBEF);
            }
            b9DF.wxXCkey = 1;
            _(t7DF, e8DF);
            var cDEF = _n('v');
            _rz(z, cDEF, 'class', 10, e, s, gg);
            var hEEF = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
            var oFEF = _oz(z, 13, e, s, gg);
            _(hEEF, oFEF);
            _(cDEF, hEEF);
            var cGEF = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
            var oHEF = _oz(z, 16, e, s, gg);
            _(cGEF, oHEF);
            _(cDEF, cGEF);
            _(t7DF, cDEF);
            _(a6DF, t7DF);
            _(r, a6DF);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_42_2();
            var aJEF = _n('r');
            _rz(z, aJEF, 'style', 0, e, s, gg);
            var eLEF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aJEF, eLEF);
            var bMEF = _n('v');
            _rz(z, bMEF, 'class', 2, e, s, gg);
            var xOEF = _n('v');
            _rz(z, xOEF, 'class', 3, e, s, gg);
            var oPEF = _n('v');
            _rz(z, oPEF, 'class', 4, e, s, gg);
            var fQEF = _n('v');
            _rz(z, fQEF, 'class', 5, e, s, gg);
            var cREF = _oz(z, 6, e, s, gg);
            _(fQEF, cREF);
            _(oPEF, fQEF);
            var hSEF = _n('v');
            _rz(z, hSEF, 'class', 7, e, s, gg);
            var oTEF = _mz(
                z,
                'textarea',
                [
                    'autoHeight',
                    -1,
                    'disableDefaultPadding',
                    -1,
                    'adjustPosition',
                    8,
                    'bindblur',
                    1,
                    'bindinput',
                    2,
                    'class',
                    3,
                    'cursorSpacing',
                    4,
                    'data-key',
                    5,
                    'maxlength',
                    6,
                    'placeholder',
                    7,
                    'placeholderStyle',
                    8,
                    'value',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(hSEF, oTEF);
            _(oPEF, hSEF);
            _(xOEF, oPEF);
            _(bMEF, xOEF);
            var cUEF = _n('v');
            _rz(z, cUEF, 'class', 18, e, s, gg);
            var aXEF = _n('v');
            _rz(z, aXEF, 'class', 19, e, s, gg);
            var tYEF = _n('v');
            _rz(z, tYEF, 'class', 20, e, s, gg);
            var eZEF = _oz(z, 21, e, s, gg);
            _(tYEF, eZEF);
            _(aXEF, tYEF);
            var b1EF = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
            var o2EF = _n('v');
            _rz(z, o2EF, 'class', 24, e, s, gg);
            _(b1EF, o2EF);
            var x3EF = _oz(z, 25, e, s, gg);
            _(b1EF, x3EF);
            _(aXEF, b1EF);
            _(cUEF, aXEF);
            var oVEF = _v();
            _(cUEF, oVEF);
            if (_oz(z, 26, e, s, gg)) {
                oVEF.wxVkey = 1;
                var o4EF = _n('v');
                _rz(z, o4EF, 'class', 27, e, s, gg);
                var f5EF = _v();
                _(o4EF, f5EF);
                var c6EF = function (o8EF, h7EF, c9EF, gg) {
                    var lAFF = _n('v');
                    _rz(z, lAFF, 'class', 30, o8EF, h7EF, gg);
                    var aBFF = _n('v');
                    _rz(z, aBFF, 'class', 31, o8EF, h7EF, gg);
                    var tCFF = _n('v');
                    _rz(z, tCFF, 'class', 32, o8EF, h7EF, gg);
                    var eDFF = _oz(z, 33, o8EF, h7EF, gg);
                    _(tCFF, eDFF);
                    _(aBFF, tCFF);
                    var bEFF = _mz(z, 'v', ['catchtap', 34, 'class', 1, 'data-index', 2], [], o8EF, h7EF, gg);
                    var oFFF = _oz(z, 37, o8EF, h7EF, gg);
                    _(bEFF, oFFF);
                    _(aBFF, bEFF);
                    _(lAFF, aBFF);
                    var xGFF = _mz(z, 'v', ['bindtap', 38, 'class', 1, 'data-index', 2, 'data-type', 3], [], o8EF, h7EF, gg);
                    var oHFF = _n('text');
                    _rz(z, oHFF, 'class', 42, o8EF, h7EF, gg);
                    var fIFF = _oz(z, 43, o8EF, h7EF, gg);
                    _(oHFF, fIFF);
                    _(xGFF, oHFF);
                    var cJFF = _n('v');
                    _rz(z, cJFF, 'class', 44, o8EF, h7EF, gg);
                    var hKFF = _v();
                    _(cJFF, hKFF);
                    if (_oz(z, 45, o8EF, h7EF, gg)) {
                        hKFF.wxVkey = 1;
                        var oLFF = _n('text');
                        _rz(z, oLFF, 'class', 46, o8EF, h7EF, gg);
                        var cMFF = _oz(z, 47, o8EF, h7EF, gg);
                        _(oLFF, cMFF);
                        _(hKFF, oLFF);
                    } else {
                        hKFF.wxVkey = 2;
                        var oNFF = _n('text');
                        _rz(z, oNFF, 'class', 48, o8EF, h7EF, gg);
                        var lOFF = _oz(z, 49, o8EF, h7EF, gg);
                        _(oNFF, lOFF);
                        _(hKFF, oNFF);
                    }
                    var aPFF = _n('v');
                    _rz(z, aPFF, 'class', 50, o8EF, h7EF, gg);
                    _(cJFF, aPFF);
                    hKFF.wxXCkey = 1;
                    _(xGFF, cJFF);
                    _(lAFF, xGFF);
                    var tQFF = _mz(z, 'v', ['bindtap', 51, 'class', 1, 'data-index', 2], [], o8EF, h7EF, gg);
                    var eRFF = _n('text');
                    _rz(z, eRFF, 'class', 54, o8EF, h7EF, gg);
                    var bSFF = _oz(z, 55, o8EF, h7EF, gg);
                    _(eRFF, bSFF);
                    _(tQFF, eRFF);
                    var oTFF = _n('v');
                    _rz(z, oTFF, 'class', 56, o8EF, h7EF, gg);
                    var xUFF = _v();
                    _(oTFF, xUFF);
                    if (_oz(z, 57, o8EF, h7EF, gg)) {
                        xUFF.wxVkey = 1;
                        var oVFF = _n('text');
                        _rz(z, oVFF, 'class', 58, o8EF, h7EF, gg);
                        var fWFF = _oz(z, 59, o8EF, h7EF, gg);
                        _(oVFF, fWFF);
                        _(xUFF, oVFF);
                    } else {
                        xUFF.wxVkey = 2;
                        var cXFF = _n('text');
                        _rz(z, cXFF, 'class', 60, o8EF, h7EF, gg);
                        var hYFF = _oz(z, 61, o8EF, h7EF, gg);
                        _(cXFF, hYFF);
                        _(xUFF, cXFF);
                    }
                    var oZFF = _n('v');
                    _rz(z, oZFF, 'class', 62, o8EF, h7EF, gg);
                    _(oTFF, oZFF);
                    xUFF.wxXCkey = 1;
                    _(tQFF, oTFF);
                    _(lAFF, tQFF);
                    _(c9EF, lAFF);
                    return c9EF;
                };
                f5EF.wxXCkey = 2;
                _2z(z, 28, c6EF, e, s, gg, f5EF, 'item', 'index', 'index');
                _(oVEF, o4EF);
            }
            var c1FF = _mz(z, 'v', ['bindtap', 63, 'class', 1, 'data-type', 2], [], e, s, gg);
            var o2FF = _n('text');
            _rz(z, o2FF, 'class', 66, e, s, gg);
            var l3FF = _oz(z, 67, e, s, gg);
            _(o2FF, l3FF);
            _(c1FF, o2FF);
            var a4FF = _n('v');
            _rz(z, a4FF, 'class', 68, e, s, gg);
            var t5FF = _v();
            _(a4FF, t5FF);
            if (_oz(z, 69, e, s, gg)) {
                t5FF.wxVkey = 1;
                var e6FF = _n('text');
                _rz(z, e6FF, 'class', 70, e, s, gg);
                var b7FF = _oz(z, 71, e, s, gg);
                _(e6FF, b7FF);
                _(t5FF, e6FF);
            } else {
                t5FF.wxVkey = 2;
                var o8FF = _n('text');
                _rz(z, o8FF, 'class', 72, e, s, gg);
                var x9FF = _oz(z, 73, e, s, gg);
                _(o8FF, x9FF);
                _(t5FF, o8FF);
            }
            var o0FF = _n('v');
            _rz(z, o0FF, 'class', 74, e, s, gg);
            _(a4FF, o0FF);
            t5FF.wxXCkey = 1;
            _(c1FF, a4FF);
            _(cUEF, c1FF);
            var lWEF = _v();
            _(cUEF, lWEF);
            if (_oz(z, 75, e, s, gg)) {
                lWEF.wxVkey = 1;
                var fAGF = _n('v');
                _rz(z, fAGF, 'class', 76, e, s, gg);
                var cBGF = _n('text');
                var hCGF = _oz(z, 77, e, s, gg);
                _(cBGF, hCGF);
                _(fAGF, cBGF);
                _(lWEF, fAGF);
            }
            oVEF.wxXCkey = 1;
            lWEF.wxXCkey = 1;
            _(bMEF, cUEF);
            var oNEF = _v();
            _(bMEF, oNEF);
            if (_oz(z, 78, e, s, gg)) {
                oNEF.wxVkey = 1;
                var oDGF = _n('v');
                _rz(z, oDGF, 'class', 79, e, s, gg);
                var cEGF = _mz(z, 'v', ['bindtap', 80, 'class', 1, 'data-path', 2], [], e, s, gg);
                var oFGF = _oz(z, 83, e, s, gg);
                _(cEGF, oFGF);
                _(oDGF, cEGF);
                _(oNEF, oDGF);
            }
            var lGGF = _n('t');
            _(bMEF, lGGF);
            oNEF.wxXCkey = 1;
            _(aJEF, bMEF);
            var aHGF = _n('v');
            _rz(z, aHGF, 'class', 84, e, s, gg);
            var tIGF = _n('v');
            _rz(z, tIGF, 'class', 85, e, s, gg);
            var eJGF = _mz(z, 'v', ['bindtap', 86, 'class', 1], [], e, s, gg);
            var bKGF = _oz(z, 88, e, s, gg);
            _(eJGF, bKGF);
            _(tIGF, eJGF);
            _(aHGF, tIGF);
            var oLGF = _n('t');
            _(aHGF, oLGF);
            _(aJEF, aHGF);
            var tKEF = _v();
            _(aJEF, tKEF);
            if (_oz(z, 89, e, s, gg)) {
                tKEF.wxVkey = 1;
                var xMGF = _mz(z, 'mj', ['bind:cancel', 90, 'bind:close', 1, 'bind:confirm', 2, 'content', 3, 'data-path', 4, 'title', 5], [], e, s, gg);
                _(tKEF, xMGF);
            }
            tKEF.wxXCkey = 1;
            tKEF.wxXCkey = 3;
            _(r, aJEF);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx10_XC_42';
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
    $gwx10_XC_42();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/a/a.wxml'] = [$gwx10_XC_42, './packageCreate/pages/deliverTemplateManage/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/a/a.wxml'] = $gwx10_XC_42('./packageCreate/pages/deliverTemplateManage/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml'] = [
        $gwx10_XC_42,
        './packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml'
    ];
} else {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml'] = $gwx10_XC_42('./packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'v2{background:#fff;border-radius:',
            [0, 20],
            ';padding-top:',
            [0, 56],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'aw2{color:#151516;margin:0 ',
            [0, 36],
            ' ',
            [0, 56],
            ';text-align:center}\n.',
            [1],
            'aw2 .',
            [1],
            't{font-size:',
            [0, 34],
            '}\n.',
            [1],
            'aw2 .',
            [1],
            'dd,.',
            [1],
            'aw2 .',
            [1],
            't{line-height:',
            [0, 34],
            '}\n.',
            [1],
            'aw2 .',
            [1],
            'dd{color:#9c9c9c;font-size:',
            [0, 30],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'ha{border-top:',
            [0, 1],
            ' solid #f5f5f5}\n.',
            [1],
            'ha .',
            [1],
            'lf,.',
            [1],
            'ha .',
            [1],
            'u6{display:inline-block;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 92],
            ';padding:',
            [0, 30],
            ' auto;text-align:center;width:50%}\n.',
            [1],
            'ha .',
            [1],
            'lf{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ha .',
            [1],
            'u6{border-right:',
            [0, 1],
            ' solid #f5f5f5;color:#a6a6a6}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/deliverTemplateManage/a/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b6p{padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'b6p::after{content:"";display:block;height:',
            [0, 24],
            '}\n.',
            [1],
            'dt1{background-color:#fff;border-top:1px solid #f7f7f7;bottom:0;left:0;position:fixed}\n.',
            [1],
            'dt1 .',
            [1],
            'dt2{align-items:center;display:flex;height:',
            [0, 138],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            ';width:100vw}\n.',
            [1],
            'dt1 .',
            [1],
            'dt2 .',
            [1],
            'a4p{border-radius:',
            [0, 8],
            ';flex:1;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n.',
            [1],
            'dt1 .',
            [1],
            'dt2 .',
            [1],
            'bcp{background-color:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'aiy{background-color:#fff}\n.',
            [1],
            'aiy + .',
            [1],
            'aiy{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'baf{align-items:center;display:flex;height:',
            [0, 112],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100vw}\n.',
            [1],
            'aiy .',
            [1],
            'baf.',
            [1],
            'd6p{align-items:flex-start;height:auto;padding:',
            [0, 30],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'baf.',
            [1],
            'd6p .',
            [1],
            'bkl{line-height:',
            [0, 38],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'baf .',
            [1],
            'bkl{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'aiy .',
            [1],
            'baf .',
            [1],
            'cx1{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 38],
            ';white-space:pre-wrap;width:',
            [0, 526],
            ';word-break:break-all}\n.',
            [1],
            'aiy .',
            [1],
            'baf .',
            [1],
            'd6q{align-items:center;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:#00c867;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 46],
            ';justify-content:center;line-height:1;width:',
            [0, 162],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'baf .',
            [1],
            'd6q .',
            [1],
            'd6r{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/fb44.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 30],
            ';width:',
            [0, 30],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6s{border-top:1px solid #f7f7f7;font-size:',
            [0, 30],
            ';padding:0 ',
            [0, 32],
            ';width:100vw}\n.',
            [1],
            'aiy .',
            [1],
            'd6s .',
            [1],
            'lj{color:#151516}\n.',
            [1],
            'aiy .',
            [1],
            'd6s .',
            [1],
            'v4{color:#9c9c9c}\n.',
            [1],
            'aiy .',
            [1],
            'd6s .',
            [1],
            'lk{-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#58595b;display:-webkit-box;line-height:',
            [0, 44],
            ';max-height:',
            [0, 88],
            ';max-width:',
            [0, 380],
            ';overflow:hidden;text-overflow:ellipsis}\n.',
            [1],
            'aiy .',
            [1],
            'd6s .',
            [1],
            'c6{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/41f9.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 44],
            ';margin-left:',
            [0, 10],
            ';width:',
            [0, 22],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6t{padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u{background-color:rgba(0,0,0,.02);border-radius:',
            [0, 16],
            ';overflow:hidden;position:relative;width:100%}\n.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u .',
            [1],
            'd6v{align-items:center;display:flex;height:',
            [0, 90],
            ';justify-content:flex-end;padding:0 ',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u .',
            [1],
            'd6v .',
            [1],
            'b34{border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#58595b;height:',
            [0, 42],
            ';width:',
            [0, 84],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u .',
            [1],
            'd6v .',
            [1],
            'b34,.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u .',
            [1],
            'd6v .',
            [1],
            'ky{align-items:center;display:flex;font-size:',
            [0, 26],
            ';justify-content:center}\n.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u .',
            [1],
            'd6v .',
            [1],
            'ky{background:rgba(7,193,96,.12);border-radius:',
            [0, 16],
            ' 0 ',
            [0, 16],
            ' 0;color:var(--theme-color-green,#07c160);height:',
            [0, 40],
            ';left:0;position:absolute;top:0;width:',
            [0, 56],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u .',
            [1],
            'rt{border-top:1px solid #f4f4f4;display:flex;justify-content:space-between;padding:',
            [0, 32],
            ' ',
            [0, 30],
            ' ',
            [0, 32],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u .',
            [1],
            'rt .',
            [1],
            'ru{align-items:center;display:flex}\n.',
            [1],
            'aiy .',
            [1],
            'd6t .',
            [1],
            'd6u + .',
            [1],
            'd6u{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6w{height:',
            [0, 96],
            ';justify-content:space-between}\n.',
            [1],
            'aiy .',
            [1],
            'd6w,.',
            [1],
            'aiy .',
            [1],
            'd6w .',
            [1],
            'ru,.',
            [1],
            'aiy .',
            [1],
            'd6x{align-items:center;display:flex}\n.',
            [1],
            'aiy .',
            [1],
            'd6x{font-size:',
            [0, 26],
            ';height:',
            [0, 84],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6x.',
            [1],
            'dnd{color:#ff6722}\n.',
            [1],
            'aiy .',
            [1],
            'd6y{color:#fa5151;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';line-height:',
            [0, 96],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/deliverTemplateManage/deliverTemplateManage.wxss'
        }
    );
}
