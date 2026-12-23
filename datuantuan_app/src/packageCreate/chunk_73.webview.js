$gwx10_XC_71 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_71 || [];
        function gz$gwx10_XC_71_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择团购']);
                Z([[7], [3, 'isSelected']]);
                Z([[6], [[7], [3, 'selectItems']], [3, 'length']]);
                Z([3, 'ari']);
                Z([[7], [3, 'selectItems']]);
                Z([3, 'activityNo']);
                Z([3, 'de-']);
                Z([3, 'eb0']);
                Z([
                    a,
                    [3, '推荐团购'],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'z']);
                Z([
                    [2, '>'],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'handleSelectItemTopSet']);
                Z([3, 'btn']);
                Z([[7], [3, 'index']]);
                Z([3, '置顶']);
                Z([3, 'showDeleteModal']);
                Z(z[13]);
                Z(z[14]);
                Z([3, '删除']);
                Z([[9], [[10], [[7], [3, 'item']]], [[8], 'isSelect', [1, true]]]);
                Z([3, 'ActivityItem']);
                Z([3, '162']);
                Z([3, 'dt1']);
                Z([3, 'd54 ha']);
                Z([3, 'gotoReselect']);
                Z([
                    a,
                    [3, 'lm btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'selectItems']], [3, 'length']],
                            [[7], [3, 'maxSelectNum']]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, ' 添加团购 ']);
                Z([3, 'tt']);
                Z([3, '去选择您想要展示的团购']);
                Z([3, 'goods']);
                Z(z[25]);
                Z([3, 'eb4']);
                Z([3, '添加团购']);
                Z([3, 't7']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, '搜索团购标题']);
                Z([3, 'color: #9c9c9c']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasMore']],
                    [[6], [[7], [3, 'activityList']], [3, 'length']]
                ]);
                Z([3, 'list-container']);
                Z([3, 'loadActivityList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '没有更多了']);
                Z([1, 300]);
                Z([3, 'eb1']);
                Z([3, '请选择你要推荐的团购']);
                Z([3, 'dl']);
                Z([a, [3, '(最多'], [[7], [3, 'maxSelectNum']], [3, '个)']]);
                Z([[7], [3, 'activityList']]);
                Z(z[6]);
                Z([3, 'handleActivityItemSelect']);
                Z([3, 'fi']);
                Z([[7], [3, 'item']]);
                Z([3, 'eb2']);
                Z([
                    a,
                    [3, 'ld '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'activityNo']]],
                        [1, 'lz'],
                        [
                            [2, '?:'],
                            [
                                [2, '>='],
                                [[6], [[7], [3, 'selectItems']], [3, 'length']],
                                [[7], [3, 'maxSelectNum']]
                            ],
                            [1, 'b'],
                            [1, '']
                        ]
                    ]
                ]);
                Z([3, 'eb3']);
                Z([[10], [[7], [3, 'item']]]);
                Z(z[21]);
                Z(z[22]);
                Z(z[23]);
                Z(z[24]);
                Z([3, 'handleSave']);
                Z([3, 'lm btn']);
                Z([3, '确定']);
                Z(z[28]);
                Z([3, '暂无可选团购']);
                Z(z[21]);
                Z([3, 'tr']);
                Z([3, 'bb-']);
                Z([3, 'cln']);
                Z([a, [[7], [3, 'activityTitle']]]);
                Z([3, 'd1']);
                Z([a, [[7], [3, 'createTimeStr']]]);
                Z([3, 'd5y']);
                Z([3, 'left']);
                Z([3, 'ep']);
                Z([3, 'azy']);
                Z([3, '¥']);
                Z([3, 'bzn']);
                Z([a, [[7], [3, 'goodsPriceRange']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isShow']]
                ]);
                Z([3, 'abm']);
                Z([3, '已隐藏']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'goodsPicList']],
                    [[6], [[7], [3, 'goodsPicList']], [3, 'length']]
                ]);
                Z([3, 'eby']);
                Z([[7], [3, 'goodsPicList']]);
                Z([3, 'index']);
                Z([3, 'abe']);
                Z([3, 'fj']);
                Z([[6], [[7], [3, 'item']], [3, 'picUrl']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSelect']]
                ]);
                Z([3, 'ebz']);
                Z([a, [3, 'ei __'], [[7], [3, 'statusClass']]]);
                Z([a, [[7], [3, 'statusText']]]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_71 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_71 = true;
        var x = ['./packageCreate/pages/setLeadActivity/setLeadActivity.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['ActivityItem'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_71_1();
            var b = x[0] + ':ActivityItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/setLeadActivity/setLeadActivity.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 70, e, s, gg);
                var fE = _n('v');
                _rz(z, fE, 'class', 71, e, s, gg);
                var cF = _n('v');
                _rz(z, cF, 'class', 72, e, s, gg);
                var hG = _oz(z, 73, e, s, gg);
                _(cF, hG);
                _(fE, cF);
                var oH = _n('v');
                _rz(z, oH, 'class', 74, e, s, gg);
                var cI = _oz(z, 75, e, s, gg);
                _(oH, cI);
                _(fE, oH);
                _(oB, fE);
                var oJ = _n('v');
                _rz(z, oJ, 'class', 76, e, s, gg);
                var lK = _n('v');
                _rz(z, lK, 'class', 77, e, s, gg);
                var tM = _n('v');
                _rz(z, tM, 'class', 78, e, s, gg);
                var eN = _n('v');
                _rz(z, eN, 'class', 79, e, s, gg);
                var bO = _oz(z, 80, e, s, gg);
                _(eN, bO);
                _(tM, eN);
                var oP = _n('v');
                _rz(z, oP, 'class', 81, e, s, gg);
                var xQ = _oz(z, 82, e, s, gg);
                _(oP, xQ);
                _(tM, oP);
                _(lK, tM);
                var aL = _v();
                _(lK, aL);
                if (_oz(z, 83, e, s, gg)) {
                    aL.wxVkey = 1;
                    var oR = _n('v');
                    _rz(z, oR, 'class', 84, e, s, gg);
                    var fS = _oz(z, 85, e, s, gg);
                    _(oR, fS);
                    _(aL, oR);
                }
                aL.wxXCkey = 1;
                _(oJ, lK);
                _(oB, oJ);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 86, e, s, gg)) {
                    xC.wxVkey = 1;
                    var cT = _n('v');
                    _rz(z, cT, 'class', 87, e, s, gg);
                    var hU = _v();
                    _(cT, hU);
                    var oV = function (oX, cW, lY, gg) {
                        var t1 = _n('v');
                        _rz(z, t1, 'class', 90, oX, cW, gg);
                        var e2 = _mz(z, 'j', ['externalClass', 91, 'src', 1], [], oX, cW, gg);
                        _(t1, e2);
                        _(lY, t1);
                        return lY;
                    };
                    hU.wxXCkey = 4;
                    _2z(z, 88, oV, e, s, gg, hU, 'item', 'index', 'index');
                    _(xC, cT);
                }
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 93, e, s, gg)) {
                    oD.wxVkey = 1;
                    var b3 = _n('v');
                    _rz(z, b3, 'class', 94, e, s, gg);
                    var o4 = _n('v');
                    _rz(z, o4, 'class', 95, e, s, gg);
                    var x5 = _oz(z, 96, e, s, gg);
                    _(o4, x5);
                    _(b3, o4);
                    _(oD, b3);
                }
                xC.wxXCkey = 1;
                xC.wxXCkey = 3;
                oD.wxXCkey = 1;
                _(r, oB);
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
            var z = gz$gwx10_XC_71_1();
            var a6BH = _n('r');
            _rz(z, a6BH, 'style', 0, e, s, gg);
            var e8BH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a6BH, e8BH);
            var t7BH = _v();
            _(a6BH, t7BH);
            if (_oz(z, 2, e, s, gg)) {
                t7BH.wxVkey = 1;
                var b9BH = _v();
                _(t7BH, b9BH);
                if (_oz(z, 3, e, s, gg)) {
                    b9BH.wxVkey = 1;
                    var o0BH = _n('v');
                    _rz(z, o0BH, 'class', 4, e, s, gg);
                    var xACH = _v();
                    _(o0BH, xACH);
                    var oBCH = function (cDCH, fCCH, hECH, gg) {
                        var cGCH = _n('v');
                        _rz(z, cGCH, 'class', 7, cDCH, fCCH, gg);
                        var oHCH = _n('v');
                        _rz(z, oHCH, 'class', 8, cDCH, fCCH, gg);
                        var lICH = _n('text');
                        var aJCH = _oz(z, 9, cDCH, fCCH, gg);
                        _(lICH, aJCH);
                        _(oHCH, lICH);
                        var tKCH = _n('v');
                        _rz(z, tKCH, 'class', 10, cDCH, fCCH, gg);
                        var eLCH = _v();
                        _(tKCH, eLCH);
                        if (_oz(z, 11, cDCH, fCCH, gg)) {
                            eLCH.wxVkey = 1;
                            var bMCH = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-index', 2], [], cDCH, fCCH, gg);
                            var oNCH = _oz(z, 15, cDCH, fCCH, gg);
                            _(bMCH, oNCH);
                            _(eLCH, bMCH);
                        }
                        var xOCH = _mz(z, 'v', ['bindtap', 16, 'class', 1, 'data-index', 2], [], cDCH, fCCH, gg);
                        var oPCH = _oz(z, 19, cDCH, fCCH, gg);
                        _(xOCH, oPCH);
                        _(tKCH, xOCH);
                        eLCH.wxXCkey = 1;
                        _(oHCH, tKCH);
                        _(cGCH, oHCH);
                        var fQCH = _v();
                        _(cGCH, fQCH);
                        var cRCH = _oz(z, 21, cDCH, fCCH, gg);
                        var hSCH = _gd(x[0], cRCH, e_, d_);
                        if (hSCH) {
                            var oTCH = _1z(z, 20, cDCH, fCCH, gg) || {};
                            var cur_globalf = gg.f;
                            fQCH.wxXCkey = 3;
                            hSCH(oTCH, oTCH, fQCH, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(cRCH, x[0], 3, 411);
                        }
                        _(hECH, cGCH);
                        return hECH;
                    };
                    xACH.wxXCkey = 2;
                    _2z(z, 5, oBCH, e, s, gg, xACH, 'item', 'index', 'activityNo');
                    var cUCH = _n('t');
                    _rz(z, cUCH, 'deltaHeight', 22, e, s, gg);
                    _(o0BH, cUCH);
                    var oVCH = _n('v');
                    _rz(z, oVCH, 'class', 23, e, s, gg);
                    var lWCH = _n('v');
                    _rz(z, lWCH, 'class', 24, e, s, gg);
                    var aXCH = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
                    var tYCH = _oz(z, 27, e, s, gg);
                    _(aXCH, tYCH);
                    _(lWCH, aXCH);
                    _(oVCH, lWCH);
                    var eZCH = _n('t');
                    _(oVCH, eZCH);
                    _(o0BH, oVCH);
                    _(b9BH, o0BH);
                } else {
                    b9BH.wxVkey = 2;
                    var b1CH = _n('v');
                    _rz(z, b1CH, 'class', 28, e, s, gg);
                    var o2CH = _mz(z, 'bw', ['hintText', 29, 'type', 1], [], e, s, gg);
                    var x3CH = _mz(z, 'v', ['bindtap', 31, 'class', 1], [], e, s, gg);
                    var o4CH = _oz(z, 33, e, s, gg);
                    _(x3CH, o4CH);
                    _(o2CH, x3CH);
                    _(b1CH, o2CH);
                    _(b9BH, b1CH);
                }
                b9BH.wxXCkey = 1;
                b9BH.wxXCkey = 3;
                b9BH.wxXCkey = 3;
            } else {
                t7BH.wxVkey = 2;
                var c6CH = _n('v');
                _rz(z, c6CH, 'class', 34, e, s, gg);
                var h7CH = _mz(z, 'eg', ['bind:onSearch', 35, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(c6CH, h7CH);
                _(t7BH, c6CH);
                var f5CH = _v();
                _(t7BH, f5CH);
                if (_oz(z, 40, e, s, gg)) {
                    f5CH.wxVkey = 1;
                    var o8CH = _n('v');
                    _rz(z, o8CH, 'class', 41, e, s, gg);
                    var c9CH = _mz(z, 's', ['bind:loadMore', 42, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var o0CH = _n('v');
                    _rz(z, o0CH, 'class', 47, e, s, gg);
                    var lADH = _oz(z, 48, e, s, gg);
                    _(o0CH, lADH);
                    var aBDH = _n('text');
                    _rz(z, aBDH, 'class', 49, e, s, gg);
                    var tCDH = _oz(z, 50, e, s, gg);
                    _(aBDH, tCDH);
                    _(o0CH, aBDH);
                    _(c9CH, o0CH);
                    var eDDH = _v();
                    _(c9CH, eDDH);
                    var bEDH = function (xGDH, oFDH, oHDH, gg) {
                        var cJDH = _mz(z, 'v', ['bindtap', 53, 'class', 1, 'data-activity', 2], [], xGDH, oFDH, gg);
                        var hKDH = _n('v');
                        _rz(z, hKDH, 'class', 56, xGDH, oFDH, gg);
                        var oLDH = _n('v');
                        _rz(z, oLDH, 'class', 57, xGDH, oFDH, gg);
                        _(hKDH, oLDH);
                        _(cJDH, hKDH);
                        var cMDH = _n('v');
                        _rz(z, cMDH, 'class', 58, xGDH, oFDH, gg);
                        var oNDH = _v();
                        _(cMDH, oNDH);
                        var lODH = _oz(z, 60, xGDH, oFDH, gg);
                        var aPDH = _gd(x[0], lODH, e_, d_);
                        if (aPDH) {
                            var tQDH = _1z(z, 59, xGDH, oFDH, gg) || {};
                            var cur_globalf = gg.f;
                            oNDH.wxXCkey = 3;
                            aPDH(tQDH, tQDH, oNDH, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(lODH, x[0], 5, 770);
                        }
                        _(cJDH, cMDH);
                        _(oHDH, cJDH);
                        return oHDH;
                    };
                    eDDH.wxXCkey = 2;
                    _2z(z, 51, bEDH, e, s, gg, eDDH, 'item', 'index', 'activityNo');
                    _(o8CH, c9CH);
                    var eRDH = _n('t');
                    _rz(z, eRDH, 'deltaHeight', 61, e, s, gg);
                    _(o8CH, eRDH);
                    var bSDH = _n('v');
                    _rz(z, bSDH, 'class', 62, e, s, gg);
                    var oTDH = _n('v');
                    _rz(z, oTDH, 'class', 63, e, s, gg);
                    var xUDH = _mz(z, 'v', ['bindtap', 64, 'class', 1], [], e, s, gg);
                    var oVDH = _oz(z, 66, e, s, gg);
                    _(xUDH, oVDH);
                    _(oTDH, xUDH);
                    _(bSDH, oTDH);
                    var fWDH = _n('t');
                    _(bSDH, fWDH);
                    _(o8CH, bSDH);
                    _(f5CH, o8CH);
                } else {
                    f5CH.wxVkey = 2;
                    var cXDH = _n('v');
                    _rz(z, cXDH, 'class', 67, e, s, gg);
                    var hYDH = _n('bw');
                    _rz(z, hYDH, 'hintText', 68, e, s, gg);
                    _(cXDH, hYDH);
                    _(f5CH, cXDH);
                }
                f5CH.wxXCkey = 1;
                f5CH.wxXCkey = 3;
                f5CH.wxXCkey = 3;
            }
            var oZDH = _n('an');
            _rz(z, oZDH, 'id', 97, e, s, gg);
            _(a6BH, oZDH);
            t7BH.wxXCkey = 1;
            t7BH.wxXCkey = 3;
            t7BH.wxXCkey = 3;
            _(r, a6BH);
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
                g = '$gwx10_XC_71';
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
    $gwx10_XC_71();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/setLeadActivity/setLeadActivity.wxml'] = [$gwx10_XC_71, './packageCreate/pages/setLeadActivity/setLeadActivity.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/setLeadActivity/setLeadActivity.wxml'] = $gwx10_XC_71('./packageCreate/pages/setLeadActivity/setLeadActivity.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/setLeadActivity/setLeadActivity.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'd54,.',
            [1],
            'd54 .',
            [1],
            'btn{display:flex}\n.',
            [1],
            'd54 .',
            [1],
            'btn{align-items:center;background-color:#fff;border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';flex-grow:1;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 86],
            '}\n.',
            [1],
            'd54 .',
            [1],
            'btn.',
            [1],
            'b{opacity:.5}\n.',
            [1],
            'd54 .',
            [1],
            'btn + .',
            [1],
            'btn{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'd54 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            't7{position:relative}\n.',
            [1],
            't7::after{background-color:rgba(0,0,0,.03);bottom:0;content:"";height:1px;position:absolute;width:100%}\n.',
            [1],
            't7 .',
            [1],
            'ar4{padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'tr{line-height:1}\n.',
            [1],
            'tr .',
            [1],
            'bb-,.',
            [1],
            'tr .',
            [1],
            'left,.',
            [1],
            'tr .',
            [1],
            'right{display:flex}\n.',
            [1],
            'tr .',
            [1],
            'bb-{align-items:center}\n.',
            [1],
            'tr .',
            [1],
            'bb- .',
            [1],
            'cln{color:#151516;flex-grow:1;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 48],
            ';margin-right:',
            [0, 16],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 100],
            '}\n.',
            [1],
            'tr .',
            [1],
            'bb- .',
            [1],
            'd1{color:#9c9c9c;flex-shrink:0;font-size:',
            [0, 24],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'tr .',
            [1],
            'd5y{justify-content:space-between;line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'tr .',
            [1],
            'd5y,.',
            [1],
            'tr .',
            [1],
            'd5y .',
            [1],
            'ep{align-items:flex-end;display:flex}\n.',
            [1],
            'tr .',
            [1],
            'd5y .',
            [1],
            'ep{color:#ff6722;font-weight:700}\n.',
            [1],
            'tr .',
            [1],
            'd5y .',
            [1],
            'ep .',
            [1],
            'azy{font-size:',
            [0, 28],
            ';line-height:',
            [0, 32],
            ';margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'tr .',
            [1],
            'd5y .',
            [1],
            'ep .',
            [1],
            'bzn{font-family:ktt-number;font-size:',
            [0, 44],
            '}\n.',
            [1],
            'tr .',
            [1],
            'd5y .',
            [1],
            'abm{border:1px solid rgba(0,0,0,.16);color:#58595b;font-size:',
            [0, 22],
            ';line-height:',
            [0, 30],
            ';margin:',
            [0, 4],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'tr .',
            [1],
            'eby{display:flex;flex-wrap:nowrap;margin-top:',
            [0, 24],
            ';overflow-x:auto;overflow-y:hidden}\n.',
            [1],
            'tr .',
            [1],
            'eby .',
            [1],
            'abe,.',
            [1],
            'tr .',
            [1],
            'eby .',
            [1],
            'abe .',
            [1],
            'fj,.',
            [1],
            'tr .',
            [1],
            'eby .',
            [1],
            'abe wx-image{border-radius:',
            [0, 8],
            '}\n.',
            [1],
            'tr .',
            [1],
            'ebz{display:flex;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'tr .',
            [1],
            'ebz .',
            [1],
            'ei{font-size:',
            [0, 26],
            '}\n.',
            [1],
            'tr .',
            [1],
            'ebz .',
            [1],
            'ei.',
            [1],
            '__is-going{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'tr .',
            [1],
            'ebz .',
            [1],
            'ei.',
            [1],
            '__will-going{color:#ff6722}\n.',
            [1],
            'tr .',
            [1],
            'ebz .',
            [1],
            'ei.',
            [1],
            '__has-going{color:#58595b}\n.',
            [1],
            'ari .',
            [1],
            'de-{background-color:#fff;border-radius:',
            [0, 16],
            ';margin:',
            [0, 24],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'ari .',
            [1],
            'de- .',
            [1],
            'eb0{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'ari .',
            [1],
            'de- .',
            [1],
            'eb0 .',
            [1],
            'z{display:flex}\n.',
            [1],
            'ari .',
            [1],
            'de- .',
            [1],
            'eb0 .',
            [1],
            'z .',
            [1],
            'btn{border:1px solid rgba(0,0,0,.3);border-radius:',
            [0, 4],
            ';color:#58595b;font-size:',
            [0, 26],
            ';line-height:1;margin-left:',
            [0, 24],
            ';padding:',
            [0, 8],
            ' ',
            [0, 12],
            '}\n.',
            [1],
            'ari .',
            [1],
            'de- .',
            [1],
            'eb0 .',
            [1],
            'z .',
            [1],
            'btn:first-child{margin-left:0}\n.',
            [1],
            'ari .',
            [1],
            'de- .',
            [1],
            'tr{padding:',
            [0, 18],
            ' ',
            [0, 24],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'ari .',
            [1],
            'de- .',
            [1],
            'cln{max-width:',
            [0, 684],
            '}\n.',
            [1],
            'ari .',
            [1],
            'de- .',
            [1],
            'fj{height:',
            [0, 206],
            ';width:',
            [0, 206],
            '}\n.',
            [1],
            'ari .',
            [1],
            'de- .',
            [1],
            'abe + .',
            [1],
            'abe{margin-left:',
            [0, 10],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'eb1{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 104],
            ';line-height:',
            [0, 34],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'eb1 .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 32],
            ';margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'fi{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb2{align-items:center;display:flex;justify-content:center;width:',
            [0, 128],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb2 .',
            [1],
            'ld{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/552a.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';position:relative;width:',
            [0, 36],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb2 .',
            [1],
            'ld.',
            [1],
            'b{background-image:none}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb2 .',
            [1],
            'ld.',
            [1],
            'b::after{background-color:#ededed;border:',
            [0, 2],
            ' solid #e5e5e5;border-radius:50%;box-sizing:border-box;content:"";display:block;height:',
            [0, 36],
            ';position:absolute;width:',
            [0, 36],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb2 .',
            [1],
            'ld.',
            [1],
            'lz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/49af.png.slim.png")}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb3{flex-grow:1;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb3 .',
            [1],
            'cln{max-width:',
            [0, 590],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb3 .',
            [1],
            'fj{height:',
            [0, 188],
            ';width:',
            [0, 188],
            '}\n.',
            [1],
            'list-container .',
            [1],
            'fi .',
            [1],
            'eb3 .',
            [1],
            'abe + .',
            [1],
            'abe{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'dt1{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;position:fixed;width:100vw}\n.',
            [1],
            'dt1 .',
            [1],
            'ha{padding:',
            [0, 24],
            '}\n.',
            [1],
            'tt{background-color:#fff}\n.',
            [1],
            'tt .',
            [1],
            'eb4{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 32],
            ';height:',
            [0, 80],
            ';line-height:',
            [0, 80],
            ';margin-top:',
            [0, 48],
            ';text-align:center;width:',
            [0, 192],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/setLeadActivity/setLeadActivity.wxss:1:1532)',
        {
            path: './packageCreate/pages/setLeadActivity/setLeadActivity.wxss'
        }
    );
}
