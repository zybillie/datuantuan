$gwx10_XC_73 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_73 || [];
        function gz$gwx10_XC_73_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1;
        }
        function gz$gwx10_XC_73_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_73_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClick']);
                Z([3, 'hrb']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'show']],
                    [[7], [3, 'showSelectAll']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_73_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_2;
        }
        function gz$gwx10_XC_73_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_73_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([a, [3, '设置'], [[7], [3, 'nickname']]]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'searchKey']],
                        [[6], [[7], [3, 'categoryList']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [
                            [12],
                            [[6], [[7], [3, 'utils']], [3, 'isEmptyList']],
                            [[5], [[5], [[5], [[5], [[7], [3, 'mentionHasMore']]], [[7], [3, 'mentionInfoList']]], [[7], [3, 'supplyHasMore']]], [[7], [3, 'supplyInfoList']]]
                        ]
                    ]
                ]);
                Z([3, 'eb7']);
                Z([3, 'handleMentionSearch']);
                Z([3, 'dw0']);
                Z([a, [3, '搜索'], z[1][2], [3, '名称']]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchKey']]);
                Z([3, 'ck- ecc']);
                Z([
                    [2, '!'],
                    [[7], [3, '$isGroupAdmin']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'categoryList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'handleCategoryClick']);
                Z([3, 'category-tab']);
                Z([[7], [3, 'selectCategoryId']]);
                Z([[7], [3, 'categoryList']]);
                Z([
                    [2, '!'],
                    [
                        [12],
                        [[6], [[7], [3, 'utils']], [3, 'isEmptyList']],
                        [[5], [[5], [[5], [[5], [[7], [3, 'mentionHasMore']]], [[7], [3, 'mentionInfoList']]], [[7], [3, 'supplyHasMore']]], [[7], [3, 'supplyInfoList']]]
                    ]
                ]);
                Z([3, 'loadMentionData']);
                Z([[7], [3, 'mentionHasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'mentionInfoList']]);
                Z([3, 'index']);
                Z([
                    [2, '||'],
                    [[7], [3, 'expendAll']],
                    [
                        [2, '<'],
                        [[7], [3, 'index']],
                        [1, 3]
                    ]
                ]);
                Z([3, 'handleToggleMentionCheck']);
                Z([3, 'ecd']);
                Z([[6], [[7], [3, 'item']], [3, 'siteNo']]);
                Z([3, 'a-m']);
                Z([3, 'ecg']);
                Z([[6], [[7], [3, 'item']], [3, 'receiveName']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'siteManagerUserNo']],
                    [
                        [2, '||'],
                        [[7], [3, 'mentionManagerEnabled']],
                        [[7], [3, 'showSiteManagerUserNo']]
                    ]
                ]);
                Z([1, 40]);
                Z([[6], [[7], [3, 'item']], [3, 'siteManagerAvatar']]);
                Z([3, 'h']);
                Z([1, false]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'imageList']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'imageList']], [3, 'length']]
                ]);
                Z([3, 'imageItem']);
                Z([[6], [[7], [3, 'item']], [3, 'imageList']]);
                Z(z[23]);
                Z([3, 'previewMentionCover']);
                Z([[7], [3, 'index']]);
                Z(z[38]);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'imageItem']]);
                Z([3, 'ecl']);
                Z(z[10]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'mentionInfoList']], [3, 'length']],
                        [1, 3]
                    ],
                    [
                        [2, '||'],
                        [[7], [3, 'isHelpSellDirectOpen']],
                        [[7], [3, 'isCopyHelpsell']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'isCopyHelpsell']],
                    [[7], [3, 'isHelpSellDirectOpen']]
                ]);
                Z([3, 'mention-info-list']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'scene']],
                    [1, 'oneClickBatch']
                ]);
                Z([3, 'loadSupplyData']);
                Z([[7], [3, 'supplyHasMore']]);
                Z([[7], [3, 'helpSellLoading']]);
                Z(z[20]);
                Z(z[21]);
                Z([[7], [3, 'supplyInfoList']]);
                Z(z[23]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z(z[38]);
                Z(z[37]);
                Z(z[38]);
                Z(z[23]);
                Z(z[40]);
                Z(z[41]);
                Z(z[38]);
                Z(z[43]);
                Z(z[44]);
                Z(z[45]);
                Z([
                    [12],
                    [[6], [[7], [3, 'utils']], [3, 'isEmptyList']],
                    [[5], [[5], [[5], [[5], [[7], [3, 'mentionHasMore']]], [[7], [3, 'mentionInfoList']]], [[7], [3, 'supplyHasMore']]], [[7], [3, 'supplyInfoList']]]
                ]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z(z[16]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[7], [3, 'isCopyHelpsell']],
                        [[7], [3, 'isHelpSellDirectOpen']]
                    ],
                    [[7], [3, 'showHelpSellTip']]
                ]);
                Z([3, '162']);
                Z([3, 'dt1']);
                Z(z[75]);
                Z([3, 'c8j']);
                Z([3, 'handleToggleSelectAllMention']);
                Z([[7], [3, 'chooseParent']]);
                Z(z[22]);
                Z(z[14]);
                Z([[7], [3, 'selectedMention']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isNearbyGroup']]
                ]);
                Z(z[56]);
                Z([[7], [3, 'isHelpSellDirectOpen']]);
                Z([3, 'submitData']);
                Z([
                    a,
                    [3, 'lm '],
                    [
                        [2, '?:'],
                        [[7], [3, 'confirmDisabled']],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'showTip']]);
                Z([a, [3, '没有可用'], z[1][2]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_73_3);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_73 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_73 = true;
        var x = ['./packageCreate/pages/setMention/a/a.wxml', './packageCreate/pages/setMention/b/a.wxml', './packageCreate/pages/setMention/setMention.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_73_1();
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
            var z = gz$gwx10_XC_73_2();
            var e4KC = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var b5KC = _v();
            _(e4KC, b5KC);
            if (_oz(z, 2, e, s, gg)) {
                b5KC.wxVkey = 1;
            }
            b5KC.wxXCkey = 1;
            _(r, e4KC);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_73_3();
            var x7KC = _n('r');
            _rz(z, x7KC, 'style', 0, e, s, gg);
            var f9KC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x7KC, f9KC);
            var o8KC = _v();
            _(x7KC, o8KC);
            if (_oz(z, 2, e, s, gg)) {
                o8KC.wxVkey = 1;
                var oBLC = _n('v');
                _rz(z, oBLC, 'class', 3, e, s, gg);
                var cCLC = _mz(z, 'eg', ['bind:onSearch', 4, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(oBLC, cCLC);
                var oDLC = _n('v');
                _rz(z, oDLC, 'class', 9, e, s, gg);
                var lELC = _v();
                _(oDLC, lELC);
                if (_oz(z, 10, e, s, gg)) {
                    lELC.wxVkey = 1;
                }
                var aFLC = _v();
                _(oDLC, aFLC);
                if (_oz(z, 11, e, s, gg)) {
                    aFLC.wxVkey = 1;
                    var eHLC = _mz(z, 'm1', ['bind:select', 12, 'id', 1, 'selectCategoryId', 2, 'tabs', 3], [], e, s, gg);
                    _(aFLC, eHLC);
                }
                var tGLC = _v();
                _(oDLC, tGLC);
                if (_oz(z, 16, e, s, gg)) {
                    tGLC.wxVkey = 1;
                    var xKLC = _mz(z, 's', ['bind:loadMore', 17, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var oLLC = _v();
                    _(xKLC, oLLC);
                    var fMLC = function (hOLC, cNLC, oPLC, gg) {
                        var oRLC = _v();
                        _(oPLC, oRLC);
                        if (_oz(z, 24, hOLC, cNLC, gg)) {
                            oRLC.wxVkey = 1;
                            var lSLC = _mz(z, 'v', ['bindtap', 25, 'class', 1, 'data-site-no', 2], [], hOLC, cNLC, gg);
                            var aTLC = _n('v');
                            _rz(z, aTLC, 'class', 28, hOLC, cNLC, gg);
                            var eVLC = _n('v');
                            _rz(z, eVLC, 'class', 29, hOLC, cNLC, gg);
                            var bWLC = _v();
                            _(eVLC, bWLC);
                            if (_oz(z, 30, hOLC, cNLC, gg)) {
                                bWLC.wxVkey = 1;
                            }
                            var oXLC = _v();
                            _(eVLC, oXLC);
                            if (_oz(z, 31, hOLC, cNLC, gg)) {
                                oXLC.wxVkey = 1;
                                var oZLC = _mz(z, 'a', ['resizeWidth', 32, 'src', 1, 'vClass', 2, 'webp', 3], [], hOLC, cNLC, gg);
                                _(oXLC, oZLC);
                            }
                            var xYLC = _v();
                            _(eVLC, xYLC);
                            if (_oz(z, 36, hOLC, cNLC, gg)) {
                                xYLC.wxVkey = 1;
                                var f1LC = _v();
                                _(xYLC, f1LC);
                                var c2LC = function (o4LC, h3LC, c5LC, gg) {
                                    var l7LC = _mz(z, 'a', ['catchtap', 40, 'data-url-index', 1, 'data-url-list', 2, 'mode', 3, 'src', 4, 'vClass', 5], [], o4LC, h3LC, gg);
                                    _(c5LC, l7LC);
                                    return c5LC;
                                };
                                f1LC.wxXCkey = 4;
                                _2z(z, 38, c2LC, hOLC, cNLC, gg, f1LC, 'imageItem', 'index', 'index');
                            }
                            bWLC.wxXCkey = 1;
                            oXLC.wxXCkey = 1;
                            oXLC.wxXCkey = 3;
                            xYLC.wxXCkey = 1;
                            xYLC.wxXCkey = 3;
                            _(aTLC, eVLC);
                            var tULC = _v();
                            _(aTLC, tULC);
                            if (_oz(z, 46, hOLC, cNLC, gg)) {
                                tULC.wxVkey = 1;
                            }
                            tULC.wxXCkey = 1;
                            _(lSLC, aTLC);
                            _(oRLC, lSLC);
                        }
                        oRLC.wxXCkey = 1;
                        oRLC.wxXCkey = 3;
                        return oPLC;
                    };
                    oLLC.wxXCkey = 4;
                    _2z(z, 22, fMLC, e, s, gg, oLLC, 'item', 'index', 'index');
                    _(tGLC, xKLC);
                    var bILC = _v();
                    _(tGLC, bILC);
                    if (_oz(z, 47, e, s, gg)) {
                        bILC.wxVkey = 1;
                    }
                    var oJLC = _v();
                    _(tGLC, oJLC);
                    if (_oz(z, 48, e, s, gg)) {
                        oJLC.wxVkey = 1;
                        var a8LC = _n('v');
                        _rz(z, a8LC, 'class', 49, e, s, gg);
                        var t9LC = _v();
                        _(a8LC, t9LC);
                        if (_oz(z, 50, e, s, gg)) {
                            t9LC.wxVkey = 1;
                            var e0LC = _mz(z, 's', ['bind:loadMore', 51, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                            var bAMC = _v();
                            _(e0LC, bAMC);
                            var oBMC = function (oDMC, xCMC, fEMC, gg) {
                                var hGMC = _mz(z, 'v', ['bindtap', 58, 'class', 1, 'data-site-no', 2], [], oDMC, xCMC, gg);
                                var oHMC = _v();
                                _(hGMC, oHMC);
                                if (_oz(z, 61, oDMC, xCMC, gg)) {
                                    oHMC.wxVkey = 1;
                                    var cIMC = _v();
                                    _(oHMC, cIMC);
                                    var oJMC = function (aLMC, lKMC, tMMC, gg) {
                                        var bOMC = _mz(z, 'a', ['catchtap', 65, 'data-url-index', 1, 'data-url-list', 2, 'mode', 3, 'src', 4, 'vClass', 5], [], aLMC, lKMC, gg);
                                        _(tMMC, bOMC);
                                        return tMMC;
                                    };
                                    cIMC.wxXCkey = 4;
                                    _2z(z, 63, oJMC, oDMC, xCMC, gg, cIMC, 'imageItem', 'index', 'index');
                                }
                                oHMC.wxXCkey = 1;
                                oHMC.wxXCkey = 3;
                                _(fEMC, hGMC);
                                return fEMC;
                            };
                            bAMC.wxXCkey = 4;
                            _2z(z, 56, oBMC, e, s, gg, bAMC, 'item', 'index', 'index');
                            _(t9LC, e0LC);
                        } else {
                            t9LC.wxVkey = 2;
                        }
                        t9LC.wxXCkey = 1;
                        t9LC.wxXCkey = 3;
                        _(oJLC, a8LC);
                    }
                    bILC.wxXCkey = 1;
                    oJLC.wxXCkey = 1;
                    oJLC.wxXCkey = 3;
                }
                lELC.wxXCkey = 1;
                aFLC.wxXCkey = 1;
                aFLC.wxXCkey = 3;
                tGLC.wxXCkey = 1;
                tGLC.wxXCkey = 3;
                _(oBLC, oDLC);
                _(o8KC, oBLC);
                var c0KC = _v();
                _(o8KC, c0KC);
                if (_oz(z, 71, e, s, gg)) {
                    c0KC.wxVkey = 1;
                    var oPMC = _mz(z, 'bw', ['hintText', 72, 'type', 1], [], e, s, gg);
                    _(c0KC, oPMC);
                }
                var hALC = _v();
                _(o8KC, hALC);
                if (_oz(z, 74, e, s, gg)) {
                    hALC.wxVkey = 1;
                    var xQMC = _v();
                    _(hALC, xQMC);
                    if (_oz(z, 75, e, s, gg)) {
                        xQMC.wxVkey = 1;
                    }
                    var oRMC = _n('t');
                    _rz(z, oRMC, 'deltaHeight', 76, e, s, gg);
                    _(hALC, oRMC);
                    var fSMC = _n('v');
                    _rz(z, fSMC, 'class', 77, e, s, gg);
                    var cTMC = _v();
                    _(fSMC, cTMC);
                    if (_oz(z, 78, e, s, gg)) {
                        cTMC.wxVkey = 1;
                    }
                    var hUMC = _n('v');
                    _rz(z, hUMC, 'class', 79, e, s, gg);
                    var cWMC = _mz(
                        z,
                        'm0',
                        ['bind:onClick', 80, 'chooseParent', 1, 'mentionInfoList', 2, 'selectCategoryId', 3, 'selectedMention', 4, 'showSelectAll', 5, 'supplyInfoList', 6],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(hUMC, cWMC);
                    var oVMC = _v();
                    _(hUMC, oVMC);
                    if (_oz(z, 87, e, s, gg)) {
                        oVMC.wxVkey = 1;
                        var oXMC = _mz(z, 'v', ['bindtap', 88, 'class', 1], [], e, s, gg);
                        var lYMC = _v();
                        _(oXMC, lYMC);
                        if (_oz(z, 90, e, s, gg)) {
                            lYMC.wxVkey = 1;
                        }
                        lYMC.wxXCkey = 1;
                        _(oVMC, oXMC);
                    } else {
                        oVMC.wxVkey = 2;
                    }
                    oVMC.wxXCkey = 1;
                    _(fSMC, hUMC);
                    var aZMC = _n('t');
                    _(fSMC, aZMC);
                    cTMC.wxXCkey = 1;
                    _(hALC, fSMC);
                    xQMC.wxXCkey = 1;
                }
                c0KC.wxXCkey = 1;
                c0KC.wxXCkey = 3;
                hALC.wxXCkey = 1;
                hALC.wxXCkey = 3;
            } else {
                o8KC.wxVkey = 2;
                var t1MC = _n('bw');
                _rz(z, t1MC, 'hintText', 91, e, s, gg);
                _(o8KC, t1MC);
            }
            o8KC.wxXCkey = 1;
            o8KC.wxXCkey = 3;
            o8KC.wxXCkey = 3;
            _(r, x7KC);
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_73';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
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
    $gwx10_XC_73();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/setMention/a/a.wxml'] = [$gwx10_XC_73, './packageCreate/pages/setMention/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/setMention/a/a.wxml'] = $gwx10_XC_73('./packageCreate/pages/setMention/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/setMention/b/a.wxml'] = [$gwx10_XC_73, './packageCreate/pages/setMention/b/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/setMention/b/a.wxml'] = $gwx10_XC_73('./packageCreate/pages/setMention/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/setMention/setMention.wxml'] = [$gwx10_XC_73, './packageCreate/pages/setMention/setMention.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/setMention/setMention.wxml'] = $gwx10_XC_73('./packageCreate/pages/setMention/setMention.wxml');
}
__wxRoute = 'packageCreate/pages/setMention/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/setMention/a/a.js';
define(
    'packageCreate/pages/setMention/a/a.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var t = require('../../../../@babel/runtime/a');
        var e = require('../../../../@babel/runtime/w');
        var i = require('../../../../c');
        require('../../../../n/bh/a');
        var a = (0, i.b4)().windowWidth;
        (0, i.p)({
            p: {
                selectCategoryId: [0, ''],
                tabs: [4, [], function () {}]
            },
            d: {
                scrollLeft: 0
            },
            domInfo: {},
            lifetimes: {
                ready() {
                    this.getLeft();
                }
            },
            m: {
                getLeft() {
                    uni.createSelectorQuery()
                        .in(this)
                        .selectAll('.category-item')
                        .boundingClientRect((i) => {
                            if (i) {
                                i.map((i) => {
                                    var { width: a, left: r } = i;
                                    var s = i.dataset.index;
                                    this.domInfo = e(
                                        e({}, this.domInfo || {}),
                                        {},
                                        t({}, s, {
                                            tabWidth: a,
                                            tabLeft: r
                                        })
                                    );
                                });
                            }
                        })
                        .exec();
                },
                nn(t) {
                    var { index: e } = (0, i.g)(t);
                    var { tabs: r } = this;
                    if (r[e]) {
                        this.t('select', {
                            category: r[e]
                        });
                    }
                    if (this.domInfo && this.domInfo[e]) {
                        var { tabWidth: s, tabLeft: o } = this.domInfo[e];
                        this.s({
                            scrollLeft: o + s / 2 - a / 2
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/setMention/a/a.js'
    }
);
require('./packageCreate/pages/setMention/a/a.js');
__wxRoute = 'packageCreate/pages/setMention/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/setMention/b/a.js';
define(
    'packageCreate/pages/setMention/b/a.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var t = require('../../../../c');
        (0, t.p)({
            p: {
                selectCategoryId: [
                    0,
                    '',
                    function () {
                        this.updateSelectAllStatus();
                    }
                ],
                showSelectAll: [2, true],
                mentionInfoList: [
                    4,
                    [],
                    function () {
                        this.updateSelectAllStatus();
                    }
                ],
                chooseParent: [
                    2,
                    false,
                    function () {
                        this.updateSelectAllStatus();
                        this.ag6();
                    }
                ],
                supplyInfoList: [
                    4,
                    [],
                    function () {
                        this.updateSelectAllStatus();
                    }
                ],
                selectedMention: [
                    3,
                    {},
                    function () {
                        this.updateSelectAllStatus();
                        this.ag6();
                    }
                ]
            },
            d: {
                isAll: false,
                show: true,
                len: 0
            },
            lifetimes: {},
            m: {
                handleClick: (0, t.t)(function () {
                    var { isAll: t, showSelectAll: e } = this;
                    if (e) {
                        this.t('onClick', {
                            isAll: !t
                        });
                    }
                }, 1000),
                updateSelectAllStatus: (0, t.bV)(function () {
                    var { mentionInfoList: t, supplyInfoList: e, selectCategoryId: s, selectedMention: l } = this;
                    var i = '' === s ? t.concat(e) : t;
                    if (i.length > 0) {
                        var n = i.every((t) => !!l[t.siteNo]);
                        this.s({
                            isAll: n,
                            show: true
                        });
                    } else {
                        this.s({
                            isAll: false,
                            show: false
                        });
                    }
                }),
                ag6: (0, t.bV)(function () {
                    var { selectedMention: t, chooseParent: e } = this;
                    var s = Object.keys(t).filter((e) => t[e]).length + (e ? 1 : 0);
                    this.s({
                        len: s
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/setMention/b/a.js'
    }
);
require('./packageCreate/pages/setMention/b/a.js');
__wxRoute = 'packageCreate/pages/setMention/setMention';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/setMention/setMention.js';
define(
    'packageCreate/pages/setMention/setMention.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var a = require('../../$/a5');
        var i = require('../../$/jy');
        var s = require('../../c');
        var o = require('../../$/jl');
        class n extends t.B {
            constructor(t) {
                super({
                    requestConfig: e(e({}, s.dO), t),
                    pageNumberKey: 'pageNo',
                    pageSizeKey: 'pageSize',
                    key: 'siteNo',
                    name: 'SitePageGetModel'
                });
            }
            formatData(e) {
                return e.result.addressInfoVos || [];
            }
        }
        class l extends t.B {
            constructor(t) {
                super({
                    requestConfig: e(e({}, o.g), t),
                    pageNumberKey: 'pageNo',
                    pageSizeKey: 'pageSize',
                    key: 'siteNo',
                    name: 'SitePageGetModelV2'
                });
            }
            formatData(e) {
                var t = e.result.addressInfoVos || [];
                this.total = e.result.total;
                this.hasMore = t.length;
                return t;
            }
        }
        class r extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gateway/activity/site/ext/biz/list/get',
                            $s: true,
                            $c: true
                        },
                        t
                    ),
                    pageSizeKey: 'size',
                    listIdKey: 'pull_id',
                    useListId: true,
                    key: 'siteNo',
                    name: 'SiteExtBizModel'
                });
            }
            setListId(e) {
                this.listId = e.nxPullId || '';
            }
            setHasMore(e) {
                this.hasMore = !!e.hasMore;
            }
            formatList(e) {
                return e.list || [];
            }
        }
        var c = {
            categoryId: '',
            categoryName: '全部'
        };
        var d = {
            categoryId: 0,
            categoryName: '未分类'
        };
        (0, a.p)({
            pageProperties: s.dP,
            mixins: [t.gf, t.ho, t.gl],
            isPreviewingMentionCover: false,
            collectionSiteList: [],
            data: {
                MENTION_RATE_TYPE: s.bl,
                DISTRIBUTION: s.aL,
                DEFAULT_CATEGORY: c,
                exceptEmptyHeight: 0,
                nickname: '自提点',
                $gray: {
                    residentialDistrict: {
                        maxSiteNumber: 5
                    }
                },
                showSiteManagerUserNo: false,
                mentionManagerEnabled: true,
                isCopyHelpsell: false,
                showHelpSellTip: true,
                confirmDisabled: true,
                showTip: false,
                chooseParent: false,
                scene: '',
                isHelpSellDirectOpen: false,
                oneClickParams: {},
                selectCategoryId: c.categoryId,
                categoryList: [],
                simpleSelfSiteInfoList: [],
                selectedMention: {},
                total: 0,
                searchKey: '',
                loading: false,
                isNearbyGroup: false,
                mentionHasMore: true,
                expendAll: true,
                mentionInfoList: [],
                helpSellLoading: false,
                supplyHasMore: true,
                supplyInfoList: []
            },
            onLoad: (0, t._)(function () {
                var that = this;
                var { kttHeader: a = {}, $appData: i = {} } = that;
                var { sub_activity_type: s } = that.$query;
                var o = parseInt(s, 10) === t.S.COMMUNITY_PUBLIC;
                that.setData({
                    exceptEmptyHeight: a.navBarHeightRpx + i.areaBottom + 482,
                    isNearbyGroup: o,
                    nickname: o ? '服务小区' : '自提点'
                });
                return (0, t.d)(
                    function () {
                        if (!o) {
                            return (0, t.a8)(that.loadMentionCategory());
                        }
                    },
                    function () {
                        if (that.cancelSetCollectionSiteList) {
                            that.cancelSetCollectionSiteList();
                        }
                        that.cancelSetCollectionSiteList = t.J.listen(61, that.handleOnSetCollectionSiteList.bind(that));
                    }
                );
            }),
            onShow() {
                this.isPreviewingMentionCover ? (this.isPreviewingMentionCover = false) : this.hasShow && (this.reloadData(), !this.isNearbyGroup && this.loadMentionCategory());
            },
            onUnload() {
                if (this.cancelSetCollectionSiteList) {
                    this.cancelSetCollectionSiteList();
                }
                t.J.cancelEvent(61);
            },
            handleOnSetCollectionSiteList(e) {
                var {
                    collectionSiteList: a = [],
                    showSiteManagerUserNo: i = false,
                    mentionManagerEnabled: s = true,
                    setMentionFromCreate: o = false,
                    isCopyHelpsell: n = false,
                    simpleSelfSiteInfoList: l = [],
                    scene: r = '',
                    oneClickParams: c = {}
                } = e;
                this.collectionSiteList = a;
                var d = {};
                a.forEach((e) => {
                    var { siteNo: t } = e;
                    d[t] = true;
                });
                l.forEach((e) => {
                    var { siteNo: t } = e;
                    d[t] = d[t] || false;
                });
                this.setData({
                    showSiteManagerUserNo: i,
                    mentionManagerEnabled: s,
                    isCopyHelpsell: n,
                    selectedMention: d,
                    showTip: a.length > 0,
                    simpleSelfSiteInfoList: l,
                    scene: r,
                    expendAll: !r,
                    isHelpSellDirectOpen: !!r,
                    oneClickParams: c
                });
                this._handleConfirmBtnChange();
                if (!this.isNearbyGroup) {
                    this.loadAllMentionNo();
                }
                this.reloadData();
                if (0 === a.length && o && n) {
                    (0, t.h)({
                        title: '至少选择一个用户自提点才能发布帮卖',
                        icon: 'none',
                        duration: 3000
                    });
                }
            },
            loadAllMentionNo: (0, t._)(function () {
                var that = this;
                return (0, t.G)(
                    (0, t.o)(function () {
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, s.dQ),
                                    {},
                                    {
                                        data: {
                                            page_num: 1,
                                            page_size: 500
                                        }
                                    }
                                )
                            ),
                            function (i) {
                                var o = (0, t.k)(i, 'result.simpleSelfSiteInfoList') || [];
                                return (0, t.d)(
                                    function () {
                                        if (that.isCopyHelpsell) {
                                            return (0, t.f)(
                                                that.$baseRequest(
                                                    e(
                                                        e({}, s.dR),
                                                        {},
                                                        {
                                                            data: {
                                                                activity_no: that.$query.collection_activity_no || ''
                                                            }
                                                        }
                                                    )
                                                ),
                                                function (e) {
                                                    var a = (0, t.k)(e, 'result.siteNoList') || [];
                                                    if (a.length > 0) {
                                                        o = o.concat(
                                                            a.map((e) => ({
                                                                siteNo: e,
                                                                categoryId: ''
                                                            }))
                                                        );
                                                    }
                                                }
                                            );
                                        }
                                    },
                                    function () {
                                        var { selectedMention: e } = that;
                                        o.map((t) => {
                                            e[t.siteNo] = e[t.siteNo] || false;
                                        });
                                        that.setData({
                                            simpleSelfSiteInfoList: o,
                                            selectedMention: e
                                        });
                                    }
                                );
                            }
                        );
                    }, t.q)
                );
            }),
            loadMentionCategory: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.$baseRequest(i.q).catch(t.e), function (a) {
                    var i = (0, t.k)(a, 'result') || {};
                    if (i.selfSiteCategoryList) {
                        var s = [c].concat(i.selfSiteCategoryList).concat([d]);
                        that.setData({
                            categoryList: s
                        });
                    }
                });
            }),
            loadMentionData() {
                var { isNearbyGroup: e } = this;
                var t = this.getSitePageGetModel();
                this.setData({
                    loading: true
                });
                t.getNextPage()
                    .then((a) => {
                        var { abort: i, list: s, pageSize: o, hasMore: n } = a;
                        if (!i) {
                            var l = 1 === o ? s : this.mentionInfoList.concat(s);
                            this.setData({
                                mentionInfoList: l,
                                mentionHasMore: n,
                                loading: false,
                                total: t.total || 0
                            });
                            !e || l.length || n || this.hasEmptyForward || ((this.hasEmptyForward = true), this.gotoAddMention());
                        }
                    })
                    .catch(() => {
                        this.setData({
                            loading: false
                        });
                    });
            },
            loadSupplyData() {
                var { isCopyHelpsell: e } = this;
                e
                    ? (this.setData({
                          helpSellLoading: true
                      }),
                      this.getHelpSellSitePageGetModel()
                          .getNextPage()
                          .then((e) => {
                              var { abort: t, list: a, pageSize: i, originList: s } = e;
                              if (!t) {
                                  var o = 1 === i ? a : this.supplyInfoList.concat(a);
                                  this.setData({
                                      supplyInfoList: o,
                                      supplyHasMore: !!s.length,
                                      helpSellLoading: false
                                  });
                              }
                          })
                          .catch(() => {
                              this.setData({
                                  helpSellLoading: false
                              });
                          }))
                    : this.setData({
                          supplyInfoList: [],
                          supplyHasMore: false
                      });
            },
            reloadData() {
                var { searchKey: e, selectCategoryId: t, isCopyHelpsell: a } = this;
                var i = {
                    mentionHasMore: true,
                    mentionInfoList: [],
                    supplyHasMore: false
                };
                this.getSitePageGetModel().reset();
                this.getSitePageGetModel().updateRequestParams({
                    data: {
                        keyword: e,
                        categoryId: t
                    }
                });
                this.loadMentionData();
                if (t === c.categoryId && a) {
                    Object.assign(i, {
                        supplyHasMore: true,
                        supplyInfoList: []
                    });
                    this.getHelpSellSitePageGetModel().reset();
                    this.getHelpSellSitePageGetModel().updateRequestParams({
                        data: {
                            keyword: e,
                            categoryId: t
                        }
                    });
                    this.loadSupplyData();
                }
                this.setData(i);
            },
            handleMentionSearch(e) {
                var { value: a } = (0, t.g)(e);
                var i = (a || '').trim();
                if (i !== this.searchKey) {
                    this.setData({
                        searchKey: i
                    });
                    this.reloadData();
                }
            },
            handleCategoryClick(e) {
                var { category: a } = (0, t.g)(e);
                var { selectCategoryId: i, loading: s } = this;
                s ||
                    (a &&
                        a.categoryId !== i &&
                        (this.setData({
                            selectCategoryId: a.categoryId
                        }),
                        this.reloadData()));
            },
            handleToggleMentionCheck(a) {
                var { siteNo: i } = (0, t.g)(a);
                var { selectedMention: s, isNearbyGroup: o, $gray: n } = this;
                var l = e({}, s);
                l[i] = !l[i];
                var r = Object.keys(l).filter((e) => l[e]).length;
                (o && r > n.residentialDistrict.maxSiteNumber) ||
                    (this.setData({
                        selectedMention: l
                    }),
                    this._handleConfirmBtnChange());
            },
            _handleConfirmBtnChange() {
                var { selectedMention: e, chooseParent: t } = this;
                var a = Object.keys(e).filter((t) => e[t]).length;
                this.setData({
                    confirmDisabled: a <= 0 && !t
                });
            },
            handleToggleSelectAllMention(e) {
                var { isAll: a } = (0, t.g)(e);
                var { selectCategoryId: i, simpleSelfSiteInfoList: s, isCopyHelpsell: o, isHelpSellDirectOpen: n, scene: l } = this;
                var r = {};
                if (a) {
                    s.forEach((e) => {
                        (i !== c.categoryId && i !== e.categoryId) || (r[e.siteNo] = a);
                    });
                }
                this.setData({
                    selectedMention: r,
                    chooseParent: !((!o && !n) || 'oneClickBatch' !== l) && a
                });
                this._handleConfirmBtnChange();
            },
            previewMentionCover(e) {
                this.isPreviewingMentionCover = true;
                var { urlIndex: a = 0, urlList: i = [] } = (0, t.g)(e);
                uni.previewImage({
                    current: i[a],
                    urls: i
                });
            },
            handleHelpSellTipClose() {
                this.setData({
                    showHelpSellTip: false
                });
            },
            handleChaneChooseParent(e) {
                this.setDataBooleanChange(e);
                this._handleConfirmBtnChange();
            },
            submitData() {
                var { selectedMention: a, isCopyHelpsell: i, confirmDisabled: s, scene: o, oneClickParams: n, chooseParent: l } = this;
                if (s) {
                    (0, t.h)({
                        title: '至少选择一个用户自提点才能发布' + (i ? '帮卖' : '团购'),
                        icon: 'none'
                    });
                } else {
                    var r = Object.keys(a).filter((e) => a[e]);
                    r.length || ('oneClickBatch' === o && l)
                        ? 'oneClick' === o
                            ? this.ab(
                                  e(
                                      e({}, n),
                                      {},
                                      {
                                          requestParams: e(
                                              e({}, n.requestParams),
                                              {},
                                              {
                                                  collection_site_nos: r
                                              }
                                          ),
                                          isReload: true
                                      }
                                  )
                              ).catch(t.e)
                            : 'oneClickBatch' === o
                            ? this.batchCreateHelpSell(
                                  e(
                                      e({}, n),
                                      {},
                                      {
                                          addAllParentSite: l,
                                          siteNoList: r,
                                          needNvBack: true
                                      }
                                  )
                              )
                            : (this.$eventChannel.emit(60, {
                                  collectionSiteList: r.map((e) => {
                                      if (!i) {
                                          return {
                                              siteNo: e
                                          };
                                      }
                                      var t = {
                                          siteNo: e
                                      };
                                      var a = this.collectionSiteList.findIndex((t) => t.siteNo === e);
                                      if (a > -1) {
                                          t = this.collectionSiteList[a];
                                      }
                                      return t;
                                  })
                              }),
                              (0, t.dy)())
                        : (0, t.h)({
                              title: '请选择自提地址',
                              icon: 'none'
                          });
                }
            },
            gotoAddMention() {
                var { isNearbyGroup: e } = this;
                (0, t.O)({
                    url: e ? t.L.communityList : t.L.addMentionAddress,
                    params: {
                        sub_activity_type: this.$query.sub_activity_type
                    }
                });
            },
            gotoEditMention(a) {
                var { siteNo: i } = a.currentTarget.dataset;
                this.$eventChannel.once(15, (t) => {
                    var { siteNo: a } = t;
                    var { selectedMention: s } = this;
                    if (i === a && s[i]) {
                        var o = e({}, s);
                        o[i] = !o[i];
                        this.setData({
                            selectedMention: o
                        });
                    }
                });
                (0, t.O)({
                    url: t.L.addMentionAddress,
                    params: {
                        collection_site_no: i,
                        sub_activity_type: this.$query.sub_activity_type
                    }
                });
            },
            getSitePageGetModel() {
                this.sitePageGetModel ||
                    (this.sitePageGetModel = this.isNearbyGroup
                        ? new r()
                        : new l({
                              data: {
                                  needTotal: true
                              }
                          }));
                return this.sitePageGetModel;
            },
            getHelpSellSitePageGetModel() {
                this.helpSellSitePageGetModel ||
                    (this.helpSellSitePageGetModel = new n({
                        data: {
                            collectionActivityNo: this.$query.collection_activity_no || ''
                        }
                    }));
                return this.helpSellSitePageGetModel;
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/setMention/setMention.js'
    }
);
require('./packageCreate/pages/setMention/setMention.js');
