$gwx7_XC_87 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_87 || [];
        function gz$gwx7_XC_87_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_87_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_87_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_1;
        }
        function gz$gwx7_XC_87_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_87_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'h2x']);
                Z([3, 'handleSearch']);
                Z([3, 'aea']);
                Z([3, '搜索自提点名称']);
                Z([3, 'color: #9C9C9C']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'categoryList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'Vg']);
                Z([3, 'handleCategoryClick']);
                Z([[7], [3, 'selectCategoryId']]);
                Z([[7], [3, 'categoryList']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'addressList']], [3, 'length']],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'loadMentionAddress']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'addressList']]);
                Z([3, 'siteNo']);
                Z([
                    [10],
                    [
                        [9],
                        [[9], [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'index', [[7], [3, 'index']]]], [[8], 'mentionManagerEnabled', [[7], [3, 'mentionManagerEnabled']]]],
                        [[8], 'disabled', [1, false]]
                    ]
                ]);
                Z([3, 'mention-item']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'addressList']], [3, 'length']],
                    [[6], [[7], [3, 'disabledAddressList']], [3, 'length']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'disabledAddressList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'h21']);
                Z([
                    [2, '!'],
                    [[7], [3, 'showDisabledAddress']]
                ]);
                Z([3, 'Vp']);
                Z([3, 'h28']);
                Z([3, 'hy d']);
                Z([3, 'Vr']);
                Z([[7], [3, 'hasMoreDisabledAddress']]);
                Z([[7], [3, 'loadingDisabled']]);
                Z(z[14]);
                Z(z[15]);
                Z([[7], [3, 'disabledAddressList']]);
                Z(z[17]);
                Z([[10], [[9], [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'index', [[7], [3, 'index']]]], [[8], 'disabled', [1, true]]]]);
                Z(z[19]);
                Z([3, 'Vq']);
                Z(z[25]);
                Z([3, 'x0 d']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'addressList']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'disabledAddressList']], [3, 'length']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ]
                ]);
                Z([3, 'ex0']);
                Z([3, '暂无数据']);
                Z([3, 'default']);
                Z([
                    [2, '+'],
                    [1, 138],
                    [1, 24]
                ]);
                Z([3, 'fe']);
                Z([3, 'addMentionAddress']);
                Z([3, 'h26']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b58e']]]);
                Z([3, 'h27']);
                Z(z[19]);
                Z([3, 'Vm']);
                Z([[7], [3, 'disabled']]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'receiveName']]);
                Z([[6], [[7], [3, 'item']], [3, 'mobile']]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'imageList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'imageItem']);
                Z([[6], [[7], [3, 'item']], [3, 'imageList']]);
                Z([3, 'index']);
                Z([3, 'previewMentionCover']);
                Z([[7], [3, 'index']]);
                Z(z[57]);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'imageItem']]);
                Z([3, 'h23']);
                Z([3, 'ha']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'mentionManagerEnabled']],
                        [
                            [2, '!'],
                            [[7], [3, 'disabled']]
                        ]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'siteManagerUserNo']]
                ]);
                Z([3, 'Vn']);
                Z([3, 'captian-info-container']);
                Z(z[60]);
                Z([3, 'alu']);
                Z([1, 40]);
                Z([[6], [[7], [3, 'item']], [3, 'siteManagerAvatar']]);
                Z([3, 'h']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/06c4']]]);
                Z([3, 'ev']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'mentionManagerEnabled']],
                        [
                            [2, '!'],
                            [[7], [3, 'disabled']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'siteManagerUserNo']]
                    ]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_87_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_2;
        }
        function gz$gwx7_XC_87_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_87_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'siteList']], [3, 'length']],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'mention-act-page']);
                Z([3, 'Vt']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([3, 'siteNo']);
                Z([[7], [3, 'siteList']]);
                Z([3, 'index']);
                Z([
                    a,
                    [3, 'h29 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectSite']],
                            [[7], [3, 'siteNo']]
                        ],
                        [1, 'cn6'],
                        [1, '']
                    ]
                ]);
                Z([3, 'Vv']);
                Z([3, 'h2_']);
                Z([[7], [3, 'siteNo']]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'siteMap']], [[7], [3, 'siteNo']]], [3, 'activityAmount']],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectSite']],
                    [[7], [3, 'siteNo']]
                ]);
                Z([3, 'bee']);
                Z([3, 'siteNoListIndex']);
                Z([[6], [[6], [[7], [3, 'siteMap']], [[7], [3, 'siteNo']]], [3, 'list']]);
                Z([3, 'navToActivity']);
                Z([3, 'tr']);
                Z([[7], [3, 'siteNoListIndex']]);
                Z(z[13]);
                Z([3, 'imageItem']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'goodsPicList']],
                    [[4], [[5]]]
                ]);
                Z([3, '*this']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'imageItem']], [3, 'picUrl']]);
                Z([3, 'h3d']);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[6], [[7], [3, 'siteMap']], [[7], [3, 'siteNo']]], [3, 'list']], [3, 'length']],
                    [[6], [[6], [[7], [3, 'siteMap']], [[7], [3, 'siteNo']]], [3, 'hasMore']]
                ]);
                Z([3, '暂无数据']);
                Z([3, 'default']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_87_3);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_3;
        }
        function gz$gwx7_XC_87_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_87_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自提点管理']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTabKey']],
                    [[6], [[7], [3, 'TAB_KEY']], [3, 'CREATOR']]
                ]);
                Z([a, [[6], [[7], [3, 'TAB_KEY']], [3, 'CREATOR']], [3, '_view']]);
                Z([3, 'flex-grow:1;display:flex;flex-direction:column;']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeTabKey']],
                    [[6], [[7], [3, 'TAB_KEY']], [3, 'MANAGER']]
                ]);
                Z([a, [[6], [[7], [3, 'TAB_KEY']], [3, 'MANAGER']], z[3][2]]);
                Z(z[4]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_87_4);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_87_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_87 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_87 = true;
        var x = [
            './packageToB/pages/mentionAddressManage/a/a.wxml',
            './packageToB/pages/mentionAddressManage/b/a.wxml',
            './packageToB/pages/mentionAddressManage/c/a.wxml',
            './packageToB/pages/mentionAddressManage/index.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_87_1();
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
        d_[x[1]]['mention-item'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_87_2();
            var b = x[1] + ':mention-item';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/pages/mentionAddressManage/b/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[1]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'v', ['bind:tap', 50, 'data-disabled', 1, 'data-site-info', 2], [], e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 53, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 54, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                var fE = _v();
                _(oB, fE);
                if (_oz(z, 55, e, s, gg)) {
                    fE.wxVkey = 1;
                    var cF = _v();
                    _(fE, cF);
                    var hG = function (cI, oH, oJ, gg) {
                        var aL = _mz(z, 'a', ['catchtap', 59, 'data-url-index', 1, 'data-url-list', 2, 'mode', 3, 'src', 4, 'vClass', 5], [], cI, oH, gg);
                        _(oJ, aL);
                        return oJ;
                    };
                    cF.wxXCkey = 4;
                    _2z(z, 57, hG, e, s, gg, cF, 'imageItem', 'index', 'index');
                }
                xC.wxXCkey = 1;
                oD.wxXCkey = 1;
                fE.wxXCkey = 1;
                fE.wxXCkey = 3;
                _(r, oB);
                var tM = _n('v');
                _rz(z, tM, 'class', 65, e, s, gg);
                var eN = _v();
                _(tM, eN);
                if (_oz(z, 66, e, s, gg)) {
                    eN.wxVkey = 1;
                    var oP = _mz(z, 'v', ['bind:tap', 67, 'class', 1, 'data-index', 2], [], e, s, gg);
                    var xQ = _n('v');
                    _rz(z, xQ, 'class', 70, e, s, gg);
                    var oR = _mz(z, 'a', ['resizeWidth', 71, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(xQ, oR);
                    var fS = _mz(z, 'a', ['lazyLoad', -1, 'src', 74, 'vClass', 1], [], e, s, gg);
                    _(xQ, fS);
                    _(oP, xQ);
                    _(eN, oP);
                }
                var bO = _v();
                _(tM, bO);
                if (_oz(z, 76, e, s, gg)) {
                    bO.wxVkey = 1;
                }
                eN.wxXCkey = 1;
                eN.wxXCkey = 3;
                bO.wxXCkey = 1;
                _(r, tM);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_87_2();
            var oXLC = _n('v');
            _rz(z, oXLC, 'class', 0, e, s, gg);
            var o4LC = _mz(z, 'eg', ['bind:onSearch', 1, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(oXLC, o4LC);
            var xYLC = _v();
            _(oXLC, xYLC);
            if (_oz(z, 5, e, s, gg)) {
                xYLC.wxVkey = 1;
                var c5LC = _mz(z, 'm1', ['bind:forward', 6, 'bind:select', 1, 'selectCategoryId', 2, 'tabs', 3], [], e, s, gg);
                _(xYLC, c5LC);
            }
            var oZLC = _v();
            _(oXLC, oZLC);
            if (_oz(z, 10, e, s, gg)) {
                oZLC.wxVkey = 1;
                var o6LC = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var l7LC = _v();
                _(o6LC, l7LC);
                var a8LC = function (e0LC, t9LC, bAMC, gg) {
                    var xCMC = _v();
                    _(bAMC, xCMC);
                    var oDMC = _oz(z, 19, e0LC, t9LC, gg);
                    var fEMC = _gd(x[1], oDMC, e_, d_);
                    if (fEMC) {
                        var cFMC = _1z(z, 18, e0LC, t9LC, gg) || {};
                        var cur_globalf = gg.f;
                        xCMC.wxXCkey = 3;
                        fEMC(cFMC, cFMC, xCMC, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oDMC, x[1], 2, 586);
                    }
                    return bAMC;
                };
                l7LC.wxXCkey = 2;
                _2z(z, 16, a8LC, e, s, gg, l7LC, 'item', 'index', 'siteNo');
                _(oZLC, o6LC);
            }
            var f1LC = _v();
            _(oXLC, f1LC);
            if (_oz(z, 20, e, s, gg)) {
                f1LC.wxVkey = 1;
            }
            var c2LC = _v();
            _(oXLC, c2LC);
            if (_oz(z, 21, e, s, gg)) {
                c2LC.wxVkey = 1;
                var hGMC = _n('v');
                _rz(z, hGMC, 'class', 22, e, s, gg);
                var oHMC = _v();
                _(hGMC, oHMC);
                if (_oz(z, 23, e, s, gg)) {
                    oHMC.wxVkey = 1;
                    var cIMC = _mz(z, 'v', ['bind:tap', 24, 'class', 1], [], e, s, gg);
                    var oJMC = _n('a');
                    _rz(z, oJMC, 'vClass', 26, e, s, gg);
                    _(cIMC, oJMC);
                    _(oHMC, cIMC);
                } else {
                    oHMC.wxVkey = 2;
                    var lKMC = _mz(z, 's', ['bind:loadMore', 27, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var aLMC = _v();
                    _(lKMC, aLMC);
                    var tMMC = function (bOMC, eNMC, oPMC, gg) {
                        var oRMC = _v();
                        _(oPMC, oRMC);
                        var fSMC = _oz(z, 35, bOMC, eNMC, gg);
                        var cTMC = _gd(x[1], fSMC, e_, d_);
                        if (cTMC) {
                            var hUMC = _1z(z, 34, bOMC, eNMC, gg) || {};
                            var cur_globalf = gg.f;
                            oRMC.wxXCkey = 3;
                            cTMC(hUMC, hUMC, oRMC, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(fSMC, x[1], 2, 1173);
                        }
                        return oPMC;
                    };
                    aLMC.wxXCkey = 2;
                    _2z(z, 32, tMMC, e, s, gg, aLMC, 'item', 'index', 'siteNo');
                    _(oHMC, lKMC);
                    var oVMC = _mz(z, 'v', ['bind:tap', 36, 'class', 1], [], e, s, gg);
                    var cWMC = _n('a');
                    _rz(z, cWMC, 'vClass', 38, e, s, gg);
                    _(oVMC, cWMC);
                    _(oHMC, oVMC);
                }
                oHMC.wxXCkey = 1;
                oHMC.wxXCkey = 3;
                oHMC.wxXCkey = 3;
                _(c2LC, hGMC);
            }
            var h3LC = _v();
            _(oXLC, h3LC);
            if (_oz(z, 39, e, s, gg)) {
                h3LC.wxVkey = 1;
                var oXMC = _mz(z, 'bw', ['exClsExternalClass', 40, 'hintText', 1, 'type', 2], [], e, s, gg);
                _(h3LC, oXMC);
            }
            var lYMC = _n('t');
            _rz(z, lYMC, 'deltaHeight', 43, e, s, gg);
            _(oXLC, lYMC);
            var aZMC = _n('v');
            _rz(z, aZMC, 'class', 44, e, s, gg);
            var t1MC = _mz(z, 'v', ['bind:tap', 45, 'class', 1], [], e, s, gg);
            var e2MC = _mz(z, 'a', ['src', 47, 'vClass', 1], [], e, s, gg);
            _(t1MC, e2MC);
            _(aZMC, t1MC);
            var b3MC = _n('t');
            _(aZMC, b3MC);
            _(oXLC, aZMC);
            xYLC.wxXCkey = 1;
            xYLC.wxXCkey = 3;
            oZLC.wxXCkey = 1;
            oZLC.wxXCkey = 3;
            f1LC.wxXCkey = 1;
            c2LC.wxXCkey = 1;
            c2LC.wxXCkey = 3;
            h3LC.wxXCkey = 1;
            h3LC.wxXCkey = 3;
            _(r, oXLC);
            var o4MC = _n('an');
            _rz(z, o4MC, 'id', 77, e, s, gg);
            _(r, o4MC);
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
            var z = gz$gwx7_XC_87_3();
            var o6MC = _v();
            _(r, o6MC);
            if (_oz(z, 0, e, s, gg)) {
                o6MC.wxVkey = 1;
                var f7MC = _n('v');
                _rz(z, f7MC, 'class', 1, e, s, gg);
                var c8MC = _mz(z, 's', ['bind:loadMore', 2, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var h9MC = _v();
                _(c8MC, h9MC);
                var o0MC = function (oBNC, cANC, lCNC, gg) {
                    var tENC = _n('v');
                    _rz(z, tENC, 'class', 10, oBNC, cANC, gg);
                    var bGNC = _mz(z, 'v', ['catchtap', 11, 'class', 1, 'data-site-no', 2], [], oBNC, cANC, gg);
                    var oHNC = _v();
                    _(bGNC, oHNC);
                    if (_oz(z, 14, oBNC, cANC, gg)) {
                        oHNC.wxVkey = 1;
                    }
                    oHNC.wxXCkey = 1;
                    _(tENC, bGNC);
                    var eFNC = _v();
                    _(tENC, eFNC);
                    if (_oz(z, 15, oBNC, cANC, gg)) {
                        eFNC.wxVkey = 1;
                        var xINC = _n('v');
                        _rz(z, xINC, 'class', 16, oBNC, cANC, gg);
                        var fKNC = _v();
                        _(xINC, fKNC);
                        var cLNC = function (oNNC, hMNC, cONC, gg) {
                            var lQNC = _mz(z, 'v', ['catchtap', 19, 'class', 1, 'data-index', 2, 'data-site-no', 3], [], oNNC, hMNC, gg);
                            var aRNC = _v();
                            _(lQNC, aRNC);
                            var tSNC = function (bUNC, eTNC, oVNC, gg) {
                                var oXNC = _mz(z, 'a', ['lazyLoad', -1, 'mode', 26, 'src', 1, 'vClass', 2], [], bUNC, eTNC, gg);
                                _(oVNC, oXNC);
                                return oVNC;
                            };
                            aRNC.wxXCkey = 4;
                            _2z(z, 24, tSNC, oNNC, hMNC, gg, aRNC, 'imageItem', 'index', '*this');
                            _(cONC, lQNC);
                            return cONC;
                        };
                        fKNC.wxXCkey = 4;
                        _2z(z, 18, cLNC, oBNC, cANC, gg, fKNC, 'item', 'siteNoListIndex', '');
                        var oJNC = _v();
                        _(xINC, oJNC);
                        if (_oz(z, 29, oBNC, cANC, gg)) {
                            oJNC.wxVkey = 1;
                        }
                        oJNC.wxXCkey = 1;
                        _(eFNC, xINC);
                    }
                    eFNC.wxXCkey = 1;
                    eFNC.wxXCkey = 3;
                    _(lCNC, tENC);
                    return lCNC;
                };
                h9MC.wxXCkey = 4;
                _2z(z, 8, o0MC, e, s, gg, h9MC, 'siteNo', 'index', 'index');
                _(f7MC, c8MC);
                var fYNC = _n('t');
                _(f7MC, fYNC);
                _(o6MC, f7MC);
            } else {
                o6MC.wxVkey = 2;
                var cZNC = _mz(z, 'bw', ['hintText', 30, 'type', 1], [], e, s, gg);
                _(o6MC, cZNC);
            }
            o6MC.wxXCkey = 1;
            o6MC.wxXCkey = 3;
            o6MC.wxXCkey = 3;
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_87_4();
            var o2NC = _n('r');
            _rz(z, o2NC, 'style', 0, e, s, gg);
            var l5NC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o2NC, l5NC);
            var c3NC = _v();
            _(o2NC, c3NC);
            if (_oz(z, 2, e, s, gg)) {
                c3NC.wxVkey = 1;
                var a6NC = _mz(z, 't8', ['id', 3, 'style', 1], [], e, s, gg);
                _(c3NC, a6NC);
            }
            var o4NC = _v();
            _(o2NC, o4NC);
            if (_oz(z, 5, e, s, gg)) {
                o4NC.wxVkey = 1;
                var t7NC = _mz(z, 't9', ['id', 6, 'style', 1], [], e, s, gg);
                _(o4NC, t7NC);
            }
            c3NC.wxXCkey = 1;
            c3NC.wxXCkey = 3;
            o4NC.wxXCkey = 1;
            o4NC.wxXCkey = 3;
            _(r, o2NC);
            return r;
        };
        e_[x[3]] = {
            f: m3,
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
                g = '$gwx7_XC_87';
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
    $gwx7_XC_87();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/mentionAddressManage/a/a.wxml'] = [$gwx7_XC_87, './packageToB/pages/mentionAddressManage/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/mentionAddressManage/a/a.wxml'] = $gwx7_XC_87('./packageToB/pages/mentionAddressManage/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/mentionAddressManage/b/a.wxml'] = [$gwx7_XC_87, './packageToB/pages/mentionAddressManage/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/mentionAddressManage/b/a.wxml'] = $gwx7_XC_87('./packageToB/pages/mentionAddressManage/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/mentionAddressManage/c/a.wxml'] = [$gwx7_XC_87, './packageToB/pages/mentionAddressManage/c/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/mentionAddressManage/c/a.wxml'] = $gwx7_XC_87('./packageToB/pages/mentionAddressManage/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/mentionAddressManage/index.wxml'] = [$gwx7_XC_87, './packageToB/pages/mentionAddressManage/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/mentionAddressManage/index.wxml'] = $gwx7_XC_87('./packageToB/pages/mentionAddressManage/index.wxml');
}
__wxRoute = 'packageToB/pages/mentionAddressManage/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/mentionAddressManage/a/a.js';
define(
    'packageToB/pages/mentionAddressManage/a/a.js',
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

        var e = require('../../../../c');
        (0, e.p)({
            p: {
                selectCategoryId: [0, ''],
                tabs: [4, []]
            },
            d: {
                scrollLeft: 0
            },
            m: {
                Ve(e) {
                    if (void 0 === e) {
                        e = 0;
                    }
                    var t = uni.createSelectorQuery().in(this);
                    t.select('#scrollView').boundingClientRect();
                    t.selectAll('.category-item').boundingClientRect();
                    t.exec((t) => {
                        var l = null == t ? void 0 : t[0].width;
                        var i = null == t ? void 0 : t[1];
                        var r = i[0].left;
                        var s = i[e].left;
                        var a = i[e].width;
                        this.s({
                            scrollLeft: s - r + a / 2 - l / 2
                        });
                    });
                },
                handleTabChange(t) {
                    var { index: l } = (0, e.g)(t);
                    var { tabs: i } = this;
                    if (i[l]) {
                        this.t('select', {
                            category: i[l]
                        });
                    }
                    this.Ve(l);
                },
                forward() {
                    this.t('forward');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/mentionAddressManage/a/a.js'
    }
);
require('./packageToB/pages/mentionAddressManage/a/a.js');
__wxRoute = 'packageToB/pages/mentionAddressManage/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/mentionAddressManage/b/a.js';
define(
    'packageToB/pages/mentionAddressManage/b/a.js',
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

        var e = require('../../../../@babel/runtime/a');
        var t = require('../../../../@babel/runtime/w');
        var s = require('../../../../c');
        var a = require('../../../c');
        var i = require('../../../$/jy');
        var r = require('../../../$/jl');
        class d extends s.B {
            constructor(e) {
                super({
                    requestConfig: t(t({}, r.g), e),
                    pageNumberKey: 'pageNo',
                    pageSizeKey: 'pageSize',
                    key: 'siteNo',
                    name: 'SitePageGetModelV2'
                });
            }
            formatData(e) {
                var t;
                return (null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.addressInfoVos) || [];
            }
        }
        var o = {
            categoryId: '',
            categoryName: '全部'
        };
        var n = {
            categoryId: 0,
            categoryName: '未分类'
        };
        (0, s.p)({
            d: {
                addressList: [],
                hasMore: true,
                loading: true,
                mentionManagerEnabled: true,
                searchKey: '',
                showDisabledAddress: false,
                disabledAddressList: [],
                hasMoreDisabledAddress: true,
                loadingDisabled: false,
                categoryList: [o],
                selectCategoryId: ''
            },
            loadTime: 1,
            forwardAddMention: false,
            isFetching: false,
            cancelSetmentionManager: null,
            sitePageGetModel: null,
            disabledSitePageGetModel: null,
            lifetimes: {
                attached() {
                    s.J.listen('addMentionSuccess', () => {
                        uni.pageScrollTo({
                            scrollTop: 0,
                            duration: 800
                        });
                    });
                    this.cancelSetmentionManager = s.J.listen(21, (t) => {
                        var { siteNo: a, userNo: i, avatar: r, nickname: d } = t;
                        var { addressList: o } = this;
                        var n = o.map((e) => e.siteNo).indexOf(a);
                        s.J.cancelEvent(21);
                        if (-1 !== n) {
                            this.s(e(e(e({}, 'addressList[' + n + '].nickname', d), 'addressList[' + n + '].userNo', i), 'addressList[' + n + '].avatar', r));
                        }
                    });
                    this.loadMentionCategory();
                    this.loadMentionAddress();
                    this.Vr();
                },
                detached() {
                    s.J.cancel('addMentionSuccess');
                    if (this.cancelSetmentionManager) {
                        this.cancelSetmentionManager();
                    }
                }
            },
            pageLifetimes: {
                show() {
                    var e;
                    var t;
                    if (null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$hasShow) {
                        null === (t = this.getSitePageGetModel()) || void 0 === t || t.reset();
                        this.loadMentionCategory();
                        this.loadMentionAddress();
                    }
                }
            },
            m: {
                getSitePageGetModel() {
                    this.sitePageGetModel ||
                        (this.sitePageGetModel = new d({
                            data: {
                                keyword: this.searchKey,
                                deprecatedSiteStatus: 0
                            }
                        }));
                    return this.sitePageGetModel;
                },
                Vf() {
                    this.disabledSitePageGetModel ||
                        (this.disabledSitePageGetModel = new d({
                            data: {
                                keyword: this.searchKey,
                                deprecatedSiteStatus: 2
                            }
                        }));
                    return this.disabledSitePageGetModel;
                },
                handleCategoryClick(e) {
                    var { category: t } = (0, s.g)(e);
                    var { selectCategoryId: a, loading: i } = this;
                    i ||
                        (t &&
                            t.categoryId !== a &&
                            this.s(
                                {
                                    selectCategoryId: t.categoryId + '',
                                    addressList: []
                                },
                                () => {
                                    this.changeCategory(t.categoryId);
                                }
                            ));
                },
                changeCategory(e) {
                    this.getSitePageGetModel().reset();
                    this.getSitePageGetModel().updateRequestParams({
                        data: {
                            categoryId: e
                        }
                    });
                    this.loadMentionAddress();
                    this.Vf().reset();
                    this.Vf().updateRequestParams({
                        data: {
                            categoryId: e
                        }
                    });
                    this.Vr();
                },
                Vg() {
                    (0, s.O)({
                        url: s.L.mentionCategoryLibrary
                    });
                },
                loadMentionCategory: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(that.$baseRequest(t({}, i.q)).catch(s.e), function (t) {
                        var { result: s = {} } = t || {};
                        if (s.selfSiteCategoryList) {
                            that.s({
                                categoryList: [o, ...s.selfSiteCategoryList, n]
                            });
                        }
                    });
                }),
                loadMentionAddress() {
                    var e = this.getSitePageGetModel();
                    var { addressList: t } = this;
                    this.s({
                        loading: true
                    });
                    e.getNextPage({})
                        .then((e) => {
                            var { abort: s, list: a, originList: i, pageNumber: r } = e;
                            s ||
                                this.s({
                                    addressList: 1 === r ? a : t.concat(a),
                                    hasMore: !!(null == i ? void 0 : i.length),
                                    loading: false
                                });
                        })
                        .catch(() => {
                            this.s({
                                loading: false
                            });
                        });
                },
                addMentionAddress() {
                    var { selectCategoryId: e } = this;
                    (0, s.O)({
                        url: s.L.addMentionAddress,
                        params: {
                            cur_category: e
                        }
                    });
                },
                Vh(e) {
                    var { siteNo: t } = e.currentTarget.dataset;
                    (0, s.O)({
                        url: s.L.addMentionAddress,
                        params: {
                            collection_site_no: t
                        }
                    });
                },
                deleteAddress(e) {
                    var that = this;
                    var { siteNo: r } = e;
                    (0, s.i)();
                    return (0, s.b)(
                        t(
                            t({}, a.bg),
                            {},
                            {
                                noErrorToast: true,
                                data: {
                                    collectionSiteNos: [r]
                                }
                            }
                        )
                    )
                        .then((t) => {
                            (0, s.j)();
                            if (null == t ? void 0 : t.success) {
                                this.Vj(e);
                            }
                        })
                        .catch(
                            (0, s._)(function (t) {
                                (0, s.j)();
                                t = (0, s.gA)(t);
                                return (0, s.D)(function () {
                                    if (500012 === t.errorCode) {
                                        var { activityTitle: a = '' } = t.result || {};
                                        return (0, s.f)(
                                            (0, s.eQ)({
                                                title: '您有团只存在这一个自提点',
                                                content: '作废后该自提点管理员无法看到团“' + (0, s.eK)(a, 36) + '”订单',
                                                showCancel: true,
                                                cancelText: '取消',
                                                confirmText: '继续'
                                            }),
                                            function (t) {
                                                if (t && t.confirm) {
                                                    that.Vi(e);
                                                }
                                            }
                                        );
                                    }
                                    (0, s.h)({
                                        title: t.errorMsg || '系统错误'
                                    });
                                });
                            })
                        );
                },
                Vi: (0, s._)(function (e) {
                    var that = this;
                    var { siteNo: r } = e;
                    return (0, s.f)(
                        (0, s.b)(
                            t(
                                t({}, a.bg),
                                {},
                                {
                                    data: {
                                        collectionSiteNos: [r],
                                        forceDelete: true
                                    }
                                }
                            )
                        ).catch(s.e),
                        function (t) {
                            if (t && t.success) {
                                that.Vj(e);
                            }
                        }
                    );
                }),
                Vj(e) {
                    var { siteNo: t } = e;
                    var { addressList: a, disabledAddressList: i } = this;
                    var r = a.filter((e) => e.siteNo !== t);
                    var d = [e].concat(i);
                    var o = this.getSitePageGetModel();
                    var { pageNumber: n } = o;
                    this.getSitePageGetModel().updateRequestParams({
                        data: {
                            pageNumber: Math.max(n - 1, 1)
                        }
                    });
                    this.s({
                        addressList: r,
                        disabledAddressList: d
                    });
                    (0, s.h)({
                        title: '作废成功',
                        icon: 'none'
                    });
                },
                Vk: (0, s._)(function (e) {
                    var that = this;
                    var { item: a = {} } = (0, s.g)(e);
                    return (0, s.f)(
                        that.$showModal({
                            title: '确定作废“' + (0, s.eR)(a.siteName, 6) + '”吗？',
                            content: '作废后将无法继续在该自提点下单，若存在自提点管理员将会被同步移除'
                        }),
                        function (e) {
                            if (e && e.confirm) {
                                that.deleteAddress(a);
                            }
                        }
                    );
                }),
                Vl: (0, s._)(function (e) {
                    var that = this;
                    var { item: r } = (0, s.g)(e);
                    return (0, s.f)(
                        (0, s.b)(
                            t(
                                t({}, a.bh),
                                {},
                                {
                                    data: {
                                        site_no: r.siteNo
                                    }
                                }
                            )
                        ),
                        function (e) {
                            if (e) {
                                var { addressList: t, disabledAddressList: a } = that;
                                var d = [r].concat(t);
                                var o = a.filter((e) => e.siteNo !== r.siteNo);
                                that.s(
                                    {
                                        addressList: d,
                                        disabledAddressList: o
                                    },
                                    () => {
                                        (0, s.h)({
                                            title: '自提点已恢复',
                                            icon: 'none'
                                        });
                                    }
                                );
                            }
                        }
                    );
                }),
                Vm(e) {
                    var { siteInfo: t, disabled: a = false } = (0, s.g)(e);
                    if (!a) {
                        var { siteManagerUserNo: i = '', siteNo: r = '' } = t;
                        if (i) {
                            (0, s.O)({
                                url: s.L.mentionAddressCaptainInfo,
                                params: {
                                    user_no: i,
                                    site_no: r
                                }
                            });
                        }
                    }
                },
                Vn(e) {
                    var { index: a } = (0, s.g)(e);
                    var { addressList: i } = this;
                    var r = i[a];
                    var { siteManagerUserNo: d, siteNo: o, siteName: n } = r;
                    d
                        ? (0, s.O)({
                              url: s.L.mentionAddressCaptainInfo,
                              params: {
                                  user_no: d,
                                  site_no: o
                              }
                          })
                        : (s.J.trigger(
                              20,
                              t(
                                  {
                                      type: 'add',
                                      address: n
                                  },
                                  r
                              )
                          ),
                          (0, s.O)({
                              url: s.L.mentionManager
                          }));
                },
                handleSearch(e) {
                    var { value: t } = (0, s.g)(e);
                    if (t !== this.searchKey) {
                        this.s(
                            {
                                searchKey: t
                            },
                            () => {
                                this.Vo(t);
                            }
                        );
                    }
                },
                Vo(e) {
                    this.getSitePageGetModel().reset();
                    this.getSitePageGetModel().updateRequestParams({
                        data: {
                            keyword: e
                        }
                    });
                    this.loadMentionAddress();
                    this.Vf().reset();
                    this.Vf().updateRequestParams({
                        data: {
                            keyword: e
                        }
                    });
                    this.Vr();
                },
                Vp() {
                    this.s({
                        showDisabledAddress: true
                    });
                },
                Vq() {
                    this.s({
                        showDisabledAddress: false
                    });
                },
                Vr() {
                    var e = this.Vf();
                    var { disabledAddressList: t } = this;
                    this.s({
                        loadingDisabled: true
                    });
                    e.getNextPage()
                        .then((e) => {
                            var { abort: s, list: a, originList: i, pageNumber: r } = e;
                            s ||
                                this.s({
                                    disabledAddressList: 1 === r ? a : t.concat(a),
                                    hasMoreDisabledAddress: !!(null == i ? void 0 : i.length),
                                    loadingDisabled: false
                                });
                        })
                        .catch(() => {
                            this.s({
                                loadingDisabled: false
                            });
                        });
                },
                previewMentionCover(e) {
                    var { urlIndex: t = 0, urlList: a = [] } = (0, s.g)(e);
                    uni.previewImage({
                        current: a[t],
                        urls: a
                    });
                },
                Vs() {
                    this.$impr({
                        page_el_sn: 4281143
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/mentionAddressManage/b/a.js'
    }
);
require('./packageToB/pages/mentionAddressManage/b/a.js');
__wxRoute = 'packageToB/pages/mentionAddressManage/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/mentionAddressManage/c/a.js';
define(
    'packageToB/pages/mentionAddressManage/c/a.js',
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
        var a = require('../../../c');
        (0, i.p)({
            d: {
                siteList: [],
                siteMap: {},
                hasMore: true,
                selectSite: '',
                isLoading: true,
                ActivityStatus: i.M
            },
            pageNumber: 1,
            loadCount: 0,
            lifetimes: {
                attached() {
                    this.pageNumber = 1;
                    this.loadCount = 0;
                    this.Vt();
                }
            },
            m: {
                Vt: (0, i._)(function () {
                    var that = this;
                    var r = that.pageNumber;
                    that.s({
                        isLoading: true
                    });
                    return (0, i.f)(
                        (0, i.b)(
                            e(
                                e({}, a.bj),
                                {},
                                {
                                    data: {
                                        page: r,
                                        pageSize: 10
                                    }
                                }
                            )
                        ).catch(() => {
                            that.s({
                                isLoading: false
                            });
                        }),
                        function (a) {
                            return (0, i.D)(function () {
                                if (null == a ? void 0 : a.result) {
                                    that.pageNumber++;
                                    var { siteList: o } = that;
                                    var { records: n = [] } = a.result || {};
                                    var u = {};
                                    var c = n.map(
                                        (i) => (
                                            Object.assign(
                                                u,
                                                t(
                                                    {},
                                                    'siteMap.' + i.siteNo,
                                                    e(
                                                        e({}, i),
                                                        {},
                                                        {
                                                            activityAmount: i.activityAmount || 0,
                                                            hasMore: true,
                                                            list: [],
                                                            pageNumber: 1
                                                        }
                                                    )
                                                )
                                            ),
                                            i.siteNo
                                        )
                                    );
                                    var l = 1 === r ? c : o.concat(c);
                                    if (1 === l.length) {
                                        Object.assign(u, {
                                            selectSite: l[0]
                                        });
                                    }
                                    that.s(
                                        e(
                                            {
                                                siteList: l,
                                                hasMore: c.length > 0,
                                                isLoading: false
                                            },
                                            u
                                        )
                                    );
                                    var d = 1 === l.length;
                                    return (0, i.f)(d && that.Vu(), function (t) {}, !d);
                                }
                            });
                        }
                    );
                }),
                Vu: (0, i._)(function () {
                    var that = this;
                    var { selectSite: r, siteMap: o } = that;
                    var { list: n, pageNumber: u, hasMore: c } = o[r] || {};
                    if (c && r) {
                        that.loadCount || that.$showLoading();
                        that.loadCount++;
                        return (0, i.f)(
                            (0, i.b)(
                                e(
                                    e({}, a.bk),
                                    {},
                                    {
                                        data: {
                                            page_number: u,
                                            page_size: 10,
                                            self_pick_up_site_no: r
                                        }
                                    }
                                )
                            ).catch(() => {
                                that.loadCount < 3 ? that.Vu() : that.$hideLoading();
                            }),
                            function (a) {
                                if (a && a.result) {
                                    var { activityFeeds: o = [], hasMore: c } = a.result || {};
                                    var l = (o || []).map((t) => {
                                        var { goodsMaxPrice: a = 0, goodsMinPrice: s = 0, createdAt: r } = t;
                                        var o = i.N.price(a, 100);
                                        var n = i.N.price(s, 100);
                                        return e(
                                            e({}, t),
                                            {},
                                            {
                                                priceYuan: a > s ? n + '-' + o : n,
                                                createdTime: (0, i.ao)(r)
                                            }
                                        );
                                    });
                                    var d = 1 === u ? l : n.concat(l);
                                    that.s(t(t(t({}, 'siteMap.' + r + '.list', d), 'siteMap.' + r + '.hasMore', c), 'siteMap.' + r + '.pageNumber', u + 1), () => {
                                        that.loadCount < 3 && c && !l.length ? that.Vu() : ((that.loadCount = 0), that.$hideLoading());
                                    });
                                }
                            }
                        );
                    }
                }),
                Vv(t) {
                    var { siteNo: e } = (0, i.g)(t);
                    var { selectSite: a, siteMap: s } = this;
                    if (e !== a) {
                        var { list: r, activityAmount: o } = s[e] || {};
                        if (o) {
                            this.s(
                                {
                                    selectSite: e
                                },
                                () => {
                                    r.length || this.Vu();
                                }
                            );
                        }
                    } else {
                        this.s({
                            selectSite: ''
                        });
                    }
                },
                Vw() {
                    this.Vu();
                },
                navToActivity(t) {
                    var { siteNo: e, index: a } = (0, i.g)(t);
                    var { activityNo: s, displayType: r, banStatus: o } = this.siteMap[e].list[a];
                    o
                        ? (0, i.O)({
                              url: i.L.orderManage,
                              params: {
                                  collection_activity_no: s
                              }
                          })
                        : (0, i.bK)(s, {
                              displayType: r
                          });
                },
                Vx(t) {
                    var e;
                    var { siteNo: a } = (0, i.g)(t);
                    var { siteMap: s } = this;
                    if (a) {
                        (0, i.O)({
                            url: i.L.siteOrderManageBySearch,
                            params: {
                                site_no: a,
                                site_name: (null === (e = s[a]) || void 0 === e ? void 0 : e.siteName) || ''
                            }
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/mentionAddressManage/c/a.js'
    }
);
require('./packageToB/pages/mentionAddressManage/c/a.js');
__wxRoute = 'packageToB/pages/mentionAddressManage/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/mentionAddressManage/index.js';
define(
    'packageToB/pages/mentionAddressManage/index.js',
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

        var e = require('../../../c');
        var a = require('../../c');
        var t = {
            CREATOR: 'creator',
            MANAGER: 'manager'
        };
        var i = [
            {
                tabKey: t.CREATOR,
                desc: '我创建的自提点'
            },
            {
                tabKey: t.MANAGER,
                desc: '我管理的自提点'
            }
        ];
        (0, e.f_)({
            withTicket: true,
            pageProperties: a.bi,
            behaviors: [e.Z],
            data: {
                activeTabKey: i[0].tabKey,
                TAB_LIST: i,
                TAB_KEY: t
            },
            methods: {
                handleTabChange(a) {
                    var { tabKey: t } = (0, e.g)(a);
                    if (t !== this.activeTabKey) {
                        this.s({
                            activeTabKey: t
                        });
                    }
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/mentionAddressManage/index.js'
    }
);
require('./packageToB/pages/mentionAddressManage/index.js');
