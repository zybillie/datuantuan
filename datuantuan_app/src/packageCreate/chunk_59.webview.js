$gwx10_XC_55 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_55 || [];
        function gz$gwx10_XC_55_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置配送运费']);
                Z([3, 'be5']);
                Z([3, 'd9q']);
                Z([[7], [3, 'distributionTabList']]);
                Z([3, 'freeType']);
                Z([3, 'handleChangeTabType']);
                Z([3, 'cgw']);
                Z([[6], [[7], [3, 'item']], [3, 'freeType']]);
                Z([
                    a,
                    [3, 'wp '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isSelected']],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'value']]]);
                Z([3, 'aiy de-']);
                Z([3, 'b4s']);
                Z([3, 't']);
                Z([3, '运费设置']);
                Z([3, 'd9r']);
                Z([3, 'handleChargeTypeSelect']);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'chargeTypeList']]);
                Z([3, 'd6l']);
                Z([
                    [2, '?:'],
                    [[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'onlyFirstCharge']],
                    [1, 1],
                    [1, 0]
                ]);
                Z([3, 'aiy money-box']);
                Z(z[12]);
                Z(z[13]);
                Z([3, '金额设置']);
                Z([3, 'ctr']);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentTabType']],
                    [[6], [[7], [3, 'distributionFreeType']], [3, 'NOT_FREE']]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'onlyFirstCharge']]
                ]);
                Z(z[15]);
                Z([3, 'handleSetDefault']);
                Z([[4], [[5], [[5], [[9], [[8], 'value', [1, 0]], [[8], 'label', [1, '固定运费']]]], [[9], [[8], 'value', [1, 1]], [[8], 'label', [1, '按件计费']]]]]);
                Z(z[18]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'switchStatus']],
                    [1, 1],
                    [1, 0]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'switchStatus']],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'onlyFirstCharge']]
                    ]
                ]);
                Z([3, 'dd']);
                Z([3, 'd6n']);
                Z([3, 'd6o']);
                Z([3, '订单低于']);
                Z([3, 'handleInput']);
                Z([3, 'v5 ah0']);
                Z([a, [3, 'distributionTabMap.'], [[7], [3, 'currentTabType']], [3, '.startStand']]);
                Z([3, 'an6']);
                Z([3, '件']);
                Z([3, 'number']);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'startStand']]);
                Z(z[35]);
                Z([3, '配送运费']);
                Z(z[37]);
                Z(z[38]);
                Z([a, z[39][1], z[39][2], [3, '.startFeeYuan']]);
                Z(z[40]);
                Z([3, '元']);
                Z([3, 'digit']);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'startFeeYuan']]);
                Z(z[34]);
                Z(z[35]);
                Z([3, '每次增加']);
                Z(z[37]);
                Z(z[38]);
                Z([a, z[39][1], z[39][2], [3, '..addStand']]);
                Z(z[40]);
                Z(z[41]);
                Z(z[42]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'addStand']]);
                Z(z[35]);
                Z([3, '运费增加']);
                Z(z[37]);
                Z(z[38]);
                Z([a, z[39][1], z[39][2], [3, '.addFeeYuan']]);
                Z(z[40]);
                Z(z[50]);
                Z(z[51]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'addFeeYuan']]);
                Z([
                    a,
                    [3, 'dd '],
                    [
                        [2, '?:'],
                        [[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'onlyFirstCharge']],
                        [1, 'ctp'],
                        [1, '']
                    ]
                ]);
                Z(z[34]);
                Z(z[35]);
                Z([3, '设置固定运费金额']);
                Z([3, 'handleInputBaseCost']);
                Z([3, 'v5']);
                Z(z[39][2]);
                Z(z[40]);
                Z(z[50]);
                Z(z[51]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'baseCostYuan']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentTabType']],
                    [[6], [[7], [3, 'distributionFreeType']], [3, 'AMOUNT']]
                ]);
                Z([3, 'dd ctp']);
                Z(z[34]);
                Z(z[35]);
                Z([3, '订单总价满']);
                Z([3, 'handleInputFreeStandard']);
                Z(z[77]);
                Z(z[39][2]);
                Z(z[40]);
                Z(z[50]);
                Z(z[42]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'freeStandardYuan']]);
                Z([3, '包配送']);
                Z(z[34]);
                Z(z[35]);
                Z([3, '不满足需补']);
                Z(z[76]);
                Z(z[77]);
                Z(z[39][2]);
                Z(z[40]);
                Z(z[50]);
                Z(z[51]);
                Z(z[82]);
                Z([3, '配送费']);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentTabType']],
                    [[6], [[7], [3, 'distributionFreeType']], [3, 'NUM']]
                ]);
                Z(z[84]);
                Z(z[34]);
                Z(z[35]);
                Z([3, '订单件数满']);
                Z(z[88]);
                Z(z[77]);
                Z(z[39][2]);
                Z(z[40]);
                Z(z[41]);
                Z(z[42]);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'freeStandard']]);
                Z(z[95]);
                Z(z[34]);
                Z(z[35]);
                Z(z[98]);
                Z(z[76]);
                Z(z[77]);
                Z(z[39][2]);
                Z(z[40]);
                Z(z[50]);
                Z(z[51]);
                Z(z[82]);
                Z(z[106]);
                Z([3, 'aiy d9s']);
                Z(z[13]);
                Z([3, '配送说明']);
                Z(z[24]);
                Z([3, 'handleInputDesc']);
                Z([3, '50']);
                Z([3, '请输入配送说明，告诉团员您可配送范围']);
                Z([3, 'aam']);
                Z([[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'intraCityTemplateDesc']]);
                Z([3, 'd9t']);
                Z([3, 'g5']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[6], [[6], [[7], [3, 'distributionTabMap']], [[7], [3, 'currentTabType']]], [3, 'intraCityTemplateDesc']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, '/50']);
                Z([3, 'dt1']);
                Z([3, 'dt2']);
                Z([3, 'handleSubmit']);
                Z([3, 'lm']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_55 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_55 = true;
        var x = ['./packageCreate/pages/localDistribution/localDistribution.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_55_1();
            var oR9F = _n('r');
            _rz(z, oR9F, 'style', 0, e, s, gg);
            var cS9F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oR9F, cS9F);
            var oT9F = _n('v');
            _rz(z, oT9F, 'class', 2, e, s, gg);
            var lU9F = _n('v');
            _rz(z, lU9F, 'class', 3, e, s, gg);
            var aV9F = _v();
            _(lU9F, aV9F);
            var tW9F = function (bY9F, eX9F, oZ9F, gg) {
                var o29F = _mz(z, 'v', ['bindtap', 6, 'class', 1, 'data-tab-type', 2], [], bY9F, eX9F, gg);
                var f39F = _n('v');
                _rz(z, f39F, 'class', 9, bY9F, eX9F, gg);
                var c49F = _oz(z, 10, bY9F, eX9F, gg);
                _(f39F, c49F);
                _(o29F, f39F);
                _(oZ9F, o29F);
                return oZ9F;
            };
            aV9F.wxXCkey = 2;
            _2z(z, 4, tW9F, e, s, gg, aV9F, 'item', 'index', 'freeType');
            _(oT9F, lU9F);
            var h59F = _n('v');
            _rz(z, h59F, 'class', 11, e, s, gg);
            var o69F = _n('v');
            _rz(z, o69F, 'class', 12, e, s, gg);
            var c79F = _n('v');
            _rz(z, c79F, 'class', 13, e, s, gg);
            var o89F = _oz(z, 14, e, s, gg);
            _(c79F, o89F);
            _(o69F, c79F);
            _(h59F, o69F);
            var l99F = _n('v');
            _rz(z, l99F, 'class', 15, e, s, gg);
            var a09F = _mz(z, 'mh', ['bind:select', 16, 'items', 1, 'radioClass', 2, 'value', 3], [], e, s, gg);
            _(l99F, a09F);
            _(h59F, l99F);
            _(oT9F, h59F);
            var tA0F = _n('v');
            _rz(z, tA0F, 'class', 20, e, s, gg);
            var eB0F = _n('v');
            _rz(z, eB0F, 'class', 21, e, s, gg);
            var bC0F = _n('v');
            _rz(z, bC0F, 'class', 22, e, s, gg);
            var oD0F = _oz(z, 23, e, s, gg);
            _(bC0F, oD0F);
            _(eB0F, bC0F);
            _(tA0F, eB0F);
            var xE0F = _n('v');
            _rz(z, xE0F, 'class', 24, e, s, gg);
            var oF0F = _v();
            _(xE0F, oF0F);
            if (_oz(z, 25, e, s, gg)) {
                oF0F.wxVkey = 1;
                var fG0F = _v();
                _(oF0F, fG0F);
                if (_oz(z, 26, e, s, gg)) {
                    fG0F.wxVkey = 1;
                    var hI0F = _n('v');
                    _rz(z, hI0F, 'class', 27, e, s, gg);
                    var oJ0F = _mz(z, 'mh', ['bind:select', 28, 'items', 1, 'radioClass', 2, 'value', 3], [], e, s, gg);
                    _(hI0F, oJ0F);
                    _(fG0F, hI0F);
                }
                var cH0F = _v();
                _(oF0F, cH0F);
                if (_oz(z, 32, e, s, gg)) {
                    cH0F.wxVkey = 1;
                    var cK0F = _n('v');
                    _rz(z, cK0F, 'class', 33, e, s, gg);
                    var oL0F = _n('v');
                    _rz(z, oL0F, 'class', 34, e, s, gg);
                    var lM0F = _n('v');
                    _rz(z, lM0F, 'class', 35, e, s, gg);
                    var aN0F = _n('text');
                    var tO0F = _oz(z, 36, e, s, gg);
                    _(aN0F, tO0F);
                    _(lM0F, aN0F);
                    var eP0F = _mz(z, 'mi', ['bind:input', 37, 'class', 1, 'data-key', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(lM0F, eP0F);
                    _(oL0F, lM0F);
                    var bQ0F = _n('v');
                    _rz(z, bQ0F, 'class', 44, e, s, gg);
                    var oR0F = _n('text');
                    var xS0F = _oz(z, 45, e, s, gg);
                    _(oR0F, xS0F);
                    _(bQ0F, oR0F);
                    var oT0F = _mz(z, 'mi', ['bind:input', 46, 'class', 1, 'data-key', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(bQ0F, oT0F);
                    _(oL0F, bQ0F);
                    _(cK0F, oL0F);
                    var fU0F = _n('v');
                    _rz(z, fU0F, 'class', 53, e, s, gg);
                    var cV0F = _n('v');
                    _rz(z, cV0F, 'class', 54, e, s, gg);
                    var hW0F = _n('text');
                    var oX0F = _oz(z, 55, e, s, gg);
                    _(hW0F, oX0F);
                    _(cV0F, hW0F);
                    var cY0F = _mz(z, 'mi', ['bind:input', 56, 'class', 1, 'data-key', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(cV0F, cY0F);
                    _(fU0F, cV0F);
                    var oZ0F = _n('v');
                    _rz(z, oZ0F, 'class', 63, e, s, gg);
                    var l10F = _n('text');
                    var a20F = _oz(z, 64, e, s, gg);
                    _(l10F, a20F);
                    _(oZ0F, l10F);
                    var t30F = _mz(z, 'mi', ['bind:input', 65, 'class', 1, 'data-key', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(oZ0F, t30F);
                    _(fU0F, oZ0F);
                    _(cK0F, fU0F);
                    _(cH0F, cK0F);
                } else {
                    cH0F.wxVkey = 2;
                    var e40F = _n('v');
                    _rz(z, e40F, 'class', 72, e, s, gg);
                    var b50F = _n('v');
                    _rz(z, b50F, 'class', 73, e, s, gg);
                    var o60F = _n('v');
                    _rz(z, o60F, 'class', 74, e, s, gg);
                    var x70F = _n('text');
                    var o80F = _oz(z, 75, e, s, gg);
                    _(x70F, o80F);
                    _(o60F, x70F);
                    var f90F = _mz(z, 'mi', ['bind:input', 76, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(o60F, f90F);
                    _(b50F, o60F);
                    _(e40F, b50F);
                    _(cH0F, e40F);
                }
                fG0F.wxXCkey = 1;
                fG0F.wxXCkey = 3;
                cH0F.wxXCkey = 1;
                cH0F.wxXCkey = 3;
                cH0F.wxXCkey = 3;
            } else if (_oz(z, 83, e, s, gg)) {
                oF0F.wxVkey = 2;
                var c00F = _n('v');
                _rz(z, c00F, 'class', 84, e, s, gg);
                var hAAG = _n('v');
                _rz(z, hAAG, 'class', 85, e, s, gg);
                var oBAG = _n('v');
                _rz(z, oBAG, 'class', 86, e, s, gg);
                var cCAG = _n('text');
                var oDAG = _oz(z, 87, e, s, gg);
                _(cCAG, oDAG);
                _(oBAG, cCAG);
                var lEAG = _mz(z, 'mi', ['bind:input', 88, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(oBAG, lEAG);
                var aFAG = _n('text');
                var tGAG = _oz(z, 95, e, s, gg);
                _(aFAG, tGAG);
                _(oBAG, aFAG);
                _(hAAG, oBAG);
                _(c00F, hAAG);
                var eHAG = _n('v');
                _rz(z, eHAG, 'class', 96, e, s, gg);
                var bIAG = _n('v');
                _rz(z, bIAG, 'class', 97, e, s, gg);
                var oJAG = _n('text');
                var xKAG = _oz(z, 98, e, s, gg);
                _(oJAG, xKAG);
                _(bIAG, oJAG);
                var oLAG = _mz(z, 'mi', ['bind:input', 99, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(bIAG, oLAG);
                var fMAG = _n('text');
                var cNAG = _oz(z, 106, e, s, gg);
                _(fMAG, cNAG);
                _(bIAG, fMAG);
                _(eHAG, bIAG);
                _(c00F, eHAG);
                _(oF0F, c00F);
            } else if (_oz(z, 107, e, s, gg)) {
                oF0F.wxVkey = 3;
                var hOAG = _n('v');
                _rz(z, hOAG, 'class', 108, e, s, gg);
                var oPAG = _n('v');
                _rz(z, oPAG, 'class', 109, e, s, gg);
                var cQAG = _n('v');
                _rz(z, cQAG, 'class', 110, e, s, gg);
                var oRAG = _n('text');
                var lSAG = _oz(z, 111, e, s, gg);
                _(oRAG, lSAG);
                _(cQAG, oRAG);
                var aTAG = _mz(z, 'mi', ['bind:input', 112, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(cQAG, aTAG);
                var tUAG = _n('text');
                var eVAG = _oz(z, 119, e, s, gg);
                _(tUAG, eVAG);
                _(cQAG, tUAG);
                _(oPAG, cQAG);
                _(hOAG, oPAG);
                var bWAG = _n('v');
                _rz(z, bWAG, 'class', 120, e, s, gg);
                var oXAG = _n('v');
                _rz(z, oXAG, 'class', 121, e, s, gg);
                var xYAG = _n('text');
                var oZAG = _oz(z, 122, e, s, gg);
                _(xYAG, oZAG);
                _(oXAG, xYAG);
                var f1AG = _mz(z, 'mi', ['bind:input', 123, 'class', 1, 'data-free-type', 2, 'inputClass', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(oXAG, f1AG);
                var c2AG = _n('text');
                var h3AG = _oz(z, 130, e, s, gg);
                _(c2AG, h3AG);
                _(oXAG, c2AG);
                _(bWAG, oXAG);
                _(hOAG, bWAG);
                _(oF0F, hOAG);
            }
            oF0F.wxXCkey = 1;
            oF0F.wxXCkey = 3;
            oF0F.wxXCkey = 3;
            oF0F.wxXCkey = 3;
            _(tA0F, xE0F);
            _(oT9F, tA0F);
            var o4AG = _n('v');
            _rz(z, o4AG, 'class', 131, e, s, gg);
            var c5AG = _n('v');
            _rz(z, c5AG, 'class', 132, e, s, gg);
            var o6AG = _oz(z, 133, e, s, gg);
            _(c5AG, o6AG);
            _(o4AG, c5AG);
            var l7AG = _n('v');
            _rz(z, l7AG, 'class', 134, e, s, gg);
            var a8AG = _mz(z, 'textarea', ['bindinput', 135, 'maxlength', 1, 'placeholder', 2, 'placeholderClass', 3, 'value', 4], [], e, s, gg);
            _(l7AG, a8AG);
            var t9AG = _n('v');
            _rz(z, t9AG, 'class', 140, e, s, gg);
            var e0AG = _n('text');
            _rz(z, e0AG, 'class', 141, e, s, gg);
            var bABG = _oz(z, 142, e, s, gg);
            _(e0AG, bABG);
            _(t9AG, e0AG);
            var oBBG = _n('text');
            var xCBG = _oz(z, 143, e, s, gg);
            _(oBBG, xCBG);
            _(t9AG, oBBG);
            _(l7AG, t9AG);
            _(o4AG, l7AG);
            _(oT9F, o4AG);
            var oDBG = _n('t');
            _(oT9F, oDBG);
            _(oR9F, oT9F);
            var fEBG = _n('v');
            _rz(z, fEBG, 'class', 144, e, s, gg);
            var cFBG = _n('v');
            _rz(z, cFBG, 'class', 145, e, s, gg);
            var hGBG = _mz(z, 'v', ['bindtap', 146, 'class', 1], [], e, s, gg);
            var oHBG = _oz(z, 148, e, s, gg);
            _(hGBG, oHBG);
            _(cFBG, hGBG);
            _(fEBG, cFBG);
            var cIBG = _n('t');
            _(fEBG, cIBG);
            _(oR9F, fEBG);
            _(r, oR9F);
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
                g = '$gwx10_XC_55';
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
    $gwx10_XC_55();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/localDistribution/localDistribution.wxml'] = [$gwx10_XC_55, './packageCreate/pages/localDistribution/localDistribution.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/localDistribution/localDistribution.wxml'] = $gwx10_XC_55('./packageCreate/pages/localDistribution/localDistribution.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/localDistribution/localDistribution.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'be5{padding-bottom:',
            [0, 162],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'd9q{background-color:#fff;border-bottom:',
            [0, 2],
            ' solid #f4f4f4;display:flex;height:',
            [0, 98],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'd9q .',
            [1],
            'cgw{display:flex;flex:1;justify-content:center}\n.',
            [1],
            'be5 .',
            [1],
            'd9q .',
            [1],
            'cgw .',
            [1],
            'wp{color:#58595b;font-size:',
            [0, 30],
            ';height:100%;line-height:',
            [0, 98],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'd9q .',
            [1],
            'cgw .',
            [1],
            'wp.',
            [1],
            'lz{border-bottom:',
            [0, 4],
            ' solid var(--theme-color-green,#07c160);border-radius:',
            [0, 2],
            ';color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            'be5 .',
            [1],
            'aiy,.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s{background-color:#fff}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'b4s{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd9r{padding:',
            [0, 30],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd9r .',
            [1],
            'd6l + .',
            [1],
            'd6l{margin-left:',
            [0, 48],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'dd{margin-left:',
            [0, 32],
            ';padding:',
            [0, 24],
            ' 0}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'dd:not(.',
            [1],
            'ctp){border-top:1px solid rgba(0,0,0,.03);margin-left:',
            [0, 80],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd6n{align-items:center;display:flex}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd6n .',
            [1],
            'd6o + .',
            [1],
            'd6o{margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd6n + .',
            [1],
            'd6n{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd6o{align-items:center;display:flex}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd6o wx-text{color:#636466;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd6o .',
            [1],
            'v5,.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd6o .',
            [1],
            'v5 + wx-text{margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy .',
            [1],
            'd6o .',
            [1],
            'v5.',
            [1],
            'ah0{margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'aiy + .',
            [1],
            'aiy{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'd9s{padding:',
            [0, 32],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'd9s .',
            [1],
            'ctr{position:relative}\n.',
            [1],
            'be5 .',
            [1],
            'd9s .',
            [1],
            'ctr wx-textarea{background-color:#f7f7f7;border-radius:',
            [0, 8],
            ';color:#151516;font-size:',
            [0, 30],
            ';height:',
            [0, 216],
            ';margin-top:',
            [0, 32],
            ';padding:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'be5 .',
            [1],
            'd9s .',
            [1],
            'ctr .',
            [1],
            'd9t{bottom:',
            [0, 24],
            ';color:#9c9c9c;font-size:',
            [0, 26],
            ';position:absolute;right:',
            [0, 24],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'd9s .',
            [1],
            'ctr .',
            [1],
            'd9t .',
            [1],
            'g5{color:#58595b}\n.',
            [1],
            'be5 .',
            [1],
            'an6{color:#ff6722;font-weight:700}\n.',
            [1],
            'be5 .',
            [1],
            'aam{color:#9c9c9c;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'dt1{background-color:#fff;border-top:1px solid #f7f7f7;bottom:0;left:0;position:fixed}\n.',
            [1],
            'dt1 .',
            [1],
            'dt2{padding:',
            [0, 24],
            ';width:100vw}\n.',
            [1],
            'dt1 .',
            [1],
            'dt2 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/localDistribution/localDistribution.wxss:1:1249)',
        {
            path: './packageCreate/pages/localDistribution/localDistribution.wxss'
        }
    );
}
