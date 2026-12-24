$gwx10_XC_41 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_41 || [];
        function gz$gwx10_XC_41_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '运费规则']);
                Z([3, 'b6p']);
                Z([3, 'aiy']);
                Z([3, 'baf']);
                Z([3, 'bkl']);
                Z([3, '运费设置']);
                Z([3, 'ctr']);
                Z([3, 'b50']);
                Z([3, 'handleDeliverTypeDisabled']);
                Z([3, 'handleDeliverTypeSelect']);
                Z([[7], [3, 'disabledType']]);
                Z([[7], [3, 'deliverTypeList']]);
                Z([3, 'd6l']);
                Z([[7], [3, 'deliverType']]);
                Z([3, 'dd']);
                Z([
                    [2, '==='],
                    [[7], [3, 'deliverType']],
                    [[6], [[7], [3, 'DELIVER_FIXED_CHARGE']], [3, 'value']]
                ]);
                Z([3, 'd6n']);
                Z([3, 'd6o']);
                Z([3, '设置固定运费金额']);
                Z([3, 'handleInput']);
                Z(z[20]);
                Z([3, 'v5 a47']);
                Z([3, 'fixedCost']);
                Z([3, 'an6']);
                Z([3, '元']);
                Z([3, 'digit']);
                Z([[7], [3, 'fixedCost']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'deliverType']],
                    [[6], [[7], [3, 'DELIVER_PIECE_CHARGE']], [3, 'value']]
                ]);
                Z([[9], [[9], [[9], [[10], [[7], [3, 'pieceData']]], [[8], 'prePath', [1, 'pieceData']]], [[8], 'inputType', [1, 'number']]], [[8], 'suffixText', [1, '件']]]);
                Z([3, 'MultiInputs']);
                Z([
                    [2, '==='],
                    [[7], [3, 'deliverType']],
                    [[6], [[7], [3, 'DELIVER_WEIGHT_CHARGE']], [3, 'value']]
                ]);
                Z([[9], [[9], [[9], [[10], [[7], [3, 'weightData']]], [[8], 'prePath', [1, 'weightData']]], [[8], 'inputType', [1, 'digit']]], [[8], 'suffixText', [1, 'kg']]]);
                Z(z[30]);
                Z(z[3]);
                Z(z[4]);
                Z(z[5]);
                Z([3, '指定条件包邮']);
                Z([3, 'd6q']);
                Z([3, 'handleFreeSwitchChange']);
                Z([[7], [3, 'enableFree']]);
                Z([3, '#07C160']);
                Z(z[40]);
                Z(z[7]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'deliverType']],
                    [[6], [[7], [3, 'DELIVER_WEIGHT_CHARGE']], [3, 'value']]
                ]);
                Z(z[8]);
                Z([3, 'handleFreeTypeSelect']);
                Z([[7], [3, 'freeTypeList']]);
                Z(z[13]);
                Z([[7], [3, 'freeType']]);
                Z([
                    a,
                    [3, 'dd '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'deliverType']],
                            [[6], [[7], [3, 'DELIVER_WEIGHT_CHARGE']], [3, 'value']]
                        ],
                        [1, 'd6m'],
                        [1, '']
                    ]
                ]);
                Z(z[17]);
                Z(z[18]);
                Z([3, '订单满']);
                Z([
                    [2, '==='],
                    [[7], [3, 'freeType']],
                    [[6], [[7], [3, 'DELIVER_FREE_COUNT']], [3, 'value']]
                ]);
                Z(z[20]);
                Z(z[20]);
                Z([3, 'v5 ah0']);
                Z([3, 'freeShippingGoodsNumStandard']);
                Z([3, '件']);
                Z([3, 'number']);
                Z([[7], [3, 'freeShippingGoodsNumStandard']]);
                Z(z[20]);
                Z(z[20]);
                Z(z[57]);
                Z([3, 'freeShippingPriceStandard']);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z([[7], [3, 'freeShippingPriceStandard']]);
                Z([3, '可包邮']);
                Z([3, 'dt1']);
                Z([3, 'dt2']);
                Z([3, 'handleSubmitTap']);
                Z([3, 'bcp']);
                Z([3, '确定']);
                Z(z[30]);
                Z(z[17]);
                Z(z[18]);
                Z([3, '订单低于']);
                Z(z[20]);
                Z(z[20]);
                Z(z[57]);
                Z([a, [[7], [3, 'prePath']], [3, '.basicShippingStandard']]);
                Z([[7], [3, 'suffixText']]);
                Z([[7], [3, 'inputType']]);
                Z([[7], [3, 'basicShippingStandard']]);
                Z(z[18]);
                Z([3, '配送运费']);
                Z(z[20]);
                Z(z[20]);
                Z(z[57]);
                Z([a, z[83][1], [3, '.basicShippingCost']]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z([[7], [3, 'basicShippingCost']]);
                Z(z[17]);
                Z(z[18]);
                Z([3, '每次增加']);
                Z(z[20]);
                Z(z[20]);
                Z(z[57]);
                Z([a, z[83][1], [3, '.addShippingStandard']]);
                Z(z[84]);
                Z(z[85]);
                Z([[7], [3, 'addShippingStandard']]);
                Z(z[18]);
                Z([3, '运费增加']);
                Z(z[20]);
                Z(z[20]);
                Z(z[57]);
                Z([a, z[83][1], [3, '.addShippingCost']]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z([[7], [3, 'addShippingCost']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_41 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_41 = true;
        var x = ['./packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['MultiInputs'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_41_1();
            var b = x[0] + ':MultiInputs';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 77, e, s, gg);
                var xC = _n('v');
                _rz(z, xC, 'class', 78, e, s, gg);
                var oD = _n('text');
                var fE = _oz(z, 79, e, s, gg);
                _(oD, fE);
                _(xC, oD);
                var cF = _mz(z, 'mi', ['bind:blur', 80, 'bind:input', 1, 'class', 2, 'data-key', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(xC, cF);
                _(oB, xC);
                var hG = _n('v');
                _rz(z, hG, 'class', 87, e, s, gg);
                var oH = _n('text');
                var cI = _oz(z, 88, e, s, gg);
                _(oH, cI);
                _(hG, oH);
                var oJ = _mz(z, 'mi', ['bind:blur', 89, 'bind:input', 1, 'class', 2, 'data-key', 3, 'inputClass', 4, 'suffixText', 5, 'type', 6, 'value', 7], [], e, s, gg);
                _(hG, oJ);
                _(oB, hG);
                _(r, oB);
                var lK = _n('v');
                _rz(z, lK, 'class', 97, e, s, gg);
                var aL = _n('v');
                _rz(z, aL, 'class', 98, e, s, gg);
                var tM = _n('text');
                var eN = _oz(z, 99, e, s, gg);
                _(tM, eN);
                _(aL, tM);
                var bO = _mz(z, 'mi', ['bind:blur', 100, 'bind:input', 1, 'class', 2, 'data-key', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(aL, bO);
                _(lK, aL);
                var oP = _n('v');
                _rz(z, oP, 'class', 107, e, s, gg);
                var xQ = _n('text');
                var oR = _oz(z, 108, e, s, gg);
                _(xQ, oR);
                _(oP, xQ);
                var fS = _mz(z, 'mi', ['bind:blur', 109, 'bind:input', 1, 'class', 2, 'data-key', 3, 'inputClass', 4, 'suffixText', 5, 'type', 6, 'value', 7], [], e, s, gg);
                _(oP, fS);
                _(lK, oP);
                _(r, lK);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_41_1();
            var bOCF = _n('r');
            _rz(z, bOCF, 'style', 0, e, s, gg);
            var oPCF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bOCF, oPCF);
            var xQCF = _n('v');
            _rz(z, xQCF, 'class', 2, e, s, gg);
            var oRCF = _n('v');
            _rz(z, oRCF, 'class', 3, e, s, gg);
            var fSCF = _n('v');
            _rz(z, fSCF, 'class', 4, e, s, gg);
            var cTCF = _n('v');
            _rz(z, cTCF, 'class', 5, e, s, gg);
            var hUCF = _oz(z, 6, e, s, gg);
            _(cTCF, hUCF);
            _(fSCF, cTCF);
            _(oRCF, fSCF);
            var oVCF = _n('v');
            _rz(z, oVCF, 'class', 7, e, s, gg);
            var cWCF = _n('v');
            _rz(z, cWCF, 'class', 8, e, s, gg);
            var oXCF = _mz(z, 'mh', ['bind:disabled', 9, 'bind:select', 1, 'disableItem', 2, 'items', 3, 'radioClass', 4, 'value', 5], [], e, s, gg);
            _(cWCF, oXCF);
            _(oVCF, cWCF);
            var lYCF = _n('v');
            _rz(z, lYCF, 'class', 15, e, s, gg);
            var aZCF = _v();
            _(lYCF, aZCF);
            if (_oz(z, 16, e, s, gg)) {
                aZCF.wxVkey = 1;
                var t1CF = _n('v');
                _rz(z, t1CF, 'class', 17, e, s, gg);
                var e2CF = _n('v');
                _rz(z, e2CF, 'class', 18, e, s, gg);
                var b3CF = _n('text');
                var o4CF = _oz(z, 19, e, s, gg);
                _(b3CF, o4CF);
                _(e2CF, b3CF);
                var x5CF = _mz(z, 'mi', ['bind:blur', 20, 'bind:input', 1, 'class', 2, 'data-key', 3, 'inputClass', 4, 'suffixText', 5, 'type', 6, 'value', 7], [], e, s, gg);
                _(e2CF, x5CF);
                _(t1CF, e2CF);
                _(aZCF, t1CF);
            } else if (_oz(z, 28, e, s, gg)) {
                aZCF.wxVkey = 2;
                var o6CF = _v();
                _(aZCF, o6CF);
                var f7CF = _oz(z, 30, e, s, gg);
                var c8CF = _gd(x[0], f7CF, e_, d_);
                if (c8CF) {
                    var h9CF = _1z(z, 29, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    o6CF.wxXCkey = 3;
                    c8CF(h9CF, h9CF, o6CF, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(f7CF, x[0], 3, 716);
                }
            } else if (_oz(z, 31, e, s, gg)) {
                aZCF.wxVkey = 3;
                var o0CF = _v();
                _(aZCF, o0CF);
                var cADF = _oz(z, 33, e, s, gg);
                var oBDF = _gd(x[0], cADF, e_, d_);
                if (oBDF) {
                    var lCDF = _1z(z, 32, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    o0CF.wxXCkey = 3;
                    oBDF(lCDF, lCDF, o0CF, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(cADF, x[0], 3, 909);
                }
            }
            aZCF.wxXCkey = 1;
            aZCF.wxXCkey = 3;
            _(oVCF, lYCF);
            _(oRCF, oVCF);
            _(xQCF, oRCF);
            var aDDF = _n('v');
            _rz(z, aDDF, 'class', 34, e, s, gg);
            var eFDF = _n('v');
            _rz(z, eFDF, 'class', 35, e, s, gg);
            var bGDF = _n('v');
            _rz(z, bGDF, 'class', 36, e, s, gg);
            var oHDF = _oz(z, 37, e, s, gg);
            _(bGDF, oHDF);
            _(eFDF, bGDF);
            var xIDF = _n('v');
            _rz(z, xIDF, 'class', 38, e, s, gg);
            var oJDF = _mz(z, 'switch', ['bindchange', 39, 'checked', 1, 'color', 2], [], e, s, gg);
            _(xIDF, oJDF);
            _(eFDF, xIDF);
            _(aDDF, eFDF);
            var tEDF = _v();
            _(aDDF, tEDF);
            if (_oz(z, 42, e, s, gg)) {
                tEDF.wxVkey = 1;
                var fKDF = _n('v');
                _rz(z, fKDF, 'class', 43, e, s, gg);
                var cLDF = _v();
                _(fKDF, cLDF);
                if (_oz(z, 44, e, s, gg)) {
                    cLDF.wxVkey = 1;
                    var hMDF = _n('v');
                    _rz(z, hMDF, 'class', 45, e, s, gg);
                    var oNDF = _mz(z, 'mh', ['bind:select', 46, 'items', 1, 'radioClass', 2, 'value', 3], [], e, s, gg);
                    _(hMDF, oNDF);
                    _(cLDF, hMDF);
                }
                var cODF = _n('v');
                _rz(z, cODF, 'class', 50, e, s, gg);
                var oPDF = _n('v');
                _rz(z, oPDF, 'class', 51, e, s, gg);
                var lQDF = _n('v');
                _rz(z, lQDF, 'class', 52, e, s, gg);
                var tSDF = _n('text');
                var eTDF = _oz(z, 53, e, s, gg);
                _(tSDF, eTDF);
                _(lQDF, tSDF);
                var aRDF = _v();
                _(lQDF, aRDF);
                if (_oz(z, 54, e, s, gg)) {
                    aRDF.wxVkey = 1;
                    var bUDF = _mz(z, 'mi', ['bind:blur', 55, 'bind:input', 1, 'class', 2, 'data-key', 3, 'suffixText', 4, 'type', 5, 'value', 6], [], e, s, gg);
                    _(aRDF, bUDF);
                } else {
                    aRDF.wxVkey = 2;
                    var oVDF = _mz(z, 'mi', ['bind:blur', 62, 'bind:input', 1, 'class', 2, 'data-key', 3, 'inputClass', 4, 'suffixText', 5, 'type', 6, 'value', 7], [], e, s, gg);
                    _(aRDF, oVDF);
                }
                var xWDF = _n('text');
                var oXDF = _oz(z, 70, e, s, gg);
                _(xWDF, oXDF);
                _(lQDF, xWDF);
                aRDF.wxXCkey = 1;
                aRDF.wxXCkey = 3;
                aRDF.wxXCkey = 3;
                _(oPDF, lQDF);
                _(cODF, oPDF);
                _(fKDF, cODF);
                cLDF.wxXCkey = 1;
                cLDF.wxXCkey = 3;
                _(tEDF, fKDF);
            }
            tEDF.wxXCkey = 1;
            tEDF.wxXCkey = 3;
            _(xQCF, aDDF);
            var fYDF = _n('t');
            _(xQCF, fYDF);
            _(bOCF, xQCF);
            var cZDF = _n('v');
            _rz(z, cZDF, 'class', 71, e, s, gg);
            var h1DF = _n('v');
            _rz(z, h1DF, 'class', 72, e, s, gg);
            var o2DF = _mz(z, 'v', ['bindtap', 73, 'class', 1], [], e, s, gg);
            var c3DF = _oz(z, 75, e, s, gg);
            _(o2DF, c3DF);
            _(h1DF, o2DF);
            _(cZDF, h1DF);
            var o4DF = _n('t');
            _(cZDF, o4DF);
            _(bOCF, cZDF);
            _(r, bOCF);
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
                g = '$gwx10_XC_41';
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
    $gwx10_XC_41();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'] = [$gwx10_XC_41, './packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml'] = $gwx10_XC_41('./packageCreate/pages/deliverRuleManage/deliverRuleManage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/deliverRuleManage/deliverRuleManage.wxss'] = setCssToHead(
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
            ';justify-content:center;padding:',
            [0, 24],
            ';width:100vw}\n.',
            [1],
            'dt1 .',
            [1],
            'dt2 .',
            [1],
            'bcp{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:100%}\n.',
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
            'baf,.',
            [1],
            'aiy .',
            [1],
            'ctr .',
            [1],
            'b50{padding:0 ',
            [0, 32],
            ';width:100vw}\n.',
            [1],
            'aiy .',
            [1],
            'baf{align-items:center;border-bottom:1px solid #f7f7f7;display:flex;height:',
            [0, 112],
            ';justify-content:space-between}\n.',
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
            'ctr .',
            [1],
            'b50{align-items:center;display:flex;height:',
            [0, 98],
            ';justify-content:flex-start}\n.',
            [1],
            'aiy .',
            [1],
            'ctr .',
            [1],
            'b50 .',
            [1],
            'd6l + .',
            [1],
            'd6l{margin-left:',
            [0, 58],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ctr .',
            [1],
            'dd{border-top:1px solid #f7f7f7;margin-left:',
            [0, 84],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 24],
            ' 0}\n.',
            [1],
            'aiy .',
            [1],
            'ctr .',
            [1],
            'dd.',
            [1],
            'd6m{border-top:none;margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ctr .',
            [1],
            'dd .',
            [1],
            'd6n{align-items:center;display:flex;width:100%}\n.',
            [1],
            'aiy .',
            [1],
            'ctr .',
            [1],
            'dd .',
            [1],
            'd6n .',
            [1],
            'd6o + .',
            [1],
            'd6o{margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'ctr .',
            [1],
            'dd .',
            [1],
            'd6n + .',
            [1],
            'd6n{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6o{align-items:center;display:flex}\n.',
            [1],
            'aiy .',
            [1],
            'd6o wx-text{color:#636466;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6o .',
            [1],
            'an6{color:#ff6722}\n.',
            [1],
            'aiy .',
            [1],
            'd6o .',
            [1],
            'v5.',
            [1],
            'a47{margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'd6o .',
            [1],
            'v5.',
            [1],
            'ah0,.',
            [1],
            'aiy .',
            [1],
            'd6o .',
            [1],
            'v5.',
            [1],
            'ah0 + wx-text{margin-left:',
            [0, 8],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/deliverRuleManage/deliverRuleManage.wxss:1:1346)',
        {
            path: './packageCreate/pages/deliverRuleManage/deliverRuleManage.wxss'
        }
    );
}
