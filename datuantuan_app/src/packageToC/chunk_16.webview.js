$gwx14_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_8 || [];
        function gz$gwx14_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'sk']);
                Z([[7], [3, 'enableFlex']]);
                Z([3, 'tabs']);
                Z([[7], [3, 'scrollLeft']]);
                Z([[7], [3, 'scrollTop']]);
                Z([[7], [3, 'scrollWithAnimation']]);
                Z([[7], [3, 'scrollX']]);
                Z([[7], [3, 'scrollY']]);
                Z([
                    [2, '+'],
                    [
                        [2, '?:'],
                        [[7], [3, 'enableFlex']],
                        [1, 'display: flex;'],
                        [1, '']
                    ],
                    [[7], [3, 'wrapStyle']]
                ]);
                Z([1, false]);
                Z([3, 'tabs-wrap']);
                Z(z[8]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1;
        }
        function gz$gwx14_XC_8_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'tl']);
                Z([3, 'tab-item-wrap']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_2;
        }
        function gz$gwx14_XC_8_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'disableScroll']);
                Z([3, 'b0c']);
                Z([3, 'Mb']);
                Z([3, 'Ma']);
                Z([
                    [2, '+'],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']]
                    ],
                    [[7], [3, 'rootTopDiff']]
                ]);
                Z([
                    a,
                    [3, 'eet '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showDistrictSelect']],
                        [1, 'gzd'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'subTabList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, 'padding-bottom: 24rpx'],
                    [1, '']
                ]);
                Z([[7], [3, 'showDistrictSelect']]);
                Z([3, 'ui']);
                Z([
                    a,
                    [3, 'axq '],
                    [
                        [2, '?:'],
                        [[7], [3, 'districtId']],
                        [1, 'gze'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, ' '], [[7], [3, 'locationText']], [3, ' ']]);
                Z([3, 'wx/2c4f']);
                Z([
                    a,
                    [3, 'c9o '],
                    [
                        [2, '?:'],
                        [[7], [3, 'regionsSelectVisible']],
                        [1, 'zt'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'reCalcDomInfoTrigger']]);
                Z([3, 'flex:1; width: 1px;']);
                Z([3, 'height: 60rpx;']);
                Z([
                    [2, '!'],
                    [[7], [3, 'showDistrictSelect']]
                ]);
                Z([3, 'width: 32rpx;']);
                Z([[7], [3, 'fmtTabs']]);
                Z([3, 'categoryId']);
                Z([[6], [[7], [3, 'item']], [3, 'categoryId']]);
                Z([3, 'changeTab']);
                Z([
                    a,
                    [3, '__tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectIdx']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '+'],
                    [1, 'tab'],
                    [[6], [[7], [3, 'item']], [3, 'categoryId']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'iconForSelectedStatus']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectIdx']],
                        [[7], [3, 'index']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'iconForSelectedStatus']],
                    [[6], [[7], [3, 'item']], [3, 'iconForUnSelectedStatus']]
                ]);
                Z([3, 'gp']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'categoryName']], z[10][1]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'subTabList']], [3, 'length']],
                        [1, 1]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isHelpSeller']]
                    ]
                ]);
                Z([3, 'a9_']);
                Z([[7], [3, 'subTabList']]);
                Z([3, 'tabId']);
                Z([3, 'YI']);
                Z([
                    a,
                    [3, 'a9- '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'subTabIdx']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z(z[23]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'tabName']]]);
                Z([[7], [3, 'regionsSelectVisible']]);
                Z([3, 'city-select-region']);
                Z([3, 'gzf']);
                Z([[7], [3, 'activeScrollViewEleId']]);
                Z([3, 'd6h']);
                Z([[7], [3, 'districts']]);
                Z([3, 'regionId']);
                Z([3, 'YG']);
                Z([
                    a,
                    [3, 'gzg '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'districtId']],
                            [[6], [[7], [3, 'item']], [3, 'id']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([a, [3, 'region_'], [[6], [[7], [3, 'item']], [3, 'id']]]);
                Z([a, z[10][1], [[6], [[7], [3, 'item']], [3, 'region_name']], z[10][1]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_3;
        }
        function gz$gwx14_XC_8_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gzn']);
                Z([[7], [3, 'autoplay']]);
                Z([3, 'handleSwiperChange']);
                Z([3, 'gzo']);
                Z([[7], [3, 'current']]);
                Z([[7], [3, 'interval']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'resourceList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, ''],
                    [1, 'height: 324rpx;']
                ]);
                Z([3, 'idx']);
                Z([3, 'reItem']);
                Z([[7], [3, 'resourceList']]);
                Z([3, '*this']);
                Z([3, 'l0']);
                Z([3, 'more']);
                Z([3, 'gzp']);
                Z([[6], [[7], [3, 'reItem']], [3, 'resourceSn']]);
                Z([a, [3, 'background-image: url('], [[6], [[7], [3, 'reItem']], [3, 'entranceImageUrl']], [3, '); '], z[6]]);
                Z([3, 'b50']);
                Z([3, 'f1']);
                Z([3, '更多 ']);
                Z([3, 'ev']);
                Z([3, 'gzq']);
                Z([[6], [[7], [3, 'reItem']], [3, 'topGoodsList']]);
                Z([3, 'goToLocalLivingActivity']);
                Z([3, 'item']);
                Z([[7], [3, 'index']]);
                Z([3, 'e9']);
                Z([3, 's7']);
                Z([3, 'aspectFill']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'imageList']], [1, 0]]);
                Z([3, 'e0s']);
                Z([3, 'gzr']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'goodsName']]]);
                Z([3, 's-']);
                Z([3, 'agy']);
                Z([3, 'left']);
                Z([3, 'fxy']);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'b']
                ]);
                Z([3, '赚']);
                Z([3, 'transform: translateY(2rpx);font-weight: 500; ']);
                Z([3, '¥']);
                Z([3, 'dj']);
                Z([3, 'transform:translateY(2rpx);']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'type']],
                            [1, 'b']
                        ],
                        [[6], [[7], [3, 'item']], [3, 'fmtEarnPrice']],
                        [[6], [[7], [3, 'item']], [3, 'fmtSalePrice']]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'c']
                ]);
                Z([3, 'gzm']);
                Z([a, z[39], [[6], [[7], [3, 'item']], [3, 'fmtMarketPrice']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'resourceList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'lx']);
                Z(z[9]);
                Z([3, 'index']);
                Z([
                    a,
                    [3, 'ly '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'current']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_8 = true;
        var x = ['./packageToC/$/eq.wxml', './packageToC/$/mx.wxml', './packageToC/b/g/a.wxml', './packageToC/b/i/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_8_1();
            var bWFB = _mz(
                z,
                'scroll-view',
                ['bindscroll', 0, 'enableFlex', 1, 'id', 1, 'scrollLeft', 2, 'scrollTop', 3, 'scrollWithAnimation', 4, 'scrollX', 5, 'scrollY', 6, 'style', 7, 'throttle', 8],
                [],
                e,
                s,
                gg
            );
            var oXFB = _mz(z, 'v', ['id', 10, 'style', 1], [], e, s, gg);
            var xYFB = _n('slot');
            _(oXFB, xYFB);
            _(bWFB, oXFB);
            _(r, bWFB);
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
            var z = gz$gwx14_XC_8_2();
            var f1FB = _mz(z, 'v', ['bind:tap', 0, 'id', 1], [], e, s, gg);
            var c2FB = _n('slot');
            _(f1FB, c2FB);
            _(r, f1FB);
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
            var z = gz$gwx14_XC_8_3();
            var o4FB = _mz(z, 'v', ['catch:touchmove', 0, 'class', 1], [], e, s, gg);
            var l7FB = _mz(z, 'e', ['longObserver', -1, 'bind:onEnter', 2, 'bind:onLeave', 1, 'rootTop', 2], [], e, s, gg);
            _(o4FB, l7FB);
            var a8FB = _mz(z, 'v', ['class', 5, 'style', 1], [], e, s, gg);
            var t9FB = _v();
            _(a8FB, t9FB);
            if (_oz(z, 7, e, s, gg)) {
                t9FB.wxVkey = 1;
                var e0FB = _mz(z, 'v', ['bind:tap', 8, 'class', 1], [], e, s, gg);
                var bAGB = _oz(z, 10, e, s, gg);
                _(e0FB, bAGB);
                var oBGB = _mz(z, 'a', ['src', 11, 'vClass', 1], [], e, s, gg);
                _(e0FB, oBGB);
                _(t9FB, e0FB);
            }
            var xCGB = _mz(z, 'do', ['enableFlex', -1, 'scrollWithAnimation', -1, 'scrollXAnchor', -1, 'reCalcDomInfoTrigger', 13, 'style', 1, 'wrapStyle', 2], [], e, s, gg);
            var oDGB = _v();
            _(xCGB, oDGB);
            if (_oz(z, 16, e, s, gg)) {
                oDGB.wxVkey = 1;
                var fEGB = _n('v');
                _rz(z, fEGB, 'style', 17, e, s, gg);
                _(oDGB, fEGB);
            }
            var cFGB = _v();
            _(xCGB, cFGB);
            var hGGB = function (cIGB, oHGB, oJGB, gg) {
                var aLGB = _n('kt');
                _rz(z, aLGB, 'key', 20, cIGB, oHGB, gg);
                var tMGB = _mz(z, 'v', ['bind:tap', 21, 'class', 1, 'data-idx', 2, 'id', 3], [], cIGB, oHGB, gg);
                var eNGB = _v();
                _(tMGB, eNGB);
                if (_oz(z, 25, cIGB, oHGB, gg)) {
                    eNGB.wxVkey = 1;
                    var bOGB = _mz(z, 'a', ['src', 26, 'vClass', 1], [], cIGB, oHGB, gg);
                    _(eNGB, bOGB);
                }
                var oPGB = _oz(z, 28, cIGB, oHGB, gg);
                _(tMGB, oPGB);
                eNGB.wxXCkey = 1;
                eNGB.wxXCkey = 3;
                _(aLGB, tMGB);
                _(oJGB, aLGB);
                return oJGB;
            };
            cFGB.wxXCkey = 4;
            _2z(z, 18, hGGB, e, s, gg, cFGB, 'item', 'index', 'categoryId');
            oDGB.wxXCkey = 1;
            _(a8FB, xCGB);
            t9FB.wxXCkey = 1;
            t9FB.wxXCkey = 3;
            _(o4FB, a8FB);
            var c5FB = _v();
            _(o4FB, c5FB);
            if (_oz(z, 29, e, s, gg)) {
                c5FB.wxVkey = 1;
                var xQGB = _n('v');
                _rz(z, xQGB, 'class', 30, e, s, gg);
                var oRGB = _v();
                _(xQGB, oRGB);
                var fSGB = function (hUGB, cTGB, oVGB, gg) {
                    var oXGB = _mz(z, 'v', ['bind:tap', 33, 'class', 1, 'data-idx', 2], [], hUGB, cTGB, gg);
                    var lYGB = _oz(z, 36, hUGB, cTGB, gg);
                    _(oXGB, lYGB);
                    _(oVGB, oXGB);
                    return oVGB;
                };
                oRGB.wxXCkey = 2;
                _2z(z, 31, fSGB, e, s, gg, oRGB, 'item', 'index', 'tabId');
                _(c5FB, xQGB);
            }
            var o6FB = _v();
            _(o4FB, o6FB);
            if (_oz(z, 37, e, s, gg)) {
                o6FB.wxVkey = 1;
                var aZGB = _n('v');
                _rz(z, aZGB, 'class', 38, e, s, gg);
                var t1GB = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 39, 'scrollIntoView', 1], [], e, s, gg);
                var e2GB = _n('v');
                _rz(z, e2GB, 'class', 41, e, s, gg);
                var b3GB = _v();
                _(e2GB, b3GB);
                var o4GB = function (o6GB, x5GB, f7GB, gg) {
                    var h9GB = _mz(z, 'v', ['bind:tap', 44, 'class', 1, 'data-info', 2, 'id', 3], [], o6GB, x5GB, gg);
                    var o0GB = _oz(z, 48, o6GB, x5GB, gg);
                    _(h9GB, o0GB);
                    _(f7GB, h9GB);
                    return f7GB;
                };
                b3GB.wxXCkey = 2;
                _2z(z, 42, o4GB, e, s, gg, b3GB, 'item', 'index', 'regionId');
                _(t1GB, e2GB);
                _(aZGB, t1GB);
                _(o6FB, aZGB);
            }
            c5FB.wxXCkey = 1;
            o6FB.wxXCkey = 1;
            _(r, o4FB);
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
            var z = gz$gwx14_XC_8_4();
            var oBHB = _n('v');
            _rz(z, oBHB, 'class', 0, e, s, gg);
            var aDHB = _mz(z, 'swiper', ['circular', -1, 'autoplay', 1, 'bindanimationfinish', 1, 'class', 2, 'current', 3, 'interval', 4, 'style', 5], [], e, s, gg);
            var tEHB = _v();
            _(aDHB, tEHB);
            var eFHB = function (oHHB, bGHB, xIHB, gg) {
                var fKHB = _n('swiper-item');
                _rz(z, fKHB, 'class', 11, oHHB, bGHB, gg);
                var cLHB = _mz(z, 'v', ['bind:tap', 12, 'class', 1, 'data-resource-sn', 2, 'style', 3], [], oHHB, bGHB, gg);
                var hMHB = _n('v');
                _rz(z, hMHB, 'class', 16, oHHB, bGHB, gg);
                var oNHB = _n('v');
                _rz(z, oNHB, 'class', 17, oHHB, bGHB, gg);
                var cOHB = _oz(z, 18, oHHB, bGHB, gg);
                _(oNHB, cOHB);
                var oPHB = _n('v');
                _rz(z, oPHB, 'class', 19, oHHB, bGHB, gg);
                _(oNHB, oPHB);
                _(hMHB, oNHB);
                _(cLHB, hMHB);
                var lQHB = _n('v');
                _rz(z, lQHB, 'class', 20, oHHB, bGHB, gg);
                var aRHB = _v();
                _(lQHB, aRHB);
                var tSHB = function (bUHB, eTHB, oVHB, gg) {
                    var oXHB = _mz(z, 'v', ['bind:tap', 22, 'class', 1, 'data-idx', 2], [], bUHB, eTHB, gg);
                    var fYHB = _n('j');
                    var cZHB = _n('v');
                    _rz(z, cZHB, 'class', 25, bUHB, eTHB, gg);
                    var h1HB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 26, 'mode', 1, 'src', 2], [], bUHB, eTHB, gg);
                    _(cZHB, h1HB);
                    var o2HB = _n('v');
                    _rz(z, o2HB, 'class', 29, bUHB, eTHB, gg);
                    var c3HB = _n('v');
                    _rz(z, c3HB, 'class', 30, bUHB, eTHB, gg);
                    var o4HB = _oz(z, 31, bUHB, eTHB, gg);
                    _(c3HB, o4HB);
                    _(o2HB, c3HB);
                    _(cZHB, o2HB);
                    _(fYHB, cZHB);
                    _(oXHB, fYHB);
                    var l5HB = _n('v');
                    _rz(z, l5HB, 'class', 32, bUHB, eTHB, gg);
                    var a6HB = _n('v');
                    _rz(z, a6HB, 'class', 33, bUHB, eTHB, gg);
                    var t7HB = _n('v');
                    _rz(z, t7HB, 'class', 34, bUHB, eTHB, gg);
                    var b9HB = _n('v');
                    _rz(z, b9HB, 'class', 35, bUHB, eTHB, gg);
                    var o0HB = _v();
                    _(b9HB, o0HB);
                    if (_oz(z, 36, bUHB, eTHB, gg)) {
                        o0HB.wxVkey = 1;
                        var xAIB = _n('text');
                        var oBIB = _oz(z, 37, bUHB, eTHB, gg);
                        _(xAIB, oBIB);
                        _(o0HB, xAIB);
                    }
                    var fCIB = _n('text');
                    _rz(z, fCIB, 'style', 38, bUHB, eTHB, gg);
                    var cDIB = _oz(z, 39, bUHB, eTHB, gg);
                    _(fCIB, cDIB);
                    _(b9HB, fCIB);
                    var hEIB = _mz(z, 'text', ['class', 40, 'style', 1], [], bUHB, eTHB, gg);
                    var oFIB = _oz(z, 42, bUHB, eTHB, gg);
                    _(hEIB, oFIB);
                    _(b9HB, hEIB);
                    o0HB.wxXCkey = 1;
                    _(t7HB, b9HB);
                    var e8HB = _v();
                    _(t7HB, e8HB);
                    if (_oz(z, 43, bUHB, eTHB, gg)) {
                        e8HB.wxVkey = 1;
                        var cGIB = _n('v');
                        _rz(z, cGIB, 'class', 44, bUHB, eTHB, gg);
                        var oHIB = _oz(z, 45, bUHB, eTHB, gg);
                        _(cGIB, oHIB);
                        _(e8HB, cGIB);
                    }
                    e8HB.wxXCkey = 1;
                    _(a6HB, t7HB);
                    _(l5HB, a6HB);
                    _(oXHB, l5HB);
                    _(oVHB, oXHB);
                    return oVHB;
                };
                aRHB.wxXCkey = 4;
                _2z(z, 21, tSHB, oHHB, bGHB, gg, aRHB, 'item', 'index', '');
                _(cLHB, lQHB);
                _(fKHB, cLHB);
                _(xIHB, fKHB);
                return xIHB;
            };
            tEHB.wxXCkey = 4;
            _2z(z, 9, eFHB, e, s, gg, tEHB, 'reItem', 'idx', '*this');
            _(oBHB, aDHB);
            var lCHB = _v();
            _(oBHB, lCHB);
            if (_oz(z, 46, e, s, gg)) {
                lCHB.wxVkey = 1;
                var lIIB = _n('v');
                _rz(z, lIIB, 'class', 47, e, s, gg);
                var aJIB = _v();
                _(lIIB, aJIB);
                var tKIB = function (bMIB, eLIB, oNIB, gg) {
                    var oPIB = _n('v');
                    _rz(z, oPIB, 'class', 50, bMIB, eLIB, gg);
                    _(oNIB, oPIB);
                    return oNIB;
                };
                aJIB.wxXCkey = 2;
                _2z(z, 48, tKIB, e, s, gg, aJIB, 'item', 'index', 'index');
                _(lCHB, lIIB);
            }
            lCHB.wxXCkey = 1;
            _(r, oBHB);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx14_XC_8';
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
    $gwx14_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/eq.wxml'] = [$gwx14_XC_8, './packageToC/$/eq.wxml'];
} else {
    __wxAppCode__['packageToC/$/eq.wxml'] = $gwx14_XC_8('./packageToC/$/eq.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/mx.wxml'] = [$gwx14_XC_8, './packageToC/$/mx.wxml'];
} else {
    __wxAppCode__['packageToC/$/mx.wxml'] = $gwx14_XC_8('./packageToC/$/mx.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/g/a.wxml'] = [$gwx14_XC_8, './packageToC/b/g/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/g/a.wxml'] = $gwx14_XC_8('./packageToC/b/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/i/a.wxml'] = [$gwx14_XC_8, './packageToC/b/i/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/i/a.wxml'] = $gwx14_XC_8('./packageToC/b/i/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/$/eq.wxss'] = setCssToHead([], undefined, {
        path: './packageToC/$/eq.wxss'
    });
    __wxAppCode__['packageToC/$/mx.wxss'] = setCssToHead([], undefined, {
        path: './packageToC/$/mx.wxss'
    });
    __wxAppCode__['packageToC/b/g/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'eet{display:flex;line-height:1;padding:',
            [0, 32],
            ' 0;position:relative;z-index:3}\n.',
            [1],
            'eet.',
            [1],
            'gzd{padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'eet .',
            [1],
            'axq{align-items:center;color:#151516;display:flex;flex-shrink:0;font-size:',
            [0, 28],
            ';margin-right:',
            [0, 12],
            ';padding-right:',
            [0, 20],
            ';white-space:nowrap}\n.',
            [1],
            'eet .',
            [1],
            'axq.',
            [1],
            'gze{color:#ff6722}\n.',
            [1],
            'eet .',
            [1],
            'axq .',
            [1],
            'c9o{height:',
            [0, 10],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 18],
            '}\n.',
            [1],
            'eet .',
            [1],
            'axq .',
            [1],
            'c9o.',
            [1],
            'zt{transform:rotate(180deg)}\n.',
            [1],
            'eet .',
            [1],
            '__tab-item{align-items:center;background-color:rgba(0,0,0,.03);border-radius:4px;display:flex;font-size:',
            [0, 28],
            ';font-weight:700;height:',
            [0, 60],
            ';justify-content:center;margin-right:',
            [0, 16],
            ';padding:',
            [0, 16],
            ' ',
            [0, 24],
            ';white-space:nowrap}\n.',
            [1],
            'eet .',
            [1],
            '__tab-item.',
            [1],
            'h7{background-color:rgba(255,103,34,.12);color:#ff6722}\n.',
            [1],
            'eet .',
            [1],
            '__tab-item .',
            [1],
            'gp{height:',
            [0, 36],
            ';margin-right:',
            [0, 6],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'gzf{max-height:',
            [0, 860],
            ';position:relative;z-index:3}\n.',
            [1],
            'gzf .',
            [1],
            'gzg{align-items:center;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 92],
            ';line-height:1;padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'gzf .',
            [1],
            'gzg.',
            [1],
            'lz{color:#ff6722}\n.',
            [1],
            'a9_{align-items:center;display:inline-flex;margin-bottom:',
            [0, 24],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'a9_ .',
            [1],
            'a9-{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 28],
            ';color:#151516;font-size:',
            [0, 24],
            ';line-height:1;margin-right:',
            [0, 16],
            ';padding:',
            [0, 12],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'a9_ .',
            [1],
            'a9-.',
            [1],
            'lz{background-color:rgba(255,103,34,.12);color:#ff6722}\n.',
            [1],
            'a9_ .',
            [1],
            'a9-:last-child{margin-right:0}\n'
        ],
        undefined,
        {
            path: './packageToC/b/g/a.wxss'
        }
    );
    __wxAppCode__['packageToC/b/i/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gzn{position:relative;width:',
            [0, 702],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo{height:',
            [0, 338],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0{display:flex;flex-direction:row;justify-content:space-between}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp{background-repeat:no-repeat;background-size:contain;background-size:',
            [0, 702],
            ' ',
            [0, 338],
            ';border-radius:',
            [0, 16],
            ';padding:',
            [0, 0],
            ' ',
            [0, 20],
            ' ',
            [0, 20],
            ';position:relative;width:',
            [0, 702],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq{display:flex;justify-content:space-between}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item{background-color:#fff;border-radius:4px;display:flex;flex-direction:column;overflow:hidden;width:',
            [0, 212],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            'e9 .',
            [1],
            's7{height:',
            [0, 160],
            ';position:relative;width:',
            [0, 212],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            'e9 .',
            [1],
            'e0s{align-items:center;background-color:rgba(0,0,0,.55);bottom:',
            [0, 0],
            ';color:#fff;display:flex;font-size:',
            [0, 22],
            ';height:',
            [0, 36],
            ';justify-content:center;line-height:',
            [0, 36],
            ';overflow:hidden;padding:0 ',
            [0, 6],
            ';position:absolute;white-space:nowrap;width:',
            [0, 212],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            'e9 .',
            [1],
            'e0s .',
            [1],
            'gzr{overflow:hidden;width:',
            [0, 200],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            's-{display:flex;flex-direction:column;height:',
            [0, 60],
            ';justify-content:center;line-height:',
            [0, 60],
            ';padding-bottom:',
            [0, 4],
            ';padding-left:',
            [0, 20],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'agy{align-items:flex-end;display:flex;justify-content:space-between}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'agy .',
            [1],
            'left{align-items:baseline;display:flex}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'agy .',
            [1],
            'left .',
            [1],
            'fxy{align-items:baseline;color:#ff6722;display:flex;font-size:',
            [0, 24],
            ';line-height:1;margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'agy .',
            [1],
            'left .',
            [1],
            'fxy .',
            [1],
            'dj{font-family:ktt-number;font-size:',
            [0, 30],
            ';margin-left:',
            [0, 2],
            '}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'gzq .',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'agy .',
            [1],
            'left .',
            [1],
            'gzm{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-right:',
            [0, 8],
            ';text-decoration:line-through}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'b50{display:flex;height:',
            [0, 84],
            ';justify-content:flex-end}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'b50 .',
            [1],
            'f1{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 24],
            ';line-height:1}\n.',
            [1],
            'gzn .',
            [1],
            'gzo .',
            [1],
            'l0 .',
            [1],
            'gzp .',
            [1],
            'b50 .',
            [1],
            'f1 .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'lx{align-items:center;bottom:',
            [0, 4],
            ';display:flex;height:',
            [0, 34],
            ';justify-content:center;position:absolute;width:100%}\n.',
            [1],
            'lx .',
            [1],
            'ly{background:#f35;border-radius:50%;height:',
            [0, 11],
            ';margin:0 ',
            [0, 5],
            ';opacity:.3;width:',
            [0, 11],
            '}\n.',
            [1],
            'lx .',
            [1],
            'ly.',
            [1],
            'lz{opacity:1}\n'
        ],
        undefined,
        {
            path: './packageToC/b/i/a.wxss'
        }
    );
}
